// Both cues share a three-second downbeat. Leave them on the same audio clock,
// and move the two gains instead of restarting a track whenever a zombie turns.
const tracks = [
  ['song-huong.mp3', 36],
  ['vong-vay.mp3', 24],
];
const clamp = (n) => Math.max(0, Math.min(1, n));

export function direction(player, enemy) {
  const dx = enemy.x - player.x,
    dz = enemy.z - player.z;
  const d = Math.max(0.01, Math.hypot(dx, dz));
  return {
    pan: (0.94 * (dx * Math.cos(player.yaw) + dz * Math.sin(player.yaw))) / d,
    gain: clamp(1 - d / 15) ** 1.55,
  };
}

export function threat(game) {
  if (game.explore) return 0;
  if (game.wave > 0 || game.player.pin > 0) return 1;
  let near = 0,
    nearest = Infinity;
  const p = game.player;
  for (const enemy of game.enemies) {
    if (enemy.hp <= 0 || !enemy.awake) continue;
    const d = (enemy.x - p.x) ** 2 + (enemy.z - p.z) ** 2;
    if (d < 13 ** 2) near++;
    if (d < nearest) nearest = d;
  }
  if (near >= 3 || nearest < 3 ** 2) return 1;
  if (near >= 2 || nearest < 7 ** 2 || game.alert > 0) return 0.62;
  if (nearest < 17 ** 2) return 0.28;
  return 0;
}

function smooth(param, value, now, seconds) {
  param.cancelScheduledValues(now);
  param.setTargetAtTime(value, now, seconds);
}

