import { prepare, nearby, reservesFull, search, flank, triggerAlarm, detonateCanister, updateWorldEvents } from './encounters.js?day=32';
import { weather } from './storm.js?day=21';
import { special, interruptSpecial } from './skills.js?day=32';
import { createDirector, PHASES } from './director.js?day=30';
import {
  createLoadout,
  activeWeapon,
  selectSlot,
  cycleSlot,
  consumeShot,
  startReload,
  tickWeapon,
  refillAmmo,
  weaponDamageAt,
} from './weapons.js?day=30';
// Local metres. The origin is Hùng Vương × Lê Lợi. Looking south, +X is to the right.
// Geometry from © OpenStreetMap contributors, ODbL 1.0. See credits.txt.
import { Campaign, fresh, heightScale } from '../1997/campaign.js?morning=32';
import { atStreet } from '../1997/paths.js?hu97=1';
import { streets } from '../1997/streets.js?hu97=1';

import { interior, hotelEvents } from './interior.js?day=30';
export const line = streets.bridge.nodes;
export const center = (z) => atStreet(line, z);
export const south = line[2][1];
export const north = line[0][1];
export const span = (north - south) / 6;
export const slope = 2.43 / 29.86;
export const crossings = [
  [-0.13, 24.6],
  [-0.1, -25.35],
  [-27.33, -2.23],
  [29.86, 2.43],
];
export const morin = [
  [9.06, -24.68],
  [24.16, -7.93],
  [71.72, -3.37],
  [140.18, 3.2],
];
export const views = [
  { name: 'Đầu cầu Bắc', x: 0.45, z: 450, yaw: 0, pitch: 0.035 },
  { name: 'Giữa cầu', x: 3.72, z: 248.88, yaw: 1.04, pitch: -0.04 },
  { name: 'Bờ Nam', x: 0.2, z: 56, yaw: 0.02, pitch: 0.058 },
  { name: 'Ngã tư', x: -0.5, z: 9.2, yaw: 0.585, pitch: 0.18 },
  { name: 'Nhìn về cầu', x: 1, z: -7, yaw: Math.PI + 0.03, pitch: 0.055 },
];

