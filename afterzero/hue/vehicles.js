import * as T from '../three.js';
import { buildBatch } from '../1997/scenery.js?day=5';
import { parking } from './route.js?day=32';
import { board } from './details.js?day=25';
import { distantVehicle } from './street.js?day=32';
import { rod, shell } from './forms.js?day=5';

const paint = 10,
  rubber = 11,
  alloy = 12,
  glass = 7;
const body = 0xffffff,
  black = 0x1b1d21,
  tyre = 0x222327,
  chrome = 0xbfc6c6,
  steel = 0x535b61,
  amber = 0xf7891e;
const tau = Math.PI * 2,
  half = Math.PI * 0.5;
const rings = new Map();
function hoop(b, x, y, z, r, t, w, c, tile, segments = 24) {
  const key = [r, t, segments].join('/');
  if (!rings.has(key)) rings.set(key, new T.TorusGeometry(r, t, 7, segments));
  b.shape(rings.get(key), x, y, z, 1, 1, w / t, c, tile, 0, 0, half);
}
function wheel(b, x, y, z, type) {
  const car = type === 'car',
    bike = type === 'cyclo';
  const radius = car ? 0.324 : bike ? 0.341 : 0.273;
  const thickness = car ? 0.059 : bike ? 0.019 : 0.039;
  const width = car ? 0.105 : bike ? 0.018 : 0.054;
  hoop(b, x, y, z, radius - thickness, thickness, width, tyre, rubber, 28);
  hoop(b, x, y, z, radius - 2 * thickness, 0.016, width * 0.93, chrome, alloy);
  const edge = radius - 2 * thickness - 0.012;
  const spokes = bike ? 20 : car ? 10 : 6;
  const hub = car ? 0.076 : bike ? 0.023 : 0.049;
  const spacing = bike ? 0.053 : width * 1.02;
  rod(b, [x - spacing, y, z], [x + spacing, y, z], hub, steel, alloy, 1, 12);
  if (!bike) {
    const disc = car ? 0.134 : 0.099;
    const offset = car ? 0 : -0.031;
    rod(b, [x + offset - 0.011, y, z], [x + offset + 0.011, y, z], disc, steel, alloy, 1, 16);
    hoop(b, x + offset, y, z, disc, 0.008, 0.013, chrome, alloy);
    b.box(x + offset, y + disc * 0.3, z - disc * 0.85, 0.061, 0.083, 0.042, 0x41383a);
  }
  for (let i = 0; i < spokes; i++) {
    const a = (i * tau) / spokes,
      f = car ? Math.sign(x) * width * 0.85 : bike ? 0 : 0.023;
    const bend = bike ? (i % 2 ? 0.16 : -0.16) : car ? (i % 2 ? 0.13 : -0.13) : 0.21;
    const first = [
      x + (bike ? (i % 2 ? 0.021 : -0.021) : f * 0.63),
      y + hub * 0.69 * Math.sin(a),
      z + hub * 0.69 * Math.cos(a),
    ];
    const last = [x + f, y + (edge + 0.014) * Math.sin(a + bend), z + (edge + 0.014) * Math.cos(a + bend)];
    if (bike) b.beam(first, last, 0.006, 0.006, chrome);
    else rod(b, first, last, car ? 0.024 : 0.016, i % 2 || car ? chrome : steel, alloy, 0.65, 5);
  }
  if (car)
    for (let i = 0; i < 5; i++) {
      const a = (i * tau) / 5;
      b.cyl(
        x + Math.sign(x) * 0.107,
        y + 0.044 * Math.sin(a),
        z + 0.044 * Math.cos(a),
        0.019,
        0.014,
        0.019,
        chrome,
        half,
      );
    }
}

