import { panel } from './signs.js?day=25';
import * as T from '../three.js';
import { buildBatch } from '../1997/scenery.js?day=5';
import { trees, north, slope } from './route.js?day=32';
import { board } from './details.js?day=25';
import { streetTree } from './trees.js?day=5';
function plant(b, x, z, h, kind, angle, close = false) {
  b.at(x, z, angle);
  // The trunk has volume. Crossed cards keep the crown full at oblique angles.
  b.leaf(0, 0, h, kind, 0);
  b.leaf(0, 0, h * 0.977, kind, Math.PI / 2);
  if (close) {
    b.leaf(0.11, 0, h * 0.92, kind, Math.PI * 0.27);
    for (let s of [-1, 1])
      b.beam([0, h * 0.259, 0], [h * 0.16 * s, h * 0.51, -0.2 * s], 0.16, 0.182, 0x69523e);
  }
}
export function banks(b) {
  const { box, at, cyl } = b;
  let seed = 49;
  const random = () => (seed = Math.imul(seed, 16807) >>> 0) / 4294967296;
  for (const side of [1, -1]) {
    const z = side > 0 ? 77 : north;
    at(0, z, side > 0 ? 0 : Math.PI);
    box(0, -2.64, -13, 1100, 4.82, 26, 0x917e62, 1);
    box(0, -0.164, -11.1, 1100, 0.231, 21.95, 0x899951, 8);
    for (const s of [-1, 1]) box(277.8 * s, -0.056, -2.2, 544.4, 0.275, 4.49, 0xb8b197, 6);
    box(0, -2.02, 0.161, 1100, 0.51, 1.81, 0xb1a889, 1);
    box(0, -0.78, 0.75, 700, 0.111, 0.141, 0x60594a);
    for (let i = -36; i < 37; i++)
      if (Math.abs(i) > 1) box(i * 2.94, -1.26, 0.75, 0.071, 1.04, 0.079, 0x554837);
    for (let j = -11; j <= 11; j++) {
      if (Math.abs(j) < (side === 1 ? 4 : 1)) continue;
      const height = 4.8 + random() * 10;
      box(j * 21 + 5, height * 0.5, -130, 17 + random() * 6, height, 11, 0xccbc9f, 2);
    }
    for (let index = 0; index < 112; index++) {
      const x = (random() - 0.5) * 700;
      if (Math.abs(x) < 10) continue;
      plant(
        b,
        x,
        z - side * (6 + random() * 14),
        7 + random() * 10,
        random() < 0.068 ? 0 : random() < 0.55 ? 1 : 2,
        random() * 3,
      );
    }
  }
  for (const i of [-1, 1])
    for (let k = 0; k < 13; k++) {
      const x = i * (15 + k * 6.4),
        z = 57 + Math.sin(x * 0.1) * 4;
      plant(b, x, z, 9 + random() * 7, k % 6 === 2 ? 0 : k % 3 === 2 ? 2 : 1, random() * 2);
    }
  for (let i = 0; i < 13; i++) plant(b, 16 + i * 7, 33 + slope * i * 7, 10 + random() * 4.5, 3, random() * 2);
  for (const [x, z, h, kind] of trees) {
    const angle = random() * 2;
    if (b.art?.has(10 + kind) && Math.abs(x) < 37 && z > -39) {
      const size = h / [8.39, 11.46, 8.29][kind];
      const near = b.art.place(b.stage, 10 + kind, x, z, angle, 0, [size * 0.76, size, size * 0.76]);
      const cards = buildBatch(b.leafMaterial, false, true);
      cards.leaf(x, z, h, kind, angle);
      cards.leaf(x, z, h, kind, angle + Math.PI / 2);
      const far = cards.end();
      far.visible = false;
      b.stage.add(far);
      b.canopies.push({ near, far, x, z });
      continue;
    }
    if (b.crown && Math.abs(x) < 37 && z > -39) {
      let state = Math.floor(100000 * angle) + 1;
      streetTree(b, x, z, h, kind, () => (state = Math.imul(state, 16807) >>> 0) / 4294967296);
    } else plant(b, x, z, h, kind, angle, true);
  }
  for (const side of [-1, 1])
    for (let i = 0; i < 7; i++)
      plant(b, side * (10 + random() * 2), -61 - i * 12, 9 + random() * 4.3, i % 3, random() * 2);
  for (let i = 0; i < 15; i++) {
    const x = -16 - i * 5.9;
    at(x, -14.5 + x * slope, -0.081);
    box(0, 1, 0, 6, 0.73, 0.44, 0xf5e8bd, 2);
    box(0, 0.362, 0, 6, 0.727, 0.38, 0xbfad8e, 2);
    box(0.02, 0.947, 0, 0.537, 1.923, 0.612, 0xf4e9cf);
    box(0.02, 1.924, 0, 0.616, 0.192, 0.682, 0xf2eee1);
    if (i % 2 === 0) plant(b, x - 1, -21 + x * slope, 7 + random() * 6, 1, random() * 2);
  }
  at();
  // Small groups of ixora and groundcover between the river walk and the road.
  for (let side of [-1, 1]) {
    for (let strip = 0; strip < 3; strip++) {
      const x = side * (8.6 + strip * 2.67);
      for (let j = 0; j < 12; j++) {
        const z = 23.55 + j * 1.19 + random() * 0.92;
        at(x + 0.41 * random(), z, random());
        const height = 0.74 + random() * 0.83;
        b.leaf(0, 0, height, 4, 0.3);
        b.leaf(0, 0, height * 0.94, 4, 1.9);
      }
    }
    for (let j = 0; j < 8; j++) {
      at(8.81 * side, 24.23 + j * 1.53);
      box(0, 0.047, 0, 1.08, 0.218, 1.507, 0x8d7960, 1);
    }
  }
  at();
  // Low planting beds away from the zebra crossings, and a second layer of trees in the park.
  for (const side of [-1, 1]) {
    for (let i = 0; i < 18; i++) {
      const x = side * (17.2 + i * 2.55);
      const z = 13.6 + slope * x + random() * 0.32;
      at(x, z, -Math.atan(slope));
      box(0, 0.091, 0, 2.57, 0.335, 1.58, 0x92836a, 1);
      for (let j = 0; j < 4; j++) {
        const h = 0.62 + random() * 0.55,
          offset = 0.28 + random() * 0.42;
        b.leaf(-1 + j * 0.704, 0, h + 0.31, 4, offset);
        b.leaf(-1 + j * 0.704, 0, h + 0.28, 4, -offset);
      }
    }
    for (let i = 0; i < 9; i++) {
      const x = side * (23.5 + i * 6.2);
      plant(b, x, 24.4 + random() * 7, 8 + random() * 5, i % 3 === 1 ? 3 : 1, random() * 4);
    }
    at();
    for (let i = 0; i < 275; i++) {
      let x = side * (6.08 + random() * 22),
        z = random() * 35 - 11;
      if (Math.abs(z - slope * x) > 7.28 && z < 22) continue;
      const fall = i % 9 === 0 ? 0.128 : 0.08;
      box(
        x,
        0.016,
        z,
        fall,
        0.007,
        fall * 0.56,
        [0xb76533, 0x856522, 0xb29434, 0xa09242, 0x98462b][i % 5],
        -1,
        0,
        0.05,
        random() * 3,
      );
    }
  }
  at();
  // Pavement, stone stairs and landings at the southern end of the river walk.
  for (let s of [-1, 1]) {
    for (let j = 0; j < 12; j++)
      box(s * (7 + j * 0.447), -0.098 - j * 0.129, 52.58, 0.471, 0.19, 2.59, 0xc0b4a1, 1);
    box(s * 19, -0.138, 52.58, 13.48, 0.191, 2.58, 0xb4aa94, 6);
    for (let j = 0; j < 6; j++) {
      const x = s * (14 + j * 7.8);
      cyl(x, 0.814, 41, 0.104, 1.65, 0.106, 0x53483c);
      b.ball(x, 1.79, 41, 0.463, 0.462, 0.46, 0xfaf1d7);
    }
  }
  panel(b, board.riverside, -26, 1.912, 43, 4.67, 0.636, -0.023, true, 0.085);
  for (const x of [-28, -24]) box(x, 0.856, 43, 0.079, 1.72, 0.109, 0x4f493a);
}

