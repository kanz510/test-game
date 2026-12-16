import * as T from '../three.js';
export function searchView(scene, glow) {
  const lights = [0, 1].map(() => {
    const s = new T.Sprite(glow);
    scene.add(s);
    return s;
  });
  const pane = new T.Mesh(
    new T.BoxGeometry(0.012, 1.16, 1.04),
    new T.MeshBasicMaterial({ color: 0x99c8dd, transparent: true, opacity: 0.26, depthWrite: false }),
  );
  pane.position.set(-9.13, 1.29, 26.1);
  const shards = new T.InstancedMesh(new T.OctahedronGeometry(0.07), pane.material, 21);
  shards.frustumCulled = false;
  const obj = new T.Object3D();
  scene.add(pane, shards);
  return (g) => {
    const slots = g.level.stashes || [];
    lights.forEach((m, i) => {
      const s = slots[i];
      m.visible = !!s && !s.used && Math.hypot(s.x - g.player.x, s.z - g.player.z) < 12;
      if (m.visible) {
        m.position.set(s.x, s.y + 0.07 * Math.sin(g.time * 3), s.z);
        m.scale.setScalar(0.31);
      }
    });
    const glass = slots.find((s) => s.glass);
    pane.visible = !!glass && !glass.used;
    const t = g.elapsed - glass?.since;
    shards.visible = !!glass?.used && t < 3;
    if (!shards.visible) return;
    for (let i = 0; i < 21; i++) {
      const age = Math.min(t, 0.65);
      obj.position.set(
        -9.06 + age * (0.4 + (i % 5) * 0.23),
        Math.max(0.048, 0.8 + (i % 7) * 0.14 + age * ((i % 3) * 0.65 - 5.4 * age)),
        26.1 + 0.43 * Math.sin(i * 4) + age * 0.54 * Math.cos(i * 3),
      );
      obj.rotation.set(age * (8 + i), age * 5, i);
      obj.scale.set(0.36, 0.9, 1.35).multiplyScalar(Math.min(1, 3 - t));
      obj.updateMatrix();
      shards.setMatrixAt(i, obj.matrix);
    }
    shards.instanceMatrix.needsUpdate = true;
  };
}
