import * as T from '../three.js';
import { board } from './details.js?day=25';
import { trees } from './route.js?day=32';

// Each row is a chain of equal-length links pinned to the pole. Integrating
// the angles keeps the fabric from visibly stretching as the ripples pass.
const columns = 12,
  rows = 5,
  step = 1.65 / columns;
function flags(anchors, mat) {
  const geometry = new T.BufferGeometry();
  const count = anchors.length * (columns + 1) * (rows + 1);
  const pos = new T.BufferAttribute(new Float32Array(count * 3), 3).setUsage(T.DynamicDrawUsage);
  const tc = new T.BufferAttribute(new Float32Array(count * 2), 2);
  const triangles = [];
  let v = 0;
  for (let i = 0; i < anchors.length; i++)
    for (let r = 0; r <= rows; r++)
      for (let j = 0; j <= columns; j++, v++) {
        tc.setXY(v, 1 - j / columns, 1 - r / rows);
        if (j === columns || r === rows) continue;
        const d = v + columns + 1;
        triangles.push(v, v + 1, d, v + 1, d + 1, d);
      }
  geometry.setIndex(triangles);
  geometry.setAttribute('position', pos);
  geometry.setAttribute('uv', tc);
  geometry.setAttribute('tone', new T.BufferAttribute(new Float32Array(count * 3).fill(1), 3));
  geometry.setAttribute('tile', new T.BufferAttribute(new Float32Array(count).fill(board.flag), 1));
  const cloth = new T.ShaderMaterial({
    uniforms: mat.uniforms,
    vertexShader: mat.vertexShader,
    fragmentShader: mat.fragmentShader,
    side: T.DoubleSide,
  });
  const mesh = new T.Mesh(geometry, cloth);
  geometry.boundingSphere = new T.Sphere(new T.Vector3(-0.75, 5.7, 33.6), 14);
  function wave(time) {
    let k = 0;
    for (const pole of anchors) {
      const seed = pole.z * 0.39 + pole.x * 0.17;
      const gust = Math.sin(time * 1.61 + seed * 0.45);
      for (let r = 0; r <= rows; r++) {
        let x = pole.x,
          z = pole.z,
          y = 6.36 - (r / rows) * 1.1;
        pos.setXYZ(k++, x, y, z);
        for (let j = 1; j <= columns; j++) {
          const u = j / columns,
            phase = 7.2 * u + seed - time * 5.18 + 0.23 * r;
          const turn =
            0.24 +
            0.18 * gust +
            (0.19 + 0.48 * u) * Math.sin(phase) +
            u * 0.23 * Math.sin(phase * 1.77 - 0.365 * r);
          const drop = 0.105 - 0.053 * gust + 0.092 * u * Math.cos(phase - 0.36 * r);
          const run = step * Math.cos(drop);
          x -= run * Math.cos(turn);
          y -= step * Math.sin(drop);
          z += run * Math.sin(turn);
          pos.setXYZ(k++, x, y, z);
        }
      }
    }
    pos.needsUpdate = true;
    geometry.computeVertexNormals();
  }
  wave(0);
  return { mesh, wave };
}

function blossoms() {
  // A folded petal with a short stem and a wider lobed edge, drawn as one batch.
  const g = new T.BufferGeometry();
  g.setAttribute(
    'position',
    new T.Float32BufferAttribute(
      [-0.55, 0, 0, 0.14, 0.13, -0.35, 0.48, 0.09, -0.27, 0.37, 0, 0, 0.49, 0.14, 0.27, 0.12, 0.19, 0.32],
      3,
    ),
  );
  g.setIndex([0, 1, 3, 1, 2, 3, 0, 3, 5, 3, 4, 5]);
  const crowns = trees.filter(([x, z, h, kind]) => kind === 0 && z > 0);
  const count = crowns.length * 24;
  const mesh = new T.InstancedMesh(g, new T.MeshBasicMaterial({ side: T.DoubleSide }), count);
  mesh.frustumCulled = false;
  mesh.instanceMatrix.setUsage(T.DynamicDrawUsage);
  const transform = new T.Object3D();
  const colours = [0xff6326, 0xe2390b, 0xc8270a, 0xf59938, 0xef4620].map((c) => new T.Color(c));
  const petals = Array.from({ length: count }, (_, i) => {
    mesh.setColorAt(i, colours[i % colours.length]);
    const [x, z, h] = crowns[i % crowns.length];
    const angle = i * 2.39996,
      radius = h * (0.16 + (0.26 * (i % 11)) / 10);
    return {
      x: x + Math.cos(angle) * radius,
      z: z + Math.sin(angle) * radius,
      y: h * (0.58 + (0.22 * (i % 13)) / 12),
      period: 8.7 + (3.4 * (i % 17)) / 16,
      seed: i * 0.618034,
      size: 0.055 + (0.044 * (i % 7)) / 6,
    };
  });
  function drift(t) {
    for (let i = 0; i < count; i++) {
      const p = petals[i];
      const age = (t / p.period + p.seed) % 1;
      const flight = Math.min(1, age * 1.23);
      const angle = flight * 23 + p.seed * 14;
      const lift = Math.min(1, flight * 12, (1 - flight) * 14);
      const flutter = lift * Math.sin(angle);
      const x = p.x - flight * (4.7 + (3.8 * (i % 9)) / 8) + flutter * 0.42;
      const y = 0.045 + p.y * (1 - flight) + 0.132 * lift * Math.cos(angle * 1.86);
      const z = p.z + 0.84 * flight + lift * 0.61 * Math.cos(angle * 0.61);
      transform.position.set(x, y, z);
      transform.rotation.set(1.24 * flutter, angle, lift * Math.sin(1.41 * angle) * 1.54);
      transform.scale.setScalar(p.size * Math.min(1, age * 18, (1 - age) * 9));
      transform.updateMatrix();
      mesh.setMatrixAt(i, transform.matrix);
    }
    mesh.instanceMatrix.needsUpdate = true;
  }
  return { mesh, drift };
}
export function breeze(scene, mat, anchors) {
  const cloth = flags(anchors, mat),
    petals = blossoms();
  scene.add(cloth.mesh, petals.mesh);
  let last = -1,
    lastQuality = -1;
  return (time, p, quality) => {
    cloth.mesh.visible = p.z < 210;
    const wasVisible = petals.mesh.visible;
    petals.mesh.visible = quality > 0 && p.z < 76 && p.z > -31;
    if (!cloth.mesh.visible) return;
    if (
      wasVisible === petals.mesh.visible &&
      quality === lastQuality &&
      time >= last &&
      time - last < (quality === 0 ? 1 / 18 : 1 / 32)
    )
      return;
    last = time;
    lastQuality = quality;
    if (p.z < 116) cloth.wave(time);
    if (petals.mesh.visible) petals.drift(time);
  };
}
