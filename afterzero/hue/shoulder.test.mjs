import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../three.js';
import { Crossing } from './route.js';
import { shoulderCamera } from './shoulder.js';

function setup() {
  const game = new Crossing(
    false,
    () => {},
    () => 0.37,
    true,
  );
  const cam = new T.PerspectiveCamera(60, 2, 0.072, 875);
  const follow = shoulderCamera(cam);
  const p = game.player;
  function render(zoom = 0) {
    const p = game.player;
    cam.position.set(p.x, game.eyeHeight, p.z);
    cam.rotation.set(game.pitch, -p.yaw, 0, 'YXZ');
    return follow(game, zoom, 1 / 60);
  }
  return { game, p, cam, render };
}
test('Perspective can change during the crossing without moving the player', () => {
  const { game, p, cam, render } = setup();
  Object.assign(p, { x: 0, z: 101, yaw: 0 });
  const before = { ...p };
  assert.equal(render(), false);
  game.third = true;
  assert.equal(render(), true);
  const behind = cam.position.z;
  assert.ok(behind > 104 && cam.position.x > 0);
  assert.equal(render(1), true);
  assert.ok(cam.position.z < behind);
  game.third = false;
  assert.equal(render(), false);
  assert.equal(cam.position.z, p.z);
  assert.deepEqual(p, before);
});
test('Camera contracts at the Morin entrance and returns smoothly after clearance', () => {
  const { game, cam, render } = setup();
  game.enterHotel();
  game.third = true;
  const p = game.player;
  Object.assign(p, { x: 0, z: 30.6, yaw: 0 });
  game.pitch = 0;
  assert.ok(render());
  assert.ok(cam.position.z < 31.8);
  p.z = 31.45;
  assert.equal(render(), false);
  assert.equal(cam.position.z, p.z);
  p.z = 27;
  render();
  const first = cam.position.z;
  for (let i = 0; i < 45; i++) render();
  assert.ok(cam.position.z > first + 1);
  for (let i = 0; i < 60; i++) {
    p.yaw = (i * Math.PI) / 30;
    if (render()) assert.ok(game.nav.visible(p, cam.position, game.eyeHeight, cam.position.y, 0.19));
  }
});
