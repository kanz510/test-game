import { board } from './details.js';
import { morin, slope } from './route.js';

const white = 0xf2eee2,
  cornice = 0xfffbf2,
  inset = 0xababa6,
  terracotta = 0xa75839;
const half = Math.PI / 2;

// The long front follows Lê Lợi. The central five bays face the intersection.
export function hotel(b) {
  const { box, cyl, at } = b;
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
        if (!high) {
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
      box(v, 8.12, 0.048, 0.414, 7.48, 0.387, white, 2);
      box(v, 11.69, 0.136, 0.653, 0.272, 0.431, 0xd7c091);
      box(v, 1.88, 0.24, 0.48, 3.66, 0.793, white);
      box(u, 1.85, 0.132, width - 0.568, 3.32, 0.107, 0xffffff, central ? board.portal : board.shop);
      if (i % 4 === 1 && !central)
        box(u, 2.98, 0.354, width * 0.8, 0.549, 0.149, 0xffffff, i < 4 ? board.cafe : board.coffee);
      if (central) {
        box(u, 16.51, 0.118, width, 0.83, 0.286, cornice);
        for (let j = -3; j <= 3; j++) box(u + j * 0.513, 16.57, 0.271, 0.214, 0.57, 0.082, inset);
      }
    }
    // Street-level canopy and the projecting entrance fascia.
    box(0, 3.73, 0.808, length + 0.2, 0.25, 1.94, cornice);
    box(0, 3.865, 1.72, length + 0.1, 0.112, 0.187, 0xbab7ae);
    if (!central) return;
    box(0, 3.534, 1.71, 15.38, 1.026, 0.239, cornice);
    box(0, 3.58, 1.853, 14.52, 0.995, 0.064, 0xffffff, board.morin);
    box(0, 16.856, 0.315, 11.34, 1.46, 0.504, white);
    box(0, 17.112, 0.37, 3.36, 3.03, 0.583, white);
    cyl(0, 18.543, 0.37, 3.37, 0.576, 3.37, white, 0, half);
    box(0, 17.897, 0.683, 3.05, 3.01, 0.035, 0xffffff, board.crest);
    box(0, 16.43, 0.645, 10.2, 0.755, 0.028, 0xffffff, board.morin);
    for (let i = -2; i <= 2; i++) {
      const x = i * width;
      box(x, 0.168, 1.387, 0.616, 0.382, 0.61, 0x905130);
      for (let j = 0; j < 3; j++)
        cyl(x, 0.49 + j * 0.325, 1.387, 0.769 - 0.16 * j, 0.35, 0.773 - 0.16 * j, 0x496130);
    }
    box(0, 0.148, 3.86, 10.63, 0.271, 0.986, 0x885736);
    box(0, 0.427, 3.86, 10.5, 0.334, 0.856, 0x7a963b, 8);
    for (let i = -6; i <= 6; i++) box(i * 0.78, 0.583, 3.85, 0.412, 0.216, 0.44, i % 2 ? 0x973b37 : 0xffac43);
  }
  wing([10.27, -66.03], morin[0], 10);
  wing(morin[0], morin[1], 5, true);
  wing(morin[1], morin[2], 11);
  wing(morin[2], morin[3], 16);
  at();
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
  box(0, 4.18, 0.64, 13, 0.831, 0.299, 0xffffff, board.school);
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
      box(0, 3.01, 0.631, 8.38, 0.872, 0.15, 0xffffff, j % 3 ? board.coffee : board.bank);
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