// Obstructions use the same dimensions and positions as the street meshes.
export const parking = [
  ['scooter', 1.66, 435, 0.18, 0xbe3322],
  ['car', -1.51, 409, Math.PI - 0.051, 0xc5ccd0],
  ['scooter', -1.84, 379, -0.31, 0x38514a],
  ['car', 1.36, 321, -0.055, 0xd9c8a1],
  ['scooter', -2.21, 291, 0.19, 0x934138],
  ['scooter', 1.55, 250, -0.33, 0x254460],
  ['car', -1.76, 198, Math.PI + 0.036, 0x258481],
  ['scooter', -2.02, 156, -0.19, 0xefebe4],
  ['scooter', 1.38, 88, -0.17, 0x245766],
  ['car', -2.02, 71, Math.PI - 0.072, 0xe4e2d6],
  ['scooter', -2.56, 51.5, -0.23, 0xebe3c9],
  ['scooter', 2.49, 30.4, 0.32, 0xae211c],
  ['scooter', 2.58, 33.1, -0.27, 0x28444e],
  ['scooter', -5.75, 18, -0.63, 0x356878],
  ['scooter', -7.55, 17.3, -0.83, 0xd4b785],
  ['car', -5.4, 6.1, 2.86, 0xf3eee7],
  ['scooter', 8.29, -4.78, 1.25, 0x222d3a],
  ['cyclo', 18.35, -5.28, 2.45, 0xad231c],
  ['scooter', 6.77, -17.9, 0.39, 0x4b2934],
  ['car', -19.7, -4.34, Math.PI / 2 - 0.11, 0x3a4750],
  ['car', 34.6, 5.68, Math.PI / 2 - 0.07, 0xdfded8],
  ['scooter', 7.55, -27.2, -0.41, 0xf5edd5],
  ['scooter', 7.44, -30, -0.34, 0x862222],
  ['car', -4.15, -36, Math.PI, 0x979d96],
];
export const signals = [
  [7.35, 17.5, 0],
  [-8.62, -16.7, Math.PI],
  [-17, 6.85, -Math.PI / 2],
  [19, -6.35, Math.PI / 2],
];
export const trees = [
  [-10, 43, 15, 0],
  [10.1, 46.2, 14.4, 1],
  [-14.2, 28, 12, 1],
  [10.15, 29.1, 12.6, 0],
  [-25.1, 13.6, 13, 1],
  [-38, 11, 12, 2],
  [-52, 9.5, 11, 0],
  [23.8, 16.1, 12, 1],
  [36.3, 16.85, 13, 0],
  [47.1, 18.2, 14, 1],
  [56.8, 18, 12, 2],
  [-26, -15.4, 11, 1],
  [-34.1, -16.5, 12, 0],
  [-46, -18.3, 14, 2],
  [-57, -19.1, 10, 1],
  [34.5, -6.25, 9, 1],
  [51, -4.47, 10.1, 2],
  [63.5, -3.6, 9, 0],
  [8.32, -21.75, 10.8, 1],
  [25.12, -5.98, 9.8, 2],
  [-10.1, -24.4, 11, 1],
  [-10.4, -35.6, 9, 2],
  [-10.36, -49, 11, 0],
  [8, -39.8, 9, 1],
];
// Footprints for the vendor, bin, stone bench and temporary traffic divider.
export const streetProps = [
  [11.8, 9.2, 1.5, 0.8, 2, 31, Math.PI],
  [13.15, 9.2, 0.5, 0.5, 1, 27, 0],
  [-11.7, 9, 1.5, 0.58, 0.78, 30, Math.PI],
  [-2.12, 62, 1.56, 0.56, 0.92, 29, 0],
];
function layout(explore) {
  const floors = [],
    solids = [];
  function rect(name, x, z, w, d) {
    floors.push({ x, z, w, d, tile: 4, outdoor: true, name });
  }
  // Follow the two slightly different bearings of the deck on each side of mid-river.
  floors.push({
    name: 'Cầu Trường Tiền',
    x: -5.6,
    w: 9.83,
    z: south,
    d: north - south,
    road: line,
    tile: 4,
    outdoor: true,
  });
  rect('Bờ Bắc', -7, north, 14, 6);
  rect('Đầu cầu phía Nam', -5.35, 21, 10.44, south - 21 + 0.12);
  rect('Công viên ven sông', -53, 13, 107, 22);
  rect('Lê Lợi • Hùng Vương', -20, -13, 40, 28);
  rect('Đường Hùng Vương', -9.5, -51, 18.2, 39);
  rect('Khách sạn Morin', 8.4, -21.9, 4.6, 11.2);
  rect('Khách sạn Morin', 12.5, -17.4, 5.4, 7.5);
  rect('Đường Lê Lợi', -54, -14.8, 43, 29.8);
  rect('Đường Lê Lợi', 17, -8.1, 37, 24);
  const solid = (x, z, w, d, h) => solids.push({ x, z, w, d, h });
  for (let i = 0; i < 24; i++) {
    const z = south + ((i + 0.5) * span) / 4;
    for (let side of [-1, 1]) solid(center(z) + side * 3.11, z, 0.38, span / 4 + 0.02, 1.02);
  }
  for (const [type, x, z, a] of parking) {
    const car = type === 'car',
      w = car ? 1.82 : type === 'cyclo' ? 1.04 : 0.71,
      d = car ? 4.31 : type === 'cyclo' ? 2.36 : 1.87;
    solid(
      x,
      z,
      Math.abs(Math.cos(a)) * w + Math.abs(Math.sin(a)) * d,
      Math.abs(Math.cos(a)) * d + Math.abs(Math.sin(a)) * w,
      car ? 1.47 : type === 'cyclo' ? 1.76 : 1.15,
    );
  }
  for (const side of [-1, 1])
    for (let i = 0; i < 6; i++) {
      const x = side * (19.75 + i * 7.65);
      solid(x, 13.75 + slope * x, 7.66, 1.75, 0.62);
    }
  for (const [x, z] of [...signals, ...trees]) solid(x, z, 0.48, 0.48, 4);
  // The diagonal corner of Morin, then the rounded curb in front of it.
  for (let i = 0; i < 17; i++) solid(9 + i, -24.4 + i * 1.1, 1.06, 0.91, 18);
  // Two low flower beds leave the steps in the middle free.
  for (const side of [-1, 1])
    for (let i = 0; i < 5; i++) {
      const u = side * (1.99 + i * 0.81);
      solid(13.74 + u * 0.67, -13.72 + u * 0.743, 1, 1, 0.51);
    }
  for (const [x, z, w, d, h] of streetProps) solid(x, z, w, d, h);
  const goals = explore
    ? []
    : [
        { x: -0.22, z: 376, title: 'Qua nhịp cầu đầu tiên' },
        { x: 0.05, z: 248.88, title: 'Tới giữa cầu' },
        {
          x: 0.26,
          z: 155,
          title: 'Lấy tiếp tế bên xe máy',
          action: 'Lấy tiếp tế',
          effect: 'search',
          line: 'alarm',
        },
        { x: -0.13, z: 24.6, title: 'Vượt qua đầu cầu phía Nam' },
        { x: 4.05, z: -1.5, title: 'Đến ngã tư Lê Lợi – Hùng Vương', action: 'Hoàn thành', effect: 'finish' },
      ];
  const threats = explore
    ? []
    : [
        [0.19, 432],
        [-1.32, 419],
        [1.47, 392, 'runner'],
        [-1.7, 361],
        [1.31, 345],
        [-1.2, 325, 'runner'],
        [0.37, 305],
        [-1.3, 280, 'grab'],
        [0.28, 264],
        [-1.59, 236],
        [0.56, 205, 'runner'],
        [0.21, 179],
        [-0.75, 141],
        [0.94, 128, 'runner'],
        [-1.35, 106],
        [0.42, 90],
        [-0.63, 64, 'runner'],
        [1.7, 46],
        [-5.3, 22],
        [-13.2, 6, 'runner'],
        [11.1, 4],
        [-1, -14],
        [1, -27, 'runner'],
      ].map(([x, z, type = 'walker']) => ({ x, z, type }));
  const vents = [];
  for (let z = 54; z < 455; z += 14)
    vents.push({ x: center(z) + 1.45 * (z === 96 || z === 320 ? -1 : vents.length % 2 ? 1 : -1), z });
  for (const [x, z] of [
    [-23, 15.4],
    [19, 22],
    [-4, -25],
    [32, 1],
    [-29, -6],
  ])
    vents.push({ x, z });
  const loot = explore
    ? []
    : [
        [-1.45, 365, 'ammo'],
        [1.36, 304, 'med'],
        [-1.77, 235, 'ammo'],
        [1.35, 174, 'med'],
        [0.53, 57, 'ammo'],
      ].map(([x, z, type = 'walker']) => ({ x, z, type }));
  return {
    id: 0,
    route: streets.bridge,
    floors,
    solids,
    threats,
    vents,
    loot,
    goals,
    triggers: explore
      ? []
      : [
          { x: 0, z: 251, r: 6, line: 'behind', ambush: 4 },
          { x: -0.5, z: 34, r: 7, line: 'sirens', ambush: 5 },
        ],
    start: explore ? views[2] : views[0],
    rain: 0,
    dry: true,
    intro: false,
  };
}

