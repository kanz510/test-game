import { refillAmmo, WEAPONS, WEAPON_ORDER } from './weapons.js?day=30';
import { heightScale } from '../1997/campaign.js?morning=32';
import { interruptSpecial } from './skills.js?day=32';

const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);

const ALARM_CARS = [
  ['alarm-north', -1.51, 409, Math.PI - 0.051],
  ['alarm-mid-north', 1.36, 321, -0.055],
  ['alarm-mid-south', -1.76, 198, Math.PI + 0.036],
  ['alarm-south-bridge', -2.02, 71, Math.PI - 0.072],
  ['alarm-leloi-west', -5.4, 6.1, 2.86],
  ['alarm-leloi-far-west', -19.7, -4.34, Math.PI / 2 - 0.11],
  ['alarm-leloi-east', 34.6, 5.68, Math.PI / 2 - 0.07],
];

const BRIDGE_CANISTERS = [
  ['can-bridge-north', 'canister', 1.85, 396, 5.5, 220],
  ['ext-bridge-mid', 'extinguisher', -1.95, 274, 4.8, 175],
  ['can-bridge-supply', 'canister', 1.95, 162, 5.5, 220],
  ['can-bridge-south', 'canister', 1.9, 68, 5.5, 220],
  ['ext-leloi', 'extinguisher', -7.2, 10.5, 4.8, 175],
  ['can-morin-gate', 'canister', 8.8, -8.5, 5.5, 220],
];

export function prepare(g) {
  const l = g.level;
  l.stashes = l.hotel
    ? [
        { x: 5.8, z: 30.14, y: 0.84, label: 'Lục vali' },
        { x: -8.87, z: 26.1, y: 1.28, label: 'Phá kính · Gây ồn', glass: true },
      ]
    : [{ x: -1.84, z: 73.74, y: 1, label: 'Lục xe' }];
  if (!l.hotel) {
    const minZ = -50;
    const maxZ = g.morinRun ? 115 : 460;
    l.alarms = ALARM_CARS.filter(([, , z]) => z >= minZ && z <= maxZ).map(([id, x, z, yaw]) => ({
      id,
      x,
      y: 0.78,
      z,
      yaw,
      w: 1.82,
      d: 4.31,
      h: 1.47,
      radius: 2.35,
      triggered: false,
      timer: 0,
      duration: 11.5,
      flash: 0,
      beepAt: 0,
    }));
    l.canisters = BRIDGE_CANISTERS.filter(([, , , z]) => z >= minZ && z <= maxZ).map(
      ([id, kind, x, z, radius, damage]) => ({
        id,
        kind,
        x,
        y: 0,
        z,
        radius,
        damage,
        exploded: false,
      }),
    );
  } else {
    l.alarms = [];
    l.canisters = (l.canisters || []).map((c) => ({ ...c, exploded: false }));
  }
  if (!l.hotel && g.morinRun) {
    const roll = g.random();
    if (roll < 0.3) {
      g.enemies = g.enemies.filter((e) => e.z < 46);
      l.silent = true;
    } else if (roll < 0.7) {
      const e = g.enemies.find((e) => e.type === 'runner');
      if (e && g.nav.free(-1.68, 68.2)) Object.assign(e, { x: -1.68, z: 68.2, ambush: true });
    }
  }
  if (l.hotel) {
    l.earlyCut = g.random() < 0.32;
    l.gardenSide = g.random() < 0.5 ? -1 : 1;
  }
}

export function triggerAlarm(g, alarm, reason = 'shot') {
  if (!alarm || alarm.triggered || g.explore) return false;
  alarm.triggered = true;
  alarm.timer = alarm.duration || 11.5;
  alarm.flash = 1;
  alarm.beepAt = 0.97;
  g.alert = Math.max(g.alert || 0, 8);
  for (const e of g.enemies) {
    if (e.hp > 0 && distance(e, alarm) < 32) {
      e.awake = true;
      e.ambush = false;
    }
  }
  const weak = g.player.hp < 34;
  const pick = g.director?.pickSpecial?.(g, g.random) || 'runner';
  g.horde(weak ? 3 : 6, pick);
  g.emit('warning', { x: alarm.x, z: alarm.z });
  g.emit('sound', 'carAlarm');
  g.emit('tip', 'Báo động xe! Xác sống đang kéo tới!');
  g.emit('carAlarmEvent', { id: alarm.id, x: alarm.x, z: alarm.z, reason });
  g.addShake?.(0.18);
  return true;
}

