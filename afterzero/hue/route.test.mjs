import { Crossing, views } from './route.js';
import { heading, heightScale } from '../1997/campaign.js?morning=1';
import { distance } from '../1997/paths.js';
import { dialogue, clips } from '../1997/talk.js';
import assert from 'node:assert/strict';
import test from 'node:test';

function seeded(seed) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}

test('All five viewpoints work without combat or scripted events', () => {
  const game = new Crossing(true, () => {}, seeded(2));
  assert.equal(views.length, 5);
  for (const [i, v] of views.entries()) {
    game.visit(i);
    assert.equal(game.player.z, v.z);
    assert.ok(game.nav.free(v.x, v.z), v.name);
    for (let n = 0; n < 60 * 30; n++) game.update(1 / 30, { side: 0, forward: 0 });
    assert.equal(game.enemies.length, 0);
    assert.equal(game.player.hp, 100);
    assert.equal(game.goal, undefined);
  }
});
test('All campaign items, entrances and objectives are reachable', () => {
  const game = new Crossing(false, () => {}, seeded(7));
  const m = game.level,
    flow = game.nav.field(game.player);
  for (const p of [...m.goals, ...m.vents, ...m.loot, ...m.threats])
    assert.ok(game.nav.free(p.x, p.z) && flow[game.nav.nearest(p)] >= 0, JSON.stringify(p));
  game.visit(3);
  assert.equal(game.player.z, views[0].z);
});
for (const seed of [1, 2])
  test('Walk from the north bank to the intersection, seed ' + seed, () => {
    const rng = seeded(seed);
    const g = new Crossing(
      false,
      (e, a) => {
        if (e === 'line' || e === 'aside') assert(dialogue[a] && clips[a], 'missing ' + a);
      },
      rng,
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
        forward: Math.cos(angle) * forward,
        run: true,
        fire: !!enemy,
      });
    }
    assert.equal(g.step, 4);
    assert.ok(distance(g.player, g.goal) < 2.12);
    assert.equal(g.mode, 'won');
  });
