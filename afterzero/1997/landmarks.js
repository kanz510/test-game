import { atStreet } from './paths.js?hu97=1';
import { streets } from './streets.js?hu97=1';

const half = Math.PI / 2,
  red = 0xb63b24,
  terra = 0x84462d,
  gold = 0xf8cb85,
  steel = 0xa4abad,
  shadow = 0x303635;
const shopNames = [
  'CƠM HẾN',
  'HIỆU ẢNH MỸ TÂN',
  'BÚN BÒ',
  'TẠP HÓA',
  'MÈ XỬNG',
  'CÀ PHÊ',
  'TIỆM MAY',
  'NHÀ SÁCH',
  'BÁNH KHOÁI',
  'NHÀ THUỐC',
  'BÁNH BÈO',
  'SỬA XE',
];

// The local +Z side of each building faces the street.
export function architecture(level, b, signs) {
  const { at, box, cyl, beam, leaf } = b;
  const label = (text, x, y, z, w, angle = 0, color = '#183e55') =>
    signs.push({ text, x, y, z, w, angle, color });
  function house(x, z, angle, w, index, kind = index % 6) {
    at(x, z, angle);
    const h = kind >= 6 ? 8.1 : 6.2 + (index % 5) * 0.42;
    box(0, h / 2, -3.48, w, h, 6.94, 0xc6b99b, 0);
    box(0, h / 2, 0.014, w, h, 0.07, 0xffffff, -5 - kind);
    box(0, h + 0.046, -2.9, w + 0.21, 0.21, 6.56, kind === 6 || kind === 7 ? terra : 0x786954);
    box(0, h * 0.49, 0.14, w + 0.13, 0.16, 0.5, 0xa99c82);
    for (let side of [-1, 1])
      box(side * (w * 0.5 - 0.105), h / 2, 0.082, 0.17, h, 0.18, kind >= 6 ? red : 0xb7ab8b);
    if (kind < 3) {
      const c = index % 3 === 0 ? 0x31615c : index % 3 === 1 ? 0x924937 : 0x354d5d;
      box(0, 2.81, 0.93, w * 0.96, 0.1, 1.96, c, -1, 0, 0.17);
      box(0, 2.57, 1.86, w * 0.96, 0.2, 0.065, c);
      if (index % 3 === 0) box(0, 2.62, 0.6, 1.8, 0.09, 0.14, 0xffb869, -2);
    } else if (kind < 6) {
      for (let n = -2; n <= 2; n++) box(n * w * 0.21, h * 0.56, 0.41, 0.064, 1, 0.06, shadow);
      box(0, h * 0.62, 0.39, w, 0.08, 0.08, shadow);
    }
    if (index % 2 === 0 && kind < 6) {
      box(w * 0.31, h + 0.82, -0.24, 0.046, 1.7, 0.046, shadow);
      box(w * 0.31, h + 1.48, -0.24, 1.3, 0.047, 0.047, shadow);
    }
  }
  function gate(x, z, angle) {
    at(x, z, angle);
    // Twin roof tiers, side wickets and brick piers of the Quốc Học gate.
    for (const side of [-1, 1]) {
      box(side * 4.86, 1.78, 0, 1.48, 3.56, 1.42, red, 0);
      box(side * 2.66, 2.7, 0, 0.98, 5.4, 1.64, red, 0);
      for (let x of [2.66, 4.86]) {
        for (let y of [0.22, 0.56, 3.44]) box(side * x, y, 0, x > 4 ? 1.62 : 1.18, 0.21, 1.86, 0xc88b5b);
      }
      box(side * 3.89, 3.22, 0, 2.5, 0.76, 1.47, red);
      box(side * 2.63, 5.82, 0, 0.64, 2.6, 1.33, red);
      box(side * 1.46, 5.92, 0, 0.31, 2.42, 1, red);
      box(side * 3.78, 3.82, 0, 3.92, 0.16, 2.28, 0x655138, -1, 0.116 * side);
      box(side * 4.86, 4.16, 0, 0.32, 0.73, 0.32, red);
      box(side * 4.86, 4.57, 0, 0.63, 0.15, 0.63, gold);
      for (let k = 0; k < 12; k++)
        box(side * (2.28 + k * 0.055), 2, 0, 0.045, 3.84, 1.58, k % 2 ? 0x5c2d23 : 0x9d442e);
      box(side * 2.66, 2.05, 0.86, 0.19, 2.83, 0.04, gold);
    }
    box(0, 4.41, 0, 5.54, 1.14, 1.36, red, 0);
    box(0, 3.83, 0, 5.1, 0.18, 1.76, 0xefaa69);
    box(0, 5.2, 0, 5.59, 0.56, 1.71, red);
    for (let i = -12; i <= 12; i++) box(i * 0.212, 5.54, 0, 0.078, 0.99, 1.34, 0x903927);
    box(0, 6.73, 0, 5.5, 0.35, 1.47, red);
    box(0, 6.18, 0, 1.73, 1.25, 0.62, 0xe7b770);
    cyl(0, 6.18, 0.36, 0.89, 0.096, 0.89, red, 0, half);
    for (let [y, w] of [
      [4.98, 7.32],
      [6.89, 7.76],
    ]) {
      for (let side of [-1, 1]) {
        box(0, y + 0.23, side * 0.78, w, 0.22, 1.91, 0x836336, -1, 0, side * 0.36);
        for (let n = -14; n <= 14; n++)
          box((n * w) / 30, y + 0.32, side * 0.78, 0.081, 0.15, 1.9, 0xb78a51, -1, 0, side * 0.36);
        box(side * (w / 2 + 0.16), y + 0.17, 0, 1.09, 0.16, 3.1, 0x866239, -1, side * 0.48);
        box(side * (w / 2 + 0.59), y + 0.57, 0, 0.22, 0.46, 0.25, gold, -1, side * 0.56);
      }
      box(0, y + 0.61, 0, w + 0.56, 0.18, 0.33, terra);
      box(0, y - 0.16, 0, w + 0.1, 0.13, 3.28, 0xa54529);
    }
    for (let side of [-1, 1])
      for (let i = 0; i < 6; i++) {
        const u = side * (8.1 + i * 5);
        box(u, 1.05, 0, 5.1, 2.1, 0.48, red, 0);
        box(u, 2.13, 0, 5.17, 0.14, 0.72, terra);
        box(u, 1.42, 0, 3.9, 0.66, 0.51, 0x463228);
        for (let a = -5; a <= 5; a++) box(u + a * 0.34, 1.42, 0, 0.12, 0.72, 0.56, red);
        box(u + side * 2.32, 1.19, 0, 0.51, 2.38, 0.67, red);
      }
  }
  function bridge() {
    const nodes = streets.bridge.nodes;
    const length = nodes[0][1] - nodes[2][1],
      span = length / 6;
    const start = nodes[2][1];
    at();
    box(0, -6.1, start + length / 2, 400, 0.3, length + 6, 0x355359, -4);
    for (let i = 0; i < 7; i++) {
      const z = start + i * span,
        x = atStreet(nodes, z);
      box(x, -3.9, z, 11.6, 6, 3.34, 0xb3a997, 2);
      box(x, -0.94, z, 12, 0.54, 4.28, 0x8c8c7c, 2);
      for (let s of [-1, 1]) cyl(x + 5.75 * s, -3.9, z, 3.28, 6, 3.28, 0x8c8d87);
    }
    for (let n = 0; n < 6; n++) {
      const z0 = start + n * span;
      const rise = (t) => 0.85 + 8.11 * 4 * t * (1 - t);
      for (let s of [-1, 1]) {
        const pos = (t, h) => [atStreet(nodes, z0 + t * span) + s * 2.95, h, z0 + t * span];
        const arch = (t) => pos(t, rise(t));
        for (let i = 0; i < 20; i++) {
          const u = i / 20,
            v = (i + 1) / 20;
          beam(arch(u), arch(v), 0.35, 0.43, steel);
          beam(pos(u, rise(u) - 0.53), pos(v, rise(v) - 0.53), 0.15, 0.14, 0x838985);
          beam(pos(u, 0.24), arch(u), 0.18, 0.21, steel);
          beam(pos(u, 0.77), pos(v, 0.77), 0.25, 0.14, steel);
          beam(pos(u, 0.1), pos(v, 0.1), 0.35, 0.39, steel);
          beam(pos(i % 2 ? v : u, 0.63), arch(i % 2 ? u : v), 0.115, 0.129, 0x899596);
          beam(pos(i % 2 ? u : v, 0.63), arch(i % 2 ? v : u), 0.073, 0.085, 0x767e7d);
          const [x, , z] = pos(u, 0);
          box(x + s * 0.84, 0.048, z + span / 40, 1.5, 0.23, span / 20 + 0.02, 0x8f9390, 2);
          for (let k of [0, 1, 2]) box(x + s * 1.52, 0.56, z + (k * span) / 60, 0.066, 1.13, 0.081, steel);
          for (let y of [0.3, 1.1]) box(x + s * 1.52, y, z + span / 40, 0.1, 0.095, span / 20 + 0.09, steel);
        }
      }
      for (let i = 4; i <= 16; i += 2) {
        const z = z0 + (span * i) / 20,
          x = atStreet(nodes, z),
          h = rise(i / 20) - 0.29;
        box(x, h, z, 6.15, 0.29, 0.26, steel);
        if (i < 16) {
          for (let sign of [-1, 1])
            beam(
              [x - sign * 2.88, h, z],
              [x + sign * 2.88, rise((i + 2) / 20) - 0.29, z + span * 0.1],
              0.119,
              0.118,
              steel,
            );
        }
      }
    }
    // Suspend the entrance sign on the road side of the steel truss.
    box(-1.66, 3.84, 440.9, 2.8, 0.095, 0.1, shadow);
    box(-2.86, 3.19, 440.9, 0.12, 1.45, 0.12, shadow);
    beam([-2.85, 2.57, 440.9], [-1.39, 3.82, 440.9], 0.075, 0.075, shadow);
    for (const l of level.lights.filter((t) => t.y === 4.6)) {
      const side = Math.sign(l.x - atStreet(nodes, l.z));
      box(l.x + side * 0.57, 2.35, l.z, 0.12, 4.8, 0.12, shadow);
      box(l.x, 4.83, l.z, 1.53, 0.12, 0.16, steel);
      box(l.x - side * 0.21, 4.68, l.z, 0.75, 0.14, 0.31, 0xffc770, -2);
    }
    for (let i = -7; i < 8; i++) {
      house(i * 7.9, 472, Math.PI, 8, Math.abs(i + 10));
      if (Math.abs(i) > 1) house(i * 7.9, -10, 0, 8, Math.abs(i + 13));
    }
    at();
    box(0, -0.21, 11, 100, 0.39, 70, 0x9b9c89, 2);
    box(0, -0.46, 252, 6.32, 0.85, 410, 0x655f54, 2);
    box(0, -0.24, 464, 120, 0.39, 19, 0x998d81, 2);
  }
  function avenue(r) {
    const isLe = level.id === 6,
      isHanoi = level.id === 3;
    const line = r.nodes;
    for (let side of [-1, 1]) {
      const paths = side < 0 && isHanoi ? r.south : line;
      const offset = isLe ? 5.5 : isHanoi ? 6.36 : 5.73;
      const near = (z, w = 6) =>
        r.junctions.some(([, v, a]) => Math.sign(a) === side && Math.abs(v - z) < w + 4);
      for (let i = 1, z = r.hi - 3.6; z > r.lo; z -= 7.2, i++) {
        const x = atStreet(paths, z);
        if (near(z, 5)) continue;
        if (isHanoi && z < 25) continue;
        at(x, z, 0);
        box(side * (offset + 1.88), 0.021, 0, 3.86, 0.072, 7.26, 0xcac1a3, 2);
        box(side * offset, 0.058, 0, 0.23, 0.122, 7.22, 0xabaf9f, 2);
        if (isLe && side === 1) continue;
        if (isLe && Math.abs(z - r.school[1]) < 33) continue;
        if (level.id === 1 && side > 0 && Math.abs(z - 395) < 9) continue;
        if (isLe && z > 486 && z < 532) continue;
        if (!isLe && i % 4 === 1 && !near(z - 12, 17)) {
          for (let cable = 0; cable < 4; cable++)
            for (let k = 0; k < 5; k++) {
              const pt = (k) => [side * 8, 6.91 + cable * 0.24 - 0.15 * k * (5 - k), -k * 5.76];
              beam(pt(k), pt(k + 1), 0.026, 0.026, 0x201e1b);
            }
          box(side * 8, 3.94, 0, 0.2, 7.88, 0.2, shadow);
        }
        const seed = i + (side === 1 ? 7 : 4),
          j = (seed * 23) % 11;
        const bounds = r.facades.find(([s, a, b]) => side === s && a <= z && b >= z);
        const margin = offset + (isLe ? 5 : 4.15);
        const houseX = bounds
          ? side * Math.min(margin + 3, Math.max(margin + side * x, bounds[3]))
          : x + side * (margin + 0.15 * (j % 4));
        const angle = side * -half;
        house(houseX, z, angle, 7.36, seed, isLe ? (z < 183 ? 6 : 5) : seed % 6);
        if (i % 6 === 1 && !isLe && signs.length < 29) {
          label(
            shopNames[(i + Math.floor(i / 6) + side * 3 + 7) % 12],
            houseX - side * 0.44,
            3.9,
            z,
            4.61,
            angle,
            seed % 3 ? '#304b43' : '#873222',
          );
        }
      }
    }
    for (const [x, z, a, name] of r.junctions) {
      if (z < r.lo || z > r.hi || name === 'Hà Nội') continue;
      if (signs.length < 32)
        label(
          name.toLocaleUpperCase('vi'),
          x + Math.sign(a) * 5.75,
          2.64,
          z + 6,
          3.6,
          0.31 * -Math.sign(a),
          '#234666',
        );
      at(x, z, a);
      box(0, -0.102, 22, 9, 0.16, 46, 0xefe6cb, 4);
      box(0, 0.43, 15, 8, 0.81, 0.53, 0xafa490, 3);
      for (let k of [-1, 1]) box(k * 5.1, 3.94, 23, 1.2, 8, 23, 0xb7ab90, 0);
      box(0, 4, 44, 17, 8, 6, 0xffffff, -9);
      at();
      box(x + Math.sign(a) * 5.75, 1.24, z + 6, 0.062, 2.51, 0.069, steel);
    }
    if (level.id === 1) {
      at(7.3, 395, -half);
      box(0, 5.53, -2.1, 10, 4.11, 4.3, 0xd9bca3, -10);
      box(0, 3.76, 0.75, 10.4, 0.2, 2.18, 0x6f482e, -1, 0, 0.17);
      box(0, 7.69, -2.1, 10.43, 0.2, 5.5, 0x6f482e);
    }
    if (isLe) {
      const [x, z] = r.school;
      gate(x, z, half);
      for (let n = -2; n <= 2; n++) house(-37, z + 8 * n, half, 8.02, 3, 7);
      at(10, z, -half);
      box(0, 2.3, 0, 6.6, 4.6, 1.36, 0xb69560, 0);
      box(0, 2.6, 0.72, 4.2, 3.12, 0.2, 0x975834);
      for (let s of [-1, 1]) box(s * 4.6, 2.58, 0, 1.3, 5.16, 1.35, 0xcd9a67, 0);
      box(0, 4.83, 0, 7.3, 0.37, 1.8, terra);
      at();
      box(20, -0.37, 286, 35, 0.61, 610, 0x596948, 7);
      box(58, -2.3, 291, 70, 0.3, 640, 0x38565e, -4);
      for (let i = 0; i < 6; i++) house(-16, 492 + i * 8.3, half, 8.4, 0, 8);
    }
    if (isHanoi) {
      at();
      box(-5, -0.13, 390, 65, 0.16, 831, 0x938577, 2);
      box(-36, -0.16, -41, 191, 0.27, 177, 0x74775e, 7);
      at(-48, -48, 0.813);
      box(0, 0.003, 0, 15, 0.011, 152, 0xffffff, 4);
      for (let i = 0; i < 13; i++) house(-25 - i * 6.2, -7 - i * 5.9, 2.38, 8.7, i, 8);
      at(-93, -76, 2.37);
      for (let s of [-1, 1]) box(s * 6.5, 2.27, 0, 0.81, 4.51, 0.9, 0xeae2c0, 0);
      box(0, 4.08, 0, 15, 0.75, 0.97, 0xcac8af);
      at();
      for (let z = 30; z < 790; z += 5) {
        if (
          r.junctions.some(([, v]) => Math.abs(v - z) < 12) ||
          [119, 256, 334, 465].some((n) => Math.abs(z - n) < 8)
        )
          continue;
        const x = (atStreet(line, z) + atStreet(r.south, z)) / 2;
        box(x, 0.072, z, 1.47, 0.15, 5.1, 0x927851, 2);
        box(x, 0.234, z, 1.14, 0.32, 5.1, 0x385333, 7);
      }
    }
  }
  function circle() {
    at();
    box(0, -0.21, -42, 234, 0.38, 247, 0xb1a98e, 2);
    cyl(0, 0.19, 0, 34.5, 0.38, 34.5, 0xc5b592);
    cyl(0, 0.46, 0, 33, 0.29, 33, 0x5d7237);
    for (let i = 0; i < 36; i++) {
      const [x, z] = streets.circle.nodes[i % 28];
      at(x, z, Math.atan2(x, z));
      if (i < 28) box(0, 0.012, 0, 2.33, 0.018, 0.12, 0xe6c995);
      const a = (i * Math.PI) / 18;
      at(16.45 * Math.sin(a), 16.45 * Math.cos(a), a);
      box(0, 0.62, 0, 2.99, 1.13, 0.77, i % 2 ? 0xc9b892 : 0x9c3923);
    }
    for (const [name, [x, z], [nx, nz]] of streets.circle.spokes) {
      const a = Math.atan2(nx - x, nz - z);
      at(x, z, a);
      box(0, -0.16, 47, 12, 0.282, 95, 0xffffff, 4);
      if (name !== 'Bến Nghé')
        label(name.toLocaleUpperCase('vi'), x * 1.38, 3, z * 1.38, 4.15, Math.atan2(-x, -z));
    }
    for (let i = 0; i < 13; i++) {
      if (i < 9) house(41, -128 + i * 7.2, -half, 7.4, i + 5);
      house(-44, -34 + i * 7.2, half, 7.4, 16 - i);
      house(-46 + i * 7.2, 43, Math.PI, 7.4, i);
    }
    for (let i = 0; i < 7; i++) house(40 + 4.9 * i, -14 - 5.1 * i, -2.34, 7.3, i);
    for (let i = 0; i < 8; i++) house(33 + i * 5.2, -69 - i * 5, 0.79, 7.38, i + 2);
    for (let i = 0; i < 7; i++) house(-41 - i * 6, -35 - i * 5, 0.77, 7.9, i + 2);
    for (let i = 0; i < 9; i++) {
      const a = (Math.PI * 2 * i) / 9;
      at(19 * Math.sin(a), 19 * Math.cos(a), a);
      box(0, 2.31, 0, 0.13, 4.62, 0.13, 0x535955);
      box(0, 4.67, 0, 0.55, 0.2, 0.55, 0xffac48, -2);
    }
    at(0, 0);
    cyl(0, 1, 0, 6.41, 1.48, 6.41, 0xc6aca1);
    cyl(0, 2.82, 0, 1.47, 3.65, 1.47, 0xc8ab95);
    cyl(0, 4.62, 0, 5.84, 0.35, 5.84, 0xb3a68b);
    for (let i = 0; i < 5; i++) {
      const a = i * Math.PI * 0.4;
      at(1.26 * Math.sin(a), 1.26 * Math.cos(a), a);
      box(0, 6, 0, 0.66, 3.6, 0.56, 0xa6b9a6, -1, 0, -0.41);
    }
    const edge = streets.circle.vincom;
    for (let i = 1; i < edge.length; i++) {
      const [x, z] = edge[i - 1],
        [xx, zz] = edge[i],
        w = Math.hypot(x - xx, z - zz),
        a = Math.atan2(z - zz, xx - x);
      at((x + xx) / 2, (z + zz) / 2, a);
      const h = level.modern ? 19 : 4.6;
      for (let j = 0; j < Math.ceil(w / 6); j++) {
        const length = w / Math.ceil(w / 6);
        box(
          -w / 2 + (j + 0.5) * length,
          3.42 + h * 0.5,
          0,
          length + 0.05,
          h,
          0.4,
          level.modern ? 0xe9dbc2 : 0xbcb692,
          level.modern ? -3 : -10,
        );
      }
      box(0, 3.61, 0, w + 0.4, 0.51, 2.8, level.modern ? gold : terra);
      if (i > 1) box(0, 1.8, 0, w, 3.6, 0.6, 0xb09c82, 3);
      if (level.modern) {
        for (let side of [-1, 1]) {
          for (let y = 4.2; y < 23; y += 3.7) box(0, y, side * 0.28, w + 0.43, 0.51, 1.15, 0xb5a99a);
          for (let u = -w / 2; u < w / 2; u += 3.24) box(u, 13, side * 0.31, 0.25, 18.8, 0.52, 0xe9cc97);
        }
      }
    }
    at(-3, -88, half);
    box(0, 3.76, 0, 62, 0.34, 9, 0x918374);
    for (let s of [-1, 1]) box(s * 24, 1.65, 0, 16, 3.3, 0.63, 0xb6a68a, 3);
    for (let z of [-62, -75, -93, -112]) {
      at(2, z);
      cyl(0, 2.8, 0, 0.19, 5.6, 0.19, steel);
      box(0, 5.5, 0, 0.89, 0.3, 0.34, 0xffb25d, -2);
    }
    if (level.modern) {
      at(-28, -82, 0.79);
      box(0, 14, 0, 26, 22, 26, 0xd2ba9a);
      box(0, 76, 0, 29, 110, 27, 0x395760, -3);
      for (let j = 0; j <= 32; j++) box(0, 21 + 3.4 * j, 0, 29.5, 0.66, 27.7, 0xd4c6a4);
      for (let s of [-1, 1]) {
        for (let x = -14; x < 15; x += 3.5) box(x, 76, s * 13.76, 0.48, 111, 0.45, 0xd4bf9c);
        for (let z = -13; z < 14; z += 3.25) box(s * 14.72, 76, z, 0.46, 111, 0.5, 0xd4bf9c);
      }
      box(0, 132, 0, 31, 2, 29, 0xcfc294);
      label('VINCOM', -3.2, 13, -76, 17, half, '#a1262b');
    }
  }
  if (level.id === 0) bridge();
  if ([1, 3, 6].includes(level.id)) avenue(level.route);
  if (level.id === 2) circle();
  if (level.id === 4) {
    for (let x = -1; x <= 37; x += 7.53) house(x, 18, 0, 7.6, 1, 8);
    for (let x of [-1, 37]) for (let z of [37, 45, 53]) house(x, z, x < 0 ? half : -half, 8.1, 3, 8);
  }
  if (level.id === 7) {
    gate(0, 31, Math.PI);
    for (let side of [1, -1]) {
      for (let z = -36; z <= 29; z += 8) {
        if (z < -24 || z > 16) house(side * 28, z, -half * side, 8.2, z + 40, 6);
        at(side * 28, z, -half * side);
        box(0, 5.87, -0.2, 8.04, 4.7, 0.57, 0xe6947f, -12);
        box(0, 8.16, -2.1, 8.34, 0.25, 7.2, terra, -1, 0, 0.31);
        box(0, 3.55, 1.1, 8.1, 0.28, 2.97, red);
        box(-3.7, 1.83, 2.02, 0.5, 3.68, 0.49, red, 0);
      }
    }
    for (let i = -3; i <= 3; i++) house(i * 8, -40, 0, 8.1, i + 6, 6);
  }
  at();
  for (const t of level.trees) {
    const { x, z, h, style } = t;
    cyl(x, h * 0.154, z, 0.36, h * 0.31, 0.39, 0x4a4232);
    for (let a of [0, 1.0472, 2.0944]) leaf(x, z, h, style, a + (Math.abs(x * 0.72) % 2));
  }
}
