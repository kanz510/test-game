import test from 'node:test';
import assert from 'node:assert/strict';
import {
  WEAPONS,
  WEAPON_ORDER,
  createLoadout,
  activeWeapon,
  selectSlot,
  cycleSlot,
  canFire,
  consumeShot,
  startReload,
  tickWeapon,
  refillAmmo,
  weaponDamageAt,
  formatWeaponHud,
} from './weapons.js';

function seededRng(seed = 1337) {
  let s = seed >>> 0;
  return () => {
    s = (s * 1664525 + 1013904223) >>> 0;
    return s / 0x100000000;
  };
}

test('createLoadout initializes all 3 L4D weapon slots with expected specs', () => {
  assert.deepEqual(WEAPON_ORDER, ['m4a1', 'm870', 'm9']);
  const loadout = createLoadout();

  assert.equal(activeWeapon(loadout).id, 'm4a1');
  assert.equal(activeWeapon(loadout).slot, 1);

  assert.equal(WEAPONS.m4a1.auto, true);
  assert.equal(loadout.slots.m4a1.mag, 30);
  assert.equal(loadout.slots.m4a1.reserve, 150);
  assert.equal(WEAPONS.m4a1.reserveMax, 180);
  assert.equal(WEAPONS.m4a1.reloadTime, 1.8);

  assert.equal(WEAPONS.m870.auto, false);
  assert.equal(WEAPONS.m870.pellets, 8);
  assert.equal(loadout.slots.m870.mag, 8);
  assert.equal(loadout.slots.m870.reserve, 32);
  assert.equal(WEAPONS.m870.reserveMax, 48);
  assert.equal(WEAPONS.m870.cooldown, 0.78);
  assert.equal(WEAPONS.m870.reloadTime, 2.1);

  assert.equal(WEAPONS.m9.auto, false);
  assert.equal(WEAPONS.m9.infinite, true);
  assert.equal(loadout.slots.m9.mag, 15);
  assert.equal(loadout.slots.m9.reserve, Infinity);
  assert.equal(WEAPONS.m9.reloadTime, 1.35);
});

test('selectSlot and cycleSlot switch between slots and cancel active reload', () => {
  const loadout = createLoadout();
  consumeShot(loadout, { rng: () => 0.5 });
  assert.equal(startReload(loadout).started, true);
  assert.ok(loadout.slots.m4a1.reloadTime > 0);

  const s2 = selectSlot(loadout, 2);
  assert.equal(s2.changed, true);
  assert.equal(s2.active, 'm870');
  assert.equal(loadout.slots.m4a1.reloadTime, 0);
  assert.equal(loadout.slots.m4a1.mag, 29);

  const same = selectSlot(loadout, 'm870');
  assert.equal(same.changed, false);

  assert.equal(cycleSlot(loadout, 1).active, 'm9');
  assert.equal(cycleSlot(loadout, 1).active, 'm4a1');
  assert.equal(cycleSlot(loadout, -1).active, 'm9');
});

test('M4A1 supports automatic fire, bloom build/decay, and recoil/muzzle metadata', () => {
  const loadout = createLoadout('m4a1');
  assert.equal(canFire(loadout, { held: true }), true);

  const first = consumeShot(loadout, { held: true, rng: seededRng(42) });
  assert.equal(first.fired, true);
  assert.equal(first.pellets.length, 1);
  assert.equal(first.mag, 29);
  assert.ok(first.recoil.pitch > 0);
  assert.ok(first.recoil.screenKick > 0);
  assert.ok(first.muzzle && first.muzzle.color && first.muzzle.spread > 0);
  assert.ok(first.tracer && first.tracer.color);

  // Cooldown blocks immediate second shot until ticked
  assert.equal(canFire(loadout, { held: true }), false);
  assert.equal(consumeShot(loadout, { held: true }).reason, 'cooldown');

  tickWeapon(loadout, WEAPONS.m4a1.cooldown);
  assert.equal(canFire(loadout, { held: true }), true);
  const bloomBefore = loadout.slots.m4a1.bloom;
  const second = consumeShot(loadout, { held: true, rng: seededRng(43) });
  assert.equal(second.fired, true);
  assert.ok(loadout.slots.m4a1.bloom > bloomBefore * 0.5);

  tickWeapon(loadout, 2.0);
  assert.equal(loadout.slots.m4a1.bloom, 0);
});

