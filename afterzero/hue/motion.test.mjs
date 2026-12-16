import { movement } from './motion.js';
import { leafDrift } from './leaves.js';
import * as T from '../three.js';
import test from 'node:test';
import assert from 'node:assert/strict';
const game = () => ({
  player: { yaw: 0, vx: 0, vz: 0, phase: 1, pace: 1, z: 85 },
  level: {},
  time: 0,
  lift: 0,
});
test('landing compresses briefly and settles at different frame rates', () => {
  for (const hz of [12, 30, 60, 120]) {
    const g = game(),
      step = movement(),
      dt = 1 / hz;
    step(g, dt, 0);
    g.lift = 0.18;
    step(g, dt, 0);
    g.lift = 0;
    const drop = step(g, dt, 0).landing;
    assert.ok(drop < 0 && drop > -0.06);
    for (let i = 0; i < hz; i++) step(g, dt, 0);
    assert.ok(Math.abs(step(g, dt, 0).landing) < 0.00001);
  }
});
test('aiming softens turn inertia; reduced motion and level changes reset it', () => {
  const g = game(),
    step = movement();
  step(g, 0.016, 0);
  g.player.yaw = 0.22;
  const normal = step(g, 0.016, 0).lag;
  assert.ok(normal > 0 && step(g, 0.016, 1).lag < normal);
  assert.equal(step(g, 0.016, 0, true).lag, 0);
  g.player = { ...g.player, yaw: 2 };
  assert.equal(step(g, 0.016, 0).bank, 0);
});
test('leaf batch switches off in lobby and on low quality', () => {
  const scene = new T.Scene(),
    tick = leafDrift(scene),
    g = game(),
    m = scene.children[0];
  tick(g, 2);
  assert.equal(m.count, 72);
  assert.ok(m.visible);
  tick(g, 0);
  assert.ok(!m.visible);
  g.level.hotel = true;
  g.player.z = 15;
  tick(g, 2);
  assert.ok(!m.visible);
  g.time = 2;
  g.player.z = -8;
  tick(g, 1);
  assert.ok(m.visible);
  assert.equal(m.count, 44);
});