// The scooter faces local -Z. The body rests on the stand and both tyre contacts.
function motorbike(b, classic, accessory) {
  if (accessory) {
    const cream = 0xf6e8c5,
      teal = 0x125152;
    if (accessory !== 'street') {
      const dome = new T.SphereGeometry(1, 16, 7, 0, Math.PI * 2, 0, 1.6);
      b.shape(dome, 0, 0.794, 0.206, 0.153, 0.161, 0.169, cream);
      b.cyl(0, 0.79, 0.206, 0.314, 0.023, 0.346, black);
      b.box(0, 0.807, 0.055, 0.251, 0.018, 0.139, black, -1, 0, 0.12);
      for (const s of [-1, 1]) {
        b.box(0.149 * s, 0.836, 0.204, 0.012, 0.03, 0.043, teal);
        rod(b, [s * 0.125, 0.795, 0.19], [s * 0.15, 0.711, 0.114], 0.01, black);
      }
    }
    if (accessory === 'delivery') {
      b.box(0, 0.882, 0.706, 0.55, 0.035, 0.556, steel, alloy);
      b.box(0, 1.135, 0.706, 0.58, 0.468, 0.54, teal);
      b.box(0, 1.362, 0.706, 0.605, 0.07, 0.57, 0x216564);
      b.box(0, 1.318, 0.706, 0.598, 0.019, 0.559, black);
      b.box(0, 0.968, 0.706, 0.588, 0.031, 0.548, 0xe79637);
      b.box(0, 1.149, 0.98, 0.407, 0.109, 0.012, cream, 36);
      for (const s of [-1, 1]) {
        rod(b, [s * 0.15, 0.71, 0.58], [s * 0.253, 0.88, 0.84], 0.013, chrome, alloy);
        b.box(s * 0.295, 1.148, 0.706, 0.015, 0.11, 0.393, cream, 36);
        b.box(s * 0.241, 1.144, 0.706, 0.032, 0.51, 0.578, black);
        b.box(s * 0.241, 1.249, 0.999, 0.051, 0.044, 0.014, steel, alloy);
        for (const z of [0.47, 0.942]) b.box(s * 0.29, 1.116, z, 0.016, 0.42, 0.028, black);
      }
    }
  }
  const { box, ball } = b;
  wheel(b, 0, 0.273, -0.623, 'scooter');
  wheel(b, 0, 0.273, 0.62, 'scooter');
  const axle = [0, 0.273, 0.62];
  rod(b, [-0.102, 0.273, 0.62], [-0.102, 0.323, 0.135], 0.054, steel, alloy);
  for (const s of [-1, 1]) {
    const x = s * 0.084;
    rod(b, [x, 0.267, -0.623], [x, 0.541, -0.573], 0.027, steel, alloy);
    rod(b, [x, 0.505, -0.579], [x, 0.83, -0.43], 0.018, chrome, alloy);
    rod(b, [x, 0.27, 0.625], [x, 0.666, 0.501], 0.023, steel);
    for (let j = 0; j < 6; j++)
      b.cyl(x, 0.343 + j * 0.035, 0.599 - j * 0.01, 0.069, 0.015, 0.069, 0x30343a, 0, -0.28);
    rod(b, axle, [s * 0.12, 0.275, 0.622], 0.022, chrome, alloy);
  }
  // Two-piece floor, side skirts and front mudguard.
  shell(
    b,
    [
      [-0.52, 0.286, 0.43, 0.118],
      [-0.26, 0.213, 0.33, 0.2],
      [0.055, 0.21, 0.324, 0.195],
      [0.363, 0.24, 0.451, 0.156],
    ],
    black,
    rubber,
  );
  shell(
    b,
    [
      [-0.46, 0.247, 0.395, 0.135],
      [-0.26, 0.228, 0.27, 0.203],
      [0.148, 0.239, 0.29, 0.198],
      [0.463, 0.336, 0.41, 0.189],
    ],
    body,
    paint,
  );
  for (let i = 0; i < 5; i++) box(0, 0.334, -0.25 + 0.059 * i, 0.33, 0.01, 0.011, 0x4b4b4a);
  shell(
    b,
    [
      [-0.899, 0.431, 0.463, 0.05],
      [-0.799, 0.487, 0.556, 0.088],
      [-0.643, 0.521, 0.607, 0.103],
      [-0.457, 0.477, 0.554, 0.091],
      [-0.362, 0.339, 0.442, 0.075],
    ],
    body,
    paint,
  );
  const shoulder = classic ? 0.253 : 0.212;
  shell(
    b,
    [
      [-0.646, 0.583, 0.709, 0.093],
      [-0.573, 0.477, 0.9, 0.182],
      [-0.481, 0.361, 0.961, shoulder],
      [-0.396, 0.29, 0.947, shoulder * 0.93],
      [-0.331, 0.259, 0.818, 0.176],
      [-0.242, 0.249, 0.37, 0.147],
    ],
    body,
    paint,
  );
  shell(
    b,
    [
      [-0.407, 0.407, 0.936, 0.14],
      [-0.319, 0.329, 0.872, 0.147],
      [-0.269, 0.312, 0.417, 0.155],
    ],
    black,
    rubber,
  );
  box(0, 0.856, -0.569, 0.111, 0.021, 0.018, chrome, alloy, -0.03, -0.24);
  for (const s of [-1, 1]) {
    rod(b, [s * 0.129, 0.562, -0.629], [s * 0.189, 0.83, -0.535], 0.011, chrome, alloy);
    box(s * 0.155, 0.743, -0.586, 0.046, 0.188, 0.041, 0xf8e4bc, alloy, s * -0.22, -0.32);
    box(s * 0.136, 0.674, -0.613, 0.036, 0.043, 0.022, amber);
  }
  // Curved rear panels, dark belt line and two-level leather saddle.
  const rounded = classic ? 0.83 : 0.51;
  shell(
    b,
    [
      [-0.04, 0.272, 0.381, 0.119],
      [0.037, 0.261, 0.692, 0.147],
      [0.193, 0.26, 0.739, 0.232],
      [0.441, 0.291, 0.759, 0.262],
      [0.66, 0.454, 0.83, 0.249],
      [0.817, 0.588, 0.841, 0.193],
      [0.89, 0.658, 0.799, 0.096],
    ],
    body,
    paint,
    rounded,
  );
  shell(
    b,
    [
      [0.035, 0.652, 0.695, 0.124],
      [0.16, 0.667, 0.771, 0.188],
      [0.364, 0.674, 0.778, 0.215],
      [0.548, 0.712, 0.84, 0.219],
      [0.737, 0.766, 0.868, 0.192],
      [0.812, 0.785, 0.846, 0.117],
    ],
    classic ? 0x5d3930 : 0x212026,
    accessory ? 15 : rubber,
    0.54,
  );
  for (const s of [-1, 1]) {
    rod(b, [s * 0.212, 0.496, 0.207], [s * 0.245, 0.66, 0.585], 0.01, chrome, alloy);
    rod(b, [s * 0.245, 0.66, 0.585], [s * 0.166, 0.748, 0.83], 0.01, chrome, alloy);
    rod(b, [s * 0.195, 0.762, 0.608], [s * 0.178, 0.85, 0.917], 0.014, chrome, alloy);
    box(s * 0.219, 0.362, 0.181, 0.105, 0.038, 0.136, steel, alloy, 0, -0.16);
    ball(s * 0.146, 0.712, 0.839, 0.116, 0.072, 0.089, amber);
  }
  rod(b, [-0.181, 0.85, 0.917], [0.181, 0.85, 0.917], 0.014, chrome, alloy);
  box(0, 0.632, 0.828, 0.192, 0.351, 0.049, black, rubber, 0, 0.29);
  box(0, 0.539, 0.841, 0.224, 0.164, 0.019, 0xe4dccb, board.bike, 0, 0.29);
  box(0, 0.721, 0.875, 0.26, 0.101, 0.043, 0xcd2416, -1, 0, 0.23);
  box(0, 0.751, 0.903, 0.214, 0.012, 0.005, 0xff684d);
  rod(b, [0.122, 0.259, 0.147], [0.192, 0.373, 0.867], 0.066, black, rubber, 1, 12);
  rod(b, [0.19, 0.381, 0.85], [0.195, 0.386, 0.891], 0.049, steel, alloy);
  box(0.215, 0.357, 0.597, 0.068, 0.075, 0.43, chrome, alloy, 0, -0.165);
  box(-0.145, 0.31, 0.431, 0.134, 0.149, 0.433, 0x343941, rubber, 0, 0.06);
  rod(b, [-0.117, 0.252, 0.091], [-0.285, -0.016, 0.136], 0.016, black);
  box(-0.29, -0.018, 0.13, 0.077, 0.021, 0.081, black);
  // Hand controls, stalks and mirrors, with a separate glass on the rider side.
  rod(b, [0, 0.791, -0.415], [0, 1.055, -0.37], 0.052, steel, alloy);
  rod(b, [-0.354, 1.01, -0.322], [0.354, 1.01, -0.322], 0.019, chrome, alloy);
  shell(
    b,
    [
      [-0.557, 0.98, 1.126, 0.112],
      [-0.442, 0.921, 1.151, 0.214],
      [-0.314, 0.96, 1.149, 0.178],
      [-0.256, 1.003, 1.115, 0.119],
    ],
    body,
    paint,
  );
  box(0, 1.106, -0.282, 0.187, 0.045, 0.082, 0x354852, glass, 0, 0.31);
  const lensWidth = classic ? 0.196 : 0.303;
  ball(0, 1.049, -0.527, lensWidth + 0.041, 0.187, 0.155, chrome);
  ball(0, 1.059, -0.555, lensWidth, 0.156, 0.124, 0xd0e5e9);
  box(0, 1.084, -0.618, lensWidth * 0.48, 0.015, 0.007, 0xfffffa);
  for (const s of [-1, 1]) {
    rod(b, [s * 0.236, 1.013, -0.326], [s * 0.367, 0.996, -0.301], 0.025, black, rubber);
    rod(b, [s * 0.21, 1.009, -0.368], [s * 0.355, 0.971, -0.368], 0.009, chrome, alloy);
    rod(b, [s * 0.171, 1.082, -0.396], [s * 0.219, 1.207, -0.411], 0.009, chrome, alloy);
    rod(b, [s * 0.219, 1.207, -0.411], [s * 0.314, 1.25, -0.431], 0.009, steel, alloy);
    ball(s * 0.323, 1.26, -0.43, 0.178, 0.112, 0.07, black);
    box(s * 0.323, 1.26, -0.404, 0.133, 0.073, 0.013, 0xa5b9c3, glass, s * 0.13, 0.12, -s * 0.1);
  }
}

