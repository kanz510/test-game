import { roadside } from './signs.js?day=25';
import { decay } from './ruins.js?day=24';
import * as T from '../three.js';
import { south, north, center, crossings, slope, signals, parking, trees } from './route.js?day=32';
import { board } from './details.js?day=25';

const metal = 0x727a78,
  tyre = 0x212428,
  chrome = 0xc1c4bc,
  red = 0xc74028,
  white = 0xf9f8ec;
const half = Math.PI / 2;
function scooter(b, color) {
  const { box, cyl, ball, beam } = b;
  for (const s of [-1, 1]) {
    cyl(0, 0.283, s * 0.619, 0.57, 0.139, 0.57, tyre, half);
    cyl(0, 0.283, s * 0.619, 0.363, 0.148, 0.363, chrome, half);
    cyl(0, 0.283, s * 0.619, 0.24, 0.152, 0.24, metal, half);
    box(0.22 * s, 0.321, 0.094, 0.053, 0.089, 0.647, tyre);
    beam([s * 0.089, 0.295, -0.623], [s * 0.089, 0.81, -0.479], 0.045, 0.046, chrome);
    beam([s * 0.27, 1.044, -0.41], [s * 0.34, 1.239, -0.47], 0.02, 0.021, tyre);
    ball(0.342 * s, 1.241, -0.467, 0.136, 0.092, 0.066, tyre);
  }
  box(0, 0.328, 0, 0.382, 0.154, 0.877, tyre);
  ball(0, 0.538, 0.395, 0.527, 0.415, 0.919, color);
  ball(0, 0.761, 0.348, 0.488, 0.22, 0.895, tyre);
  box(0, 0.687, 0.85, 0.356, 0.112, 0.089, 0xeb3920);
  box(0, 0.527, 0.839, 0.27, 0.143, 0.034, 0xffffff, board.plate);
  box(0, 0.657, -0.412, 0.418, 0.661, 0.217, color, -1, 0, -0.239);
  ball(0, 0.584, -0.63, 0.242, 0.163, 0.52, color);
  box(0, 1.039, -0.411, 0.746, 0.067, 0.053, tyre);
  ball(0, 1.039, -0.441, 0.422, 0.236, 0.252, color);
  ball(0, 1.06, -0.531, 0.26, 0.15, 0.125, white);
  cyl(0.247, 0.294, 0.485, 0.13, 0.739, 0.131, metal, 0, half);
}
function sedan(b, color) {
  const { box, cyl, beam } = b;
  // Beltline, tapered greenhouse, glass, pillars, wheel rims and skirts.
  box(0, 0.51, 0, 1.797, 0.472, 4.364, color);
  box(0, 0.794, 0.073, 1.782, 0.246, 3.965, color);
  box(0, 0.77, -1.64, 1.759, 0.179, 0.845, color, -1, 0, -0.105);
  box(0, 1.142, 0.119, 1.588, 0.562, 1.747, 0x213944, 7);
  box(0, 1.132, -1.036, 1.587, 0.087, 0.927, 0x394f55, 7, 0, -0.701);
  box(0, 1.154, 1.154, 1.564, 0.088, 0.854, 0x33434a, 7, 0, 0.705);
  box(0, 1.452, 0.079, 1.56, 0.107, 1.646, color);
  for (const s of [-1, 1]) {
    box(0.782 * s, 1.438, 0.072, 0.086, 0.092, 1.792, color);
    beam([s * 0.843, 0.855, -1.445], [s * 0.752, 1.437, -0.65], 0.094, 0.091, color);
    beam([s * 0.834, 0.842, 1.553], [s * 0.746, 1.444, 0.766], 0.17, 0.108, color);
    box(0.8 * s, 1.16, 0.046, 0.061, 0.569, 0.142, tyre);
    box(0.883 * s, 0.97, -0.751, 0.294, 0.119, 0.168, color);
    box(0.896 * s, 0.477, 0.013, 0.048, 0.073, 3.091, metal);
    box(0.689 * s, 0.727, -2.175, 0.373, 0.146, 0.083, 0xf8eee2, 7);
    box(0.675 * s, 0.717, 2.153, 0.405, 0.168, 0.089, 0xb02f1d);
    for (const z of [-1.394, 1.364]) {
      cyl(0.859 * s, 0.358, z, 0.717, 0.199, 0.717, tyre, half);
      cyl(0.866 * s, 0.358, z, 0.481, 0.202, 0.481, chrome, half);
      cyl(0.874 * s, 0.358, z, 0.392, 0.203, 0.392, metal, half);
      for (let n = 0; n < 3; n++)
        box(0.979 * s, 0.358, z, 0.025, 0.044, 0.431, chrome, -1, 0, (n * Math.PI) / 3);
    }
  }
  box(0, 0.659, -2.19, 0.834, 0.222, 0.035, tyre);
  for (let j = 0; j < 4; j++) box(0, 0.573 + j * 0.056, -2.219, 0.837, 0.015, 0.02, chrome);
  for (const s of [-1, 1]) box(0, 0.465, s * 2.206, 0.574, 0.14, 0.027, 0xffffff, board.plate);
}

