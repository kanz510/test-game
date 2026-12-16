import { Crossing } from './route.js';
import test from 'node:test';
import assert from 'node:assert/strict';
function setup(type) {
  const events = [];
  const g = new Crossing(
    false,
    (name) => events.push(name),
    () => 0.5,
    true,
  );
  const p = g.player;
  p.invincible = 0; // simulate encounters after spawn protection expires
  const e = g.spawn({ x: p.x, z: p.z - (type === 'crawl' ? 2 : 3) }, type);
  e.skill = 0;
  g.enemies = [e];
  const tick = (n) => {
    for (let i = 0; i < n; i++) {
      g.elapsed += 1 / 60;
      g.infected(e, 1 / 60);
    }
  };
  return { g, p, e, events, tick };
}
for (const type of ['runner', 'grab', 'brute', 'crawl', 'spit', 'scream']) {
  test(type + ' warns before ability and starts cooldown', () => {
    const { g, p, e, events, tick } = setup(type);
    tick(10);
    assert.ok(events.includes('warning'));
    assert.equal(p.hp, 100);
    assert.equal(g.wave + g.pools.length, 0);
    tick(85);
    if (type === 'spit') assert.equal(g.pools.length, 1);
    else if (type === 'scream') assert.equal(g.wave, 3);
    else assert.ok(p.hp < 100);
    assert.ok(e.skill > 0);
  });
}
test('dodging escapes locked charge', () => {
  const { p, tick } = setup('brute');
  tick(5);
  p.x += 2.5;
  tick(130);
  assert.equal(p.hp, 100);
});
test('stun cancels scream', () => {
  const { g, e, tick } = setup('scream');
  tick(5);
  e.stun = 0.5;
  tick(100);
  assert.equal(g.wave, 0);
});
test('low health suppresses reinforcements', () => {
  const { g, p, tick } = setup('scream');
  p.hp = 20;
  tick(100);
  assert.equal(g.wave, 0);
});
