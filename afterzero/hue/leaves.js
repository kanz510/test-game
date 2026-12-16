import * as T from '../three.js';
// Fixed world positions. Recycle a leaf only after it has settled and faded.
export function leafDrift(scene) {
  const geo = new T.BufferGeometry();
  geo.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      [0, 0.014, 0, -0.078, 0, 0, -0.025, 0, -0.032, 0.083, 0, 0, -0.016, 0, 0.032],
      3,
    ),
  );
  geo.setIndex([0, 1, 2, 0, 2, 3, 0, 3, 4, 0, 4, 1]);
  const mat = new T.MeshBasicMaterial({ side: T.DoubleSide });
  const batch = new T.InstancedMesh(geo, mat, 72);
  const transform = new T.Object3D();
  batch.frustumCulled = false;
  const colours = [0x62452d, 0x967442, 0x7e542b, 0x5d6134].map((x) => new T.Color(x));
  for (let i = 0; i < 72; i++) batch.setColorAt(i, colours[i % 4]);
  scene.add(batch);
  let last = -1;
  return (g, q) => {
    const garden = !!g.level.hotel;
    batch.visible = q > 0 && !g.explore && (garden ? g.player.z < 4 : g.player.z < 132);
    if (!batch.visible) return;
    if (g.time >= last && g.time - last < 1 / 30) return;
    last = g.time;
    batch.count = q === 2 ? 72 : 44;
    const t = g.time;
    for (let i = 0; i < batch.count; i++) {
      const seed = i * 2.399963;
      const age = (t / (5.7 + (i % 9) * 0.32) + i * 0.618034) % 1;
      const flight = Math.min(1, age / 0.67),
        skid = Math.min(1, (age - 0.67) / 0.27);
      const flutter = Math.sin(seed + t * 6.8);
      const z = garden ? -4 - ((i * 7.39) % 19) : ((i * 37.17) % 121) - 15;
      const span = garden ? 10 : z > 46 ? 2.1 : 9;
      const x = span * Math.sin(seed) + 3.7 - 6.7 * flight - 0.82 * Math.max(0, skid) * (2 - skid);
      const y = 0.055 + (1 - flight) * (3.9 + 1.3 * Math.sin(seed) + 0.28 * flutter);
      transform.position.set(x, y, z + Math.cos(t * 2.1 + seed) * (1 - flight));
      transform.rotation.set(
        (1 - flight) * flutter,
        seed + flight * 8,
        (1 - flight) * Math.cos(t * 5 + seed),
      );
      transform.scale.setScalar(Math.min(1, age * 12, (1 - age) * 16) * (0.82 + 0.13 * (i % 4)));
      transform.updateMatrix();
      batch.setMatrixAt(i, transform.matrix);
    }
    batch.instanceMatrix.needsUpdate = true;
  };
}