export function soundtrack(fetchFile = (path) => fetch(new URL(path, import.meta.url))) {
  let ctx, fxBus, sample, output, duck, loading;
  let level = 0.56,
    muted = false,
    mode = 'off',
    layers = [],
    voices = [],
    buffers = [];
  let nextScan = 0,
    heldUntil = 0,
    intensity = 0,
    radioUntil = 0,
    impactUntil = 0,
    dim = 1;
  let lastStep = -1;
  let steps = new WeakMap();
  function connect(audio, main, fx, play) {
    ctx = audio;
    sample = play;
    fxBus = fx;
    output = ctx.createGain();
    output.gain.value = 0;
    output.connect(main);
    duck = ctx.createGain();
    duck.connect(output);
    layers = tracks.map(() => {
      const bus = ctx.createGain();
      bus.gain.value = 0;
      bus.connect(duck);
      return bus;
    });
  }
  function adjustVolume() {
    if (!ctx) return;
    const factor = mode === 'off' ? 0 : mode === 'game' ? 0.315 : 0.95;
    smooth(output.gain, muted ? 0 : factor * level, ctx.currentTime, 0.05);
  }
  function blend(next, immediate = false) {
    const old = intensity;
    intensity = next;
    const fade = immediate ? 0.095 : next > old ? 0.21 : 1.15;
    const angle = next * Math.PI * 0.5;
    smooth(
      layers[0].gain,
      buffers[0] ? (buffers[1] || mode === 'preview' ? Math.cos(angle) : 1) : 0,
      ctx.currentTime,
      fade,
    );
    smooth(layers[1].gain, buffers[1] ? Math.sin(angle) : 0, ctx.currentTime, fade);
  }
  function startVoices() {
    if (!ctx || mode === 'off' || voices.length || !level || muted) return;
    const start = ctx.currentTime + 0.032;
    for (const [i, buf] of buffers.entries()) {
      if (!buf) continue;
      const src = ctx.createBufferSource();
      src.buffer = buf;
      src.loop = true;
      src.loopEnd = Math.min(buf.duration, tracks[i][1]);
      src.connect(layers[i]);
      src.start(start);
      voices.push(src);
    }
    blend(intensity, true);
  }
  function load() {
    if (!ctx || mode === 'off' || muted || !level) return Promise.resolve([]);
    if (!loading)
      loading = Promise.all(
        tracks.map(async ([path]) => {
          try {
            const r = await fetchFile(path);
            if (!r.ok) return null;
            return await ctx.decodeAudioData(await r.arrayBuffer());
          } catch {
            return null;
          }
        }),
      ).then((all) => {
        if (mode === 'off' && all.some((b) => !b)) loading = null;
        else buffers = all;
        startVoices();
        return all;
      });
    if (buffers.length) startVoices();
    return loading;
  }
  function stop() {
    for (const src of voices) {
      src.stop();
      src.disconnect();
    }
    voices = [];
    if (buffers.some((b) => !b)) {
      // Don't cache a network or decoder failure across another attempt.
      buffers = [];
      loading = null;
    }
    mode = 'off';
    nextScan = heldUntil = intensity = radioUntil = impactUntil = 0;
    lastStep = -1;
    dim = 1;
    steps = new WeakMap();
    if (!ctx) return;
    duck.gain.cancelScheduledValues(ctx.currentTime);
    duck.gain.setValueAtTime(1, ctx.currentTime);
    for (const bus of layers) {
      bus.gain.cancelScheduledValues(ctx.currentTime);
      bus.gain.setValueAtTime(0, ctx.currentTime);
    }
    adjustVolume();
  }
  function play() {
    if (!ctx || mode === 'game') return;
    stop();
    mode = 'game';
    fxBus.gain.value = 1;
    adjustVolume();
    load();
  }
  async function preview(index) {
    if (!ctx) return false;
    if (mode !== 'preview') stop();
    fxBus.gain.value = 0;
    mode = 'preview';
    adjustVolume();
    blend(index, true);
    const data = await load();
    return !!data[index];
  }
  function setVolume(value, off = false) {
    level = clamp(value);
    muted = off;
    adjustVolume();
    if (level && !muted && mode !== 'off') load();
  }
  function cue(name, duration = 0) {
    if (!ctx || mode !== 'game') return;
    const now = ctx.currentTime;
    if (name === 'radio') radioUntil = now + duration + 0.08;
    if (name === 'shot' || name === 'blow') impactUntil = now + 0.28;
    if (name === 'howl') {
      heldUntil = now + 4.8;
      blend(1);
    }
    duckMusic(now);
  }
  function duckMusic(now) {
    const target = now < radioUntil ? 0.21 : now < impactUntil ? 0.54 : 1;
    if (dim === target) return;
    smooth(duck.gain, target, now, target < dim ? 0.019 : 0.32);
    dim = target;
  }
  // Only the two closest moving infected get individual footfalls.
  function footsteps(game, now) {
    const p = game.player;
    let first = null,
      second = null,
      a = 225,
      b = 225;
    for (const e of game.enemies) {
      if (e.hp <= 0 || !e.awake) continue;
      const d = (p.x - e.x) ** 2 + (p.z - e.z) ** 2;
      if (d < a) {
        b = a;
        second = first;
        a = d;
        first = e;
      } else if (d < b) {
        b = d;
        second = e;
      }
    }

    function step(e) {
      if (!e || e.stun > 0 || e.swipe > 0) return;
      const beat = Math.floor(e.phase / Math.PI);
      const prev = steps.get(e);
      steps.set(e, beat);
      if (prev === undefined || prev === beat || now - lastStep < 0.085) return;
      const { pan, gain } = direction(p, e);
      const steel = e.z > 46.6;
      const area = game.level?.hotel ? game.nav.floor(e.x, e.z) : null;
      const surface = steel ? 'steel' : area?.outdoor ? 'wet' : area?.tile === 5 ? 'wood' : 'tile';
      const rate = e.type === 'runner' ? 1.08 : 0.78;
      const strength = (steel ? 0.33 : 0.24) * gain;
      if (strength < 0.012) return;
      sample(surface + ((beat + e.id) % 4), strength, rate + 0.036 * ((beat + e.id) % 3), pan);
      lastStep = now;
    }
    step(first);
    step(second);
  }
  function update(game) {
    if (!ctx || mode !== 'game' || muted) return;
    const now = ctx.currentTime;
    if (now < nextScan) return;
    nextScan = now + 0.075;
    duckMusic(now);
    if (!game.explore) footsteps(game, now);
    let next = threat(game);
    if (game.explore) heldUntil = 0;
    if (next > intensity) heldUntil = Math.max(heldUntil, now + 2.3);
    if (next !== intensity && (next > intensity || now >= heldUntil)) blend(next);
  }
  return { connect, play, preview, stop, update, cue, setVolume };
}
