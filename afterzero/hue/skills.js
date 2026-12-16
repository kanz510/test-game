// Duration of warning, dash speed, active time, recovery between attempts.
export const moves = {
  runner: [0.46, 7.6, 0.55, 5, 'Chạy nước rút · Né ngang'],
  grab: [0.86, 9, 0.68, 8, 'Sắp bị vồ · Né ngang'],
  brute: [1.18, 7, 1.08, 9, 'Khổng lồ lao tới · Né ngang'],
  crawl: [0.48, 5, 0.48, 5, 'Coi chừng dưới chân · Nhảy'],
  scream: [1.45, 0, 0, 20, 'Tiếng thét sắp gọi bầy'],
  spit: [0.82, 0, 0, 8, 'Dịch độc · Rời vị trí'],
};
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
      e.move = null;
      e.skill = 3;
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
    e.follow = null;
    e.move = { t: -delay, delay, travel, x: dx / (d || 1), z: dz / (d || 1), tx: p.x, tz: p.z };
    e.yaw = Math.atan2(dx, -dz);
    game.level.nextMove = game.elapsed + delay + (p.hp < 34 ? 4 : 1.5);
    game.emit('warning', e);
    game.emit('tip', tip);
  }
  const a = e.move;
  a.t += dt;
  e.hit = Math.max(0, e.hit - dt);
  e.reveal = Math.max(0, e.reveal - dt);
  e.phase += dt * (a.t < 0 ? 1 : 14);
  e.swipe = a.t < 0 ? 0.45 * (1 + a.t / delay) : 1;
  if (a.t < 0) return true;
  let landed = false;
  if (e.type === 'scream') {
    if (p.hp >= 34 && game.enemies.filter((b) => b.hp && b.awake).length < 7) game.horde(3);
    else game.emit('sound', 'howl');
  } else if (e.type === 'spit') {
    game.pools.push({ x: a.tx, z: a.tz, life: 6 });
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
        if (e.type === 'grab') p.pin = 1.15;
        if (e.type === 'brute') game.nav.slide(p, a.x * 0.35, a.z * 0.35);
      }
    } else if (a.t < duration && Math.hypot(e.x - x, e.z - z) >= step * 0.7) return true;
  }
  e.move = null;
  e.cool = 1;
  e.skill = rest;
  e.stun = speed ? 0.64 : 0.38;
  e.follow = { start: game.time, end: game.time + e.stun, contact: landed };
  return true;
}
