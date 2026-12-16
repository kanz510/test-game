import { panel } from './signs.js?day=25';
import { decay } from './ruins.js?day=24';
import * as T from '../three.js';
import { buildBatch } from '../1997/scenery.js?day=5';
import { board } from './details.js?day=25';
import { morin, slope } from './route.js?day=32';

const white = 0xf2eee2,
  cornice = 0xfffbf2,
  inset = 0xababa6,
  terracotta = 0xa75839;
const half = Math.PI / 2;

// The long front follows Lê Lợi. The central five bays face the intersection.
export function hotel(b) {
  const { box, cyl, at } = b;
  const { grass, vines, scatter, rand } = decay(b, 1628);
  const flower = new T.SphereGeometry(0.5, 5, 3);
  const hedge = new T.SphereGeometry(0.5, 8, 5);
  function wing(p, q, windows, central = false) {
    const length = Math.hypot(q[0] - p[0], q[1] - p[1]),
      width = length / windows;
    at((q[0] + p[0]) * 0.5, (p[1] + q[1]) * 0.5, Math.atan2(p[1] - q[1], q[0] - p[0]));
    box(0, 8.07, -7.03, length, 16.14, 14.06, white, 2);
    box(0, 1.82, -0.02, length, 3.49, 0.23, 0xd3cec1, 2);
    for (const y of [0.34, 3.88, 4.31, 11.97, 15.85, 16.16]) {
      box(0, y, 0, length + 0.3, 0.18, 0.77, cornice);
      box(0, y - 0.135, 0.173, length + 0.226, 0.087, 0.31, inset);
    }
    box(0, 16.86, -3.75, length + 0.36, 0.24, 8.56, terracotta, 9, 0, 0.265);
    box(0, 17.96, -7.66, length + 0.36, 0.198, 0.47, 0xbb724e);
    box(0, 16.86, -11.43, length, 0.24, 8.1, terracotta, 9, 0, -0.265);
    for (let i = 0; i < windows; i++) {
      const u = (i + 0.5) * width - length / 2;
      const ww = width * 0.573;
      for (const [y, h] of [
        [6.13, 2.81],
        [9.98, 2.85],
        [13.82, 2.18],
      ]) {
        const high = y > 12;
        box(u, y, 0.048, ww + 0.21, h + 0.17, 0.099, 0xb6b4ae);
        box(u, y, 0.105, ww, h, 0.082, 0xffffff, high ? board.attic : board.balcony);
        box(u, y - h / 2 - 0.04, 0.178, ww + 0.41, 0.153, high ? 0.42 : 0.93, cornice);
        if ((central || i < 4) && rand() < 0.39) {
          const pane = ww * 0.32;
          box(u + pane * 0.51, y + 0.027, 0.183, pane, h * 0.54, 0.034, 0x10191a, -3);
          box(u + pane * 0.51, y + 0.027, 0.212, pane * 1.51, 0.11, 0.063, 0x504135, -1, 0.43);
          box(u + pane * 0.51, y - 0.305, 0.226, pane * 1.33, 0.133, 0.048, 0x684939, -1, -0.24);
        }
        if (!high) {
          if ((central || i < 4) && rand() < 0.51)
            vines(u + (rand() - 0.5) * 1.4, y - h * 0.5, 0.644, 1.45, 1.74 + rand() * 1.61, 7);
          box(u, y - h / 2 + 0.861, 0.597, ww + 0.28, 0.052, 0.055, 0x39302a);
          for (const side of [-1, 1]) {
            box(u + (side * ww) / 2, y - h / 2 + 0.44, 0.334, 0.055, 0.88, 0.559, 0x483c35);
          }
          if (central)
            for (let k = -5; k <= 5; k++)
              box(u + (ww * k) / 10, y - h / 2 + 0.425, 0.589, 0.035, 0.832, 0.043, 0x493937);
        }
      }
      const v = u - width * 0.5;
      if (central && i !== 2) {
        if (i === 1 || i === 4) {
          box(u, 1.69, 0.37, 3.11, 0.253, 0.083, 0x795b3a, -1, 0.303);
          box(u - 0.21, 2.01, 0.453, 2.85, 0.17, 0.061, 0x593e2b, -1, -0.42);
          box(u, 1.235, 0.415, 3.51, 0.159, 0.083, 0x845e3b, -1, 0.055);
        }
        grass(v + 0.536, 0.11, 0.664, 0.67);
        grass(v + 0.872, 0.11, 0.661, 0.42);
        scatter(u, 0.116, 2.22, 3.66, 1.47, 26, i !== 0);
      }
      box(v, 8.12, 0.048, 0.414, 7.48, 0.387, white, 2);
      box(v, 11.69, 0.136, 0.653, 0.272, 0.431, 0xd7c091);
      box(v, 1.88, 0.24, 0.48, 3.66, 0.793, white);
      if (central && i === 2) {
        box(0, 1.78, 0.179, 3.84, 3.21, 0.17, 0x241d19);
        // Warm timber recess with a transom over the hotel doors.
        box(0, 1.57, 0.277, 2.82, 2.61, 0.04, 0x302b21);
        box(0, 0.49, 0.302, 2.73, 0.319, 0.026, 0x9a6635);
        for (const side of [-1, 1]) {
          box(side * 1.45, 1.75, 0.39, 0.147, 3.29, 0.342, 0x512f1e);
          box(side * 1.462, 1.72, 0.572, 0.028, 3.21, 0.038, 0xd9a159);
          for (let j = 0; j < 3; j++)
            box(side * (0.47 + j * 0.24), 2.35 - j * 0.069, 0.301, 0.158, 0.046, 0.022, 0xffcc72, -1);
        }
        box(0, 2.959, 0.389, 3.31, 0.117, 0.366, 0x713c24);
        for (let j = -6; j <= 6; j++) box(0.228 * j, 3.21, 0.429, 0.046, 0.384, 0.12, 0x864b29);
      } else {
        box(u, 1.85, 0.132, width - 0.568, 3.32, 0.107, 0xffffff, central ? board.portal : board.shop);
        if (central) {
          const wood = 0x47271c;
          for (let j = -2; j <= 2; j++) box(u + j * 0.933, 1.78, 0.242, 0.065, 2.86, 0.091, wood);
          box(u, 1.25, 0.235, 3.82, 0.06, 0.105, wood);
          box(u, 2.52, 0.235, 3.82, 0.06, 0.105, wood);
          box(u, 0.478, 0.213, 3.98, 0.684, 0.247, white, 2);
          box(u, 0.834, 0.304, 4.02, 0.105, 0.33, cornice);
        }
      }
      if (i % 4 === 1 && !central)
        panel(
          b,
          i < 4 ? board.cafe : board.coffee,
          u,
          2.91,
          0.26,
          width * 0.68,
          0.472,
          i < 4 ? -0.043 : 0.013,
          false,
          0.16,
          false,
        );
      if (central) {
        box(v, 0.536, 0.287, 0.699, 0.937, 0.88, 0xd9cdbb, 2);
        box(v, 0.98, 0.326, 0.761, 0.099, 0.904, cornice);
        box(v, 3.234, 0.312, 0.809, 0.167, 0.953, 0xeee5d2);
        box(v, 3.411, 0.312, 0.907, 0.188, 0.996, cornice);
        box(v, 2.47, 0.71, 0.093, 0.491, 0.167, 0x423426);
        box(v, 2.639, 0.889, 0.08, 0.058, 0.417, 0x392e26);
        cyl(v, 2.442, 1.06, 0.195, 0.34, 0.195, 0xffd588);
        cyl(v, 2.64, 1.06, 0.288, 0.085, 0.288, 0x3e3127);
        cyl(v, 2.248, 1.06, 0.222, 0.048, 0.222, 0x3e3127);
        for (const side of [-1, 1]) box(v + 0.089 * side, 2.45, 1.117, 0.023, 0.342, 0.03, 0x392418);
        box(u, 16.51, 0.118, width, 0.83, 0.286, cornice);
        for (let j = -3; j <= 3; j++) box(u + j * 0.513, 16.57, 0.271, 0.214, 0.57, 0.082, inset);
      }
    }
    // Street-level canopy and the projecting entrance fascia.
    box(0, 3.73, 0.808, length + 0.2, 0.25, 1.94, cornice);
    box(0, 3.865, 1.72, length + 0.1, 0.112, 0.187, 0xbab7ae);
    if (!central) return;
    box(0, 3.534, 1.71, 15.38, 1.026, 0.239, cornice);
    panel(b, board.morin, 0, 3.534, 1.846, 11.72, 0.825, 0, false, 0.056, false);
    box(0, 16.856, 0.315, 11.34, 1.46, 0.504, white);
    box(0, 17.112, 0.37, 3.36, 3.03, 0.583, white);
    cyl(0, 18.543, 0.37, 3.37, 0.576, 3.37, white, 0, half);
    box(0, 17.897, 0.683, 3.05, 3.01, 0.035, 0xffffff, board.crest);
    panel(b, board.morin, 0, 16.43, 0.684, 9.6, 0.697, 0, false, 0.052, false);
    box(0, 0.052, 1.44, length + 0.47, 0.122, 3.18, 0xc4bca8, 6);
    for (let j = 0; j < 3; j++) {
      box(0, 0.147 + j * 0.056, 2.326 - j * 0.352, 3.92 - 0.22 * j, 0.09, 0.38, 0xb1a697, 1);
      box(0, 0.19 + j * 0.056, 2.491 - j * 0.352, 3.91 - 0.22 * j, 0.023, 0.055, 0x5c554a);
    }
    box(0, 0.241, 0.826, 3.593, 0.132, 1.223, 0x68473b, 1);
    box(0, 0.32, 0.864, 2.24, 0.018, 1.14, 0x8a241c, 1);
    for (const side of [-1, 1]) {
      const x = side * 3.606;
      scatter(side * 1.448, 0.114, 2.781, 0.77, 0.464, 14, true);
      vines(side * 7.319, 3.94, 1.925, 1.568, 2.34, 10);
      vines(side * 2.37, 3.069, 1.72, 0.83, 0.705, 4);
      for (let i = 0; i < 9; i++)
        grass(x + (i - 4) * 0.43, 0.411, 3.57 + rand() * 0.58, 0.377 + rand() * 0.705);
      box(x, 0.169, 3.86, 4.08, 0.279, 1.04, 0x825239, 1);
      box(x, 0.321, 3.86, 4.16, 0.083, 1.148, 0xaf8462, 1);
      box(x, 0.397, 3.86, 3.955, 0.149, 0.926, 0x4b662a, 8);
      for (let k = 0; k < 13; k++) {
        const dx = x + (k - 6) * 0.291;
        b.shape(
          hedge,
          dx,
          0.482 + 0.046 * Math.sin(13 * k),
          3.861,
          0.496,
          0.27,
          0.728,
          k % 2 ? 0x527135 : 0x64813c,
          8,
        );
        if (k % 4 === 1)
          b.shape(
            flower,
            dx + 0.088 * Math.cos(k),
            0.594 + 0.051 * Math.sin(k * 93),
            3.82,
            0.123,
            0.113,
            0.117,
            0x84492e,
          );
      }
      for (const u of [2.174, 5.21, 9.79]) {
        if (u === 5.21 && side === 1) {
          cyl(u, 0.414, 1.436, 0.596, 0.49, 0.596, 0x865033, 0, half);
          scatter(u, 0.116, 1.86, 0.79, 0.42, 13);
          continue;
        }
        cyl(u * side, 0.313, 1.182, 0.622, 0.459, 0.619, 0x975539);
        cyl(u * side, 0.521, 1.182, 0.695, 0.116, 0.695, 0xbd774e);
        cyl(u * side, 0.936, 1.182, 0.073, 0.974, 0.073, 0x573d24);
        for (let j = 0; j < 3; j++) {
          const w = 0.84 - 0.173 * j;
          b.shape(hedge, u * side, 0.729 + j * 0.337, 1.182, w, 0.419, w, 0x55732a + j * 0x050603, 8);
        }
      }
      b.beam([side * 1.671, 2.958, 1.01], [side * 1.671, 2.608, 1.01], 0.026, 0.026, 0x532f1e);
      b.ball(side * 1.671, 2.413, 1.01, 0.441, 0.39, 0.441, 0xcb2218);
      for (const band of [2.205, 2.618]) cyl(side * 1.671, band, 1.01, 0.196, 0.055, 0.196, 0xf1ae42);
      cyl(side * 1.671, 2.078, 1.01, 0.046, 0.26, 0.046, 0xd83c21);
    }
  }
  wing([10.27, -66.03], morin[0], 10);
  wing(morin[0], morin[1], 5, true);
  wing(morin[1], morin[2], 11);
  wing(morin[2], morin[3], 16);
  at();
}