function car(b) {
  const { box, ball } = b;
  // Rounded shells, a continuous glasshouse and a narrow painted roof.
  shell(
    b,
    [
      [-2.19, 0.22, 0.584, 0.611],
      [-2.127, 0.17, 0.706, 0.804],
      [-1.839, 0.173, 0.829, 0.882],
      [-1.12, 0.181, 0.894, 0.913],
      [-0.74, 0.17, 0.927, 0.914],
      [0.654, 0.171, 0.947, 0.905],
      [1.479, 0.176, 1.016, 0.911],
      [2.04, 0.211, 0.949, 0.866],
      [2.181, 0.267, 0.82, 0.71],
    ],
    body,
    paint,
    0.37,
    24,
  );
  shell(
    b,
    [
      [-1.265, 0.806, 0.855, 0.759],
      [-1.026, 0.802, 1.035, 0.812, 0, 0.94],
      [-0.527, 0.817, 1.389, 0.831, 0, 0.845],
      [-0.353, 0.819, 1.456, 0.843, 0, 0.824],
      [0.704, 0.846, 1.463, 0.847, 0, 0.807],
      [0.912, 0.871, 1.418, 0.843, 0, 0.813],
      [1.584, 0.901, 1.038, 0.793, 0, 0.939],
      [1.724, 0.895, 0.96, 0.725],
    ],
    0x25343e,
    glass,
    0.38,
    20,
  );
  shell(
    b,
    [
      [-0.519, 1.378, 1.426, 0.648],
      [-0.32, 1.393, 1.487, 0.688],
      [0.508, 1.414, 1.494, 0.691],
      [0.93, 1.369, 1.441, 0.685],
    ],
    body,
    paint,
    0.58,
  );
  // Lower grille, air intakes, the front badge and the boot.
  box(0, 0.41, -2.187, 1.023, 0.345, 0.047, 0x1b2024, rubber);
  for (let i = 0; i < 5; i++) box(0, 0.29 + i * 0.059, -2.216, 0.939 + i * 0.029, 0.014, 0.016, steel, alloy);
  box(0, 0.648, -2.16, 0.96, 0.108, 0.044, 0x252526);
  box(0, 0.697, -2.174, 1.15, 0.022, 0.049, chrome, alloy);
  ball(0, 0.666, -2.19, 0.148, 0.093, 0.031, chrome);
  box(0, 0.44, -2.237, 0.44, 0.118, 0.022, 0xffffff, board.plate);
  box(0, 0.637, 2.18, 0.618, 0.189, 0.028, black);
  box(0, 0.637, 2.202, 0.477, 0.134, 0.021, 0xffffff, board.plate);
  box(0, 0.762, 2.186, 1.17, 0.028, 0.038, chrome, alloy);
  box(0, 0.277, 2.15, 1.455, 0.115, 0.075, black, rubber);
  for (const s of [-1, 1]) {
    for (const z of [-1.373, 1.383]) {
      wheel(b, s * 0.834, 0.327, z, 'car');
      for (let j = 0; j < 9; j++) {
        const arch = (a) => [s * 0.909, 0.325 + 0.374 * Math.sin(a), z + 0.38 * Math.cos(a)];
        rod(b, arch((j * Math.PI) / 9), arch(((j + 1) * Math.PI) / 9), 0.019, 0x343536, rubber, 1, 5);
      }
    }
    for (const [a, z, end, thick] of [
      [-1.176, -0.452, 1.407, 0.053],
      [0.148, 0.13, 1.44, 0.063],
      [1.456, 0.815, 1.426, 0.101],
    ]) {
      rod(
        b,
        [s * 0.838, 0.862, a],
        [s * 0.676, end, z],
        thick,
        a === 0.148 ? black : body,
        a === 0.148 ? rubber : paint,
      );
    }
    rod(b, [s * 0.697, 1.4, -0.441], [s * 0.669, 1.424, 0.85], 0.037, body, paint);
    rod(b, [s * 0.854, 0.89, -1.171], [s * 0.856, 0.968, 1.448], 0.015, chrome, alloy);
    box(s * 0.895, 0.26, 0, 0.052, 0.108, 1.977, 0x303234, rubber);
    for (const z of [-0.922, 0.106, 0.982]) {
      box(s * 0.913, 0.564, z, 0.011, 0.568, 0.012, 0x373431);
      if (z > 0) box(s * 0.919, 0.765, z - 0.175, 0.042, 0.044, 0.166, chrome, alloy);
    }
    box(s * 0.7, 0.627, -2.105, 0.496, 0.159, 0.137, steel, alloy, s * 0.082, -0.095, -0.295 * s);
    box(s * 0.69, 0.648, -2.132, 0.451, 0.111, 0.144, 0xdae5e5, alloy, s * 0.082, -0.095, -0.295 * s);
    box(s * 0.69, 0.627, -2.203, 0.391, 0.023, 0.021, 0xf4f7ec, alloy, s * 0.079, 0, -0.295 * s);
    box(s * 0.712, 0.337, -2.105, 0.184, 0.113, 0.126, black, rubber, 0, 0, -0.37 * s);
    ball(s * 0.708, 0.323, -2.166, 0.108, 0.063, 0.026, 0xc7d0c8);
    box(s * 0.681, 0.773, 2.096, 0.413, 0.155, 0.127, 0xaa211c, -1, s * 0.094, 0.014, 0.307 * s);
    box(s * 0.683, 0.789, 2.153, 0.389, 0.036, 0.043, 0xff7261, -1, s * 0.094, 0, 0.307 * s);
    rod(b, [s * 0.783, 0.971, -0.822], [s * 0.984, 1, -0.75], 0.037, black);
    ball(s * 0.968, 1.021, -0.77, 0.24, 0.132, 0.199, body);
    box(s * 0.968, 1.025, -0.689, 0.167, 0.083, 0.03, 0x92a5ad, glass, 0, 0, -s * 0.16);
  }
  for (const x of [-0.461, 0.146]) rod(b, [x, 0.917, -1.164], [x + 0.472, 0.956, -1.136], 0.012, black);
}