function boat(material) {
  const { box, beam, cyl, end } = buildBatch(material);
  const yellow = 0xffbb31,
    paint = 0x218da1;
  box(0, 0.381, 0, 14.52, 0.762, 3.177, paint);
  box(0, 0.673, 0, 14.82, 0.143, 3.37, yellow);
  box(-1.222, 1.462, 0, 10.473, 1.46, 2.86, 0xf8ecda);
  box(-1.121, 2.276, 0, 11.801, 0.155, 3.49, 0x377f91);
  box(-1.121, 2.394, 0, 11.73, 0.126, 3.511, yellow);
  for (const s of [-1, 1]) {
    for (let i = 0; i < 7; i++) box(-5.46 + 1.4 * i, 1.696, s * 1.439, 1.197, 0.879, 0.037, 0x26454c, 7);
    beam([5.927, 0.722, s * 1.2], [7.118, 2.126, s * 1.2], 0.556, 0.655, yellow);
    box(7.55, 2.226, s * 1.21, 1.56, 0.652, 0.631, yellow);
    box(8.021, 2.051, s * 1.21, 0.827, 0.16, 0.666, 0xb02e19);
    cyl(7.424, 2.39, s * 1.501, 0.212, 0.065, 0.212, 0x2e2a20, 0, Math.PI / 2);
    for (let j = 0; j < 5; j++)
      box(6.937 - 0.223 * j, 2.621 - j * 0.266, s * 1.21, 0.26, 0.31, 0.377, 0xd53e17, -1, 0, 0, 0.55);
  }
  cyl(-6.81, 2.091, 0, 0.06, 3.18, 0.061, 0x462f21);
  box(-7.536, 3.167, 0, 1.473, 0.945, 0.02, 0xffffff, board.flag);
  return end();
}
export function traffic(parent, mat) {
  const first = boat(mat);
  const boats = [first, first.clone(), first.clone()];
  for (const mesh of boats) parent.add(mesh);
  const birds = new T.BufferGeometry();
  const points = new Float32Array(9 * 12);
  birds.setAttribute('position', new T.BufferAttribute(points, 3));
  const flock = new T.LineSegments(birds, new T.LineBasicMaterial({ color: 0x354243 }));
  flock.frustumCulled = false;
  parent.add(flock);
  return (t) => {
    for (const [i, m] of boats.entries()) {
      const s = i === 1 ? -1 : 1;
      m.position.set(
        i === 2 ? -34 : Math.sin(0.027 * t + 2.25 + i * 2.14) * 72,
        -4.57 + Math.sin(t * 1.68 + i) * 0.078,
        [159, 315, 84][i],
      );
      m.rotation.z = Math.sin(t * 1.94) * 0.018;
      m.rotation.y = (i === 2 ? 0.12 : Math.cos(0.027 * t + 2.25 + i * 2.14) < 0 ? Math.PI : 0) + s * 0.014;
    }
    for (let i = 0; i < 9; i++) {
      const x = Math.sin(t * 0.079 + i * 0.073) * 37 + 7,
        y = 14 + Math.sin(i * 6.14) * 2 + i * 0.082,
        z = 99 + Math.cos(i * 3.1) * i;
      const flap = Math.sin(t * 9 + i * 12.2) * 0.337;
      points.set([x - 0.529, y + flap, z, x, y, z, x, y, z, x + 0.529, y + flap, z], i * 12);
    }
    birds.attributes.position.needsUpdate = true;
  };
}
