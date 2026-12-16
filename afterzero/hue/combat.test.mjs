import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../three.js';
import { createDirector, PHASES } from './director.js';
import { createAcidPools } from './acid.js';
import { Crossing } from './route.js';

function seeded(seed = 42) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}

test('Director transitions BUILD -> PEAK -> RELAX -> BUILD based on combat intensity and timers', () => {
  const dir = createDirector(
    {
      minBuild: 2,
      peakThreshold: 0.6,
      peakMin: 3,
      peakMax: 8,
      relaxDuration: 3,
      relaxMax: 6,
      hordeInterval: 20,
      specialInterval: 5,
    },
    seeded(7),
  );

  assert.equal(dir.phase, PHASES.BUILD);
  assert.equal(dir.intensity, 0);

  const game = {
    player: { hp: 100, hurt: 0, pin: 0, x: 0, z: 0 },
    enemies: [
      { hp: 100, awake: true, x: 2, z: 2 },
      { hp: 100, awake: true, x: -2, z: 3 },
      { hp: 100, awake: true, x: 1, z: -2 },
    ],
    ammo: 2,
    magSize: 36,
    reserve: 18,
    reloadTime: 1.0,
    wave: 0,
    elapsed: 10,
    waiting: false,
  };

  dir.recordDamage(24);
  dir.recordKill(true);
  for (let i = 0; i < 30; i++) dir.update(game, 0.1);
  assert.equal(dir.phase, PHASES.PEAK);
  assert.ok(dir.intensity >= 0.55);

  // Threats subside and ammo stabilizes -> transition PEAK -> RELAX after peakMin
  game.enemies = [];
  game.ammo = 36;
  game.reserve = 180;
  game.reloadTime = 0;
  let sawRelax = false;
  for (let i = 0; i < 60; i++) {
    const res = dir.update(game, 0.1);
    if (res.phase === PHASES.RELAX) {
      sawRelax = true;
      assert.equal(res.allowHorde, false);
      assert.equal(res.allowSpecial, false);
      break;
    }
  }
  assert.equal(sawRelax, true);

  // Wait through RELAX -> returns to BUILD
  let returnedToBuild = false;
  for (let i = 0; i < 80; i++) {
    const res = dir.update(game, 0.1);
    if (res.phase === PHASES.BUILD) {
      returnedToBuild = true;
      break;
    }
  }
  assert.equal(returnedToBuild, true);
});

test('Director paces special cooldowns and respects low-HP safety', () => {
  const dir = createDirector({ specialInterval: 4 }, seeded(11));
  const healthyGame = { player: { hp: 90 }, elapsed: 30 };
  const first = dir.pickSpecial(healthyGame);
  const second = dir.pickSpecial(healthyGame);
  assert.notEqual(first, second);
  assert.ok(dir.specialCooldowns[first] > 0);

  const lowHpGame = { player: { hp: 20 }, elapsed: 40 };
  for (let i = 0; i < 6; i++) {
    const pick = dir.pickSpecial(lowHpGame);
    assert.ok(pick === 'runner' || pick === 'crawl');
  }
});

test('Spitter projectile arcs to pool, burns only after landing, and acid.js lazily manages glob meshes', () => {
  const g = new Crossing(false, () => {}, () => 0.5, true);
  const p = g.player;
  p.invincible = 0;
  const spitter = g.spawn({ x: p.x, z: p.z - 5 }, 'spit');
  spitter.skill = 0;
  g.enemies = [spitter];

  // Advance until Spitter fires projectile
  for (let i = 0; i < 60; i++) g.update(1 / 60, { forward: 0, side: 0 });
  assert.equal(g.pools.length, 1);
  const pool = g.pools[0];
  assert.equal(pool.fromX, spitter.x);
  assert.equal(pool.fromZ, spitter.z);
  assert.equal(pool.x, p.x);
  assert.equal(pool.z, p.z);
  assert.ok(pool.life > 5.1);
  assert.equal(p.hp, 100); // Not burned while projectile is airborne

  const scene = new T.Scene();
  const updateAcid = createAcidPools(scene);

  // Airborne: creates pool quad + lazy glob mesh, elevated along parabolic arc
  updateAcid({ time: 1.0, pools: [pool] });
  assert.equal(scene.children.length, 2);
  const glob = scene.children[1];
  assert.equal(glob.visible, true);
  assert.ok(glob.position.y > 0.5);

  // Advance past 0.9s flight so pool lands (life < 5.1) and burns player
  for (let i = 0; i < 60; i++) g.update(1 / 60, { forward: 0, side: 0 });
  assert.ok(pool.life < 5.1);
  assert.ok(p.hp < 100);

  // Once landed, glob mesh is hidden cleanly
  updateAcid({ time: 2.0, pools: [pool] });
  assert.equal(glob.visible, false);
});