// Passenger seat in front, driver saddle above the single rear wheel.
function cyclo(b) {
  const { box, ball } = b;
  wheel(b, 0, 0.341, 0.865, 'cyclo');
  for (const s of [-1, 1]) {
    const x = s * 0.455;
    wheel(b, x, 0.341, -0.62, 'cyclo');
    for (const z of [-0.6, -0.075]) rod(b, [x, 0.332, -0.62], [s * 0.363, 0.525, z], 0.022, chrome, alloy);
    rod(b, [s * 0.37, 0.252, -0.98], [s * 0.37, 0.66, 0.098], 0.022, chrome, alloy);
    rod(b, [s * 0.379, 0.831, -0.647], [s * 0.379, 0.853, 0.101], 0.02, chrome, alloy);
    rod(b, [s * 0.379, 0.839, -0.635], [s * 0.369, 0.414, -0.685], 0.019, chrome, alloy);
    for (let i = 0; i < 4; i++)
      rod(
        b,
        [s * 0.406, 0.639, 0.021],
        [s * 0.445, 1.618 + 0.107 * Math.sin(i), 0.166 - i * 0.336],
        0.012,
        chrome,
        alloy,
      );
    rod(b, [s * 0.078, 0.348, 0.85], [s * 0.051, 1.082, 0.681], 0.018, chrome, alloy);
    rod(b, [s * 0.075, 0.348, 0.855], [s * 0.078, 0.327, 0.422], 0.018, chrome, alloy);
    rod(b, [s * 0.387, 1.113, 0.265], [s * 0.26, 1.117, 0.338], 0.022, black);
  }
  rod(b, [-0.46, 0.34, -0.62], [0.46, 0.34, -0.62], 0.027, chrome, alloy);
  box(0, 0.248, -0.909, 0.737, 0.075, 0.421, 0x373332);
  box(0, 0.39, -0.66, 0.701, 0.321, 0.057, chrome, alloy);
  box(0, 0.55, -0.289, 0.763, 0.166, 0.627, body, paint);
  box(0, 0.877, 0.036, 0.764, 0.705, 0.137, body, paint, 0, 0.133);
  for (let j = -4; j <= 4; j++) box(j * 0.078, 0.876, -0.038, 0.012, 0.561, 0.021, 0x71211a, -1, 0, 0.133);
  rod(b, [0, 0.37, 0.426], [0, 1.048, 0.652], 0.039, steel, alloy);
  rod(b, [0, 0.375, 0.414], [0, 0.988, 0.252], 0.022, chrome, alloy);
  rod(b, [0, 1.116, 0.318], [0, 0.7, 0.136], 0.019, chrome, alloy);
  rod(b, [-0.256, 1.119, 0.323], [0.256, 1.119, 0.323], 0.018, chrome, alloy);
  rod(b, [-0.38, 0.568, 0.07], [0, 0.348, 0.482], 0.021, chrome, alloy);
  rod(b, [0.38, 0.568, 0.07], [0, 0.348, 0.482], 0.021, chrome, alloy);
  hoop(b, 0.063, 0.349, 0.395, 0.096, 0.011, 0.009, steel, alloy);
  ball(0, 1.106, 0.696, 0.281, 0.115, 0.34, black);
  shell(
    b,
    [
      [-0.941, 1.598, 1.693, 0.466],
      [-0.821, 1.61, 1.783, 0.483],
      [-0.27, 1.64, 1.823, 0.49],
      [0.12, 1.56, 1.736, 0.456],
      [0.232, 1.314, 1.583, 0.416],
    ],
    body,
    paint,
    0.63,
  );
  for (let i = -6; i <= 6; i++) ball(0.069 * i, 1.608, -0.929, 0.088, 0.122, 0.035, 0xa32218);
  rod(b, [-0.451, 1.66, -0.947], [0.451, 1.66, -0.947], 0.017, 0xf1cf7c);
}