export function distantVehicle(b, type, color) {
  if (type === 'car') sedan(b, color);
  else if (type === 'cyclo') {
    for (const x of [-0.467, 0.467, 0]) b.cyl(x, 0.34, x ? -0.63 : 0.81, 0.68, 0.067, 0.68, tyre, half);
    b.box(0, 0.49, -0.28, 0.86, 0.17, 1.28, color);
    b.box(0, 0.825, 0.08, 0.863, 0.72, 0.128, color);
    b.box(0, 1.64, -0.31, 1.04, 0.14, 1.04, color);
    for (const x of [-0.42, 0.42]) b.beam([x, 0.47, 0], [x, 1.66, -0.17], 0.036, 0.036, metal);
    b.beam([0, 0.52, 0], [0, 0.41, 0.82], 0.11, 0.16, metal);
  } else scooter(b, color);
}
function zebra(b, x, z, a, w) {
  b.at(x, z, a);
  for (let i = -w; i <= w; i++) b.box(i * 0.718, 0.023, 0, 0.38, 0.014, 3.81, 0xf4eee2, 4);
  b.box(0, 0.024, 2.61, 2 * w * 0.718 + 0.91, 0.019, 0.27, 0xf4eee2, 4);
}
function signal(b, x, z, a) {
  const { at, box, cyl, beam } = b;
  at(x, z, a);
  cyl(0, 2.95, 0, 0.18, 5.91, 0.18, metal);
  cyl(0, 0.348, 0, 0.367, 0.696, 0.367, metal);
  beam([0, 4.36, 0], [-2.7, 5.65, 0], 0.081, 0.094, metal);
  box(-2.931, 5.714, 0, 5.977, 0.152, 0.16, metal);
  for (const [u, y] of [
    [0, 3.8],
    [-5.33, 5.4],
  ]) {
    box(u, y, 0, 0.483, 1.353, 0.398, 0x181f20);
    for (let i = 0; i < 3; i++) {
      cyl(u, y + 0.415 - i * 0.406, 0.223, 0.302, 0.042, 0.302, [0x601c12, 0x714315, 0x2bee90][i], 0, half);
      box(u, y + 0.587 - i * 0.406, 0.257, 0.388, 0.062, 0.437, tyre);
    }
  }
  const alongLeLoi = Math.abs(Math.sin(a)) > 0.5;
  const tilt = x > 0 ? 0.054 : -0.025;
  const width = 1.18,
    reach = 0.123 + width / 2;
  const y = 2.727;
  // Two clamps keep the small plate attached to the traffic-light mast.
  for (const dy of [-0.115, 0.115]) {
    cyl(0, y + dy, 0, 0.203, 0.042, 0.203, metal);
    box(-0.112, y + dy, 0, 0.147, 0.037, 0.047, metal, -2, tilt);
  }
  roadside(
    b,
    alongLeLoi ? board.leLoi : board.hung,
    -reach,
    y - width * 0.5 * Math.sin(tilt),
    0,
    width,
    0.37,
    tilt,
  );
}
// The footway follows the inner edge of the two curved kerbs at the hotel end.
function corner(b, side) {
  const path = new T.Shape();
  const cx = 19.33 * side,
    cz = -19.31 + side * 1.1;
  path.moveTo(cx, -cz);
  for (let j = 0; j <= 20; j++) {
    const a = (j * Math.PI) / 40;
    path.lineTo(cx - 11.53 * side * Math.cos(a), -cz - 11.53 * Math.sin(a));
  }
  path.closePath();
  b.shape(new T.ShapeGeometry(path), 0, 0.084, 0, 1, 1, 1, 0xb7b1a1, 6, 0, -Math.PI * 0.5, 0);
}
export function streetscape(b, flagAnchors) {
  const { box, at, cyl, beam } = b;
  const { grass, scatter, rand } = decay(b, 331);
  // Dieback around the traffic islands and blown litter at the intersection.
  if (flagAnchors && b.shape) {
    for (const s of [-1, 1]) {
      for (let i = 0; i < 10; i++) {
        const a = (i + 0.27) * 0.157,
          x = s * (19.33 - 11.59 * Math.cos(a)),
          z = -19.31 + 11.59 * Math.sin(a) + s * 1.1;
        grass(x, 0.148, z, 0.28 + 0.558 * rand());
        grass(x + 0.165 * s, 0.13, z + 0.045, 0.35);
        scatter(x - 0.61 * s, 0.002, z + 0.65, 1.5, 1.28, 13, i % 2 === 1);
      }
      for (let j = 0; j < 5; j++) {
        const x = s * (6.7 + j * 2.86),
          z = 8.92 + s * 0.61;
        grass(x, 0.08, z, 0.41 + rand() * 0.3);
        scatter(x, 0.003, z - 0.95, 2.66, 2.12, 17, true);
      }
      scatter(s * 1.02, 0.004, 17 + s * 3.47, 3.14, 2.59, 29, true);
    }
  }
  // Four real crossing locations. The east-west road bears about five degrees off-axis.
  box(0, -0.202, -66.1, 15.68, 0.395, 182.4, 0xffffff, 0);
  box(0, -0.221, 0, 351, 0.435, 14.8, 0xffffff, 0, 0, 0, -Math.atan(slope));
  box(-0.37, -0.179, 35.47, 10.35, 0.354, 22.36, 0xfdfdfd, 0, 0, 0, -0.024);
  box(0, -0.23, -1.3, 39, 0.442, 36.8, 0xffffff, 0);
  box(0, -0.523, 6, 450, 0.85, 146, 0x8a9859, 8);
  box(0, -0.451, -103, 356, 0.73, 116, 0xb2aa9a, 1);
  box(0, -0.318, north + 42, 502, 0.594, 84, 0x9bab72, 8);
  box(0, -0.22, north + 10, 17, 0.437, 23, 0xe5e6df, 0);
  for (let n = 0; n < 9; n++)
    box(center(27 + n * 2.42), 0.004, 27 + n * 2.42, 0.118, 0.014, 1.29, 0xe6bd57, 4);
  for (const [i, [x, z]] of crossings.entries())
    zebra(b, x, z, [0, Math.PI, -half - 0.081, half - 0.081][i], i === 0 ? 6 : 9);
  at();
  for (let j = 0; j < 21; j++) box(0, 0.008, -30 - j * 5.6, 0.131, 0.014, 2.92, 0xf4c351, 4);
  at(0, 0, -Math.atan(slope));
  for (let s of [-1, 1]) {
    for (let j = 0; j < 23; j++) box(s * (34 + 5.4 * j), 0.011, 0, 2.811, 0.016, 0.128, 0xf2c750, 4);
    for (let t of [-1, 1]) {
      box(s * 92, 0.012, t * 7.85, 146, 0.241, 0.967, 0xcec7b9, 1);
      box(s * 92, 0.009, t * 10.05, 146, 0.176, 4.24, 0xb8b2a1, 6);
      for (let j = 0; j < 12; j++)
        box(s * (19.65 + j * 1.25), 0.068, t * 7.356, 1.23, 0.127, 0.057, j % 2 ? red : white, 4);
    }
  }
  at();
  for (let s of [-1, 1]) {
    if (b.shape) corner(b, s);
    box(s * 9.05, 0.025, -20, 2.57, 0.113, 5.92, 0xb7b1a1, 6);
    box(s * 8.992, 0.008, -85, 2.679, 0.19, 126, 0xc7beb0, 6);
    box(s * 7.729, 0.026, -85, 0.264, 0.247, 126, 0xd2cabb, 1);
    for (let j = 0; j < 11; j++) {
      const a = (j * Math.PI) / 20;
      const x = s * (19.33 - 11.59 * Math.cos(a));
      const z = -19.31 + 11.59 * Math.sin(a) + s * 1.1;
      box(x, 0.066, z, 0.375, 0.184, 1.867, j % 2 ? red : white, 4, 0, 0, a * s);
    }
    box(s * 12.94, 0.02, 16.84 + s * 0.95, 10.29, 0.123, 8.4, 0xb6b09d, 6);
    box(s * 6.51, 0.019, 33, 2.91, 0.136, 22, 0xcdc6b2, 6);
    box(s * 52, 0.016, 39, 90, 0.125, 4.66, 0xd0c8b6, 6);
    box(s * 49, 0.02, 21, 83, 0.129, 3.13, 0xc6bba8, 6);
    for (let i = 0; i < 5; i++) {
      const x = s * (16 + i * 26),
        z = 9.893 + slope * x;
      cyl(x, 4.56, z, 0.138, 9.11, 0.139, metal);
      beam([x, 8.9, z], [x, 9.42, z - 2.56], 0.132, 0.12, metal);
      box(x, 9.46, z - 2.58, 0.41, 0.123, 1.201, 0xb5b4ac);
    }
  }
  for (const side of [-1, 1]) {
    for (let i = 0; i < 4; i++) {
      const x = side * (5.08 + i * 4.91),
        z = 8.3 + slope * x;
      box(x, 0.018, z, 0.79, 0.077, 0.429, 0x4f4e46, 1, 0, 0, -Math.atan(slope));
      for (let j = -4; j <= 4; j++) box(x + j * 0.077, 0.067, z + j * 0.006, 0.033, 0.019, 0.346, 0x171c20);
    }
  }
  for (const signalPos of signals) signal(b, ...signalPos);
  if (!flagAnchors)
    for (const [type, x, z, a, color] of parking) {
      at(x, z, a);
      distantVehicle(b, type, color);
    }
  // Flag poles and the bridge approach street lights.
  at();
  for (const sign of [-1, 1])
    for (let i = 0; i < 3; i++) {
      let x = sign * (8.47 + i * 0.56),
        z = 39.8 - i * 6.2;
      cyl(x, 3.24, z, 0.076, 6.48, 0.076, metal);
      if (flagAnchors) flagAnchors.push({ x, z });
      else box(x - 0.813, 5.818, z, 1.68, 1.085, 0.016, 0xffffff, board.flag, 0.057, 0, 0.13);
    }
  if (!flagAnchors)
    for (const [x, z, h] of trees) {
      cyl(x, h * 0.185, z, 0.407, h * 0.37, 0.44, 0x665440);
      cyl(x, 0.537, z, 0.421, 1.1, 0.457, 0xe0d6bc);
    }
  // Short side streets are closed by low temporary barriers.
  for (const [x, z, angle, w] of [
    [-55, -4, -half, 14],
    [55, 4, half, 14],
    [0, -52, 0, 15],
    [0, north + 6, Math.PI, 13],
  ]) {
    at(x, z, angle);
    for (let i = 0; i < w; i++) {
      box(i - w * 0.5 + 0.5, 0.611, 0, 1.02, 0.371, 0.125, i % 2 ? red : white);
      if (i % 3 === 0) box(i - w * 0.5 + 0.5, 0.396, 0, 0.121, 0.81, 0.127, metal);
    }
  }
  at();
}