// The short mission shares the same pavement, vehicle positions and collisions
// as the long crossing. The supply case is an objective, not loose loot.
function lastSpan() {
  const level = layout(false);
  level.start = { x: -0.46, z: 101, yaw: 0.005, pitch: 0.027 };
  level.threats = [
    { x: -1.55, z: 82, type: 'walker' },
    { x: 0.62, z: 65, type: 'runner' },
    { x: -1.49, z: 60, type: 'crawl' },
    { x: -9.6, z: 13.5, type: 'scream' },
    { x: 12.7, z: 6.25, type: 'spit' },
    { x: -2.7, z: -12.7, type: 'runner' },
  ];
  level.vents = level.vents.filter((v) => v.z < 120);
  level.vents.push(
    { x: -10.45, z: 19.45 },
    { x: 11.4, z: 19.55 },
    { x: 22, z: -3.2 },
    { x: 3.2, z: -21.6 },
    { x: -7.3, z: 4.4 },
  );
  level.triggers = [];
  level.loot = [
    { x: -1.47, z: 54.1, type: 'med' },
    { x: 6.06, z: 14.7, type: 'ammo' },
    { x: 11.1, z: -6.9, type: 'med' },
  ];
  level.goals = [
    { x: -0.19, z: 48.5, title: 'Qua nhịp cầu cuối' },
    {
      x: 1.47,
      z: 30.86,
      title: 'Lấy tiếp tế cạnh xe đỏ',
      action: 'Lấy tiếp tế',
      effect: 'search',
      line: 'alarm',
    },
    { x: 3.14, z: 10.5, title: 'Băng qua đường Lê Lợi', effect: 'alarm', line: 'sirens' },
    { x: 13.47, z: -13.44, title: 'Tới cửa khách sạn Morin', action: 'Gọi cửa', effect: 'door' },
    { x: 15.29, z: -15.12, title: 'Vào khách sạn Morin', action: 'Vào Morin', effect: 'finish' },
  ];
  level.supply = { ...level.goals[1], type: 'ammo' };
  level.cases = [...level.loot, level.supply];
  return level;
}

function traceRay(game, yaw, pitch, maxRange = 64) {
  const p = game.player;
  const dx = Math.sin(yaw);
  const dz = -Math.cos(yaw);
  let best = null;
  let nearest = maxRange;
  for (const e of game.enemies) {
    if (e.hp <= 0) continue;
    const x = e.x - p.x;
    const z = e.z - p.z;
    const depth = x * dx + z * dz;
    if (depth <= 0 || depth >= nearest) continue;
    const height = heightScale(e.type);
    const width = height > 1 ? height * 1.3 : 1;
    const side = Math.abs(x * dz - z * dx) / width;
    const y = game.eyeHeight + Math.tan(pitch) * depth;
    const h = y / height;
    const tolerance = Math.min(0.16, depth * (game.aiming ? 0.003 : 0.007));
    if (h < -0.02 || h > 1.92 + tolerance * 0.45 || side > 0.51 + tolerance) continue;
    let zone;
    if (h >= 1.61) {
      if (side > 0.18 + tolerance * 0.44) continue;
      zone = 'head';
    } else if (h < 0.92) {
      if (side > 0.31 + tolerance) continue;
      zone = 'leg';
    } else {
      zone = side > 0.245 + tolerance * 0.46 ? 'arm' : 'body';
    }
    if (!game.nav.visible(p, e, game.eyeHeight, y)) continue;
    nearest = depth;
    best = { e, zone, x: p.x + dx * depth, z: p.z + dz * depth, y, dist: depth };
  }
  return best;
}