function tinted(source, color) {
  const g = new T.BufferGeometry();
  for (const [name, attribute] of Object.entries(source.attributes)) g.setAttribute(name, attribute);
  g.setIndex(source.index);
  const tones = source.attributes.tone.clone();
  const paintColor = new T.Color(color).convertLinearToSRGB();
  for (let i = 0; i < tones.count; i++) {
    if (source.attributes.tile.getX(i) === paint) tones.setXYZ(i, paintColor.r, paintColor.g, paintColor.b);
  }
  g.setAttribute('tone', tones);
  g.computeBoundingSphere();
  return g;
}

// Shared packed model export decoded once for visible near scooters.
// Layout: count, signed millimetre fractions, UV, normal, padding, indices.
function readScooter(buffer) {
  if (!buffer) return null;
  const n = new DataView(buffer).getUint32(0, true);
  const g = new T.BufferGeometry();
  const pos = Float32Array.from(new Int16Array(buffer, 4, n * 3), (x) => x / 16000);
  g.setAttribute('position', new T.BufferAttribute(pos, 3));
  g.setAttribute('uv', new T.BufferAttribute(new Uint16Array(buffer, 4 + 6 * n, n * 2), 2, true));
  g.setAttribute('normal', new T.BufferAttribute(new Int8Array(buffer, 4 + 10 * n, n * 3), 3, true));
  // Mark the saddle in object space to shade it as leather.
  const tones = new Uint8Array(n * 3);
  for (let i = 0; i < n; i++) {
    const y = pos[i * 3 + 1],
      z = pos[i * 3 + 2];
    tones[3 * i] = Math.round(
      255 * Math.min(1, Math.max(0, (y - 0.695 - 0.12 * z) * 24)) * Math.min(1, Math.max(0, (z + 0.05) * 18)),
    );
  }
  g.setAttribute('tone', new T.BufferAttribute(tones, 3, true));
  g.setAttribute('tile', new T.BufferAttribute(new Float32Array(n).fill(14), 1));
  g.setIndex(new T.BufferAttribute(new Uint16Array(buffer, 4 + 13 * n + (n % 2)), 1));
  g.computeBoundingSphere();
  return g;
}
export function parkedVehicles(stage, mat, scooterFile, art) {
  const tripo = readScooter(scooterFile);
  const templates = new Map(),
    parked = [];
  function model(type) {
    if (!templates.has(type)) {
      const b = buildBatch(mat);
      if (type === 'car') car(b);
      else if (type === 'cyclo') cyclo(b);
      else motorbike(b, type.startsWith('classic'), type.split('/')[1]);
      templates.set(type, b.end().geometry);
    }
    return templates.get(type);
  }
  for (const [kind, x, z, angle, color] of parking) {
    const type = kind === 'scooter' && color >> 16 > 139 ? 'classic' : kind;
    const style = z === 30.4 || z === 88 ? 'delivery' : x < 0 ? 'helmet' : 'street';
    const imported = tripo && kind === 'scooter' && (z === 30.4 || z === 291 || z === 435);
    const detailed = imported ? tripo : tinted(model(kind === 'scooter' ? type + '/' + style : type), color);
    const b = buildBatch(mat);
    distantVehicle(b, kind, color);
    const mesh = b.end(),
      simple = mesh.geometry;
    const modelId = kind === 'car' ? 8 : kind === 'cyclo' ? 9 : z === 30.4 ? 5 : 5 + (parked.length % 3);
    const close = art?.place(stage, modelId, x, z, angle, 0.004);
    const lean = kind === 'scooter' ? 0.126 : 0;
    mesh.rotation.set(0, angle, lean, 'YXZ');
    mesh.position.set(x, 0.004, z);
    mesh.updateMatrix();
    mesh.matrixAutoUpdate = false;
    mesh.geometry = detailed;
    if (close) mesh.visible = false;
    stage.add(mesh);
    parked.push({
      close,
      type,
      style,
      imported,
      color,
      mesh,
      x,
      z,
      detailed,
      simple,
      large: kind !== 'scooter',
    });
  }
  return (p, quality, original = false) => {
    const reach = [8, 15, 24][quality];
    for (const item of parked) {
      const { mesh, x, z, detailed, simple, large } = item;
      const d2 = (x - p.x) ** 2 + (z - p.z) ** 2;
      if (item.close) {
        item.close.visible = !original && d2 < (reach * (large ? 2.5 : 1.9)) ** 2;
        if (item.close.visible) {
          mesh.visible = false;
          continue;
        }
      }
      mesh.visible = d2 < 158 ** 2;
      if (!mesh.visible) continue;
      const limit = reach * (large ? 1.52 : 1) + (mesh.geometry === detailed ? 2 : 0);
      mesh.geometry = d2 < limit * limit ? detailed : simple;
      if (original && item.imported && mesh.geometry === detailed)
        mesh.geometry = item.old ??= tinted(model(item.type + '/' + item.style), item.color);
    }
  };
}
