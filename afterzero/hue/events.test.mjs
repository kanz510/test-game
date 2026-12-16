import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { Crossing } from './route.js';
import { WEAPONS, formatWeaponHud } from './weapons.js';

function seeded(seed = 101) {
  return () => (seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0) / 4294967296;
}

test('Crossing integrates 3-weapon loadout switching, HUD formatting, and infinite M9 reserve', () => {
  const events = [];
  const g = new Crossing(false, (type, val) => events.push([type, val]), seeded(12), true);

  assert.ok(g.loadout);
  assert.equal(g.loadout.active, 'm4a1');
  assert.equal(g.ammo, 30);
  assert.equal(g.reserve, 150);

  // Switch to M870 via slot number and cycle to M9
  const s2 = g.selectWeapon(2);
  assert.equal(s2.changed, true);
  assert.equal(g.loadout.active, 'm870');
  assert.equal(g.ammo, 8);
  assert.equal(g.reserve, 32);

  const s3 = g.cycleWeapon(1);
  assert.equal(s3.changed, true);
  assert.equal(g.loadout.active, 'm9');
  assert.equal(g.ammo, 15);
  assert.equal(g.reserve, Infinity);

  const hudM9 = formatWeaponHud(g.loadout);
  assert.equal(hudM9.name, 'M9');
  assert.equal(hudM9.reserveText, '∞');
  assert.equal(hudM9.ammoText, '15 / ∞');

  // Fire M9, reload, and verify infinite reserve never decreases
  for (let i = 0; i < 4; i++) {
    g.fire();
    for (let t = 0; t < 12; t++) g.update(1 / 60, { forward: 0, side: 0 });
  }
  assert.equal(g.ammo, 11);
  assert.equal(g.reserve, Infinity);

  g.reload();
  assert.ok(g.reloadTime > 0);
  for (let t = 0; t < 90; t++) g.update(1 / 60, { forward: 0, side: 0 });
  assert.equal(g.reloadTime, 0);
  assert.equal(g.ammo, 15);
  assert.equal(g.reserve, Infinity);

  // Cycle wraps back to M4A1
  g.cycleWeapon(1);
  assert.equal(g.loadout.active, 'm4a1');
  assert.ok(events.some(([t]) => t === 'weapon'));
});

test('M870 fires 8 spread pellets with heavy close-range damage and stagger/knockback', () => {
  const g = new Crossing(false, () => {}, seeded(24), true);
  const p = g.player;
  g.selectWeapon('m870');

  const brute = g.spawn({ x: p.x, z: p.z - 3.5 }, 'brute');
  g.enemies = [brute];
  p.yaw = Math.atan2(brute.x - p.x, -(brute.z - p.z));
  g.pitch = Math.atan2(1.2 * 1.47 - g.eyeHeight, 3.5);
  const startHp = brute.hp;
  const startZ = brute.z;

  g.fire();
  assert.equal(g.ammo, 7);
  assert.equal(g.tracers.length, WEAPONS.m870.pellets);
  assert.equal(g.tracers.length, 8);

  // Distinct spread endpoints across the 8 tracers
  const endpoints = new Set(g.tracers.map((tr) => `${tr.x2.toFixed(3)},${tr.y2.toFixed(3)},${tr.z2.toFixed(3)}`));
  assert.ok(endpoints.size >= 6);

  // Heavy close-range damage + stagger/knockback applied
  assert.ok(brute.hp <= startHp - 80, `Expected heavy shotgun damage, got ${startHp - brute.hp}`);
  assert.ok(brute.stagger > 0.2);
  assert.ok(brute.z < startZ);
});

test('Car alarm activates on gunfire and on landing/bump, summoning a director horde and strobing', () => {
  const emitted = [];
  const g = new Crossing(false, (type, val) => emitted.push([type, val]), seeded(33), true);
  const p = g.player;

  assert.ok(g.alarms.length >= 1);
  const alarm = g.alarms.find((a) => a.id === 'alarm-south-bridge') || g.alarms[0];
  assert.equal(alarm.triggered, false);

  // Position player in front of the alarmed car and shoot directly into it
  p.x = alarm.x;
  p.z = alarm.z + 6;
  p.yaw = 0;
  g.pitch = Math.atan2(0.75 - g.eyeHeight, 6);
  g.enemies = [];

  const prevHordes = g.director.hordesTriggered;
  g.fire();

  assert.equal(alarm.triggered, true);
  assert.ok(alarm.timer > 5);
  assert.ok(g.activeAlarms.includes(alarm));
  assert.ok(g.alarmFlash > 0);
  assert.ok(g.wave > 0);
  assert.ok(g.director.hordesTriggered > prevHordes);
  assert.ok(emitted.some(([t, v]) => t === 'sound' && v === 'carAlarm'));

  // Alarm timer and flash tick cleanly
  const startTimer = alarm.timer;
  for (let i = 0; i < 60; i++) g.update(1 / 60, { forward: 0, side: 0 });
  assert.ok(alarm.timer < startTimer);

  // Second game: verify landing/bumping onto an alarmed car triggers it too
  const g2 = new Crossing(false, () => {}, seeded(44), false);
  const car2 = g2.alarms[0];
  g2.player.x = car2.x;
  g2.player.z = car2.z + car2.d * 0.5 + 0.4;
  g2.player.jumpTime = 0.35;
  g2.update(1 / 60, { forward: 0, side: 0 });
  assert.equal(car2.triggered, true);
  assert.ok(g2.wave > 0);
});

