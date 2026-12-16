const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
export function prepare(g) {
  const l = g.level;
  l.stashes = l.hotel
    ? [
        { x: 5.8, z: 30.14, y: 0.84, label: 'Lục vali' },
        { x: -8.87, z: 26.1, y: 1.28, label: 'Phá kính · Gây ồn', glass: true },
      ]
    : [{ x: -1.84, z: 73.74, y: 1, label: 'Lục xe' }];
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
export function nearby(g) {
  if (g.mode !== 'play' || g.explore || g.player.hp <= 0 || g.player.pin) return null;
  const stash = g.level.stashes?.find(
    (s) => !s.used && distance(g.player, s) < 1.72 && g.nav.clear(g.player, s),
  );
  return stash ? { stash, label: stash.label } : null;
}
export function search(g, s) {
  if (g.reserve >= 324 && g.kits >= 4) return g.emit('tip', 'Túi đã đầy');
  s.used = true;
  s.since = g.elapsed;
  if (g.kits < 4 && (s.glass || g.random() < 0.35 || g.reserve >= 324)) {
    g.kits++;
    g.emit('tip', s.glass ? '+1 túi cứu thương · Có tiếng chân!' : '+1 túi cứu thương');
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
  g.nav.walk(e, q, dt * e.speed);
  e.phase += dt * (4 + 1.68 * e.speed);
  e.cool -= dt;
  e.skill -= dt;
  e.reveal = Math.max(0, e.reveal - dt);
  e.hit = Math.max(0, e.hit - dt);
  return true;
}