export function detonateCanister(g, canister) {
  if (!canister || canister.exploded || g.explore) return false;
  canister.exploded = true;
  const maxLife = canister.kind === 'canister' ? 0.62 : 0.48;
  const blast = {
    kind: canister.kind,
    x: canister.x,
    y: canister.y ?? 0.45,
    z: canister.z,
    radius: canister.radius,
    life: maxLife,
    maxLife,
  };
  g.blasts ??= [];
  g.blasts.push(blast);

  const r = canister.radius;
  for (const e of g.enemies) {
    if (e.hp <= 0) continue;
    const d = distance(e, canister);
    if (d > r) continue;
    const falloff = 1 - 0.65 * (d / r);
    const dmg = Math.max(25, Math.round(canister.damage * falloff));
    g.damage(e, dmg, {
      x: e.x,
      y: heightScale(e.type),
      z: e.z,
      zone: 'body',
    });
    if (e.hp > 0) {
      interruptSpecial(g, e, 'blast');
      e.stagger = Math.max(e.stagger || 0, canister.kind === 'canister' ? 0.85 : 1.15);
      e.stun = Math.max(e.stun || 0, canister.kind === 'extinguisher' ? 1.45 : 0.75);
      const nx = (e.x - canister.x) / Math.max(0.15, d);
      const nz = (e.z - canister.z) / Math.max(0.15, d);
      for (let s = 0; s < 4; s++) g.nav.slide(e, nx * 0.25 * falloff, nz * 0.25 * falloff);
    }
  }

  for (const e of g.enemies) {
    if (e.hp > 0 && distance(e, canister) < 26) {
      e.awake = true;
      e.ambush = false;
    }
  }

  const p = g.player;
  const dp = distance(p, canister);
  const selfRadius = r * 0.72;
  if (dp < selfRadius) {
    const falloff = 1 - dp / selfRadius;
    const selfDmg = Math.max(4, Math.round((canister.kind === 'canister' ? 18 : 8) * falloff));
    g.hurt(p, selfDmg);
    const nx = (p.x - canister.x) / Math.max(0.2, dp);
    const nz = (p.z - canister.z) / Math.max(0.2, dp);
    g.nav.slide(p, nx * 0.45 * falloff, nz * 0.45 * falloff);
    p.vx = (p.vx || 0) + nx * 3.2 * falloff;
    p.vz = (p.vz || 0) + nz * 3.2 * falloff;
  }

  for (const other of g.canisters) {
    if (!other.exploded && distance(other, canister) <= r * 0.78) {
      detonateCanister(g, other);
    }
  }
  for (const alarm of g.alarms) {
    if (!alarm.triggered && distance(alarm, canister) <= r + 1.5) {
      triggerAlarm(g, alarm, 'blast');
    }
  }

  g.alert = Math.max(g.alert || 0, 6);
  g.addHitstop?.(canister.kind === 'canister' ? 0.055 : 0.036);
  g.addShake?.(canister.kind === 'canister' ? 0.62 : 0.4);
  g.emit('sound', 'blow');
  g.emit('sound', 'rumble');
  g.emit('blast', blast);
  return true;
}

export function updateWorldEvents(g, dt) {
  if (g.mode !== 'play' || g.explore) return;
  const p = g.player;
  const alarms = g.alarms || [];
  for (const alarm of alarms) {
    if (!alarm.triggered) {
      const dx = p.x - alarm.x;
      const dz = p.z - alarm.z;
      const c = Math.cos(alarm.yaw || 0);
      const s = Math.sin(alarm.yaw || 0);
      const lx = c * dx - s * dz;
      const lz = s * dx + c * dz;
      const halfW = (alarm.w || 1.82) * 0.5;
      const halfD = (alarm.d || 4.31) * 0.5;
      const jumpingOnto = (p.jumpTime || 0) > 0 && Math.abs(lx) < halfW + 0.85 && Math.abs(lz) < halfD + 0.85;
      const bumped =
        Math.abs(lx) < halfW + 0.68 &&
        Math.abs(lz) < halfD + 0.68 &&
        (p.vx || 0) * -dx + (p.vz || 0) * -dz > 0.25;
      if (jumpingOnto || bumped) {
        triggerAlarm(g, alarm, jumpingOnto ? 'land' : 'bump');
      }
      continue;
    }
    if (alarm.timer > 0) {
      alarm.timer = Math.max(0, alarm.timer - dt);
      const phase = ((alarm.duration || 11.5) - alarm.timer) * 6.4;
      alarm.flash = alarm.timer > 0 ? (Math.sin(phase * Math.PI) > 0 ? 1 : 0.15) : 0;
      alarm.beepAt -= dt;
      if (alarm.beepAt <= 0 && alarm.timer > 0.2) {
        alarm.beepAt = 0.97;
        g.emit('sound', 'carAlarm');
      }
    } else {
      alarm.flash = 0;
    }
  }
  if (g.blasts?.length) {
    for (const b of g.blasts) b.life -= dt;
    g.blasts = g.blasts.filter((b) => b.life > 0);
  }
}