test('Explosive canisters and extinguishers are reachable, detonate on shot, damage infected, and record blasts', () => {
  const g = new Crossing(false, () => {}, seeded(55), true);
  const p = g.player;

  assert.ok(g.canisters.length >= 2);
  for (const c of g.canisters) {
    assert.ok(g.nav.free(c.x, c.z), `Canister ${c.id} must be reachable`);
  }

  const canister = g.canisters.find((c) => c.kind === 'canister');
  assert.ok(canister);

  // Place infected near the canister and player safely outside self-damage radius
  const nearZombie = g.spawn({ x: canister.x - 1.2, z: canister.z - 1.0 }, 'walker');
  const brute = g.spawn({ x: canister.x + 1.4, z: canister.z - 0.8 }, 'brute');
  const farZombie = g.spawn({ x: canister.x, z: canister.z - 12 }, 'walker');
  g.enemies = [nearZombie, brute, farZombie];

  p.x = canister.x;
  p.z = canister.z + 6.5;
  p.yaw = 0;
  g.pitch = Math.atan2(0.45 - g.eyeHeight, 6.5);

  const bruteHpBefore = brute.hp;
  const farHpBefore = farZombie.hp;
  g.fire();

  assert.equal(canister.exploded, true);
  assert.equal(nearZombie.hp, 0);
  assert.ok(brute.hp < bruteHpBefore);
  assert.ok(brute.stagger > 0.5);
  assert.equal(farZombie.hp, farHpBefore);
  assert.equal(p.hp, 100);
  assert.ok(g.hitstop > 0);
  assert.ok(g.shake > 0.4);

  assert.equal(g.blasts.length, 1);
  assert.equal(g.blasts[0].kind, 'canister');
  assert.equal(g.blasts[0].x, canister.x);
  assert.equal(g.blasts[0].z, canister.z);
  assert.ok(g.blasts[0].life > 0 && g.blasts[0].maxLife >= g.blasts[0].life);

  // Blast decays cleanly over time
  for (let i = 0; i < 60; i++) g.update(1 / 60, { forward: 0, side: 0 });
  assert.equal(g.blasts.length, 0);

  // Verify Morin interior also provides reachable canisters and extinguishers + self-damage when close
  g.enterHotel();
  assert.ok(g.canisters.some((c) => c.kind === 'extinguisher'));
  assert.ok(g.canisters.some((c) => c.kind === 'canister'));
  for (const c of g.canisters) {
    assert.ok(g.nav.free(c.x, c.z), `Hotel canister ${c.id} must be reachable`);
  }

  const ext = g.canisters.find((c) => c.kind === 'extinguisher');
  g.player.invincible = 0;
  g.player.x = ext.x;
  g.player.z = ext.z + 1.4;
  g.player.yaw = 0;
  g.pitch = Math.atan2(0.45 - g.eyeHeight, 1.4);
  g.selectWeapon('m9');
  g.fire();

  assert.equal(ext.exploded, true);
  assert.ok(g.player.hp < 100);
  assert.equal(g.blasts.length, 1);
  assert.equal(g.blasts[0].kind, 'extinguisher');
});

test('HUD markup, styles, and input bindings wire #weapon swap and 1/2/3/Tab keys', () => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  const css = readFileSync(new URL('./screen.css', import.meta.url), 'utf8');
  const mainSrc = readFileSync(new URL('./main.js', import.meta.url), 'utf8');

  assert.match(html, /id="weapon"/);
  assert.match(css, /#weapon\s*\{/);
  assert.match(css, /#ammo\s+\.wname/);
  assert.match(mainSrc, /Digit1/);
  assert.match(mainSrc, /Digit2/);
  assert.match(mainSrc, /Digit3/);
  assert.match(mainSrc, /Tab/);
  assert.match(mainSrc, /formatWeaponHud/);
});