// Hinges coincide with the two uprights of the central bay.
export function hotelDoors(stage, mat) {
  const [a, b] = morin;
  const yaw = Math.atan2(a[1] - b[1], b[0] - a[0]);
  const hinges = [-1, 1].map((side) => {
    const panel = buildBatch(mat),
      x = -0.681 * side;
    const wood = 0x503121;
    panel.box(x, 1.617, 0, 1.366, 2.609, 0.087, wood);
    panel.box(x, 1.783, 0.056, 1.169, 2.008, 0.034, 0x2a434a, 7);
    panel.box(x, 0.532, 0.058, 1.101, 0.233, 0.035, 0x714634);
    for (const v of [1.39, 2.244]) panel.box(x, v, 0.079, 1.194, 0.055, 0.044, wood);
    for (const s of [-1, 1]) panel.box(x + s * 0.208, 1.78, 0.084, 0.041, 2.104, 0.039, wood);
    panel.cyl(-side * 1.207, 1.46, 0.16, 0.049, 0.575, 0.049, 0xeac081);
    for (const y of [1.206, 1.719]) panel.box(-side * 1.207, y, 0.12, 0.087, 0.08, 0.148, 0xc1893f);
    const mesh = panel.end();
    const pivot = side * 1.363;
    mesh.position.set(
      (a[0] + b[0]) * 0.5 + Math.cos(yaw) * pivot + Math.sin(yaw) * 0.61,
      0,
      (a[1] + b[1]) * 0.5 - Math.sin(yaw) * pivot + Math.cos(yaw) * 0.61,
    );
    mesh.rotation.y = yaw;
    stage.add(mesh);
    return mesh;
  });
  return (game) => {
    const t = game.morinRun && game.goal?.effect === 'finish' ? Math.max(0, 1 - game.doorTime) : 0;
    const angle = 1.49 * t * t * (3 - 2 * t);
    hinges[0].rotation.y = yaw - angle;
    hinges[1].rotation.y = yaw + angle;
  };
}