export function nearby(g) {
  if (g.mode !== 'play' || g.explore || g.player.hp <= 0 || g.player.pin) return null;
  const stash = g.level.stashes?.find(
    (s) => !s.used && distance(g.player, s) < 1.72 && g.nav.clear(g.player, s),
  );
  return stash ? { stash, label: stash.label } : null;
}
export function reservesFull(g) {
  return g.loadout
    ? WEAPON_ORDER.every(id => WEAPONS[id].infinite || g.loadout.slots[id].reserve >= WEAPONS[id].reserveMax)
    : g.reserve >= 324;
}
export function search(g, s) {
  if (s.used) return;
  const full = reservesFull(g);
  if (full && g.kits >= 4) return g.emit('tip', 'Túi đã đầy');
  s.used = true;
  s.since = g.elapsed;
  if (g.kits < 4 && (full || s.glass || g.random() < 0.35)) {
    g.kits++;
    g.emit('tip', s.glass ? '+1 túi cứu thương · Có tiếng chân!' : '+1 túi cứu thương');
  } else if (g.loadout) {
    const amount = 16 + Math.floor(g.random() * 20);
    const activeId = g.loadout.active;
    const primaryTarget = activeId === 'm9' ? 'm4a1' : activeId;
    const res = refillAmmo(g.loadout, { slot: primaryTarget, amount });
    const secondary = refillAmmo(g.loadout, {
      slot: primaryTarget === 'm4a1' ? 'm870' : 'm4a1',
      amount: primaryTarget === 'm4a1' ? 6 : 24,
    });
    const n = res.added + secondary.added;
    if (!g.ammo) g.reload();
    g.emit('tip', n ? '+' + n + ' đạn dự trữ' : 'Đạn đã đầy');
  } else {
    const n = Math.min(324 - g.reserve, 16 + Math.floor(g.random() * 20));
    g.reserve += n;
    if (!g.ammo) g.reload();
    g.emit('tip', '+' + n + ' đạn dự trữ');
  }
  g.emit('sound', s.glass ? 'breaking' : 'item');
  const radius = s.glass ? 19 : 9;
  for (const e of g.enemies)
    if (e.hp && distance(e, s) < radius) {
      e.awake = true;
      e.ambush = false;
    }
  if (s.glass) {
    const source = { x: 2, z: 16.5 };
    g.emit('warning', source);
    g.level.pending.push({ ...source, type: g.player.hp < 34 ? 'walker' : 'runner', at: g.elapsed + 1.8 });
  }
}
// Try one lateral approach per encounter. Keep the shared flow field aimed at the player.
export function flank(g, e, dt) {
  if (!e.awake || e.move || e.stun > 0 || e.stagger > 0 || e.limp > 0 || !['runner', 'grab'].includes(e.type))
    return false;
  const p = g.player,
    d = distance(e, p);
  if (d < 3.2 || d > 11) {
    e.flank = null;
    return false;
  }
  if (!e.tried && g.nav.clear(e, p)) {
    e.tried = true;
    const dx = (p.x - e.x) / d,
      dz = (p.z - e.z) / d;
    for (const side of e.id % 2 ? [1, -1] : [-1, 1]) {
      const q = { x: p.x - dx * 2.7 + dz * side * 2.1, z: p.z - dz * 2.7 - dx * side * 2.1 };
      if (g.nav.free(q.x, q.z) && g.nav.clear(e, q, 0.29, 0) && g.nav.clear(q, p, 0.29, 0)) {
        e.flank = q;
        e.until = g.elapsed + 1.12;
        break;
      }
    }
  }
  const q = e.flank;
  if (!q || g.elapsed >= e.until || distance(e, q) < 0.35) {
    e.flank = null;
    return false;
  }
  const angle = Math.atan2(q.x - e.x, e.z - q.z) - e.yaw;
  e.yaw += Math.atan2(Math.sin(angle), Math.cos(angle)) * (1 - Math.exp(-10 * dt));
  g.walkEnemy(e, q, dt, e.speed);
  e.cool -= dt;
  e.skill -= dt;
  e.reveal = Math.max(0, e.reveal - dt);
  e.hit = Math.max(0, e.hit - dt);
  return true;
}
