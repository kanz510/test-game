import * as T from '../three.js';
import { patinaMap } from './patina.js?day=24';

// Metres. Keep the lettering off the edges and the back of a wall-mounted
// plaque. Both outward normals of a two-sided sign carry readable lettering.
const face = new T.PlaneGeometry();
export function panel(b, tag, x, y, z, w, h, angle = 0, back = false, thickness = 0.035, metal = true) {
  const color = metal ? 0x625946 : 0x422f1c;
  b.box(x, y, z, w, h, thickness, color, metal ? -2 : -1, angle);
  const offset = thickness * 0.5 + 0.002;
  const rim = Math.min(0.012, h * 0.026);
  if (!b.shape) return;
  b.shape(face, x, y, z + offset, w - rim, h - rim, 1, 0xffffff, tag, angle);
  if (back) b.shape(face, x, y, z - offset, w - rim, h - rim, 1, 0xffffff, tag, -angle, 0, Math.PI);
}

export function roadside(b, tag, x, y, z, w, h, angle) {
  panel(b, tag, x, y, z, w, h, angle, true, 0.023);
}

export const lobbyLabels = ['HÔTEL SAIGON MORIN', 'LỄ TÂN', 'LE RENDEZ-VOUS', 'JULES FERRY  →', 'LỐI RA'];
export const lobbyBase = 37;

const clamp = (a) => Math.max(0, Math.min(1, a));
// Bake the damage once into the existing sign atlas. Chips gather at folds
// and screw holes. Keep the middle readable, even at the smallest mip levels.
export function ageSign(c, x0, y0, h, seed, type) {
  const mask = patinaMap().image.data;
  const image = c.getImageData(x0, y0, 512, h);
  const pixels = image.data;
  const enamel = type === 'enamel',
    plaster = type === 'plaster',
    brass = type === 'brass';
  const substrate = plaster ? [131, 111, 87] : brass ? [82, 61, 30] : [167, 104, 56];
  const oxidize = plaster || brass ? [0, 0, 0] : [81, 65, 33];
  const growth = [59, 63, 33];
  const scale = h / 128;
  const boltX = enamel ? 19 : 14,
    boltY = 16 * scale;
  for (let y = 0; y < h; y++) {
    const v = y / scale,
      yEdge = Math.min(v, 127 - v);
    for (let x = 0; x < 512; x++) {
      const i = 4 * (y * 512 + x);
      const ix = (x + seed * 113) & 511,
        iy = (y + seed * 61) & 511;
      const a = 4 * (iy * 512 + ix),
        d = 4 * (((iy * 3) & 511) * 512 + ((ix * 3) & 511));
      const grit = (mask[a] * 0.58 + mask[d] * 0.42) / 255,
        streak = mask[a + 1] / 255,
        cloud = mask[a + 2] / 255;
      const xEdge = Math.min(x, 511 - x);
      const rim = clamp(1 - Math.min(yEdge, xEdge * 0.79) / 19);
      const dripX = Math.abs(xEdge - boltX + 2.8 * (grit - 0.5));
      const run = clamp(1 - dripX / 5) * clamp(1 - (v - 16) / 82) * (v > 16 ? 1 : 0);
      const scratch = mask[d + 3] / 255;
      const stain = clamp((streak * 0.44 + cloud * 0.28 + grit * 0.28 - 0.455) * 2.8);
      const damage = 0.51 * grit + 0.23 * cloud + 0.26 * streak + 0.26 * rim + 0.17 * run + 0.12 * scratch;
      const flake = clamp((damage - (enamel ? 0.735 : 0.686)) * 12);
      const moss = clamp((stain + rim * 0.45 + v * 0.0016 - 0.91) * 4);
      const light = 0.996 - 0.19 * rim - 0.27 * stain - 0.088 * run + 0.2 * (grit - 0.5) - 0.05 * scratch;
      const rust = clamp((damage - 0.756) * 6);
      for (let k = 0; k < 3; k++) {
        const worn = (substrate[k] - oxidize[k] * rust) * (0.64 + 0.53 * grit);
        let col = pixels[i + k] * light;
        col += (worn - col) * flake;
        col += (growth[k] - col) * moss * 0.76;
        pixels[i + k] = col;
      }
    }
  }
  c.putImageData(image, x0, y0);
  if (plaster) return;
  c.save();
  for (const x of [boltX, 511 - boltX])
    for (const y of [boltY, h - boltY]) {
      const r = h === 64 ? 1.85 : 3.3;
      const dot = (dx, dy, size, color) => {
        c.beginPath();
        c.arc(x0 + x + dx, y0 + y + dy, r * size, 0, Math.PI * 2);
        c.fillStyle = color;
        c.fill();
      };
      dot(0.7, 1, 1.65, 'rgba(33,18,8,.62)');
      dot(0, 0, 1.07, brass ? '#9b7438' : '#8c7660');
      dot(-0.4, -0.9, 0.6, '#c2b798');
      dot(0, 0.55, 0.43, '#4b3623');
    }
  c.restore();
}
