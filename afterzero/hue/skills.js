// Duration of warning, dash speed, active time, recovery between attempts.
export const moves = {
  runner: [0.46, 7.6, 0.55, 5, 'Chạy nước rút · Né ngang'],
  grab: [0.86, 9, 0.68, 8, 'Sắp bị vồ · Né ngang'],
  brute: [1.18, 7, 1.08, 9, 'Khổng lồ lao tới · Né ngang'],
  crawl: [0.48, 5, 0.48, 5, 'Coi chừng dưới chân · Nhảy'],
  scream: [1.45, 0, 0, 20, 'Tiếng thét sắp gọi bầy'],
  spit: [0.82, 0, 0, 8, 'Dịch độc · Rời vị trí'],
};

const clearState = (e) => {
  e.move = null;
  e.pouncing = false;
  e.shrieking = false;
  e.charging = false;
};

export function interruptSpecial(game, e, reason = 'shove') {
  if (!e?.move) return false;
  const wasType = e.type;
  const airborne = e.move.t >= 0;
  clearState(e);
  e.stun = wasType === 'brute' ? 0.85 : 1.45;
  e.stagger = Math.max(e.stagger || 0, 0.35);
  e.skill = Math.max(e.skill || 0, 4);
  e.follow = null;
  game.emit?.('sound', wasType === 'grab' || wasType === 'scream' ? 'critical' : 'impact');
  game.emit?.('interrupt', { enemy: e, type: wasType, airborne, reason });
  if (wasType === 'grab') game.emit?.('tip', 'Đã đẩy ngắt cú vồ!');
  else if (wasType === 'scream') game.emit?.('tip', 'Đã ngắt tiếng thét gọi bầy!');
  return true;
}

export function special(game, e, dt) {
  const m = moves[e.type],
    p = game.player;
  if (!m || !e.hp) return false;
  const [delay, speed, duration, rest, tip] = m;
  const dx = p.x - e.x,
    dz = p.z - e.z,
    d = Math.hypot(dx, dz);
  if (e.stun > 0 || e.limp > 0 || e.stagger > 0.15) {
    if (e.move) {
      clearState(e);
      e.skill = Math.max(e.skill || 0, 3);
    }
    return false;
  }
  if (!e.move) {
    if (
      !e.awake ||
      e.skill > 0 ||
      game.elapsed < (game.level.nextMove || 0) ||
      d > (speed ? speed * duration + 1 : 11) ||
      d < (speed ? 1.3 : 0) ||
      !game.nav.clear(e, p)
    )
      return false;
    // Animations use the same warning and expected contact time as the simulation.
    const reach = e.type === 'brute' ? 1.55 : 1.1;
    const travel = speed ? Math.max(0.05, Math.min(duration, (d - reach) / speed)) : 1;
    const kind =
      e.type === 'grab' ? 'pounce' : e.type === 'runner' ? 'leap' : e.type === 'brute' ? 'charge' : e.type;
    e.follow = null;
    e.move = {
      t: -delay,
      delay,
      travel,
      x: dx / (d || 1),
      z: dz / (d || 1),
      tx: p.x,
      tz: p.z,
      fromX: e.x,
      fromZ: e.z,
      kind,
      telegraph: 0,
    };
    e.yaw = Math.atan2(dx, -dz);
    e.shrieking = e.type === 'scream';
    game.level.nextMove = game.elapsed + delay + (p.hp < 34 ? 4 : 1.5);
    game.emit('warning', e);
    game.emit('tip', tip);
    if (e.type === 'scream') game.emit('sound', 'moan');
  }
  const a = e.move;
  a.t += dt;
  a.telegraph = a.t < 0 ? Math.max(0, Math.min(1, 1 + a.t / delay)) : 1;
  e.hit = Math.max(0, e.hit - dt);
  e.reveal = Math.max(0, e.reveal - dt);
  e.phase += dt * (a.t < 0 ? 1 : 14);
  e.swipe = a.t < 0 ? 0.45 * (1 + a.t / delay) : 1;
  e.pouncing = e.type === 'grab' && a.t >= 0;
  e.charging = e.type === 'brute' && a.t >= 0;
  e.shrieking = e.type === 'scream' && a.t < 0;
  if (a.t < 0) return true;
  let landed = false;
  if (e.type === 'scream') {
    e.shrieking = false;
    const awakeCount = game.enemies.filter((b) => b.hp && b.awake).length;
    if (p.hp >= 34 && awakeCount < 7) {
      for (const b of game.enemies) {
        if (b.hp && Math.hypot(b.x - e.x, b.z - e.z) < 28) b.awake = true;
      }
      game.alert = Math.max(game.alert || 0, 6);
      game.horde(3);
      game.director?.onHorde?.(3);
      game.addShake?.(0.28);
    } else game.emit('sound', 'howl');
  } else if (e.type === 'spit') {
    game.pools.push({
      x: a.tx,
      z: a.tz,
      tx: a.tx,
      tz: a.tz,
      fromX: e.x,
      fromZ: e.z,
      fromY: 1.45,
      life: 6,
      maxLife: 6,
      flight: 0.9,
      radius: 1.9,
      ownerId: e.id,
    });
    game.emit('sound', 'acid');
  } else {
    const step = Math.min(dt, a.t) * speed;
    const x = e.x,
      z = e.z;
    game.nav.slide(e, a.x * step, a.z * step);
    const contact = Math.hypot(p.x - e.x, p.z - e.z) < (e.type === 'brute' ? 1.55 : 1.1);
    if (contact && game.nav.clear(e, p)) {
      if (e.type !== 'crawl' || game.lift < 0.19) {
        landed = true;
        game.hurt(p, e.damage);
        if (e.type === 'grab') {
          p.pin = 1.15;
          game.emit('aside', 'grab');
          game.addShake?.(0.38);
        } else if (e.type === 'runner') {
          game.addShake?.(0.22);
        } else if (e.type === 'brute') {
          for (let s = 0; s < 4; s++) game.nav.slide(p, a.x * 0.28, a.z * 0.28);
          p.vx = (p.vx || 0) + a.x * 5.2;
          p.vz = (p.vz || 0) + a.z * 5.2;
          e.slam = 0.55;
          game.addShake?.(0.55);
          game.emit('slam', { x: e.x, z: e.z, target: p });
        }
      }
    } else if (a.t < duration && Math.hypot(e.x - x, e.z - z) >= step * 0.7) {
      return true;
    } else if (e.type === 'brute' && a.t < duration) {
      e.slam = 0.6;
      game.addShake?.(0.32);
      game.emit('sound', 'blow');
      game.emit('slam', { x: e.x, z: e.z, wall: true });
    }
  }
  clearState(e);
  e.cool = 1;
  e.skill = rest;
  e.stun = e.type === 'brute' && e.slam > 0.5 ? 0.92 : e.type === 'grab' && !landed ? 0.72 : speed ? 0.64 : 0.38;
  e.follow = { start: game.time, end: game.time + e.stun, contact: landed };
  return true;
}