function traceCanister(game, yaw, pitch, maxRange = 64) {
  const list = game.canisters;
  if (!list?.length) return null;
  const p = game.player;
  const dx = Math.sin(yaw);
  const dz = -Math.cos(yaw);
  let best = null;
  let nearest = maxRange;
  for (const c of list) {
    if (c.exploded) continue;
    const x = c.x - p.x;
    const z = c.z - p.z;
    const depth = x * dx + z * dz;
    if (depth <= 0.15 || depth >= nearest) continue;
    const side = Math.abs(x * dz - z * dx);
    if (side > 0.48) continue;
    const y = game.eyeHeight + Math.tan(pitch) * depth;
    const baseY = c.y ?? 0;
    if (y < baseY - 0.12 || y > baseY + 1.18) continue;
    if (!game.nav.visible(p, c, game.eyeHeight, Math.max(baseY + 0.2, Math.min(baseY + 0.95, y)))) continue;
    nearest = depth;
    best = { canister: c, dist: depth, x: p.x + dx * depth, y, z: p.z + dz * depth };
  }
  return best;
}

function traceAlarm(game, yaw, pitch, maxRange = 64) {
  const list = game.alarms;
  if (!list?.length) return null;
  const p = game.player;
  const dx = Math.sin(yaw);
  const dz = -Math.cos(yaw);
  let best = null;
  let nearest = maxRange;
  for (const a of list) {
    if (a.triggered) continue;
    const c = Math.cos(a.yaw || 0);
    const s = Math.sin(a.yaw || 0);
    const rx = p.x - a.x;
    const rz = p.z - a.z;
    const ox = c * rx - s * rz;
    const oz = s * rx + c * rz;
    const ldx = c * dx - s * dz;
    const ldz = s * dx + c * dz;
    const halfW = (a.w || 1.82) * 0.5 + 0.04;
    const halfD = (a.d || 4.31) * 0.5 + 0.04;
    let tNear = 0;
    let tFar = nearest;
    for (const [o, d, half] of [
      [ox, ldx, halfW],
      [oz, ldz, halfD],
    ]) {
      if (Math.abs(d) < 1e-6) {
        if (Math.abs(o) > half) {
          tNear = 1;
          tFar = 0;
          break;
        }
      } else {
        const t1 = (-half - o) / d;
        const t2 = (half - o) / d;
        tNear = Math.max(tNear, Math.min(t1, t2));
        tFar = Math.min(tFar, Math.max(t1, t2));
      }
    }
    if (tNear > tFar || tFar <= 0.15) continue;
    const tHit = Math.max(0.15, tNear);
    if (tHit >= nearest) continue;
    const y = game.eyeHeight + Math.tan(pitch) * tHit;
    if (y < -0.05 || y > (a.h || 1.47) + 0.05) continue;
    const tCheck = Math.max(0.1, tHit - 0.35);
    const checkPt = { x: p.x + dx * tCheck, z: p.z + dz * tCheck };
    if (!game.nav.visible(p, checkPt, game.eyeHeight, Math.max(0.2, Math.min(1.4, y)))) continue;
    nearest = tHit;
    best = { alarm: a, dist: tHit, x: p.x + dx * tHit, y, z: p.z + dz * tHit };
  }
  return best;
}

function cloneLoadout(loadout) {
  if (!loadout) return null;
  return {
    active: loadout.active,
    order: [...loadout.order],
    slots: Object.fromEntries(Object.entries(loadout.slots).map(([k, v]) => [k, { ...v }])),
  };
}

