import * as T from '../three.js';

// A unit tube and a handful of tapers shared by forks, wheel hubs and branches.
// The caller owns the static batch, so individual details cost no extra draws.
const tubes = new Map();
export function rod(b, a, tip, radius, color, surface = -1, taper = 1, sides = 7) {
  const key = sides + '/' + taper;
  if (!tubes.has(key)) tubes.set(key, new T.CylinderGeometry(taper, 1, 1, sides, 1, taper < 1));
  const dx = tip[0] - a[0],
    dy = tip[1] - a[1],
    dz = tip[2] - a[2];
  b.shape(
    tubes.get(key),
    (a[0] + tip[0]) * 0.5,
    (a[1] + tip[1]) * 0.5,
    (a[2] + tip[2]) * 0.5,
    radius,
    Math.hypot(dx, dy, dz),
    radius,
    color,
    surface,
    0,
    Math.atan2(Math.hypot(dx, dz), dy),
    Math.atan2(dx, dz),
  );
}

// Cross sections along the local Z axis. A rounded rectangle avoids hard
// facets in the reflection on painted body panels.
export function shell(b, sections, color, tile, exponent = 0.66, sides = 16) {
  const positions = [],
    tex = [],
    triangles = [];
  const curve = (n) => Math.sign(n) * Math.abs(n) ** exponent;
  for (const [i, [z, base, top, halfWidth, center = 0, roofScale = 1]] of sections.entries()) {
    for (let j = 0; j < sides; j++) {
      const theta = (j * Math.PI * 2) / sides,
        u = curve(Math.cos(theta)),
        v = 0.5 + 0.5 * curve(Math.sin(theta));
      positions.push(center + halfWidth * u * (1 - v + roofScale * v), base + (top - base) * v, z);
      tex.push(j / sides, i / (sections.length - 1));
      const a = i * sides + j,
        next = i * sides + ((j + 1) % sides);
      if (i) triangles.push(a - sides, next - sides, a, a, next - sides, next);
    }
  }
  const last = (sections.length - 1) * sides;
  for (let i = 1; i < sides - 1; i++) triangles.push(0, i + 1, i, last, last + i, last + i + 1);
  const geo = new T.BufferGeometry();
  geo.setAttribute('position', new T.Float32BufferAttribute(positions, 3));
  geo.setAttribute('uv', new T.Float32BufferAttribute(tex, 2));
  geo.setIndex(triangles);
  geo.computeVertexNormals();
  b.shape(geo, 0, 0, 0, 1, 1, 1, color, tile);
}
