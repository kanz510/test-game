import { panel, roadside } from './signs.js?day=25';
import { decay } from './ruins.js?day=24';
import { buildBatch } from '../1997/scenery.js?day=5';
import { center, span, south, north } from './route.js?day=32';
import { board } from './details.js?day=25';

const iron = 0xabb1af,
  bright = 0xc4c7c2,
  edge = 0x787f7f,
  rail = 0x939b99;
const bays = 18,
  bay = span / bays;
const crest = (t) => 1.52 + 6.9 * 4 * t * (1 - t);
const half = Math.PI / 2;

// Both levels of detail share the same load-bearing chords and deck profile.
function makeSpan(material, fine) {
  const b = buildBatch(material);
  const { box, beam, cyl } = b;
  const { grass, scatter, vines, rand } = decay(b, 1997);
  box(0, -0.18, span / 2, 6.42, 0.36, span + 0.008, 0xeeeeee, 0);
  box(0, -0.46, span / 2, 6.57, 0.27, span, edge);
  for (let j = 0; j < 11; j++) box(0, 0.006, ((j + 0.5) * span) / 11, 0.107, 0.009, 2.16, 0xe6c35b, 4);
  for (const sign of [-1, 1]) {
    const x = sign * 3.11;
    const p = (i, h = 0) => [x, h, i * bay];
    const top = (i, dy = 0) => p(i, crest(i / bays) + dy);
    box(sign * 3.99, 0.03, span / 2, 1.97, 0.22, span, 0xc5bfb3, 6);
    box(sign * 2.925, 0.151, span / 2, 0.34, 0.298, span, 0xb5afa2, 1);
    box(sign * 2.762, 0.56, span / 2, 0.125, 0.135, span, rail);
    box(sign * 3.055, 0.68, span / 2, 0.21, 0.19, span, iron);
    box(sign * 4.93, 0.595, span / 2, 0.059, 0.065, span, bright);
    box(sign * 4.93, 1.21, span / 2, 0.092, 0.105, span, bright);
    box(sign * 4.93, 0.248, span / 2, 0.09, 0.074, span, rail);
    if (fine) {
      // The gutter holds crumbled concrete, soaked paper and windblown seeds.
      for (let i = 0; i < 12; i++) {
        const z = 1.7 + i * 5.44 + 1.88 * rand();
        const x = sign * 2.61;
        scatter(sign * 2.32, 0.006, z, 0.8, 2.16, 12, i % 3 === 1);
        grass(x, 0.004, z, 0.24 + 0.29 * rand());
        grass(x, 0.004, z + 0.24, 0.14 + 0.2 * rand());
        if (i % 2 === 1) grass(sign * 2.87, 0.294, z - 0.6, 0.34 + 0.27 * rand());
      }
      for (let i = 0; i < 27; i++) {
        const off = 0.5 + 0.5 * Math.sin(37.18 * i + sign);
        const x = sign * (2.66 - 0.87 * off ** 3),
          z = span * (0.5 + 0.493 * Math.cos(i * 5.463 + sign * 0.06));
        const s = i % 23 === 2 ? 0.167 : 0.089;
        box(
          x,
          0.012,
          z,
          s,
          0.005,
          s * 0.49,
          i % 23 === 2 ? 0xacaa97 : i % 2 ? 0x8e5926 : 0xbe8732,
          -3,
          0,
          0.032,
          i * 2.84,
        );
      }
      box(sign * 3.07, 0.359, span / 2, 0.061, 0.083, span, edge);
      box(sign * 2.774, 0.625, span / 2, 0.152, 0.028, span, bright);
    }
    for (let i = 0; i < bays; i++) {
      const z = i * bay;
      beam(top(i), top(i + 1), 0.36, 0.42, iron);
      beam(p(i, 0.27), top(i), 0.28, 0.185, iron);
      const k = i < bays / 2 ? 1 : 0;
      beam(p(i + 1 - k, 0.51), top(i + k, -0.19), 0.176, 0.164, rail);
      box(sign * 4.933, 0.674, z, 0.085, 1.134, 0.082, bright);
      if (!fine) continue;
      // Riveted plates, paired flanges, knee braces and repeated open lattice panels.
      beam(top(i, 0.248), top(i + 1, 0.248), 0.424, 0.075, bright);
      beam(top(i, -0.254), top(i + 1, -0.254), 0.428, 0.071, edge);
      const h = crest(i / bays);
      if ((i + (sign === 1 ? 2 : 0)) % 4 === 0) {
        vines(sign * 2.881, h - 0.12, z, 0.42, Math.min(3.36, h * 0.74), 6, half);
        vines(sign * 2.845, 1.11, z, 0.47, 0.83, 4, half);
      }
      if (i === 10 || i === 14 || i === 5) {
        // A slack service cable remains anchored to the neighbouring plates.
        const point = (t) => [
          sign * (2.916 - 0.47 * Math.sin(t * Math.PI)),
          h * (1 - t) + crest((i + 1) / bays) * t - 0.34 - 2.22 * t * (1 - t) * 4,
          z + t * bay,
        ];
        for (let k = 0; k < 12; k++) beam(point(k / 12), point((k + 1) / 12), 0.029, 0.028, 0x211e18);
      }
      for (const offset of [-0.123, 0.123])
        box(x, (h + 0.32) * 0.5, z + offset, 0.358, h - 0.3, 0.047, bright);
      box(x, h - 0.2, z, 0.419, 0.55, 0.57, iron, 3);
      box(x, 0.721, z, 0.404, 0.92, 0.54, iron, 3);
      if (i > 0 && i < bays - 1) {
        const before = i <= 9 ? i : i + 1,
          after = i <= 9 ? i + 1 : i;
        beam(p(after, 0.55), top(before, -0.215), 0.098, 0.077, edge);
      }
      if (h > 3.3) {
        for (let j = 0; j < 5; j++) {
          const y = 1.14 + (j * (h - 1.81)) / 5;
          beam([x - 0.124, y, z + 0.103], [x + 0.124, y + (h - 1.81) / 5, z + 0.103], 0.047, 0.048, edge);
        }
      }
      for (let j = 0; j < 7; j++) {
        const step = bay / 7,
          a = z + j * step;
        if (((i === 12 && sign === 1) || (i === 8 && sign === -1)) && j > 1 && j < 6) {
          beam(
            [sign * 4.93, 0.294, a],
            [sign * (5.11 + 0.16 * rand()), 0.58 + 0.44 * rand(), a + 0.27],
            0.034,
            0.035,
            rail,
          );
          continue;
        }
        box(sign * 4.932, 0.718, a, 0.034, 0.96, 0.035, bright);
        beam([sign * 4.93, 0.294, a], [sign * 4.93, 1.172, a + step * 0.48], 0.027, 0.031, iron);
        beam([sign * 4.93, 1.172, a + step * 0.48], [sign * 4.93, 0.294, a + step], 0.027, 0.031, iron);
      }
      box(sign * 4.935, 1.276, z, 0.127, 0.108, 0.127, bright);
      box(sign * 3.18, -0.48, z, 3.57, 0.159, 0.207, edge);
      beam([sign * 3, -1.05, z], [sign * 4.8, -0.118, z], 0.13, 0.13, rail);
    }
  }
  for (let i = 3; i <= 15; i++) {
    const z = i * bay,
      y = crest(i / bays) - 0.24;
    box(0, y, z, 6.22, 0.284, 0.207, iron, 3);
    if (fine) {
      box(0, y - 0.171, z, 6.15, 0.062, 0.297, bright);
      box(0, y + 0.138, z, 6.15, 0.056, 0.267, bright);
      for (const s of [-1, 1]) {
        beam([s * 2.98, y - 0.98, z], [s * 2.48, y, z], 0.12, 0.19, iron);
        box(s * 2.71, y - 0.06, z, 0.59, 0.468, 0.245, iron, 3);
      }
      if (i === 12 || i === 7) {
        const point = (t) => [
          -2.79 + 5.58 * t,
          y - 0.145 - 1.46 * 4 * t * (1 - t),
          z + 0.44 * Math.sin(Math.PI * t),
        ];
        for (let j = 0; j < 16; j++) beam(point(j / 16), point((j + 1) / 16), 0.033, 0.031, 0x1c1b18);
      }
      if (i % 3 === 0) {
        box(0, y - 0.236, z, 0.727, 0.13, 0.271, edge);
        box(0, y - 0.315, z, 0.638, 0.035, 0.209, 0xf6f4da);
      }
    }
    if (i < 15)
      for (const s of [-1, 1])
        beam([s * 2.96, y + 0.1, z], [-s * 2.96, crest((i + 1) / bays) - 0.14, z + bay], 0.102, 0.102, rail);
  }
  box(0, 0.005, 0.03, 5.45, 0.011, 0.082, 0x34393b);
  box(0, -3.91, 0, 10.17, 6.31, 2.81, 0xa09983, 1);
  box(0, -0.78, 0, 10.72, 0.469, 3.39, 0x979486, 1);
  for (const s of [-1, 1]) {
    cyl(5.04 * s, -3.92, 0, 2.83, 6.33, 2.83, 0x96938b);
    cyl(5.08 * s, -0.785, 0, 3.39, 0.473, 3.39, 0xb8b4a8);
  }
  const mesh = b.end();
  // Only the steelwork uses the chipped zinc finish, not the deck or paint.
  const tags = mesh.geometry.attributes.tile.array;
  for (let i = 0; i < tags.length; i++) if (tags[i] === -1) tags[i] = -2;
  return mesh;
}
export function bridge(material, stage) {
  const near = makeSpan(material, true);
  const far = makeSpan(material, false);
  const sections = [];
  for (let i = 0; i < 6; i++) {
    const z = south + span * i;
    const detail = near.clone(),
      silhouette = far.clone();
    for (const mesh of [detail, silhouette]) {
      mesh.position.set(center(z), 0, z);
      mesh.rotation.y = Math.atan2(center(z + span) - center(z), span);
      stage.add(mesh);
    }
    silhouette.visible = false;
    sections.push({ z: z + 0.5 * span, detail, silhouette });
  }
  return (z, quality, cpu) => {
    for (const s of sections) {
      s.detail.visible = !cpu && Math.abs(z - s.z) < [38, 50, 79][quality];
      s.silhouette.visible = !s.detail.visible;
    }
  };
}

