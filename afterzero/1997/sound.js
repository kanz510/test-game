import { samples } from './audio.js?hu97=1';
import { dialogue, clips } from './talk.js?hu97=1';

export function soundscape(caption, score = null) {
  let ctx,
    master,
    output,
    noise,
    voices,
    foley,
    loading,
    surface = 'wet',
    inside = false,
    shotIndex = 0,
    stepIndex = 0,
    ambient,
    rotor,
    active,
    until = 0,
    muted = false;
  const play = (node, volume, duration, rate = 1) => {
    const gain = ctx.createGain(),
      now = ctx.currentTime;
    gain.gain.setValueAtTime(volume, now);
    gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);
    node.connect(gain).connect(master);
    if (node.playbackRate) node.playbackRate.value = rate;
    node.start(now);
    node.stop(now + duration + 0.008);
  };
  function tone(hz, to, vol, duration, shape = 'sine') {
    const osc = ctx.createOscillator();
    osc.type = shape;
    osc.frequency.setValueAtTime(hz, ctx.currentTime);
    osc.frequency.exponentialRampToValueAtTime(to, ctx.currentTime + duration);
    play(osc, vol, duration);
  }
  function burst(volume, length, pitch = 1) {
    const node = ctx.createBufferSource();
    node.buffer = noise;
    node.loop = true;
    play(node, volume, length, pitch);
  }
  function sample(key, level, rate = 1, pan = 0, delay = 0) {
    if (!foley || muted || !samples[key]) return false;
    const source = ctx.createBufferSource(),
      gain = ctx.createGain();
    source.buffer = foley;
    source.playbackRate.value = rate;
    gain.gain.value = level;
    source.connect(gain);
    if (pan && ctx.createStereoPanner) {
      const stereo = ctx.createStereoPanner();
      stereo.pan.value = pan;
      gain.connect(stereo).connect(master);
    } else gain.connect(master);
    source.start(ctx.currentTime + delay, ...samples[key]);
    return true;
  }
  function init() {
    try {
      if (ctx) {
        ctx.resume();
        return;
      }
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      output = ctx.createGain();
      output.gain.value = muted ? 0 : 0.76;
      output.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
      master = ctx.createGain();
      master.connect(output);
      score?.connect(ctx, output, master, sample);
      noise = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate);
      const buffer = noise.getChannelData(0);
      for (let i = 0; i < buffer.length; i++) buffer[i] = Math.random() * 2 - 1;
      ambient = ctx.createGain();
      ambient.gain.value = 0.009;
      const wind = ctx.createBufferSource();
      wind.buffer = noise;
      wind.loop = true;
      const low = ctx.createBiquadFilter();
      low.type = 'lowpass';
      low.frequency.value = 4300;
      wind.connect(low).connect(ambient).connect(master);
      wind.start();
      for (let f of [48, 48.5, 72.5]) {
        const drone = ctx.createOscillator();
        drone.frequency.value = f;
        drone.connect(ambient);
        drone.start();
      }
      const buzz = ctx.createOscillator();
      buzz.type = 'sawtooth';
      buzz.frequency.value = 21;
      rotor = ctx.createGain();
      rotor.gain.value = 0;
      buzz.connect(rotor).connect(master);
      buzz.start();
      const decode = async (path) => {
        const res = await fetch(new URL(path, import.meta.url));
        if (!res.ok) throw Error(path);
        return ctx.decodeAudioData(await res.arrayBuffer());
      };
      loading = Promise.allSettled([
        decode('./voices.mp3?hu97=1').then((v) => (voices = v)),
        decode('./foley.mp3').then((v) => (foley = v)),
      ]);
    } catch {
      ctx = null;
    }
  }
  function talk(key, aside = false) {
    if (aside && performance.now() < until) return;
    const [who, text] = dialogue[key];
    const [start, duration] = clips[key],
      time = Math.max(2.46, duration + 0.42);
    caption(who, text, time);
    until = performance.now() + time * 1000;
    if (!ctx || !voices || muted) return;
    if (active) {
      try {
        active.stop();
      } catch {}
    }
    score?.cue('radio', duration);
    const src = ctx.createBufferSource();
    src.buffer = voices;
    src.connect(master);
    src.start(0, start, duration);
    active = src;
  }
  function fx(name) {
    if (!ctx || muted) return;
    score?.cue(name);
    switch (name) {
      case 'tick':
        tone(617, 613, 0.037, 0.07);
        break;
      case 'impact':
      case 'critical':
        sample(
          'impact' + (shotIndex % 4),
          name === 'critical' ? 0.58 : 0.42,
          name === 'critical' ? 1.38 : 0.91,
        );
        break;
      case 'shot':
        shotIndex = (shotIndex + 1 + Math.floor(Math.random() * 3)) % 4;
        if (sample((inside ? 'room' : 'shot') + shotIndex, 1.64, 0.93 + Math.random() * 0.09)) break;
        burst(0.4, 0.2, 0.57);
        tone(135, 34, 0.5, 0.29);
        burst(0.105, 0.51, 0.29);
        break;
      case 'reload':
        if (sample('load', 0.52)) break;
        burst(0.14, 0.29, 1.2);
        tone(1453, 423, 0.064, 0.18, 'triangle');
        break;
      case 'thunder':
      case 'rumble': {
        const gain=name==='rumble'?.09:.25;
        const source=ctx.createBufferSource(), filter=ctx.createBiquadFilter(), env=ctx.createGain();
        source.buffer=noise;source.loop=true;
        filter.type='lowpass';filter.frequency.value=260;
        const t=ctx.currentTime;
        env.gain.setValueAtTime(gain,t);
        env.gain.exponentialRampToValueAtTime(.001,t+3.7);
        source.connect(filter).connect(env).connect(master);
        source.start(t);source.stop(t+3.8);
        tone(81,29,gain*.6,2.8);
        break;
      }
      case 'pulse':
        tone(91,45,.125,.32);
        break;
      case 'breath':
        burst(.033,.83,.32);
        break;
      case 'breaking':
        burst(.22,.32,1.55);
        for(const hz of [1470,2280,3140,3910])tone(hz,hz*.82,.027,.49,'triangle');
        sample('impact1',.47,1.45,0,.14);
        break;
      case 'carAlarm':
        tone(760,1050,.052,.47,'triangle');
        tone(380,525,.031,.5,'sawtooth');
        break;
      case 'horn':
        tone(399, 392, 0.078, 0.84, 'sawtooth');
        tone(495, 492, 0.069, 0.86, 'triangle');
        tone(790, 785, 0.021, 0.67);
        break;
      case 'item':
        tone(603, 1212, 0.103, 0.18);
        break;
      case 'cut':
        tone(235, 22, 0.25, 0.75, 'sawtooth');
        burst(0.11, 0.42);
        break;
      case 'gate':
        burst(0.28, 2.81, 0.085);
        tone(89, 39, 0.3, 1.41, 'triangle');
        break;
      case 'acid':
        burst(0.16, 1.7, 1.16);
        break;
      case 'blow':
        tone(145, 32, 0.43, 0.39);
        burst(0.21, 0.35, 0.26);
        break;
      case 'step':
        stepIndex = (stepIndex + 1) % 4;
        if (sample(surface + stepIndex, 0.37, 0.88 + Math.random() * 0.21, stepIndex % 2 ? 0.16 : -0.16))
          break;
        burst(0.071, 0.17, 0.21);
        tone(92, 61, 0.06, 0.19);
        break;
      case 'boss':
      case 'howl':
      case 'moan': {
        let f = name === 'boss' ? 46 : name === 'moan' ? 95 : 161;
        for (let k of [1, 0.966, 1.515])
          tone(f * k, f * k * 0.51, name === 'moan' ? 0.037 : 0.107, 1.78, 'sawtooth');
        burst(0.13, 1.8, 0.061);
        break;
      }
    }
  }
  let last = 0,
    groan = 6;
  function update(game, walking) {
    if (!ctx) return;
    const p = game.player,
      floor = game.nav.floor(p.x, p.z),
      street = floor?.outdoor;
    inside = !street;
    surface = inside
      ? floor?.tile === 5
        ? 'wood'
        : 'tile'
      : game.level.id === 0 && p.z > 46
        ? 'steel'
        : game.level.dry
          ? 'tile'
          : 'wet';
    ambient.gain.setTargetAtTime(street ? 0.012 + game.level.rain * 0.021 : 0.007, ctx.currentTime, 0.36);
    rotor.gain.setTargetAtTime(
      game.level.id === 7 && game.step >= 3 && game.left < 17 ? 0.074 : 0,
      ctx.currentTime,
      0.5,
    );
    if (p.pace > 0.1 && p.phase - last > Math.PI) {
      fx('step');
      if (game.level.hotel && inside) sample(surface + stepIndex, 0.105, 0.92, 0, 0.072);
      last = p.phase;
    }
    score?.update(game);
    if (game.time > groan) {
      groan = game.time + 4 + Math.random() * 8;
      if (game.enemies.some((a) => a.hp && Math.hypot(a.x - p.x, a.z - p.z) < 9)) fx('moan');
    }
  }
  return {
    init,
    fx,
    talk,
    update,
    warning(pan) {
      if (!ctx || muted) return;
      sample('wood2', 0.85, 0.58, pan);
      sample('impact1', 0.56, 0.65, pan, 0.17);
      sample('tile1', 0.42, 0.82, pan, 0.37);
    },
    async prepare() {
      if (!ctx) return;
      await Promise.race([loading, new Promise((done) => setTimeout(done, 4200))]);
    },
    setMute(value) {
      muted = value;
      if (output) output.gain.value = value ? 0 : 0.76;
    },
    pause() {
      ctx?.suspend();
    },
    resume() {
      score?.play();
      ctx?.resume();
    },
    changeRoom() {
      last = 0;
      inside = true;
      groan = 0;
    },
    reset() {
      score?.stop();
      until = 0;
      last = 0;
      groan = 5;
      if (active) {
        try {
          active.stop();
        } catch {}
      }
      if (rotor) rotor.gain.value = 0;
    },
  };
}
