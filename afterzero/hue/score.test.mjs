import test from 'node:test';
import assert from 'node:assert/strict';
import { direction, threat, soundtrack } from './score.js';
import { samples } from '../1997/audio.js';

function world() {
  return { player: { x: 0, z: 0, yaw: 0, pin: 0 }, wave: 0, alert: 0, explore: false, enemies: [] };
}
function enemy(x, z, id = 1) {
  return { x, z, id, hp: 10, awake: true, phase: 0, stun: 0, swipe: 0 };
}
function complete(path) {
  return { ok: true, arrayBuffer: async () => ({ duration: path.includes('song') ? 36 : 24 }) };
}
function setup(fetchFile = complete) {
  const sources = [],
    calls = [],
    requests = [];
  const ctx = {
    currentTime: 0,
    decodeAudioData: async (data) => data,
    createGain() {
      return {
        gain: {
          value: 1,
          cancelScheduledValues() {},
          setTargetAtTime(value, now, fade) {
            this.value = value;
            this.fade = fade;
          },
          setValueAtTime(value) {
            this.value = value;
          },
        },
        connect(dst) {
          this.destination = dst;
          return dst;
        },
      };
    },
    createBufferSource() {
      const src = {
        connect(dst) {
          this.destination = dst;
        },
        start(t) {
          this.startTime = t;
        },
        stop() {
          this.stopped = true;
        },
        disconnect() {
          this.unplugged = true;
        },
      };
      sources.push(src);
      return src;
    },
  };
  const score = soundtrack((path) => {
    requests.push(path);
    return fetchFile(path);
  });
  const fx = ctx.createGain();
  score.connect(ctx, ctx.createGain(), fx, (...args) => calls.push(args));
  return { ctx, score, sources, fx, calls, requests };
}

test('A walk stays calm. An alert, nearby threats, a pin or a swarm raise the score.', () => {
  const g = world();
  const e = enemy(10, 0);
  g.enemies.push({ ...enemy(1, 0), awake: false }, { ...enemy(0, 0), hp: 0 });
  assert.equal(threat(g), 0);
  g.enemies.push(e);
  assert.equal(threat(g), 0.28);
  e.x = 4;
  assert.equal(threat(g), 0.62);
  e.x = 2;
  assert.equal(threat(g), 1);
  g.enemies.length = 0;
  g.alert = 1;
  assert.equal(threat(g), 0.62);
  g.player.pin = 1;
  assert.equal(threat(g), 1);
  g.player.pin = 0;
  g.wave = 2;
  assert.equal(threat(g), 1);
  g.explore = true;
  assert.equal(threat(g), 0);
});
test('Preview switches on one clock. Play, resume and restart never layer duplicates.', async () => {
  const { score, sources, fx, requests } = setup();
  assert.ok(await score.preview(0));
  assert.equal(fx.gain.value, 0);
  assert.equal(sources[0].startTime, sources[1].startTime);
  assert.deepEqual(
    sources.map((s) => s.loopEnd),
    [36, 24],
  );
  assert.ok(sources.every((s) => s.loop));
  assert.ok(await score.preview(1));
  assert.equal(sources.length, 2);
  assert.equal(sources[1].destination.gain.value, 1);
  score.play();
  score.play();
  assert.equal(fx.gain.value, 1);
  assert.equal(sources.length, 4);
  assert.equal(sources[2].destination.gain.value, 1);
  assert.equal(sources[3].destination.gain.value, 0);
  assert.deepEqual(requests, ['song-huong.mp3', 'vong-vay.mp3']);
  score.stop();
  assert.ok(sources.every((s) => s.stopped && s.unplugged));
});
test('A brief lull does not cut the tension. Voice priority ends after the line.', async () => {
  const g = world(),
    { score, sources, ctx } = setup();
  await score.preview(0);
  score.play();
  const danger = sources.at(-1).destination;
  const duck = danger.destination;
  g.wave = 3;
  score.update(g);
  assert.equal(danger.gain.value, 1);
  g.wave = 0;
  ctx.currentTime = 1;
  score.update(g);
  assert.equal(danger.gain.value, 1);
  score.cue('radio', 2);
  score.cue('shot');
  assert.equal(duck.gain.value, 0.21);
  ctx.currentTime = 3.2;
  score.update(g);
  assert.equal(danger.gain.value, 0);
  assert.equal(duck.gain.value, 1);
  score.cue('howl');
  score.cue('blow');
  assert.equal(duck.gain.value, 0.54);
  ctx.currentTime = 6;
  score.update(g);
  assert.equal(duck.gain.value, 1);
  assert.equal(danger.gain.value, 1);
  ctx.currentTime = 8.2;
  score.update(g);
  assert.equal(danger.gain.value, 0);
});
test('Enemy steps pan as the listener turns, follow the deck and continue with music set to zero', () => {
  const g = world(),
    { score, ctx, calls, requests } = setup();
  g.player.z = 50;
  const e = enemy(-2, 50);
  g.enemies = [e, enemy(16, 50), { ...enemy(1, 50), hp: 0 }];
  score.setVolume(0);
  score.play();
  score.update(g);
  ctx.currentTime = 0.4;
  for (const e of g.enemies) e.phase += Math.PI;
  score.update(g);
  assert.equal(calls.length, 1);
  assert.match(calls[0][0], /^steel/);
  assert.ok(calls[0][3] < 0);
  assert.equal(direction(g.player, g.enemies[1]).gain, 0);
  g.player.yaw = Math.PI;
  g.player.z = e.z = 23;
  e.phase += Math.PI;
  ctx.currentTime = 0.8;
  score.update(g);
  assert.ok(calls[1][3] > 0);
  assert.match(calls[1][0], /^tile/);
  assert.ok(calls.every(([key]) => samples[key]));
  assert.deepEqual(requests, []);
});
test('After losing a track, retry and return to the menu even during loading', async () => {
  let offline = true;
  const { score, sources } = setup((path) =>
    offline && path.includes('vong') ? { ok: false } : complete(path),
  );
  assert.equal(await score.preview(1), false);
  assert.ok(sources[0].destination.gain.value < 1e-6);
  score.stop();
  offline = false;
  const pending = score.preview(0);
  score.stop();
  await pending;
  assert.equal(sources.length, 1);
  assert.ok(await score.preview(1));
  assert.equal(sources.length, 3);
  score.stop();
});
test('Mute while decoding prevents a late start. Unmuting starts the cached pair once.', async () => {
  const { score, sources, requests } = setup();
  const pending = score.preview(0);
  score.setVolume(0.5, true);
  await pending;
  assert.equal(sources.length, 0);
  score.setVolume(0.5);
  assert.equal(sources.length, 2);
  assert.equal(requests.length, 2);
  score.stop();
});
