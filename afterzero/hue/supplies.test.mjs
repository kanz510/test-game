import test from 'node:test';
import assert from 'node:assert/strict';
import { Crossing } from './route.js';
import { special } from './skills.js';
import { search } from './encounters.js';
import { WEAPONS, WEAPON_ORDER } from './weapons.js';

function setup(short = true) {
  const tips = [];
  const g = new Crossing(false, (k,v) => { if (k === 'tip') tips.push(v); }, () => .7, short);
  g.kits = 4;
  return {g, tips, slots: g.loadout.slots};
}

test('Both supply objectives respect all slot caps regardless of active slot', () => {
  for (const short of [true, false]) for (const id of WEAPON_ORDER) {
    const {g,slots} = setup(short);
    g.selectWeapon(id);
    g.step = g.level.goals.findIndex(o => o.effect === 'search');
    const step = g.step;
    g.advance();
    assert.equal(g.step, step + 1);
    for (const key of WEAPON_ORDER) assert.ok(slots[key].reserve <= WEAPONS[key].reserveMax, key);
    assert.equal(slots.m4a1.reserve, 180);
    assert.equal(slots.m870.reserve, 48);
  }
});

test('An infinite slot does not block a stash when other slots have room', () => {
  const {g,slots} = setup();
  g.selectWeapon('m9');
  const s = g.level.stashes[0];
  search(g,s);
  assert.ok(s.used);
  assert.equal(slots.m4a1.reserve,180);
  assert.equal(slots.m9.reserve,Infinity);
});

test('Full inventory leaves glass and supplies undisturbed until space opens', () => {
  const {g} = setup();
  g.enterHotel();
  const {slots} = g.loadout;
  slots.m4a1.reserve = 180;
  slots.m870.reserve = 48;
  const s = g.level.stashes.find(o => o.glass);
  const count = g.level.pending.length;
  search(g,s);
  assert.ok(!s.used);
  assert.equal(g.level.pending.length,count);
  slots.m870.reserve--;
  search(g,s);
  assert.equal(slots.m870.reserve,48);
  assert.equal(g.level.pending.length,count+1);
});

test('One Screamer call increments the director once and schedules three enemies', () => {
  const {g} = setup();
  g.enemies.length = 0;
  const e = g.spawn({x:g.player.x,z:g.player.z-5},'scream',true);
  e.move = {t:-.001,delay:1.45,travel:1};
  special(g,e,.01);
  assert.equal(g.wave,3);
  assert.equal(g.director.hordesTriggered,1);
});

test('Director sees reload pressure in the live update without ticking twice', () => {
  const {g} = setup();
  g.ammo = 12;
  g.reload();
  const before = g.reloadTime;
  g.update(.01,{side:0,forward:0});
  assert.equal(g.reloadTime,before-.01);
  const actual = g.director.ammoPressure;
  g.director.computeIntensity(g,0);
  assert.equal(actual,g.director.ammoPressure);
  assert.ok(actual > .22);
});

test('Stash tip counts both increases after applying the caps', () => {
  const {g,slots,tips} = setup();
  slots.m4a1.reserve=178;
  slots.m870.reserve=45;
  search(g,g.level.stashes[0]);
  assert.equal(slots.m4a1.reserve+slots.m870.reserve,228);
  assert.match(tips.at(-1),/^\+5 đạn/);
});

test('A full loose pickup remains available and can be collected after an inventory change', () => {
  const {g,slots,tips} = setup();
  const item = {x:g.player.x, z:g.player.z, type:'ammo'};
  g.level.loot = [item];
  slots.m4a1.reserve = 180;
  slots.m870.reserve = 48;
  assert.equal(g.action, null);
  g.use();
  assert.ok(!item.used);
  const med = {...item, x: item.x+.3, type:'med'};
  g.level.loot.push(med);
  g.kits = 3;
  assert.equal(g.action.item, med);
  g.use();
  assert.equal(g.kits, 4);
  slots.m870.reserve -= 4;
  g.use();
  assert.ok(item.used);
  assert.equal(slots.m870.reserve,48);
  assert.match(tips.at(-1),/^\+4 đạn/);
});
