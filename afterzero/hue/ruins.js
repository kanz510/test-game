import * as T from '../three.js';

// Small fixed props are baked into the existing scenery batches. No collision,
// animation or separate draw per leaf. All measurements are local metres.
function piece(points, indices) {
  const g = new T.BufferGeometry();
  g.setAttribute('position', new T.Float32BufferAttribute(points, 3));
  g.setAttribute('uv', new T.Float32BufferAttribute(new Float32Array((points.length / 3) * 2), 2));
  g.setIndex(indices);
  g.computeVertexNormals();
  return g;
}
const blade = piece([-0.45, 0, 0, 0.38, 0, 0, 0.12, 0.54, 0.1, 0, 1, 0.57], [0, 1, 2, 0, 2, 3, 1, 3, 2]);
const leaf = piece(
  [0, 0, 0, -0.49, -0.33, 0, 0.47, -0.34, 0, 0, -0.43, 0.16, 0, -1, 0.02],
  [0, 1, 3, 0, 3, 2, 1, 4, 3, 3, 4, 2],
);
const stone = piece(
  [
    -0.6, 0, -0.39, 0.45, 0, -0.56, 0.61, 0, 0.27, -0.36, 0, 0.54, -0.42, 0.67, -0.3, 0.21, 1, -0.3, 0.41,
    0.67, 0.2, -0.31, 0.46, 0.31,
  ],
  [4, 6, 5, 4, 7, 6, 0, 4, 5, 0, 5, 1, 1, 5, 6, 1, 6, 2, 2, 6, 7, 2, 7, 3, 3, 7, 4, 3, 4, 0],
);
const greens = [0x636e2e, 0x899440, 0x4a601e, 0x45542a, 0x7b672b, 0x9c9242];
const rubble = [0x786f60, 0x49453d, 0x765034, 0xada38d, 0x474641, 0x5a564d];

export function decay(b, seed) {
  const rand = () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
  const one = (list) => list[Math.floor(rand() * list.length)];
  function grass(x, y, z, size) {
    for (let j = 0; j < 14; j++) {
      const a = rand() * 6.28,
        r = rand() * 0.26 * size,
        h = size * (0.36 + rand() * 0.68);
      b.shape(
        blade,
        x + Math.sin(a) * r,
        y,
        z + Math.cos(a) * r,
        size * (0.026 + rand() * 0.062),
        h,
        h,
        one(greens),
        -3,
        0.39 - rand() * 0.78,
        rand() * 0.55,
        a,
      );
    }
  }
  function scatter(x, y, z, w, d, count, paper = false) {
    for (let j = 0; j < count; j++) {
      const u = x + (rand() - 0.5) * w,
        v = z + (rand() - 0.5) * d;
      const r = 0.025 + 0.134 * rand() ** 2,
        a = 6.28 * rand();
      if (paper && j % 4 === 0) {
        const size = 0.129 + rand() * 0.161;
        b.box(
          u,
          y + 0.005 + rand() * 0.002,
          v,
          size,
          0.005,
          size * 0.71,
          one([0x998974, 0xe7daba, 0xb8b4a4]),
          -3,
          0,
          0.045,
          a,
        );
        if (j % 12 === 0)
          for (let k = -1; k < 2; k++)
            b.box(
              u + k * 0.105 * size * Math.sin(a),
              y + 0.009 + k * 0.006 * size,
              v + k * 0.105 * size * Math.cos(a),
              size * (0.37 + rand() * 0.35),
              0.002,
              size * 0.023,
              0x59524c,
              -3,
              0,
              0.045,
              a,
            );
      } else {
        b.shape(stone, u, y, v, r, 0.012 + rand() * r * 0.56, r * (0.5 + rand()), one(rubble), -3, 0, 0, a);
      }
    }
  }
  function vines(x, y, z, width, length, stems, axis = 0) {
    for (let i = 0; i < stems; i++) {
      const l = length * (0.32 + 0.68 * rand()),
        count = Math.ceil(l / 0.096);
      const off = (rand() - 0.5) * width;
      const point = (t) => [
        x + off * Math.cos(axis) + 0.063 * Math.sin(t * 8 + i),
        y - l * t,
        z + off * Math.sin(axis) + 0.038 * Math.cos(t * 6 + i),
      ];
      for (let j = 0; j < 4; j++) b.beam(point(j / 4), point((j + 1) / 4), 0.014, 0.013, 0x373a18);
      for (let j = 0; j < count; j++) {
        const [u, h, v] = point(j / count);
        const a = j * 2.41 + i,
          s = (0.137 + 0.057 * rand()) * (1.06 - (0.53 * j) / count);
        b.shape(leaf, u, h, v, s * 0.83, s, s, one(greens), -3, 0.87 - rand() * 1.74, -0.51 * rand(), a);
      }
    }
  }
  return { grass, scatter, vines, rand };
}