export class Crossing extends Campaign {
  constructor(explore, emit, random = Math.random, shortRoute = false) {
    const morinRun = shortRoute && !explore;
    super(
      fresh(),
      emit,
      random,
      false,
      morinRun ? (id) => (id === 1 ? interior() : lastSpan()) : () => layout(explore),
    );
    this.morinRun = morinRun;
    this.doorTime = 0;
    this.pitch = this.level.start.pitch;
    this.explore = explore;
    if(!explore) prepare(this);
  }
  get ammo() {
    return this.loadout ? activeWeapon(this.loadout).state.mag : (this._ammo ?? 30);
  }
  set ammo(v) {
    if (this.loadout) activeWeapon(this.loadout).state.mag = v;
    else this._ammo = v;
  }
  get reserve() {
    return this.loadout ? activeWeapon(this.loadout).state.reserve : (this._reserve ?? 150);
  }
  set reserve(v) {
    if (this.loadout) {
      const { spec, state } = activeWeapon(this.loadout);
      if (!spec.infinite && Number.isFinite(v)) state.reserve = Math.max(0, Math.min(v, spec.reserveMax));
    } else {
      this._reserve = v;
    }
  }
  get reloadTime() {
    return this.loadout ? activeWeapon(this.loadout).state.reloadTime : (this._reloadTime ?? 0);
  }
  set reloadTime(v) {
    if (this.loadout) activeWeapon(this.loadout).state.reloadTime = v;
    else this._reloadTime = v;
  }
  get magSize() {
    return this.loadout ? activeWeapon(this.loadout).spec.magSize : 36;
  }
  get alarms() {
    return this.level?.alarms || [];
  }
  get activeAlarms() {
    return this.alarms.filter((a) => a.triggered && a.timer > 0);
  }
  get alarmFlash() {
    let peak = 0;
    for (const a of this.alarms) if (a.triggered && a.timer > 0 && a.flash > peak) peak = a.flash;
    return peak;
  }
  get canisters() {
    return this.level?.canisters || [];
  }
  enter(id) {
    super.enter(id);
    if (this._pendingLoadout) {
      this.loadout = this._pendingLoadout;
      this._pendingLoadout = null;
    } else {
      this.loadout = createLoadout('m4a1');
    }
    this.director ??= createDirector({}, this.random);
    this.director.reset(this.random);
    this.directorPhase = this.director.phase;
    this.intensity = 0;
    this.hitstop = 0;
    this.shake = 0;
    this.shakeX = 0;
    this.shakeY = 0;
    this.tracers = [];
    this.blasts = [];
    this.hitConfirm = null;
    this._prevFireHeld = false;
    this._fireHeld = false;
    this._moving = false;
  }
  selectWeapon(slot) {
    if (!this.loadout || this.explore || this.mode !== 'play' || this.player.hp <= 0) return null;
    const res = selectSlot(this.loadout, slot);
    if (res.changed) {
      this.emit('weapon', res.weapon);
      this.emit('sound', 'tick');
    }
    return res;
  }
  cycleWeapon(delta = 1) {
    if (!this.loadout || this.explore || this.mode !== 'play' || this.player.hp <= 0) return null;
    const res = cycleSlot(this.loadout, delta);
    if (res.changed) {
      this.emit('weapon', res.weapon);
      this.emit('sound', 'tick');
    }
    return res;
  }
  tickReload(dt) {
    tickWeapon(this.loadout, dt);
  }
  grantSearchSupplies() {
    // Both routes grant the same bundle, independent of the selected slot.
    refillAmmo(this.loadout, { slot: 'm4a1', amount: 72 });
    refillAmmo(this.loadout, { slot: 'm870', amount: 16 });
  }
  reload() {
    if (!this.loadout) return super.reload();
    if (this.mode !== 'play' || this.player.hp <= 0) return null;
    const res = startReload(this.loadout);
    if (res.started) this.emit('sound', 'reload');
    return res;
  }
  detonateCanister(canister) {
    return detonateCanister(this, canister);
  }
  triggerAlarm(alarm, reason = 'manual') {
    return triggerAlarm(this, alarm, reason);
  }
  addShake(amount) {
    this.shake = Math.min(1, (this.shake || 0) + Math.max(0, amount));
  }
  addHitstop(duration) {
    this.hitstop = Math.max(this.hitstop || 0, duration);
  }
  addTracer(x1, y1, z1, x2, y2, z2, color = 0xffe4a8, crit = false) {
    this.tracers.push({ x1, y1, z1, x2, y2, z2, age: 0, life: 0.11, color, crit });
    if (this.tracers.length > 24) this.tracers.shift();
  }
  canCollect(item) {
    if (item.used) return false;
    return item.type === 'ammo' ? !reservesFull(this) : item.type !== 'med' || this.kits < 4;
  }
  get action(){
    return super.action || nearby(this);
  }
  use(){
    const a=this.action;
    if(a?.stash)return search(this,a.stash);
    if (a?.item?.type === 'ammo' && this.loadout) {
      const total = refillAmmo(this.loadout, { slot: 'm4a1', amount: 60 }).added
        + refillAmmo(this.loadout, { slot: 'm870', amount: 12 }).added;
      if (!total) return this.emit('tip', 'Đạn đã đầy');
      a.item.used = true;
      this.emit('tip', '+' + total + ' đạn dự trữ');
      if (!this.ammo) this.reload();
      this.emit('sound', 'item');
      return;
    }
    super.use();
  }

