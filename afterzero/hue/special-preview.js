import { moves } from './skills.js?day=30';
import { specialIds } from './special-motion.js?day=26';

const names = [
  ['runner', 'Runner · Nước rút'],
  ['grab', 'Hunter · Vồ bắt'],
  ['spit', 'Spitter · Phun độc'],
  ['brute', 'Brute · Húc mạnh'],
  ['scream', 'Screamer · Gọi bầy'],
  ['crawl', 'Crawler · Bò sát đất'],
];

// Use the same meshes, materials, clip selection and ability timings as a
// live encounter. Only the preview drives the clock without navigation.
export function infectedPreview(game, art) {
  let index = -1,
    age = 0,
    actor;
  const preview = {
    close: false,
    title: '',
    camera() {
      const low = actor.type === 'crawl',
        big = actor.type === 'brute';
      const distance = preview.close ? (low ? 1.22 : big ? 1.86 : 1.14) : low ? 2.19 : big ? 3.57 : 2.64;
      const y = preview.close
        ? low
          ? 0.76
          : big
            ? 2.17
            : actor.type === 'grab'
              ? 1.35
              : 1.49
        : low
          ? 0.35
          : big
            ? 1.29
            : 0.91;
      Object.assign(game.player, { x: 0, z: 82 + distance, yaw: 0 });
      preview.eyeY = low ? (preview.close ? .84 : 1.06) : undefined;
      game.pitch = Math.atan2(y - (preview.eyeY ?? game.eyeHeight), distance);
    },
    next() {
      index = (index + 1) % names.length;
      const [type, label] = names[index];
      game.enemies.length = 0;
      actor = game.spawn({ x: 0, z: 82 }, type, false);
      if (!actor) throw Error('Không có chỗ đặt mẫu');
      game.turn = -0.17;
      actor.yaw = Math.PI + game.turn;
      age = 0;
      const present = art.specialAtlas && art['infected' + specialIds[type]];
      preview.title = present ? index + 1 + '/6  ' + label : 'Thiếu mẫu · ' + label;
      preview.camera();
    },
    tick(dt) {
      game.time += dt;
      age += dt;
      actor.yaw = Math.PI + game.turn;
      const [delay, speed, duration] = moves[actor.type];
      const travel = speed ? duration : 0,
        rest = speed ? 0.64 : 0.38;
      // Slow down the action just enough to inspect a short move when rotating.
      const t = ((age * 0.8) % (3.35 + delay + travel + rest)) - 1.97 - delay;
      actor.awake = t > -delay - 0.84;
      actor.phase += dt * (t < 0 ? 7 : 13);
      if (t >= -delay && t < travel) {
        actor.move ??= { delay, travel: travel || 1 };
        actor.move.t = t;
      } else actor.move = null;
      if (t >= travel && t < travel + rest) {
        const start = game.time - (t - travel) / 0.8;
        actor.follow ??= { start, end: start + rest / 0.8, contact: true };
      } else actor.follow = null;
      if (t >= travel + rest) actor.awake = false;
    },
  };
  preview.next();
  return preview;
}
