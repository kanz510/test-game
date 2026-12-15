import * as T from '../three.js';
// The opaque street batches share a single index buffer at every quality.
// Sort by the shortest triangle edge so we can trim sub-pixel fittings in
// one draw call. The close-up meshes and the baked sunlight stay unchanged.
export function prepareStreet(groups, groves) {
  const frustum = new T.Frustum();
  const vp = new T.Matrix4();
  const batches = [];
  for (const group of groups)
    for (const mesh of group.children) {
      const geom = mesh.geometry,
        points = geom.attributes.position.array;
      const idx = geom.index.array,
        tiers = [[], [], [], []];
      const length2 = (a, b) => {
        a *= 3;
        b *= 3;
        return (
          (points[a] - points[b]) ** 2 +
          (points[a + 1] - points[b + 1]) ** 2 +
          (points[a + 2] - points[b + 2]) ** 2
        );
      };
      for (let i = 0; i < idx.length; i += 3) {
        const a = idx[i],
          b = idx[i + 1],
          c = idx[i + 2];
        const size = Math.min(length2(a, b), length2(a, c), length2(b, c));
        const tier = size > 0.68 ** 2 ? 0 : size > 0.19 ** 2 ? 1 : size > 0.064 ** 2 ? 2 : 3;
        tiers[tier].push(a, b, c);
      }
      let total = 0;
      const counts = tiers.map((data) => {
        idx.set(data, total);
        total += data.length;
        return total;
      });
      geom.index.needsUpdate = true;
      const { min, max } = geom.boundingBox;
      mesh.matrixAutoUpdate = false;
      batches.push({ geom, counts, min, max, mesh });
    }
  // Long roads and hotel wings have very loose bounding spheres. Test the
  // actual static bounds, leaving off-camera casters for the mirror pass.
  return (p, quality, camera, reflect) => {
    if (!reflect)
      frustum.setFromProjectionMatrix(
        vp.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
      );
    for (const mesh of groves.children)
      mesh.visible = reflect || frustum.intersectsBox(mesh.geometry.boundingBox);
    const factor = [0.68, 1, 1.39][quality];
    for (const { geom, counts, min, max, mesh } of batches) {
      if (!reflect && !frustum.intersectsBox(geom.boundingBox)) {
        mesh.visible = false;
        continue;
      }
      const dx = Math.max(0, min.x - p.x, p.x - max.x);
      const dz = Math.max(0, min.z - p.z, p.z - max.z);
      const d2 = (dx * dx + dz * dz) / (factor * factor);
      const tier = d2 > 225 ** 2 ? 0 : d2 > 82 ** 2 ? 1 : d2 > 29 ** 2 ? 2 : 3;
      mesh.visible = counts[tier] !== 0;
      geom.setDrawRange(0, counts[tier]);
    }
  };
}
