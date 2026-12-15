import * as T from '../three.js';

const cube = new T.BoxGeometry(),
  round = new T.CylinderGeometry(0.5, 0.5, 1, 12),
  oval = new T.SphereGeometry(0.5, 12, 9);
const half = Math.PI / 2;
const rgb = (c) => [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255];
const dark = 0x222626,
  steel = 0x9a9990,
  wood = 0x865339,
  white = 0xebe4d3,
  red = 0xb33526,
  glass = 0x36484b,
  green = 0x23605c;

// Bake local transforms into static geometry so fixtures share a single draw.
export function buildBatch(material) {
  const pos = [],
    normal = [],
    tint = [],
    uv = [],
    ids = [],
    indices = [];
  const rot = new T.Euler(),
    matrix = new T.Matrix4(),
    basis = new T.Matrix3(),
    v = new T.Vector3();
  let ox = 0,
    oz = 0,
    angle = 0;
  function at(x = 0, z = 0, a = 0) {
    ox = x;
    oz = z;
    angle = a;
  }
  function shape(geo, x, y, z, w, h, d, c, tile, rz, rx, ry) {
    const cs = Math.cos(angle),
      sn = Math.sin(angle);
    matrix
      .makeRotationFromEuler(rot.set(rx, angle + ry, rz, 'YXZ'))
      .scale(v.set(w, h, d))
      .setPosition(ox + cs * x + sn * z, y, oz - sn * x + cs * z);
    basis.getNormalMatrix(matrix);
    const { position, normal: n, uv: tex } = geo.attributes,
      offset = pos.length / 3,
      color = rgb(c);
    const repeat = tile === 4 ? 5 : tile === 9 || tile === 5 || tile === 6 ? 2.5 : 3.6;
    const repeatable = [0, 2, 4, 5, 6, 7, 8, 9, 10, 11, 15].includes(tile);
    for (let i = 0; i < position.count; i++) {
      v.fromBufferAttribute(position, i).applyMatrix4(matrix);
      pos.push(v.x, v.y, v.z);
      v.fromBufferAttribute(n, i);
      const side = Math.abs(v.x) > 0.6,
        top = Math.abs(v.y) > 0.6;
      let u = tex.getX(i),
        t = tex.getY(i);
      if (repeatable) {
        u *= Math.max(1, (side ? d : w) / repeat);
        t *= Math.max(1, (top ? d : h) / repeat);
      }
      v.applyMatrix3(basis).normalize();
      normal.push(v.x, v.y, v.z);
      uv.push(u, t);
      ids.push(tile);
      tint.push(...color);
    }
    for (const index of geo.index.array) indices.push(index + offset);
  }
  function box(x, y, z, w, h, d, c = 0xffffff, tile = -1, rz = 0, rx = 0, ry = 0) {
    shape(cube, x, y, z, w, h, d, c, tile, rz, rx, ry);
  }
  function cyl(x, y, z, w, h, d, c, rz = 0, rx = 0) {
    shape(round, x, y, z, w, h, d, c, -1, rz, rx, 0);
  }
  function ball(x, y, z, w, h, d, c) {
    shape(oval, x, y, z, w, h, d, c, -1, 0, 0, 0);
  }
  function end() {
    const geometry = new T.BufferGeometry();
    for (const [name, arr, n] of [
      ['position', pos, 3],
      ['normal', normal, 3],
      ['uv', uv, 2],
      ['tone', tint, 3],
      ['tile', ids, 1],
    ])
      geometry.setAttribute(name, new T.Float32BufferAttribute(arr, n));
    geometry.setIndex(indices);
    return new T.Mesh(geometry, material);
  }
  return { at, box, cyl, ball, end };
}
export function furnish(level, mat, addMoving) {
  const batch = buildBatch(mat),
    { at, box, cyl, ball } = batch;
  const signs = level.signs.slice();
  for (const r of level.floors) {
    const x = r.x + r.w / 2,
      z = r.z + r.d / 2;
    box(x, -0.09, z, r.w, 0.18, r.d, 0xffffff, r.tile);
    if (!r.outdoor) box(x, 3.62, z, r.w, 0.24, r.d, 0xcccfc9, 10);
  }
  for (const b of level.solids) {
    if (b.kind === 'prop') continue;
    if (b.kind !== 'wall') {
      const dynamic = buildBatch(mat);
      dynamic.box(0, b.h / 2, 0, b.w, b.h, b.d, 0xffffff, b.tile);
      const part = dynamic.end();
      part.position.set(b.x, 0, b.z);
      addMoving(part, 'barrier', b);
      continue;
    }
    box(b.x, b.h / 2, b.z, b.w, b.h, b.d, 0xffffff, b.tile);
    box(b.x, 0.1, b.z, b.w + 0.04, 0.2, b.d + 0.04, 0x3b413d);
    box(b.x, b.h - 0.075, b.z, b.w + 0.06, 0.15, b.d + 0.06, 0x635f51);
    if (b.h > 2) box(b.x, 1.06, b.z, b.w + 0.036, 0.092, b.d + 0.036, level.id === 3 ? green : wood);
  }
  function tower(w, count, seed) {
    box(
      0,
      3.5 + count * 1.54,
      -1.68,
      w,
      count * 3.08,
      3.42,
      seed % 3 ? 0xddd7c3 : 0xacaaa3,
      seed % 3 ? 0 : 8,
    );
    for (let floor = 0; floor < count; floor++) {
      let y = 3.5 + floor * 3.08;
      box(0, y, 0.34, w, 0.24, 1.68, 0xbbb7a6, 2);
      for (const x of [-w * 0.226, w * 0.226]) {
        box(x, y + 1.45, 0.1, w * 0.32, 2.18, 0.15, 0xffffff, (seed + floor + x * 2) % 3 > 1 ? 1 : 12);
        box(x, y + 2.62, 0.27, w * 0.39, 0.12, 0.46, 0xc4bda3);
        if ((floor + seed + Math.round(x)) % 3 === 0) box(x, y + 2.47, 0.49, 0.83, 0.067, 0.11, 0xffc379, -2);
      }
      box(0, y + 0.94, 1.14, w, 0.06, 0.055, dark);
      box(0, y + 0.35, 1.14, w, 0.052, 0.055, dark);
      for (let x = -w / 2; x <= w / 2; x += 0.35) box(x, y + 0.55, 1.14, 0.026, 0.84, 0.031, dark);
      if (floor % 2 === 1) box(-0.84, y + 0.55, 1.2, 1.15, 0.92, 0.04, seed % 3 ? 0x824835 : 0x48605f);
    }
  }
  function vehicle(type) {
    const bus = type === 'bus',
      van = type === 'van',
      len = bus ? 9 : van ? 5.3 : 4.35,
      w = bus ? 2.56 : 1.94,
      h = bus ? 3 : van ? 2.12 : 1.46;
    const color = bus ? 0x4c8476 : van ? 0xd4cdb4 : 0x824439;
    const sedan = !van && !bus;
    if (sedan) {
      box(0, 1.235, 1.222, 1.786, 0.633, 0.063, glass, -3, 0, 0.77);
      box(0, 1.235, -1.455, 1.786, 0.633, 0.063, glass, -3, 0, -0.77);
      for (let s of [-1, 1]) {
        box(s * 0.9, 1.235, 1.222, 0.07, 0.64, 0.09, color, -1, 0, 0.77);
        box(s * 0.9, 1.235, -1.455, 0.07, 0.64, 0.09, color, -1, 0, -0.77);
        box(s * 0.986, 0.53, 0, 0.045, 0.068, 4.21, dark);
        box(s * 0.984, 0.895, 0.26, 0.038, 0.044, 0.22, steel);
        box(s * 0.984, 0.895, -0.76, 0.038, 0.044, 0.22, steel);
        for (let k = 0; k < 5; k++)
          box(0, 0.62 + k * 0.053, s * (len / 2 + 0.062), 0.83, 0.017, 0.014, steel);
      }
    }
    box(0, 0.75, 0, w, 0.93, len, color);
    box(0, 1.11, 0, w + 0.03, 0.1, len + 0.03, van ? red : white);
    const roof = bus ? 8.9 : van ? 4.9 : 2.08;
    box(0, (1 + h) / 2, -0.12, w - 0.12, h - 1, roof, glass, -3);
    box(0, h, -0.12, w, 0.11, roof + 0.03, van ? white : color);
    for (let s of [-1, 1]) {
      for (let i = 0; i <= (bus ? 8 : 3); i++)
        box(
          s * (w / 2 - 0.063),
          (1 + h) / 2,
          -roof / 2 - 0.12 + (roof * i) / (bus ? 8 : 3),
          0.096,
          h - 1,
          0.094,
          white,
        );
      for (let z of [len * 0.31, -len * 0.31]) {
        const r = bus ? 0.95 : 0.73;
        cyl(s * w * 0.484, r / 2, z, r, 0.28, r, dark, half);
        cyl(s * (w * 0.484 + 0.15), r / 2, z, r * 0.68, 0.048, r * 0.68, steel, half);
        cyl(s * (w * 0.484 + 0.18), r / 2, z, r * 0.47, 0.03, r * 0.47, dark, half);
        cyl(s * (w * 0.484 + 0.21), r / 2, z, r * 0.29, 0.05, r * 0.29, steel, half);
      }
      for (let z of [1, -1]) {
        box(s * w * 0.37, 0.73, z * (len / 2 + 0.023), 0.32, 0.18, 0.06, z < 0 ? 0xb32e1a : 0xffdb99, -2);
        box(0, 0.41, z * (len / 2 + 0.04), w + 0.03, 0.16, 0.16, steel);
        box(0, 0.73, z * (len / 2 + 0.025), w * 0.47, 0.25, 0.065, dark);
      }
      box(s * (w / 2 + 0.07), 1.37, roof * 0.39, 0.19, 0.23, 0.16, dark);
    }
    if (van) {
      box(0, h + 0.13, 1.4, 1.2, 0.19, 0.33, red, -2);
      box(0, 1.71, -2.64, 0.9, 0.77, 0.05, white);
      box(0, 1.71, -2.68, 0.52, 0.175, 0.04, red);
      box(0, 1.71, -2.68, 0.175, 0.52, 0.04, red);
    }
    if (bus) {
      box(0, 2.72, 4.41, 2.12, 0.36, 0.14, 0x233029);
      box(0, 1.32, 4.42, 2.45, 0.21, 0.13, white);
      signs.push({ text: '08    BẾN THÀNH', x: 4.5, y: 2.72, z: 28.52, w: 1.9, angle: 0, color: '#1c382f' });
    }
  }
  function bike() {
    for (let z of [-0.64, 0.64]) {
      cyl(0, 0.302, z, 0.6, 0.108, 0.6, dark, half);
      cyl(0, 0.302, z, 0.45, 0.117, 0.45, steel, half);
      cyl(0, 0.302, z, 0.355, 0.13, 0.355, 0x414647, half);
      cyl(0, 0.302, z, 0.13, 0.17, 0.13, steel, half);
    }
    box(0, 0.51, -0.36, 0.39, 0.29, 0.97, green);
    ball(0, 0.754, -0.44, 0.43, 0.184, 0.92, dark);
    box(0, 0.31, 0.19, 0.28, 0.14, 0.77, steel);
    box(0, 0.69, 0.39, 0.37, 0.74, 0.12, white, -1, 0, -0.22);
    cyl(0, 0.65, 0.529, 0.086, 0.89, 0.086, steel, 0, -0.34);
    box(0, 1.03, 0.35, 0.69, 0.06, 0.059, dark);
    ball(0, 1.05, 0.41, 0.31, 0.23, 0.23, green);
    cyl(0, 1.05, 0.54, 0.163, 0.04, 0.163, white, 0, half);
    cyl(0.19, 0.305, -0.46, 0.12, 0.93, 0.12, steel, 0, half);
  }
  for (const p of level.props) {
    const { type, x, z, angle, extra } = p;
    at(x, z, angle);
    switch (type) {
      case 'front':
        tower(6, 2 + (Math.round(extra) % 3), extra);
        box(0, 1.39, 0.134, 4.89, 2.77, 0.12, 0xd0d2cd, 3);
        for (let i = -6; i <= 6; i++)
          box(
            i * 0.42,
            2.87,
            0.72,
            0.42,
            0.09,
            1.67,
            i % 2 ? 0xcfbc8c : extra % 2 ? green : red,
            -1,
            0,
            0.218,
          );
        box(0, 2.59, 1.51, 5.43, 0.2, 0.079, extra % 2 ? green : red);
        if (x === 0 || x === 14)
          signs.push({
            text: ['BĂNG ĐĨA  97', 'CƠM TẤM', 'TIỆM MAY LAN', 'SỬA XE', 'HỦ TIẾU', 'NHÀ THUỐC'][
              Math.floor(extra / 6) % 6
            ],
            x: x + Math.sin(angle) * 1.54,
            z,
            y: 3.13,
            w: 3.46,
            angle,
            color: extra % 2 ? '#88452d' : '#29484a',
          });
        break;
      case 'upper':
        tower(7.9, 5, 2);
        break;
      case 'hospital':
        box(0, 10, -1, 36, 13, 2.2, 0xdbdfd5, 8);
        for (let y of [7.2, 10.35, 13.5]) {
          box(0, y + 1.02, 0.31, 36, 0.24, 1.4, 0xc3c9b4);
          for (let x = -16; x <= 16; x += 3.2) {
            box(x, y, 0.16, 2.65, 1.66, 0.22, 0x376464, -3);
            box(x, y, 0.31, 0.091, 1.7, 0.1, white);
          }
        }
        box(0, 3.79, 1.65, 36, 0.34, 4, 0x6b927e);
        box(0, 10.5, 0.65, 0.92, 3.8, 0.3, red, -2);
        box(0, 10.5, 0.65, 3.8, 0.92, 0.3, red, -2);
        break;
      case 'lintel':
        box(0, 3.06, 0, extra, 0.88, 0.25, 0xcccbb9, 8);
        for (let s of [-1, 1]) box(s * extra * 0.5, 1.3, 0, 0.116, 2.6, 0.35, 0x5f4e3e);
        break;
      case 'window':
        box(0, 1.94, 0, 2.6, 1.94, 0.07, white, 12);
        break;
      case 'door':
        box(0, 1.24, 0, 1.83, 2.48, 0.092, 0xffffff, 14);
        break;
      case 'shutter': {
        const gate = buildBatch(mat);
        gate.box(0, 1.25, 0, 5.8, 2.5, 0.19, white, 3);
        const o = gate.end();
        o.position.set(x, 0, z);
        addMoving(o, 'shutter');
        break;
      }
      case 'cables':
        for (let n = 0; n < 7; n++)
          for (let i = -5; i < 5; i++) {
            let u = i + 0.5;
            box(
              u * 1.5,
              5 + n * 0.17 + 0.054 * u * u,
              0.35 * n + u * 0.21,
              1.57,
              0.034,
              0.036,
              dark,
              -1,
              0.072 * u,
              0,
              -0.139,
            );
          }
        break;
      case 'pole':
        cyl(0, 3.7, 0, 0.23, 7.4, 0.23, steel);
        box(0.81, 4.94, 0, 1.76, 0.08, 0.08, steel);
        box(1.59, 4.82, 0, 0.74, 0.12, 0.33, 0xffbc60, -2);
        break;
      case 'line':
        box(0, 3.2, 0, 7, 0.04, 0.04, dark);
        for (let i = -2; i < 3; i++)
          box(i * 0.9, 2.8, 0, 0.66, 0.94, 0.03, [white, green, red, 0x655c8a, 0x886c54][i + 2]);
        break;
      case 'laundry':
        box(0, 1.72, 0, 0.71, 0.89, 0.06, 0xf7b827);
        box(0, 2, 0, 1, 0.33, 0.068, 0xf7b827);
        break;
      case 'shelf':
        box(0, 1.09, 0, 2.45, 2.18, 0.84, white, 13);
        for (let i of [0, 0.54, 1.08, 1.62, 2.18]) box(0, i, 0, 2.52, 0.065, 0.942, 0x627071);
        break;
      case 'column':
        box(0, 1.77, 0, 1, 3.54, 1, white, 2);
        box(0, 0.56, 0, 1.02, 1.12, 1.02, 0xbc8a35);
        for (let y of [0.33, 0.75]) box(0, y, 0, 1.04, 0.16, 1.04, dark);
        break;
      case 'bed':
      case 'gurney': {
        const w = type === 'bed' ? 1.72 : 0.94;
        box(0, 0.5, 0, w, 0.12, 2.12, steel);
        box(0, 0.68, 0, w, 0.24, 2, white);
        box(0, 0.84, -0.67, w * 0.81, 0.16, 0.48, 0xdacea9);
        box(0, 0.813, 0.36, w + 0.035, 0.071, 1.25, 0x829a87);
        for (let s of [-1, 1]) {
          box(0, 0.93, s * 1.03, w, 0.07, 0.073, steel);
          for (let a of [-1, 1]) {
            box(a * w * 0.48, 0.51, s * 1.025, 0.06, 0.9, 0.06, steel);
            cyl(a * w * 0.48, 0.085, s * 1.025, 0.164, 0.074, 0.164, dark, half);
          }
        }
        break;
      }
      case 'sofa':
        box(0, 0.32, 0, 2.42, 0.54, 0.91, 0x785044);
        box(0, 0.74, -0.39, 2.45, 0.52, 0.23, 0x755445);
        for (let i of [-1, 1]) box(i * 1.16, 0.61, 0, 0.22, 0.35, 1, wood);
        for (let i of [-1, 0, 1]) box(i * 0.7, 0.58, 0.034, 0.68, 0.132, 0.71, 0xa68060);
        break;
      case 'kitchen':
      case 'tv':
      case 'desk':
      case 'cash':
      case 'guard':
      case 'nurse':
        box(0, 0.48, 0, 2.47, 0.93, 0.84, 0xb2a998, type === 'nurse' ? 9 : 7);
        box(0, 0.97, 0, 2.65, 0.084, 0.966, white);
        if (type === 'kitchen') {
          box(0.81, 1.1, 0, 0.7, 0.16, 0.62, dark);
          cyl(0.82, 1.28, 0, 0.43, 0.21, 0.43, steel);
          box(-0.79, 1.39, 0, 0.71, 0.77, 0.71, 0xbdd3c7);
          box(-0.79, 1.51, 0, 0.72, 0.033, 0.73, dark);
        } else {
          box(-0.61, 1.315, 0, 0.82, 0.624, 0.57, dark);
          box(
            -0.64,
            1.336,
            0.3,
            0.68,
            0.486,
            0.041,
            type === 'tv' ? 0x95a7a4 : glass,
            type === 'tv' ? -2 : -3,
          );
          for (let s of [-1, 1]) cyl(-0.61 + s * 0.144, 1.84, 0, 0.017, 0.55, 0.017, dark, -s * 0.59);
          box(0.56, 1.043, 0.12, 0.46, 0.06, 0.38, white);
          box(0.82, 1.081, -0.18, 0.32, 0.16, 0.24, dark);
          if (type === 'guard') cyl(0.93, 1.44, -0.18, 0.024, 0.71, 0.024, dark);
        }
        break;
      case 'fan':
        cyl(0, 3.21, 0, 0.07, 0.71, 0.07, steel);
        for (let i = 0; i < 3; i++) box(0, 2.87, 0, 1.86, 0.04, 0.13, wood, -1, 0, 0, i * 1.047);
        break;
      case 'toys':
        ball(0, 0.19, 0, 0.38, 0.38, 0.38, red);
        box(0.67, 0.146, 0, 0.42, 0.28, 0.27, 0xde9e1d);
        break;
      case 'map':
        box(0, 1.78, 0, 3.75, 1.86, 0.08, white);
        for (let i = -3; i <= 3; i++) box(i * 0.48, 1.8, 0.05, 0.4, 1.3, 0.021, i % 2 ? green : wood);
        break;
      case 'letter':
        box(0, 0.09, 0, 0.46, 0.05, 0.37, 0xf2c977, -2);
        break;
      case 'plant':
        cyl(0, 0.22, 0, 0.43, 0.44, 0.43, 0x976048);
        cyl(0, 0.42, 0, 0.48, 0.08, 0.48, 0xa77658);
        for (let i = 0; i < 10; i++) {
          const a = i * 0.628;
          box(
            Math.cos(a) * 0.165,
            0.69,
            Math.sin(a) * 0.165,
            0.081,
            0.68 + (i % 3) * 0.15,
            0.061,
            i % 2 ? 0x315632 : 0x64813e,
            -1,
            0.57,
            0,
            -a,
          );
        }
        break;
      case 'portrait':
        box(0, 1.82, 0, 1.28, 0.9, 0.055, wood);
        box(0, 1.82, 0.034, 1.14, 0.802, 0.028, white, 12);
        break;
      case 'coat':
        box(0, 1.79, 0, 1.46, 0.14, 0.092, wood);
        for (let s of [-1, 1]) {
          box(0.34 * s, 1.28, 0.13, 0.54, 0.94, 0.12, s < 0 ? green : wood);
          box(0.34 * s, 1.6, 0.13, 0.66, 0.28, 0.14, s < 0 ? green : wood);
        }
        break;
      case 'baggage':
        box(0, 0.22, 0, 0.85, 0.44, 0.48, 0x755344);
        for (let s of [-1, 1]) box(s * 0.27, 0.22, 0, 0.047, 0.46, 0.51, dark);
        box(0, 0.46, 0, 0.23, 0.07, 0.084, dark);
        break;
      case 'notice':
        box(0, 1.67, 0, 1.48, 1.03, 0.045, wood);
        box(0, 1.67, 0.033, 1.33, 0.9, 0.023, 0x4a5149);
        for (let i = 0; i < 4; i++) {
          box(-0.47 + i * 0.31, 1.68, 0.054, 0.28, 0.51, 0.012, i % 2 ? white : 0xcabfa2, -1, i * 0.056);
          for (let j = 0; j < 5; j++)
            box(-0.47 + i * 0.31, 1.84 - j * 0.064, 0.066, 0.19, 0.017, 0.01, 0x63544a);
        }
        break;
      case 'emergency':
        box(0, 2.59, 0, 0.46, 0.32, 0.073, dark);
        box(0, 2.6, 0.075, 0.35, 0.21, 0.09, 0xff3c15, -2);
        cyl(0, 1.29, 0, 0.049, 2.5, 0.049, steel);
        break;
      case 'radio':
        box(0.1, 1.24, 0.18, 0.43, 0.43, 0.23, 0x253330);
        box(0.1, 1.32, 0.314, 0.28, 0.101, 0.04, 0xffb959, -2);
        cyl(0.28, 1.86, 0.16, 0.017, 0.92, 0.017, dark);
        break;
      case 'bike':
        bike();
        break;
      case 'bus':
      case 'sedan':
      case 'van':
        vehicle(type);
        break;
      case 'monitor':
        cyl(0, 0.84, 0, 0.044, 1.6, 0.044, steel);
        box(0, 1.6, 0, 0.52, 0.44, 0.32, white);
        box(0, 1.6, 0.18, 0.437, 0.35, 0.03, dark);
        box(0, 1.6, 0.204, 0.38, 0.02, 0.02, 0x88f4ab, -2);
        break;
      case 'curtain':
        for (let i = 0; i < 18; i++)
          box(-1.3 + 0.15 * i, 1.33, 0.05 * (i % 2), 0.16, 1.94, 0.064, i % 2 ? 0x6a928e : 0x7bada7);
        box(0, 2.35, 0, 2.9, 0.048, 0.048, steel);
        break;
      case 'tent':
        for (let s of [-1, 1]) {
          box(s * 0.93, 3, 0, 2.15, 0.08, 4.5, 0xccc8ae, -1, -s * 0.42);
          for (let t of [-1, 1]) cyl(s * 1.92, 1.32, t * 2.19, 0.067, 2.65, 0.067, steel);
        }
        break;
      case 'drawers':
        for (let i = -2; i <= 2; i++)
          for (let y of [0.52, 1.49, 2.46]) {
            box(i, y, 0, 0.96, 0.926, 0.33, 0xb5bfc0, 11);
            box(i, y, 0.21, 0.37, 0.08, 0.08, steel);
            box(i, y + 0.26, 0.2, 0.27, 0.13, 0.05, white);
          }
        break;
      case 'generator':
        box(0, 0.92, 0, 4, 1.83, 2, 0x7c9480, 11);
        for (let i = -11; i <= 11; i++) box(i * 0.15, 1, 1.04, 0.08, 1.3, 0.12, dark);
        cyl(1.6, 2.5, 0, 0.33, 2, 0.33, steel);
        break;
      case 'switch':
        box(0, 1.51, 0, 0.88, 1.12, 0.27, 0x59635c);
        box(0, 1.66, 0.16, 0.49, 0.33, 0.1, red, -2);
        box(0, 1.24, 0.26, 0.42, 0.14, 0.2, dark);
        break;
      case 'tank':
        cyl(0, 1.94, 0, 3.57, 3.87, 3.57, steel);
        for (let y of [0.2, 1, 1.84, 2.7, 3.6]) cyl(0, y, 0, 3.67, 0.075, 3.67, dark);
        box(0, 4.11, 0, 0.22, 0.46, 0.2, red, -2);
        break;
      case 'vent':
        box(0, 0.87, 0, 3, 1.74, 2, 0x899397, 11);
        for (let y = 0.2; y < 1.59; y += 0.16) box(0, y, 1.01, 2.69, 0.07, 0.18, dark);
        break;
      case 'landing':
        for (let i = 0; i < 48; i++) {
          let a = (i * Math.PI) / 24;
          box(6 * Math.sin(a), 0.026, 6 * Math.cos(a), 0.8, 0.03, 0.34, white, -1, 0, 0, a);
        }
        for (let s of [-1, 1]) box(s * 1.43, 0.03, 0, 0.62, 0.044, 5.1, white);
        box(0, 0.03, 0, 3, 0.044, 0.61, white);
        break;
      case 'mast':
        cyl(0, 4, 0, 0.19, 8, 0.19, steel);
        box(0, 8, 0, 0.28, 0.29, 0.25, red, -2);
        for (let i = 0; i < 4; i++) box(0, 7.5 - i * 0.46, 0, 1.7, 0.04, 0.05, dark);
        break;
      case 'fire':
        break;
    }
  }
  at();
  if (level.id === 4) {
    for (let [x, z, w, d] of [
      [6, 19, 0.16, 28],
      [12, 5, 12, 0.16],
      [18, 15, 0.16, 20],
      [24, 25, 12, 0.16],
      [30, 14, 0.16, 22],
    ])
      box(x, 3.05, z, w, 0.18, d, 0xb22e16);
  }
  for (const l of level.lights)
    if (l.y < 3.6 && level.id !== 5) {
      box(l.x, l.y + 0.11, l.z, 1.6, 0.18, 0.37, dark);
      box(l.x, l.y, l.z, 1.48, 0.043, 0.25, l.color, -2);
    }
  // Paper, leaves and faded broken road markings.
  for (const r of level.floors) {
    if (r.outdoor && r.tile === 4)
      for (let z = r.z + 2; z < r.z + r.d; z += 4) box(r.x + r.w / 2, 0.006, z, 0.116, 0.01, 2.2, 0xd6b785);
    for (let i = 0; i < Math.floor(r.d * r.w * 0.23); i++)
      box(
        r.x + Math.random() * r.w,
        0.016,
        r.z + Math.random() * r.d,
        0.07 + Math.random() * 0.22,
        0.008,
        0.16,
        i % 4 ? 0x6b6450 : 0xc2bfae,
        -1,
        0,
        0,
        i * 2.17,
      );
  }
  if ([0, 3, 5].includes(level.id)) {
    for (let i = 0; i < 55; i++) {
      const a = i * 2.4,
        r = 47 + (i % 16),
        h = ((i * 67) % 23) + 12;
      at(18 + Math.sin(a) * r, 26 + Math.cos(a) * r, a + Math.PI);
      box(0, h / 2 - 10, 0, 8, h + 9, 6, 0x656864, 2);
      for (let j = 0; j < 5; j++)
        for (let k = 0; k < 3; k++)
          if ((i * j + k) % 3)
            box((k - 1) * 2, h - 7 - j * 2.8, 3.1, 1.1, 1.28, 0.15, i % 3 ? 0xffae64 : 0x86afaf, -2);
    }
  }
  signs.forEach((s, i) => {
    at(s.x, s.z, s.angle);
    box(0, s.y, 0, s.w, Math.min(s.w / 4.6, 1.34), 0.044, 0xffffff, 16 + i);
  });
  return { mesh: batch.end(), signs };
}

