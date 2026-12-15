import { dialogue, clips } from './talk.js';

export function soundscape(caption) {
  let ctx,
    master,
    noise,
    voices,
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
  function init() {
    try {
      if (ctx) {
        ctx.resume();
        return;
      }
      ctx = new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      master = ctx.createGain();
      master.gain.value = muted ? 0 : 0.76;
      master.connect(ctx.createDynamicsCompressor()).connect(ctx.destination);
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
      fetch('./voices.mp3')
        .then((r) => r.arrayBuffer())
        .then((b) => ctx.decodeAudioData(b))
        .then((b) => (voices = b))
        .catch(() => {});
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
    const src = ctx.createBufferSource();
    src.buffer = voices;
    src.connect(master);
    src.start(0, start, duration);
    active = src;
  }
  function fx(name) {
    if (!ctx || muted) return;
    switch (name) {
      case 'tick':
        tone(617, 613, 0.037, 0.07);
        break;
      case 'shot':
        burst(0.4, 0.2, 0.57);
        tone(135, 34, 0.5, 0.29);
        burst(0.105, 0.51, 0.29);
        break;
      case 'ally':
        burst(0.123, 0.13, 0.81);
        tone(210, 68, 0.085, 0.17);
        break;
      case 'reload':
        burst(0.14, 0.29, 1.2);
        tone(1453, 423, 0.064, 0.18, 'triangle');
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
      street = game.nav.floor(p.x, p.z)?.outdoor;
    ambient.gain.setTargetAtTime(street ? 0.046 : 0.015, ctx.currentTime, 0.36);
    rotor.gain.setTargetAtTime(
      game.level.id === 5 && game.step && game.left < 17 ? 0.074 : 0,
      ctx.currentTime,
      0.5,
    );
    if (walking && game.time - last > 0.38) {
      fx('step');
      last = game.time;
    }
    if (game.time > groan) {
      groan = game.time + 4 + Math.random() * 8;
      if (!game.safe && game.enemies.some((a) => a.hp && Math.hypot(a.x - p.x, a.z - p.z) < 9)) fx('moan');
    }
  }
  return {
    init,
    fx,
    talk,
    update,
    async prepare() {
      if (!ctx) return;
      for (let i = 0; !voices && i < 18; i++) await new Promise((done) => setTimeout(done, 55));
    },
    setMute(value) {
      muted = value;
      if (master) master.gain.value = value ? 0 : 0.76;
    },
    pause() {
      ctx?.suspend();
    },
    resume() {
      ctx?.resume();
    },
    reset() {
      last = 0;
      groan = 5;
      if (rotor) rotor.gain.value = 0;
    },
  };
}
