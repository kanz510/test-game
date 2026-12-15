const scale = 2,
  width = 88,
  cells = width * 126;
export const distance = (a, b) => Math.hypot(a.x - b.x, a.z - b.z);
const index = (x, z) => Math.floor(z * scale) * width + Math.floor(x * scale);
const position = (i) => ({ x: ((i % width) + 0.5) / scale, z: (Math.floor(i / width) + 0.5) / scale });

// Swept segment vs. the floor plan. Low furniture blocks feet but not sight.
function intersects(ax, az, bx, bz, box, pad) {
  const x = box.x - ax,
    z = box.z - az,
    w = box.w / 2 + pad,
    d = box.d / 2 + pad;
  const dx = bx - ax,
    dz = bz - az;
  if (Math.abs(x - dx * 0.5) > w + Math.abs(dx) * 0.5 || Math.abs(z - dz * 0.5) > d + Math.abs(dz) * 0.5)
    return false;
  return Math.abs(dx * z - dz * x) <= Math.abs(dx) * d + Math.abs(dz) * w;
}

export class Paths {
  constructor(level) {
    this.level = level;
    this.rebuild();
  }
  rebuild() {
    this.blocks = this.level.solids.filter((o) => !o.open);
    this.fields = new Map();
    this.ground = new Uint8Array(cells);
    this.available = [];
    for (let i = 0; i < cells; i++) {
      const p = position(i);
      if (this.free(p.x, p.z, 0.31)) {
        this.ground[i] = 1;
        this.available.push(i);
      }
    }
  }
  floor(x, z) {
    return this.level.floors.find((r) => x >= r.x && z >= r.z && x <= r.x + r.w && z <= r.z + r.d);
  }
  free(x, z, r = 0.28) {
    if (!this.floor(x, z)) return false;
    for (const o of this.blocks)
      if (Math.abs(x - o.x) < o.w / 2 + r && Math.abs(z - o.z) < o.d / 2 + r) return false;
    return true;
  }
  clear(a, b, pad = 0, minHeight = 1.28) {
    for (const o of this.blocks) if (o.h >= minHeight && intersects(a.x, a.z, b.x, b.z, o, pad)) return false;
    return true;
  }
  nearest(p) {
    const base = index(p.x, p.z);
    if (this.ground[base]) return base;
    let best = -1,
      dist = Infinity;
    for (let r = 1; r <= 5 && best === -1; r++)
      for (let a = -r; a <= r; a++)
        for (let b = -r; b <= r; b++) {
          const i = base + a + b * width;
          if (!this.ground[i]) continue;
          const q = position(i),
            d = distance(p, q);
          if (d < dist && this.clear(p, q, 0.22, 0)) {
            dist = d;
            best = i;
          }
        }
    return best;
  }
  field(p) {
    const key = this.nearest(p);
    if (this.fields.has(key)) return this.fields.get(key);
    const cost = new Int16Array(cells).fill(-1),
      queue = new Uint16Array(cells);
    if (key < 0) return cost;
    queue[0] = key;
    cost[key] = 0;
    let tail = 1;
    const directions = [1, -1, width, -width];
    for (let front = 0; front < tail; front++) {
      const current = queue[front];
      for (const step of directions) {
        const i = current + step;
        if (this.ground[i] && cost[i] < 0) {
          cost[i] = cost[current] + 1;
          queue[tail++] = i;
        }
      }
    }
    if (this.fields.size >= 10) this.fields.delete(this.fields.keys().next().value);
    this.fields.set(key, cost);
    return cost;
  }
  towards(a, b) {
    if (this.clear(a, b, 0.276, 0)) return b;
    const cost = this.field(b);
    let i = this.nearest(a);
    if (i < 0 || cost[i] < 0) return null;
    let q = position(i);
    for (let k = 0; k < 15 && cost[i] > 0; k++) {
      const at = position(i);
      const choices =
        Math.abs(b.z - at.z) > Math.abs(b.x - at.x)
          ? [i - width, i + width, i - 1, i + 1]
          : [i - 1, i + 1, i - width, i + width];
      const next = choices.find((n) => cost[n] === cost[i] - 1);
      if (next === undefined) break;
      const p = position(next);
      if (!this.clear(a, p, 0.278, 0)) break;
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
    const next = this.towards(a, b);
    if (!next) return;
    const factor = Math.min(1, speed / Math.max(distance(a, next), 0.001));
    this.slide(a, (next.x - a.x) * factor, (next.z - a.z) * factor);
  }
}
