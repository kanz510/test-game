import { Crossing, views } from './route.js';
import { heading, heightScale } from '../1997/campaign.js?morning=32';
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
for (const short of [false, true])
  for (const seed of [1, 2]) {
    const description = short
      ? 'Survive the last span and escape Morin'
      : 'Walk from the north bank to the intersection';
    test(description + ', seed ' + seed, () => {
      const events = [];
      const rng = seeded(seed);
      const g = new Crossing(
        false,
        (e, a) => {
          events.push(a);
          if (e === 'line' || e === 'aside') assert(dialogue[a] && clips[a], 'missing ' + a);
        },
        rng,
        short,
      );
      if (short) {
        const level = g.level;
        assert.ok(g.player.z > 46.6 && g.player.z < 114.62);
        assert.ok(g.nav.free(g.player.x, g.player.z));
        const flow = g.nav.field(g.player);
        for (const p of [...level.goals, ...level.loot, ...level.vents, ...level.threats])
          assert.ok(g.nav.free(p.x, p.z) && flow[g.nav.nearest(p)] >= 0, JSON.stringify(p));
      }
      let wait = 0;
      let last = '',
        began = 0;
      for (let i = 0; i < 50000 && g.mode === 'play'; i++) {
        let p = g.player,
          goal = g.goal,
          mark = g.level.id + '-' + g.step;
        if (short && seed === 2 && g.level.hotel && g.step === 2 && !g.level.loot[2].used)
          goal = g.level.loot[2];
        if (last !== mark) {
          last = mark;
          began = i;
        }
        let next = g.nav.towards(p, goal);
        assert.ok(next && i - began <= 30 * 154, 'Stuck at ' + mark + ' ' + goal.title);
        if (g.waiting) {
          wait += 1 / 30;
          assert.ok(!g.action?.goal);
        }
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
      if (short) {
        assert.ok(wait >= 11.95);
        assert.ok(g.street.supply.used);
        assert.ok(g.level.gate.open);
        assert.ok(g.level.garden);
        assert.equal(g.level.dining === true, seed === 2);
        assert.equal(!!g.level.loot[2].used, seed === 2);
        assert.ok(events.filter((event) => Number.isFinite(event?.x)).length >= 4);
        assert.equal(events.filter((name) => name === 'horn').length, 1);
        assert.equal(events.filter((name) => name === 'carAlarm').length, 3);
        assert.ok(events.includes('sirens'));
        assert.equal(g.area, 'Lối ra');
      }
      assert.equal(g.step, g.level.goals.length - 1);
      assert.ok(distance(g.player, g.goal) < 2.12);
      assert.equal(g.mode, 'won');
    });
  }

test('Hotel transition keeps inventory and gives a quiet lobby, then a directional warning before any spawn', () => {
  const warnings = [];
  const g = new Crossing(
    false,
    (type, value) => {
      if (type === 'warning') warnings.push(value);
    },
    seeded(17),
    true,
  );
  g.player.hp = 44;
  g.reserve = 16;
  g.kits = 0;
  g.enterHotel();
  assert.deepEqual([g.player.hp, g.reserve, g.kits], [44, 16, 0]);
  assert.equal(g.nav.free(0, -25), false);
  for (let i = 0; i < 24 * 30; i++) g.update(1 / 30, { forward: 0, side: 0 });
  assert.equal(g.enemies.length, 0);
  assert.equal(warnings.length, 0);
  for (let i = 0; i < 36; i++) g.update(1 / 30, { forward: 0, side: 0 });
  assert.equal(warnings.length, 1);
  assert.equal(g.enemies.length, 0);
  for (let i = 0; i < 34; i++) g.update(1 / 30, { forward: 0, side: 0 });
  assert.equal(g.enemies.length, 1);
  const enemy = g.enemies[0];
  assert.ok(distance(enemy, warnings[0]) < 1.5);
  g.damage(enemy, 5, { x: enemy.x, y: 0.4, z: enemy.z, zone: 'leg' });
  assert.ok(enemy.stun > 0 && enemy.buckle > 0);
  g.damage(enemy, 5, { x: enemy.x + 0.2, y: 1.3, z: enemy.z, zone: 'body' });
  assert.ok(enemy.twist > 0);
});

test('Jump follows one arc and lands before another jump', () => {
  const game = new Crossing(false, () => {}, seeded(6), true);
  const p = game.player,
    ground = game.eyeHeight;
  game.jump();
  const tick = () => game.update(0.01, { forward: 0, side: 0 });
  for (let i = 0; i < 27; i++) tick();
  assert.ok(game.eyeHeight - ground > 0.35 && game.eyeHeight - ground < 0.37);
  game.jump();
  assert.ok(p.jumpTime < 0.36);
  for (let i = 0; i < 36; i++) tick();
  assert.equal(game.lift, 0);
  assert.equal(p.jumpTime, 0);
});