export function helicopter(mat) {
  const b = buildBatch(mat),
    { box, cyl, ball } = b;
  ball(0, 1.59, 0, 2.76, 2.86, 5.4, 0xb4b9ac);
  ball(0, 1.89, 1, 2.66, 2.16, 3.79, 0x233d46);
  box(0, 1.41, -0.41, 2.69, 1.94, 2.35, 0x969e8d);
  box(0, 1.81, -4.28, 0.52, 0.72, 6.3, 0x676e67, -1, 0, 0.107);
  box(0, 2.82, -7.16, 0.19, 2.47, 1.2, 0xb64d2c, -1, 0, -0.32);
  for (let s of [-1, 1]) {
    box(s * 1.37, 1.42, -0.24, 0.075, 1.75, 1.69, dark);
    box(s * 1.1, 0.12, 0, 0.12, 0.14, 5, dark);
    for (let z of [-1.3, 1.3]) cyl(s * 0.95, 0.43, z, 0.1, 0.87, 0.1, dark, s * 0.31);
  }
  cyl(0, 3.16, 0, 0.22, 0.8, 0.22, dark);
  box(0, 3.69, 0, 0.18, 0.23, 0.22, red, -2);
  const rotor = buildBatch(mat);
  for (let i = 0; i < 2; i++) rotor.box(0, 3.53, 0, 12, 0.071, 0.19, dark, -1, 0, 0, i * half);
  const body = b.end(),
    spin = rotor.end();
  body.add(spin);
  return { body, spin };
}
