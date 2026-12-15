import { Campaign, heading, fresh, trace, heightScale } from './campaign.js';
import { distance } from './paths.js';
import assert from 'node:assert/strict';
import { dialogue, clips } from './talk.js';

// Run with node --test afterzero/1997/campaign.test.mjs (Node 22.7+).
import test from 'node:test';
function seeded(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}
test('All objectives, loot, entrances and spawns are reachable once gates are unlocked', () => {
  for (let level = 0; level < 8; level++) {
    const g = new Campaign({ ...fresh(), level }, () => {}, seeded(level));
    const m = g.level;
    if (m.gate) g.open();
    const flow = g.nav.field(g.player);
    const stuck = [...m.goals, ...m.loot, ...m.vents, ...m.threats].filter(
      (p) => !g.nav.free(p.x, p.z) || flow[g.nav.nearest(p)] < 0,
    );
    assert.deepEqual(stuck, [], 'Blocked point at level ' + level);
    assert(!g.allies && !g.team);
  }
});
test('Hit regions, damage, feedback lifetime and ground stains', () => {
  const t = new Campaign(fresh());
  t.enemies = [];
  t.player.yaw = 0;
  let zombie = t.spawn({ x: 0, z: 447 }, 'walker');
  for (let [zone, y, x] of [
    ['head', 1.75, 0],
    ['body', 1.35, 0],
    ['arm', 1.3, 0.36],
    ['leg', 0.66, 0],
  ]) {
    t.pitch = Math.atan2(y - t.eyeHeight, 5);
    zombie.x = x;
    const hit = trace(t);
    assert.equal(hit.zone, zone);
    const before = zombie.hp;
    t.fire();
    const loss = { head: 104, body: 34, arm: 16, leg: 19 }[zone];
    assert.equal(zombie.hp, before - loss);
    assert.equal(t.hits.at(-1).loss, loss);
    assert.equal(zombie.reveal, 1.6);
    t.player.cool = t.player.kick = 0;
  }
  assert.equal(t.blood.length, 4);
  for (let i = 0; i < 60; i++) t.update(1 / 30, { side: 0, forward: 0 });
  assert.equal(zombie.reveal, 0);
  assert.equal(t.hits.length, 0);
  assert.equal(t.blood.length, 4);
});
test('Save slots resume at the entrance of each stage', () => {
  for (let level = 0; level < 8; level++) {
    const g = new Campaign({ ...fresh(), level, time: 91, kills: 8 });
    const state = g.checkpoint();
    const restored = new Campaign(JSON.parse(JSON.stringify(state)));
    assert.deepEqual(restored.checkpoint(), state);
    assert.equal(restored.step, 0);
  }
});
// The controller drives movement and interaction. The two DOM puzzles
// are treated as solved here, as this suite exercises the simulation.
for (const seed of [1, 2])
  test('Complete solo campaign via ' + (seed === 1 ? '1997 shop' : 'Vincom'), () => {
    const rng = seeded(seed);
    const g = new Campaign(
      fresh(),
      (e, a) => {
        if (e === 'line' || e === 'aside') assert(dialogue[a] && clips[a], 'missing ' + a);
      },
      rng,
      seed % 2 === 0,
    );
    let last = '',
      began = 0;
    for (let i = 0; i < 50000 && g.mode === 'play'; i++) {
      let p = g.player,
        goal = g.goal,
        mark = g.level.id + '-' + g.step;
      if (last !== mark) {
        last = mark;
        began = i;
      }
      let next = g.nav.towards(p, goal);
      assert.ok(next && i - began <= 30 * 154, 'Stuck at ' + mark + ' ' + goal.title);
      if (p.hp < 58 && g.kits) g.heal();
      if (g.action?.goal || (g.action?.item && g.action.item.type === 'ammo')) {
        g.use();
        continue;
      }
      let near = 13,
        enemy = null;
      for (let e of g.enemies) {
        const d = distance(p, e);
        if (e.hp && d < near && g.nav.visible(p, e, 1.565, heightScale(e.type) * 1.3)) {
          enemy = e;
          near = d;
        }
      }
      if (p.pin || near < 1.65) g.push();
      const aim = enemy ? heading(p, enemy) : heading(p, next);
      p.yaw = aim;
      g.pitch = enemy
        ? Math.atan2((near > 3 && i % 6 < 2 ? 1.71 : 1.32) * heightScale(enemy.type) - g.eyeHeight, near)
        : -0.015;
      const angle = heading(p, next) - aim;
      const forward = !g.waiting && distance(p, goal) > 1 ? 1 : 0;
      g.update(1 / 30, {
        side: Math.sin(angle) * forward,
        forward: g.boss?.hp && near < 5 ? -1 : Math.cos(angle) * forward,
        run: true,
        fire: !!enemy,
      });
    }
    assert.equal(g.level.id, 7);
    assert.equal(g.boss.hp, 0);
    assert.equal(g.mode, 'won');
  });
