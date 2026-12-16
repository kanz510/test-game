import * as T from '../three.js';

// Quality tier pixel caps tuned for iOS WebKit / iPhone 16 Pro Max (A18 Pro).
export const QUALITY_TIERS = Object.freeze({ low: 0, balanced: 1, high: 2 });
export const PIXEL_BUDGETS = Object.freeze([412_000, 854_000, 2_150_000]);
export const HIGH_QUALITY_PIXEL_CAP = 2_150_000;
const QUALITY_FACTORS = Object.freeze([0.68, 1, 1.39]);

function normalizeSetting(setting = 1) {
  if (typeof setting === 'string') {
    const key = setting.toLowerCase();
    if (key === 'low') return 0;
    if (key === 'high') return 2;
    return 1;
  }
  if (!Number.isFinite(setting)) return 1;
  return Math.max(0, Math.min(2, Math.trunc(setting)));
}

export function resolveQualityTier(setting = 1, scale = 1, software = false) {
  if (software || (Number.isFinite(scale) && scale < 0.78)) return 0;
  return normalizeSetting(setting);
}

export function pixelBudget(setting = 1) {
  return PIXEL_BUDGETS[normalizeSetting(setting)];
}

export function adaptRenderScale(scale = 1, fps = 60, capped = false) {
  if (capped) return 1;
  const current = Number.isFinite(scale) ? scale : 1;
  const adjustment =
    fps < 20 ? -0.21 : fps < 28 ? -0.115 : fps > 34 && fps < 42 ? -0.055 : fps > 56 ? 0.04 : 0;
  return Math.max(0.61, Math.min(1, current + adjustment));
}

export function computeRenderResolution(
  width,
  height,
  { setting = 1, scale = 1, dpr = 1, software = false } = {},
) {
  const tier = normalizeSetting(setting);
  const quality = resolveQualityTier(tier, scale, software);
  const budget = PIXEL_BUDGETS[tier];
  const safeW = Math.max(1, Number(width) || 1);
  const safeH = Math.max(1, Number(height) || 1);
  const safeDpr = Math.max(1, Number.isFinite(dpr) ? dpr : 1);
  const safeScale = Math.max(0.25, Math.min(1, Number.isFinite(scale) ? scale : 1));
  const native = Math.min(safeDpr, Math.sqrt(budget / (safeW * safeH)));
  const fullWidth = Math.max(1, Math.floor(safeW * native));
  const fullHeight = Math.max(1, Math.floor(safeH * native));
  return {
    setting: tier,
    quality,
    budget,
    native,
    fullWidth,
    fullHeight,
    width: Math.max(1, Math.floor(fullWidth * safeScale)),
    height: Math.max(1, Math.floor(fullHeight * safeScale)),
    refWidth: tier === 2 ? 484 : 320,
  };
}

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
    const factor = QUALITY_FACTORS[quality] ?? 1;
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