test('Screamer shriek escalates alert/horde and shove interrupts active special abilities', () => {
  const events = [];
  const g = new Crossing(false, (name, data) => events.push([name, data]), () => 0.5, true);
  const p = g.player;
  p.invincible = 0;

  // Shove interrupts mid-air Hunter pounce
  const hunter = g.spawn({ x: p.x, z: p.z - 2.1 }, 'grab');
  hunter.skill = 0;
  g.enemies = [hunter];
  for (let i = 0; i < 55; i++) {
    g.elapsed += 1 / 60;
    g.infected(hunter, 1 / 60);
  }
  assert.ok(hunter.move && hunter.pouncing);
  g.push();
  assert.equal(hunter.move, null);
  assert.equal(hunter.pouncing, false);
  assert.ok(hunter.stun > 1);
  assert.ok(events.some(([name, data]) => name === 'interrupt' && data.type === 'grab'));

  // Screamer shriek wakes nearby infected and triggers horde escalation
  g.level.nextMove = 0;
  const dormant = g.spawn({ x: p.x + 4, z: p.z - 6 }, 'walker', false);
  const screamer = g.spawn({ x: p.x, z: p.z - 4 }, 'scream');
  screamer.skill = 0;
  g.enemies = [dormant, screamer];
  for (let i = 0; i < 95; i++) {
    g.elapsed += 1 / 60;
    g.infected(screamer, 1 / 60);
  }
  assert.equal(g.wave, 3);
  assert.equal(dormant.awake, true);
  assert.ok(g.alert > 0);
});

test('Brute charge applies knockback slam and screen shake on contact', () => {
  const slams = [];
  const g = new Crossing(
    false,
    (name, data) => {
      if (name === 'slam') slams.push(data);
    },
    () => 0.5,
    true,
  );
  const p = g.player;
  p.invincible = 0;
  const startZ = p.z;
  const brute = g.spawn({ x: p.x, z: p.z - 3 }, 'brute');
  brute.skill = 0;
  g.enemies = [brute];

  for (let i = 0; i < 95; i++) {
    g.elapsed += 1 / 60;
    g.infected(brute, 1 / 60);
  }
  assert.ok(p.hp < 100);
  assert.ok(p.z > startZ + 0.4);
  assert.ok(g.shake > 0.3);
  assert.equal(slams.length, 1);
});

test('Crossing fire, damage, and update maintain tracer, hitstop, shake, and hitConfirm telemetry', () => {
  const g = new Crossing(false, () => {}, () => 0.5, true);
  const p = g.player;
  const target = g.spawn({ x: p.x, z: p.z - 5 }, 'walker');
  g.enemies = [target];
  p.yaw = Math.atan2(target.x - p.x, -(target.z - p.z));
  g.pitch = Math.atan2(1.72 - g.eyeHeight, 5);

  g.fire();
  assert.equal(g.tracers.length, 1);
  assert.ok(g.shake > 0);
  assert.ok(g.hitConfirm);
  assert.equal(g.hitConfirm.critical, true);
  assert.ok(g.hitstop > 0);

  // Telemetry decays cleanly over simulation ticks
  for (let i = 0; i < 30; i++) g.update(1 / 60, { forward: 0, side: 0 });
  assert.equal(g.tracers.length, 0);
  assert.equal(g.hitConfirm, null);
  assert.equal(g.hitstop, 0);
});