export function bridgeEnds(b) {
  const { box, cyl, beam, at } = b;
  const { grass, scatter, vines } = decay(b, 2453);
  for (const [z, angle] of [
    [south, Math.PI],
    [north, 0],
  ]) {
    at(center(z), z, angle);
    for (const s of [-1, 1]) {
      box(3.11 * s, 1.076, 0, 0.487, 2.16, 0.536, iron, 3);
      box(3.11 * s, 2.17, 0, 0.577, 0.086, 0.601, bright);
      box(s * 3.11, 1.32, 0.28, 0.35, 0.51, 0.064, edge, 3);
      panel(b, board.bridge, s * 3.11, 1.39, 0.321, 0.33, 0.104, 0, false, 0.031);
    }
  }
  at();
  for (const s of [-1, 1]) {
    const x = 4.95 * s;
    beam([x + center(south), 0.94, south], [s * 6.13, 0.94, 25], 0.094, 0.083, bright);
    beam([x + center(south), 0.33, south], [s * 6.13, 0.33, 25], 0.079, 0.064, iron);
    for (let i = 0; i <= 26; i++) {
      const t = i / 26;
      box(
        (x + center(south)) * (1 - t) + s * 6.13 * t,
        0.49,
        south * (1 - t) + 25 * t,
        0.074,
        1,
        0.078,
        rail,
      );
    }
    for (let i = 0; i < 9; i++) {
      const z = 26 + i * 2.42;
      box(
        center(z) + s * (3.09 + 0.051 * (south - z)),
        0.067,
        z,
        0.3,
        0.16,
        2.44,
        0xc9c7bc,
        1,
        0,
        0,
        -s * 0.05,
      );
    }
    for (let k = 0; k < 5; k++) {
      const z = 27 + k * 4.38,
        x = center(z) + s * (2.97 + 0.051 * (south - z));
      grass(x, 0.141, z, 0.46);
      grass(x, 0.141, z + 0.35, 0.22);
      scatter(x - 0.46 * s, 0.004, z, 0.77, 2.3, 15, k % 2 === 0);
    }
    const x1 = s * 4.59;
    const tilt = s === 1 ? -0.042 : 0.016;
    const width = 1.42,
      height = 0.39,
      y = 2.45;
    // A cradle on the lower rim keeps both sides clear of the support.
    const bottom = y - height / 2;
    cyl(x1, bottom / 2, 42, 0.074, bottom, 0.074, edge);
    cyl(x1, bottom - 0.061, 42, 0.099, 0.099, 0.099, edge);
    box(x1, bottom - 0.013, 42, 0.315, 0.037, 0.062, edge, -2, tilt);
    roadside(b, board.bridge, x1, y, 42, width, height, tilt);
    if (s === -1) vines(x1 - width * 0.49, y + height * 0.47 - 0.012, 42.026, 0.09, 0.55, 2);
  }
}
