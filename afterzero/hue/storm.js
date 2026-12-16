// Simulation clock only: pausing freezes the squall and delayed thunder.
export function weather(game) {
  const { level: l, player: p, elapsed: t } = game;
  if (game.explore) return;
  const outside = !l.hotel || p.z < -2;
  l.dry = false;
  l.rain = outside ? Math.min(1, 0.38 + t * 0.038) : 0;
  l.lightning = 0;
  if (l.hotel && l.outage === undefined && (game.step > 0 || t > 23 || (l.earlyCut && t>2.5))) {
    l.outage = t;
    game.emit('sound', 'cut');
    game.emit('tip', 'Mất điện · Đèn pin tự bật');
  }
  const age = t - l.outage;
  l.dark = l.hotel && p.z > 0 && age >= 0 ? (age > 0.22 && age < 0.44 ? 0.18 : 1) * Math.min(1, p.z / 3) : 0;
  if (l.hotel && outside && !l.gardenStorm) {
    l.gardenStorm = true;
    l.nextFlash = t + 1;
  }
  l.nextFlash ??= 6.5;
  if (t >= l.nextFlash) {
    l.strike = t;
    l.nextFlash = t + 14 + 5 * Math.sin(t * 1.4);
    l.thunder = t + 1.1;
  }
  if (outside && t - l.strike < 0.65) l.lightning = Math.exp(-(t - l.strike) * 5);
  if (t >= l.thunder) {
    game.emit('sound', outside ? 'thunder' : 'rumble');
    l.thunder = undefined;
  }
  if (p.hp > 0 && p.hp < 38 && t >= (l.pulse || 0)) {
    game.emit('sound', 'pulse');
    l.pulse = t + 0.58 + p.hp * 0.009;
  }
  if (p.hp > 0 && (p.hp < 38 || p.pace > 0.93) && t >= (l.breath || 0)) {
    game.emit('sound', 'breath');
    l.breath = t + 1.6;
  }
  if (l.alarm && t >= l.alarm) {
    game.emit('sound', 'carAlarm');
    l.alarm = --l.beeps ? t + 0.97 : 0;
  }
}