// Side streets and distant rooflines are kept light enough to draw behind the truss.
export function city(b) {
  const { box, at, cyl } = b;
  function block(x, z, a, w, h, floors, color, style = board.office, roof = false) {
    at(x, z, a);
    box(0, h / 2, -8, w, h, 16, color, 2);
    const columns = Math.ceil(w / 4.35),
      step = w / columns;
    const rows = Math.min(9, floors);
    for (let j = 0; j < rows; j++) {
      const y = (h * (j + 0.5)) / rows;
      const tall = h / rows;
      if (z < -45 || x < -45)
        for (const face of [-1, 1]) {
          for (let k = 0; k < 4; k++)
            box(
              face * (w * 0.5 + 0.026),
              y,
              -2 - 4 * k,
              3.18,
              tall * 0.707,
              0.08,
              0xffffff,
              board.office,
              0,
              0,
              face * half,
            );
          box(face * (w * 0.5 + 0.07), y + 0.455 * tall, -8, 0.265, 0.166, 16.3, color);
        }
      if (floors > 9) {
        box(0, y, 0.082, w * 0.916, tall * 0.804, 0.213, 0x466574, 7);
        continue;
      }
      for (let i = 0; i < columns; i++)
        box(
          step * (i + 0.5) - w / 2,
          y,
          0.023,
          step * 0.712,
          tall * 0.703,
          0.095,
          0xffffff,
          j === 0 ? board.shop : style,
        );
      box(0, y + 0.435 * tall, 0.124, w + 0.24, 0.187, 0.671, color);
    }
    if (roof) {
      for (const s of [-1, 1]) box(0, h + 1.04, -8 + s * 4, w + 1, 0.222, 8.83, terracotta, 9, 0, s * 0.297);
    } else box(0, h + 0.111, -7.89, w + 0.79, 0.39, 17.54, color);
  }
  // Cream building with green cornice east of the intersection.
  block(-64, -30.2, -0.14, 34, 17, 4, 0xe3dfd5);
  box(0, 17.5, -7.9, 36, 0.956, 17, 0x385748);
  box(0, 18.08, -8.3, 33, 0.4, 15, 0x2d564f);
  panel(b, board.school, 0, 4.18, 0.63, 9.55, 0.768, -0.013, false, 0.21);
  for (let j = -3; j <= 3; j++) box(4.56 * j, 8.37, 0.327, 0.534, 16, 0.493, white);
  block(-89, -23.2, -0.081, 14, 10.4, 2, 0xe0cfa5, board.hotel, true);
  block(-97, -24, -0.081, 23, 13.2, 3, 0xebdfca, board.attic, true);
  block(-24, -83.55, -0.1, 33, 12, 3, 0xefe3cd);
  const tones = [0xd4c6af, 0xc1d3ce, 0xebdbb7, 0xc9c5b9, 0xe9dfd1];
  for (let sign of [-1, 1])
    for (let j = 0; j < 9; j++) {
      const z = -69 - 9.1 * j;
      if (sign < 0 && j >= 2 && j <= 4) continue;
      const floors = 2 + ((j * 7 + (sign + 1)) % 5);
      block(
        sign * 10.8,
        z,
        -sign * half,
        9.1,
        3.45 * floors,
        floors,
        tones[j % 5],
        j % 2 ? board.office : board.hotel,
      );
      panel(
        b,
        j % 3 ? board.coffee : board.bank,
        0,
        3.01,
        0.614,
        j % 3 ? 5.85 : 4.72,
        0.723,
        j % 2 ? 0.032 : -0.014,
        false,
        0.14,
      );
    }
  block(48, -89, 0.18, 22, 40, 12, 0xdad7d1);
  block(-67, -104, -0.056, 37, 26.9, 7, 0xbaa793);
  block(-124, -82, -0.08, 27, 55, 17, 0xb8cbca);
  // Slender tower down Hùng Vương, seen through the canopy in clear weather.
  at(21, -584);
  box(0, 56, 0, 43, 112, 35, 0x4a7384, 7);
  for (const sign of [-1, 1]) box(sign * 20.4, 58.5, 0, 3, 117, 35.4, 0xbbb9af);
  for (let j = 0; j < 30; j++) box(0, 5 + j * 3.5, 17.55, 42, 0.47, 0.197, 0xb0c4ca);
  box(0, 113, 0, 42, 9, 35, 0x729399, 7, 0, 0, 0.125);
  at();
  // Mast and tapered lattice of the transmitter above the eastern bank.
  for (let i = 0; i < 5; i++) {
    const w = 1.58 - i * 0.289;
    for (const s of [-1, 1])
      b.beam(
        [-57 + w * s, 19 + i * 6, -114],
        [-57 - (w - 0.289) * s, 25 + i * 6, -114],
        0.14,
        0.175,
        i % 2 ? 0xffffff : 0xb63726,
      );
    box(-57, 22 + i * 6, -114, w * 0.563, 6, w * 0.41, i % 2 ? 0xdddcd7 : 0xb63726);
  }
  cyl(-57, 53, -114, 0.19, 12, 0.19, 0x8c4745);
  // Low, river-facing park buildings and a curved balcony at the floating restaurant.
  block(104, 60.4, -0.088, 12.6, 9.16, 2, 0xecd99a, board.attic, true);
  block(-103, 89, 0, 45, 7.12, 2, 0xf6f2e8);
  for (let j = 0; j < 2; j++) {
    cyl(0, 3 + j * 3.1, 0.6, 21, 0.53, 12, white);
    for (let i = 0; i < 17; i++)
      cyl(9.9 * Math.cos(i * 0.196), 1.7 + j * 3.1, 5.16 * Math.sin(i * 0.196), 0.37, 3, 0.38, white);
  }
  at();
}
