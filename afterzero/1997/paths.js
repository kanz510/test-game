export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const scale = 2;

// Coordinates of the centre line in the local frame for a street segment.
export function atStreet(nodes, z) {
  if (z >= nodes[0][1]) return nodes[0][0];
  for (let i = 1; i < nodes.length; i++) {
    const [x0, z0] = nodes[i - 1],
      [x1, z1] = nodes[i];
    if (z >= z1) return x0 + ((x1 - x0) * (z0 - z)) / (z0 - z1);
  }
  return nodes.at(-1)[0];
}
export function surface(level, x, z) {
  for (const r of level.floors) {
    if (z < r.z || z > r.z + r.d) continue;
    if (r.road) {
      if (Math.abs(x - atStreet(r.road, z)) <= r.w / 2) return r;
    } else if (x >= r.x && x <= r.x + r.w) return r;
  }
}

// Slab intersection in XZ, with height tested along the line of sight.
function obstruction(a, b, o, pad, from, to) {
  let near = 0,
    far = 1;
  for (const axis of ['x', 'z']) {
    const delta = b[axis] - a[axis],
      c = o[axis] - a[axis],
      r = (axis === 'x' ? o.w : o.d) * 0.5 + pad;
    if (Math.abs(delta) < 1e-7) {
      if (Math.abs(c) > r) return false;
      continue;
    }
    const mid = c / delta,
      span = r / Math.abs(delta);
    near = Math.max(near, mid - span);
    far = Math.min(far, mid + span);
    if (near > far) return false;
  }
  return o.h >= from + (to - from) * (from > to ? far : near);
}
export class Paths {
  constructor(level) {
    this.level = level;
    const r = level.floors;
    this.x0 = Math.floor(Math.min(...r.map((o) => o.x - (o.road ? 8 : 0)))) - 3;
    this.z0 = Math.floor(Math.min(...r.map((o) => o.z))) - 3;
    this.width = Math.ceil(Math.max(...r.map((o) => o.x + o.w + (o.road ? 8 : 0))) - this.x0 + 3) * scale;
    this.height = Math.ceil(Math.max(...r.map((o) => o.z + o.d)) - this.z0 + 3) * scale;
    this.rebuild();
  }
  index(x, z) {
    return Math.floor((z - this.z0) * scale) * this.width + Math.floor((x - this.x0) * scale);
  }
  position(i) {
    return {
      x: ((i % this.width) + 0.5) / scale + this.x0,
      z: (Math.floor(i / this.width) + 0.5) / scale + this.z0,
    };
  }
  rebuild() {
    this.blocks = this.level.solids.filter((o) => !o.open);
    this.fields = new Map();
    const width = this.width;
    this.ground = new Uint8Array(width * this.height);
    this.queue = new Int32Array(this.ground.length);
    // Fill long street rows once, then subtract collision boxes.
    for (const r of this.level.floors) {
      for (let row = 0; row < this.height; row++) {
        const z = this.z0 + (row + 0.5) / scale;
        if (z < r.z || z > r.z + r.d) continue;
        const x = r.road ? atStreet(r.road, z) - r.w / 2 : r.x;
        const start = Math.ceil((x - this.x0) * scale - 0.5);
        this.ground.fill(
          1,
          row * width + start,
          row * width + Math.floor((x + r.w - this.x0) * scale - 0.5) + 1,
        );
      }
    }
    for (const o of this.blocks) {
      const x = (o.x - this.x0) * scale,
        z = (o.z - this.z0) * scale,
        w = (o.w * 0.5 + 0.31) * scale,
        d = (o.d * 0.5 + 0.31) * scale;
      const left = Math.max(0, Math.ceil(x - w - 0.5)),
        right = Math.min(width, Math.floor(x + w - 0.5) + 1);
      if (right <= left) continue;
      for (let j = Math.max(0, Math.ceil(z - d - 0.5)); j <= Math.min(this.height - 1, z + d - 0.5); j++)
        this.ground.fill(0, j * width + left, j * width + right);
    }
  }
  floor(x, z) {
    return surface(this.level, x, z);
  }
  free(x, z, r = 0.28) {
    if (!this.floor(x, z)) return false;
    for (const o of this.blocks)
      if (Math.abs(x - o.x) < o.w * 0.5 + r && Math.abs(z - o.z) < o.d * 0.5 + r) return false;
    return true;
  }
  visible(a, b, from, to, pad = 0) {
    for (const o of this.blocks) {
      if (o.h < Math.min(from, to) || Math.abs(o.z - a.z) > o.d * 0.5 + pad + Math.abs(b.z - a.z)) continue;
      if (obstruction(a, b, o, pad, from, to)) return false;
    }
    return true;
  }
  clear(a, b, pad = 0, minHeight = 1.28) {
    if (!this.visible(a, b, minHeight, minHeight, pad)) return false;
    if (minHeight <= 0) {
      const n = Math.ceil(distance(a, b) * 1.5);
      for (let j = 1; j < n; j++)
        if (!this.floor(a.x + ((b.x - a.x) * j) / n, a.z + ((b.z - a.z) * j) / n)) return false;
    }
    return true;
  }
  nearest(p) {
    const base = this.index(p.x, p.z);
    if (this.ground[base]) return base;
    let best = -1,
      dist = Infinity;
    for (let r = 1; r <= 5 && best === -1; r++)
      for (let x = -r; x <= r; x++)
        for (let z = -r; z <= r; z++) {
          const i = base + x + z * this.width;
          if (!this.ground[i]) continue;
          const q = this.position(i),
            d = distance(p, q);
          if (d < dist && this.clear(p, q, 0.2, 0)) {
            dist = d;
            best = i;
          }
        }
    return best;
  }
  field(p) {
    const key = this.nearest(p);
    if (this.fields.has(key)) return this.fields.get(key);
    const cost = new Int16Array(this.ground.length).fill(-1),
      q = this.queue;
    if (key < 0) return cost;
    q[0] = key;
    cost[key] = 0;
    let tail = 1;
    const dirs = [1, -1, this.width, -this.width];
    for (let j = 0; j < tail; j++) {
      const i = q[j];
      for (const step of dirs) {
        const k = i + step;
        if (this.ground[k] && cost[k] < 0) {
          cost[k] = cost[i] + 1;
          q[tail++] = k;
        }
      }
    }
    if (this.fields.size >= 5) this.fields.delete(this.fields.keys().next().value);
    this.fields.set(key, cost);
    return cost;
  }
  towards(a, b) {
    if (this.clear(a, b, 0.281, 0)) return b;
    const cost = this.field(b),
      w = this.width;
    let i = this.nearest(a);
    if (i < 0 || cost[i] < 0) return null;
    let q = this.position(i);
    for (let k = 0; k < 18 && cost[i] > 0; k++) {
      const at = this.position(i);
      const choices =
        Math.abs(b.z - at.z) > Math.abs(b.x - at.x)
          ? [i - w, i + w, i - 1, i + 1]
          : [i - 1, i + 1, i - w, i + w];
      const next = choices.find((n) => cost[n] === cost[i] - 1);
      if (next === undefined) break;
      const p = this.position(next);
      if (!this.clear(a, p, 0.28, 0)) break;
      q = p;
      i = next;
    }
    return q;
  }
  slide(a, dx, dz) {
    if (this.free(a.x + dx, a.z)) a.x += dx;
    if (this.free(a.x, a.z + dz)) a.z += dz;
  }
  walk(a, b, speed) {
    const n = this.towards(a, b);
    if (!n) return;
    const f = Math.min(1, speed / Math.max(0.001, distance(a, n)));
    this.slide(a, (n.x - a.x) * f, (n.z - a.z) * f);
  }
}