test('M870 fires 8 deterministic spread pellets with high stagger/knockback and semi-auto lock', () => {
  const loadout = createLoadout('m870');
  assert.equal(canFire(loadout, { held: true }), false);
  assert.equal(consumeShot(loadout, { held: true }).reason, 'semi-locked');

  const shotA = consumeShot(loadout, { held: false, rng: () => 0.5 });
  assert.equal(shotA.fired, true);
  assert.equal(shotA.pellets.length, 8);
  assert.equal(shotA.mag, 7);
  assert.ok(shotA.stagger > WEAPONS.m4a1.stagger);
  assert.ok(shotA.knockback > WEAPONS.m4a1.knockback);

  // Even with a constant RNG, all 8 pellets occupy distinct cone rays
  const coords = new Set(shotA.pellets.map((p) => `${p.yaw.toFixed(6)},${p.pitch.toFixed(6)}`));
  assert.equal(coords.size, 8);
  for (const pellet of shotA.pellets) {
    assert.ok(Number.isFinite(pellet.yaw) && Number.isFinite(pellet.pitch));
    assert.ok(pellet.radius > 0);
  }

  // Deterministic check with identical seeded RNG
  const loadoutB = createLoadout('m870');
  const shotB1 = consumeShot(loadoutB, { rng: seededRng(99) });
  const loadoutC = createLoadout('m870');
  const shotB2 = consumeShot(loadoutC, { rng: seededRng(99) });
  assert.deepEqual(shotB1.pellets, shotB2.pellets);

  // Close range burst dominates long range falloff
  assert.ok(weaponDamageAt('m870', 4, 'body') > weaponDamageAt('m870', 28, 'body'));
  assert.equal(weaponDamageAt('m870', 40, 'body'), 0);
});

test('M9 semi-auto reload completes via tickWeapon without ever reducing infinite reserve', () => {
  const loadout = createLoadout('m9');
  assert.equal(canFire(loadout, { held: true }), false);

  for (let i = 0; i < 6; i++) {
    const shot = consumeShot(loadout, { rng: seededRng(i + 1) });
    assert.equal(shot.fired, true);
    tickWeapon(loadout, WEAPONS.m9.cooldown);
  }
  assert.equal(loadout.slots.m9.mag, 9);
  assert.equal(loadout.slots.m9.reserve, Infinity);

  const rel = startReload(loadout);
  assert.equal(rel.started, true);
  assert.equal(canFire(loadout), false);

  const mid = tickWeapon(loadout, 0.7);
  assert.equal(mid.completedReload, false);
  assert.equal(loadout.slots.m9.mag, 9);

  const done = tickWeapon(loadout, 0.7);
  assert.equal(done.completedReload, true);
  assert.equal(done.loaded, 6);
  assert.equal(loadout.slots.m9.mag, 15);
  assert.equal(loadout.slots.m9.reserve, Infinity);
});

test('empty magazine triggers auto-reload and completes ammo transfer via tickWeapon', () => {
  const loadout = createLoadout('m870');
  loadout.slots.m870.mag = 1;

  const finalShot = consumeShot(loadout, { rng: seededRng(7) });
  assert.equal(finalShot.fired, true);
  assert.equal(finalShot.mag, 0);
  assert.equal(finalShot.autoReloaded, true);
  assert.equal(loadout.slots.m870.reloadTime, WEAPONS.m870.reloadTime);

  const hudReloading = formatWeaponHud(loadout);
  assert.equal(hudReloading.reloading, true);
  assert.equal(hudReloading.ammoText, 'Đang nạp…');

  const done = tickWeapon(loadout, WEAPONS.m870.reloadTime);
  assert.equal(done.completedReload, true);
  assert.equal(done.loaded, 8);
  assert.equal(loadout.slots.m870.mag, 8);
  assert.equal(loadout.slots.m870.reserve, 24);

  // Attempting to fire at 0 mag & 0 reserve does not start a reload
  loadout.slots.m870.mag = 0;
  loadout.slots.m870.reserve = 0;
  const dry = consumeShot(loadout);
  assert.equal(dry.fired, false);
  assert.equal(dry.reason, 'empty');
  assert.equal(dry.autoReloaded, false);
});

test('refillAmmo tops up reserves to reserveMax without modifying M9 Infinity, and formatWeaponHud reports all slots', () => {
  const loadout = createLoadout('m4a1');
  loadout.slots.m4a1.reserve = 20;
  loadout.slots.m870.reserve = 4;

  const partial = refillAmmo(loadout, 50);
  assert.equal(partial.added, 50);
  assert.equal(loadout.slots.m4a1.reserve, 70);
  assert.equal(loadout.slots.m870.reserve, 4);

  const targeted = refillAmmo(loadout, { slot: 2, amount: 100 });
  assert.equal(targeted.added, 44);
  assert.equal(loadout.slots.m870.reserve, 48);

  const full = refillAmmo(loadout);
  assert.equal(full.byWeapon.m4a1, 110);
  assert.equal(full.byWeapon.m870, 0);
  assert.equal(full.byWeapon.m9, 0);
  assert.equal(loadout.slots.m4a1.reserve, 180);
  assert.equal(loadout.slots.m870.reserve, 48);
  assert.equal(loadout.slots.m9.reserve, Infinity);

  const hudM4 = formatWeaponHud(loadout);
  assert.equal(hudM4.ammoText, '30 / 180');
  assert.equal(hudM4.ammoHtml, '30 <small>/ 180</small>');
  assert.equal(hudM4.slots.length, 3);
  assert.equal(hudM4.slots[0].active, true);

  selectSlot(loadout, 'm9');
  const hudM9 = formatWeaponHud(loadout);
  assert.equal(hudM9.ammoText, '15 / ∞');
  assert.equal(hudM9.reserveText, '∞');
  assert.equal(hudM9.slots[2].active, true);
});
