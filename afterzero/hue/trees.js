import * as T from '../three.js';
import { rod } from './forms.js?day=5';

const bark = 13;
const wood = 0x76604b;

// Wrap a section of leaves over a shallow bow. Stop at the branch fork
// in the atlas: below it the trunk and major branches have their own volume.
function crown(kind) {
  const geometry = new T.PlaneGeometry(1, 1, 5, 2);
  const { position, uv } = geometry.attributes;
  const lower = [0.201, 0.164, 0.143][kind];
  for (let i = 0; i < position.count; i++) {
    const u = uv.getX(i),
      t = uv.getY(i);
    const v = lower + t * (1 - lower);
    uv.setXY(i, u, v);
    const x = u - 0.5;
    position.setXYZ(i, x, (v - 0.529) * 1.35, 0.092 - 0.34 * x * x + 0.034 * Math.sin(8 * u + 5 * t));
  }
  return geometry;
}
const clusters = [0, 1, 2].map(crown);

export function streetTree(b, x, z, h, kind, random) {
  const r = h * 0.021,
    rotation = random() * 6.28;
  b.at(x, z, rotation);
  const trunk = [r * 0.43, h * 0.186, -r * 0.32],
    fork = [-r * 0.17, h * 0.313, -r * 0.71];
  rod(b, [0, -0.12, 0], trunk, r * 1.24, wood, bark, 0.73, 10);
  rod(b, [trunk[0], trunk[1] - 0.18, trunk[2]], fork, r, wood, bark, 0.79, 9);
  for (let i = 0; i < 7; i++) {
    const a = i * 2.4,
      len = r * (1.8 + random() * 1.12);
    rod(b, [0, 0.75, 0], [Math.cos(a) * len, 0.017, Math.sin(a) * len], 0.127, wood, bark, 0.22, 5);
  }
  const reach = kind === 2 ? 0.204 : 0.279;
  const shade = [0xe2efd9, 0xece5d8, 0xc9d5cd, 0xe9ebd4];
  for (let i = 0; i < 7; i++) {
    const a = i * 2.39996 + random() * 0.26;
    const dx = Math.cos(a),
      dz = Math.sin(a);
    const distance = h * (i < 5 ? reach + random() * 0.078 : 0.091);
    const up = h * (i < 5 ? 0.552 + random() * 0.11 : 0.795 + random() * 0.057);
    const origin = i === 0 ? trunk : fork;
    const elbow = [
      dx * distance * 0.51 - 0.277 * dz,
      up * (0.71 + 0.064 * Math.cos(a)),
      dz * distance * 0.51 + 0.277 * dx,
    ];
    const tip = [dx * distance, up, dz * distance];
    rod(b, origin, elbow, r * 0.58, wood, bark, 0.69);
    rod(b, elbow, tip, r * 0.413, wood, bark, 0.33);
    const twig = [tip[0] - 0.127 * h * dz, tip[1] - 0.019 * h, tip[2] + 0.127 * h * dx];
    rod(b, elbow, twig, r * 0.29, wood, bark, 0.27, 5);
    const width = h * (i >= 5 ? 0.667 : 0.44 + random() * 0.149);
    const height = h * (kind === 0 ? 0.31 : 0.39);
    const color = shade[i % shade.length];
    b.crown(clusters[kind], ...tip, width, height, width, color, -20 - kind, 0.09 * dx, 0.14 * dz, a);
    b.crown(
      clusters[kind],
      ...twig,
      width * 0.66,
      height * 0.76,
      width * 0.57,
      color,
      -20 - kind,
      -0.16 * dz,
      -0.49,
      a + 1.58,
    );
  }
}
