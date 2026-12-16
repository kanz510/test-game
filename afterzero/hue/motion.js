// Camera lean and hand lag are cosmetic. Aim direction stays under direct control.
export function movement() {
  let last,
    yaw,
    airborne,
    bank = 0,
    lag = 0,
    landing = 0,
    velocity = 0;
  const out = {};
  return (g, dt, zoom, reduced = false) => {
    const p = g.player;
    if (last !== p || g.compare || g.explore || reduced) {
      last = p;
      yaw = p.yaw;
      airborne = false;
      bank = lag = landing = velocity = 0;
      return Object.assign(out, { bank: 0, lag: 0, landing: 0, sway: 0 });
    }
    const turn = Math.atan2(Math.sin(p.yaw - yaw), Math.cos(p.yaw - yaw));
    yaw = p.yaw;
    const lateral = p.vx * Math.cos(yaw) + p.vz * Math.sin(yaw);
    const rate = Math.max(-1, Math.min(1, (turn / Math.max(0.01, dt)) * 0.24));
    bank += (-0.013 * rate - 0.004 * lateral - bank) * (1 - Math.exp(-10 * dt));
    lag += (0.019 * rate - lag) * (1 - Math.exp(-14 * dt));
    if (airborne && !(g.lift > 0)) velocity = -1.65;
    airborne = g.lift > 0;
    // Analytic damped spring, stable even after a slow frame.
    const decay = Math.exp(-13 * dt),
      s = Math.sin(17 * dt),
      c = Math.cos(17 * dt);
    const old = landing,
      v = (velocity + 13 * landing) / 17;
    landing = decay * (landing * c + v * s);
    velocity = decay * (velocity * c - (13 * v + 17 * old) * s);
    const strength = 1 - 0.84 * zoom;
    out.bank = bank * strength;
    out.lag = lag * strength;
    out.landing = landing * strength;
    out.sway = 0.0045 * p.pace * Math.sin(p.phase) * strength;
    return out;
  };
}