  jump() {
    const p = this.player;
    if (this.explore || this.mode !== 'play' || p.pin || p.hp <= 0 || p.jumpTime > 0) return;
    p.jumpTime = 0.62;
  }
  get lift() {
    const t = Math.min(0.54, 0.62 - (this.player.jumpTime || 0));
    return 4.9 * t * (0.54 - t);
  }
  get eyeHeight() {
    return super.eyeHeight + this.lift;
  }
  update(dt, input) {
    if (this.mode === 'play') {
      this.hitstop = Math.max(0, (this.hitstop || 0) - dt);
      this.shake = Math.max(0, (this.shake || 0) - dt * 2.8);
      const amp = this.shake * this.shake * 0.045;
      this.shakeX = amp * Math.sin(this.time * 47);
      this.shakeY = amp * Math.cos(this.time * 53);
      for (const tr of this.tracers) tr.age += dt;
      while (this.tracers.length && this.tracers[0].age >= this.tracers[0].life) this.tracers.shift();
      if (this.hitConfirm) {
        this.hitConfirm.age += dt;
        if (this.hitConfirm.age >= this.hitConfirm.life) this.hitConfirm = null;
      }
      if (this.player.jumpTime > 0)
        this.player.jumpTime = Math.max(0, this.player.jumpTime - dt);
      const firePressed = !!input?.fire;
      this._fireHeld = firePressed && this._prevFireHeld;
      this._prevFireHeld = firePressed;
      this._moving = Math.hypot(input?.side || 0, input?.forward || 0) > 0.1;
    }
    try {
      super.update(dt, input);
    } finally {
      this._fireHeld = false;
      this._moving = false;
    }
    updateWorldEvents(this, dt);
  }
  fire() {
    if (this.explore || this.mode !== 'play') return;
    const p = this.player;
    const moving = !!this._moving || Math.hypot(p.vx || 0, p.vz || 0) > 0.35;
    const held = !!this._fireHeld;
    const shot = consumeShot(this.loadout, {
      aiming: !!this.aiming,
      moving,
      held,
      alive: p.hp > 0,
      pinned: p.pin > 0,
      autoReload: true,
      rng: this.random,
    });
    if (!shot.fired) {
      if (shot.autoReloaded) this.emit('sound', 'reload');
      else if (shot.reason === 'empty') {
        const { spec, state } = activeWeapon(this.loadout);
        if (!spec.infinite && state.reserve <= 0 && !state.mag) this.push();
      }
      return;
    }

    p.cool = 0;
    p.flash = shot.muzzle?.flashDuration ?? 0.098;
    this.alert = 3.5;
    this.emit('sound', 'shot');
    if (shot.autoReloaded) this.emit('sound', 'reload');

    const baseYaw = p.yaw;
    const basePitch = this.pitch + p.kick;
    const y1 = this.eyeHeight - 0.08;
    const x1 = p.x + Math.cos(baseYaw) * 0.14;
    const z1 = p.z + Math.sin(baseYaw) * 0.14;

    const enemyHits = new Map();
    const canistersToBlow = new Set();
    const alarmsToRing = new Set();

    for (const pellet of shot.pellets) {
      const yaw = baseYaw + pellet.yaw;
      const pitch = basePitch + pellet.pitch;
      const dx = Math.sin(yaw);
      const dz = -Math.cos(yaw);

      const eHit = traceRay(this, yaw, pitch, shot.range);
      const cHit = traceCanister(this, yaw, pitch, shot.range);
      const aHit = traceAlarm(this, yaw, pitch, shot.range);

      let endDist = shot.range;
      let hitPoint = null;
      let isCrit = false;

      if (cHit && (!eHit || cHit.dist <= eHit.dist) && (!aHit || cHit.dist <= aHit.dist)) {
        endDist = cHit.dist;
        hitPoint = cHit;
        canistersToBlow.add(cHit.canister);
      } else if (aHit && (!eHit || aHit.dist <= eHit.dist)) {
        endDist = aHit.dist;
        hitPoint = aHit;
        alarmsToRing.add(aHit.alarm);
      } else if (eHit) {
        endDist = eHit.dist;
        hitPoint = eHit;
        isCrit = eHit.zone === 'head';
        const dmg = weaponDamageAt(shot.weapon, eHit.dist, eHit.zone);
        let entry = enemyHits.get(eHit.e);
        if (!entry) {
          entry = { enemy: eHit.e, damage: 0, pellets: 0, impact: eHit };
          enemyHits.set(eHit.e, entry);
        }
        entry.damage += dmg;
        entry.pellets += 1;
        if (eHit.zone === 'head' && entry.impact.zone !== 'head') {
          entry.impact = eHit;
        }
      }

      const x2 = hitPoint ? hitPoint.x : p.x + dx * endDist;
      const y2 = hitPoint ? hitPoint.y : y1 + Math.tan(pitch) * endDist;
      const z2 = hitPoint ? hitPoint.z : p.z + dz * endDist;
      this.addTracer(
        x1,
        y1,
        z1,
        x2,
        y2,
        z2,
        isCrit ? 0xffd27a : shot.tracer?.color ?? 0xffe4a8,
        isCrit,
      );
    }

    let anyHit = false;
    let anyCrit = false;
    for (const { enemy, damage, pellets, impact } of enemyHits.values()) {
      if (damage <= 0) continue;
      anyHit = true;
      if (impact.zone === 'head') anyCrit = true;
      this.damage(enemy, damage, impact);
      if (enemy.hp > 0) {
        const heavy = enemy.type === 'boss' || enemy.type === 'brute';
        const staggerScale = heavy ? 0.5 : 1;
        enemy.stagger = Math.max(enemy.stagger || 0, shot.stagger * Math.min(2.2, 0.7 + pellets * 0.25) * staggerScale);
        if (shot.knockback > 0.18) {
          const d = Math.max(0.25, Math.hypot(enemy.x - p.x, enemy.z - p.z));
          const pushDist = shot.knockback * Math.min(2.4, 0.6 + pellets * 0.28) * (heavy ? 0.35 : 1);
          this.nav.slide(enemy, ((enemy.x - p.x) / d) * pushDist, ((enemy.z - p.z) / d) * pushDist);
          interruptSpecial(this, enemy, 'shotgun');
        }
      }
    }
    if (anyHit) {
      this.hit = 0.114;
      this.critical = anyCrit;
    }

    for (const canister of canistersToBlow) detonateCanister(this, canister);
    for (const alarm of alarmsToRing) triggerAlarm(this, alarm, 'shot');

    p.kick = Math.min(shot.recoil.maxKick, p.kick + shot.recoil.pitch);
    p.yaw += shot.recoil.yaw;
    this.addShake(shot.recoil.screenKick * 2.2);
    const spec = activeWeapon(this.loadout).spec;
    this.director?.recordShot?.(shot.mag, spec.magSize, shot.reserve);
  }
  push() {
    const p = this.player;
    if (p.hp > 0 && !(p.pushTime > 0)) {
      let interrupted = false;
      for (const e of this.enemies) {
        if (e.hp > 0 && e.move && Math.hypot(e.x - p.x, e.z - p.z) < 2.55 && this.nav.clear(p, e)) {
          if (interruptSpecial(this, e, 'shove')) interrupted = true;
        }
      }
      if (interrupted) {
        this.addHitstop(0.032);
        this.addShake(0.22);
      }
    }
    super.push();
  }
  hurt(a, n) {
    const before = a.hp;
    super.hurt(a, n);
    if (a === this.player && a.hp < before) {
      const loss = before - a.hp;
      this.director?.recordDamage?.(loss);
      this.addShake(Math.min(0.45, 0.14 + loss * 0.014));
    }
  }
  enterHotel() {
    this.street = this.level;
    this.arrival = {
      hp: this.player.hp,
      ammo: this.ammo,
      reserve: this.reserve,
      kits: this.kits,
      kills: this.kills,
      time: this.time,
      loadout: cloneLoadout(this.loadout),
    };
    const { hp, reserve, kits, loadout } = this.arrival;
    this._pendingLoadout = cloneLoadout(loadout);
    this.enter(1);
    prepare(this);
    Object.assign(this, { reserve, kits });
    this.player.hp = hp;
    if (!this.ammo && this.reserve) this.reload();
    this.emit('sound', 'gate');
  }
  damage(enemy, amount, impact) {
    const alive=enemy.hp>0;
    super.damage(enemy, amount, impact);
    this.hitConfirm = {
      age: 0,
      life: 0.24,
      critical: impact?.zone === 'head',
      kill: alive && !enemy.hp,
      zone: impact?.zone || 'body',
      damage: amount,
    };
    if(alive && !enemy.hp){
      const x=enemy.x-this.player.x,z=enemy.z-this.player.z;
      const f=(enemy.type==='brute'?1.35:3.1)/Math.max(.01,Math.hypot(x,z));
      enemy.drift={x:x*f,z:z*f};
      this.director?.recordKill?.(enemy.type !== 'walker');
      this.addHitstop(impact?.zone === 'head' ? 0.038 : 0.022);
      this.addShake(impact?.zone === 'head' ? 0.16 : 0.1);
    } else if (impact?.zone === 'head') {
      this.addHitstop(0.026);
      this.addShake(0.11);
    }
    if (!impact || !enemy.hp) return;
    enemy.twist = 0;
    const p = this.player;
    if (impact.zone === 'leg') {
      enemy.stun = Math.max(enemy.stun, 0.32);
      enemy.buckle = 0.42;
    } else if (impact.zone === 'body' || impact.zone === 'arm') {
      const side = (impact.x - enemy.x) * Math.cos(p.yaw) + (impact.z - enemy.z) * Math.sin(p.yaw);
      enemy.twist = Math.max(-1, Math.min(1, side * 4));
      this.nav.slide(enemy, 0.13 * Math.sin(p.yaw), -0.13 * Math.cos(p.yaw));
    }
  }
  spawn(pos,type,awake=true) {
    const e=super.spawn(pos,type,awake);
    if(e && type!=="walker") e.skill=0.45+this.random()*0.65;
    return e;
  }
  infected(e, dt) {
    if(!e.hp && e.drift && e.dead>1.32){
      this.nav.slide(e,e.drift.x*dt,e.drift.z*dt);
      e.drift.x*=Math.exp(-6*dt);e.drift.z*=Math.exp(-6*dt);
    }
    if(e.ambush && e.hp){
      if(!e.awake && this.alert<=0 && Math.hypot(e.x-this.player.x,e.z-this.player.z)>6)return;
      e.ambush=false;e.awake=true;
      this.emit('warning',e);
      e.stun=.45;
    }
    if(e.hp && flank(this,e,dt))return;
    if (e.lurking && e.hp) {
      const d=Math.hypot(this.player.x-e.x,this.player.z-e.z);
      if(e.hp===e.max && (d>3.8 || !this.nav.clear(e,this.player))) return;
      e.lurking=false;
      e.awake=true;
      e.cool=.85;
      e.skill=.4;
      this.emit('warning',e);
      this.emit('sound','moan');
    }
    if (e.buckle) e.buckle = Math.max(0, e.buckle - dt);
    if (e.slam) e.slam = Math.max(0, e.slam - dt);
    if (this.explore || !e.hp || e.type === 'walker' || e.type === 'boss') return super.infected(e, dt);
    if (special(this,e,dt)) return;
    // Keep normal navigation and attacks but suppress legacy instant abilities.
    const skill=e.skill;
    e.skill=99;
    super.infected(e,dt);
    e.skill=skill-(e.awake?dt:0);
  }
  get waiting() {
    return this.doorTime > 0 || super.waiting;
  }
  get target() {
    if (this.doorTime > 0 && !this.player.pin) return 'Chờ mở cửa · ' + Math.ceil(this.doorTime) + ' s';
    return super.target;
  }
  advance() {
    const effect = this.goal.effect;
    if (this.morinRun && !this.level.hotel && effect === 'finish') return this.enterHotel();
    super.advance();
    if (effect === 'drawer') {
      const m4 = this.loadout ? refillAmmo(this.loadout, { slot: 'm4a1', amount: 30 }).added : 0;
      const sg = this.loadout ? refillAmmo(this.loadout, { slot: 'm870', amount: 8 }).added : 0;
      const found = m4 + sg;
      if (!this.ammo) this.reload();
      this.emit('tip', (found ? '+' + found + ' đạn' : 'Đã đầy đạn') + ' • Rẽ phải vào phòng ăn lấy thêm');
    }
    if (effect === 'unlock') {
      this.level.gate.since = this.elapsed;
      this.open();
    }
    if (effect==='alarm') {
      this.level.alarm=this.elapsed+.08;
      this.level.beeps=3;
      for(const e of this.enemies) if(Math.hypot(e.x-this.player.x,e.z-this.player.z)<24)e.awake=true;
    }
    if (!this.morinRun) return;
    if (effect === 'search') {
      this.level.supply.used = true;
      this.emit('sound', 'horn');
    }
    if (effect === 'door') {
      this.doorTime = 12;
      this.emit('sound', 'tick');
      this.emit('line', 'behind');
      this.horde(5, 'brute');
    }
  }
  get area() {
    if (this.level.hotel) return super.area;
    if (this.morinRun && this.player.z < -7 && this.player.x > 7) return 'Khách sạn Morin';
    const { x, z } = this.player;
    if (z <= 21 && z >= -15 && Math.abs(x) < 12) return 'Lê Lợi • Hùng Vương';
    if (z < 22 && z > -15 && Math.abs(z - x * slope) < 9) return 'Đường Lê Lợi';
    if (z > 21 && z < south && Math.abs(x) < 5.25) return 'Đầu cầu phía Nam';
    return super.area;
  }
  horde(size, type) {
    if(this.player.hp<34) {
      size=Math.ceil(size/2);
      type='walker';
    }
    super.horde(size,type);
    this.director?.onHorde?.(size);
  }
  direct(dt) {
    weather(this);
    const pacing = this.director?.update(this, dt);
    if (pacing) {
      this.directorPhase = pacing.phase;
      this.intensity = pacing.intensity;
    }
    if (!this.explore && !this.level.hotel) {
      let pressure = 0;
      for (const e of this.enemies) {
        if (!e.hp || !e.awake) continue;
        const dx = e.x - this.player.x, dz = e.z - this.player.z;
        if (dx * dx + dz * dz < 81 && ++pressure === 4) break;
      }
      if (pressure>=4 || this.player.hurt>0) this.level.relief=this.elapsed+4;
      if (this.elapsed<this.level.relief || pacing?.phase === PHASES.RELAX) {
        this.sleep=Math.max(this.sleep,0.45);
        this.nextScare=Math.max(this.nextScare,9);
      }
    }
    if (this.level.hotel) return hotelEvents(this);
    if (this.explore) return;
    if (this.doorTime > 0) {
      if (this.doorTime > 1 && this.doorTime - dt <= 1) this.emit('sound', 'gate');
      this.doorTime = Math.max(0, this.doorTime - dt);
      if (!this.doorTime) {
        this.emit('sound', 'tick');
        this.emit('tip', 'Cửa đã mở');
      }
    }
    if (pacing?.triggerHorde && !this.waiting && this.enemies.filter((e) => e.hp && e.awake).length < 6) {
      this.nextScare = 0;
    }
    if (pacing?.allowSpecial && this.wave > 0 && !this.special && this.elapsed > 14) {
      this.special = this.director.pickSpecial(this, this.random);
    }
    super.direct(dt);
  }
  visit(index) {
    if (!this.explore || !views[index]) return;
    const { x, z, yaw, pitch } = views[index];
    Object.assign(this.player, { x, z, yaw, vx: 0, vz: 0, pace: 0 });
    this.pitch = pitch;
  }
}
