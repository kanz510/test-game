import * as T from '../three.js';

// Both batches reuse GPU buffers. Drops follow short ballistic arcs in world
// space. Each stain spreads once, then stays on the surface after the body falls.
export function impacts(scene, software) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext('2d');
  const circle = (x, y, r) => {
    ctx.beginPath();
    ctx.arc(x, y, r, 0, Math.PI * 2);
    ctx.fill();
  };
  ctx.fillStyle = '#720b09';
  circle(64, 64, 23);
  for (let n = 0; n < 165; n++) {
    const a = n * 2.39996,
      r = 13 + 45 * Math.random();
    ctx.fillStyle = n % 5 === 0 ? '#53100b' : '#820b09';
    circle(64 + r * Math.cos(a), 64 + r * Math.sin(a), 0.6 + Math.random() * Math.max(1, 15 - r * 0.32));
  }
  const pools = new T.InstancedMesh(
    (software ? new T.CircleGeometry(0.44, 12) : new T.PlaneGeometry(1, 1)).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      map: software ? null : new T.CanvasTexture(canvas),
      alphaTest: 0.24,
      color: software ? 0x9c1411 : 0xffffff,
      depthWrite: false,
    }),
    48,
  );
  const drops = new T.InstancedMesh(
    new T.SphereGeometry(0.049, 6, 4),
    new T.MeshBasicMaterial({ color: 0xc42113 }),
    160,
  );
  const matrix = new T.Matrix4(),
    rotation = new T.Quaternion(),
    pos = new T.Vector3(),
    scale = new T.Vector3();
  const up = new T.Vector3(0, 1, 0),
    euler = new T.Euler();
  for (const batch of [pools, drops]) {
    batch.frustumCulled = false;
    scene.add(batch);
  }
  return (game) => {
    pools.count = 0;
    for (const s of game.blood) {
      const size = s.scale * Math.min(1, 0.06 + s.age * 2.1);
      rotation.setFromAxisAngle(up, s.angle);
      pos.set(s.x, 0.083, s.z);
      scale.set(1.63 * size, 1, 1.13 * size);
      pools.setMatrixAt(pools.count++, matrix.compose(pos, rotation, scale));
    }
    drops.count = 0;
    for (const f of game.hits) {
      const t = f.age;
      if (t > 0.62) continue;
      for (let k = 0; k < (f.zone === 'head' ? 23 : 15) && drops.count < 160; k++) {
        const a = f.seed + k * 2.4,
          v = 1.25 + 0.94 * Math.cos(k * 71);
        const y = f.y + t * (0.4 + Math.cos(k * 1.74) * 1.91) - 5.96 * t * t;
        if (y < 0.07) continue;
        const r = (1.2 - t * 1.6) * (0.65 + 0.5 * Math.cos(k * 7));
        pos.set(f.x + Math.cos(a) * t * v, y, f.z + Math.sin(a) * t * v);
        rotation.setFromEuler(euler.set(k * 0.3 + 9 * t, a, t * 8));
        scale.set(r, r * 2.7, r);
        drops.setMatrixAt(drops.count++, matrix.compose(pos, rotation, scale));
      }
    }
    pools.instanceMatrix.needsUpdate = drops.instanceMatrix.needsUpdate = true;
  };
}
