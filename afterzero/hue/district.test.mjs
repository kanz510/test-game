import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as T from '../three.js';
import { district, districtFiles, unpack } from './district.js';
import { Crossing, streetProps } from './route.js';

const assets = {};
for (const [key, file] of Object.entries(districtFiles)) {
  const bytes = readFileSync(new URL(file, import.meta.url));
  assets[key] = file.endsWith('.bin')
    ? bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length)
    : new T.Texture();
}
test('All 33 models have indexed geometry and all zombie poses are distinct', () => {
  const seen = new Set();
  for (const data of Object.values(assets))
    if (data instanceof ArrayBuffer) {
      for (const [id, g] of unpack(data)) {
        assert.ok(!seen.has(id));
        seen.add(id);
        g.computeBoundingBox();
        assert.ok(g.boundingBox.max.y > 0);
        assert.ok(g.attributes.uv.array.every(Number.isFinite));
        if (id <= 4) {
          assert.ok(g.attributes.joint.array.every((j) => j < 23));
          const poses = g.userData.clips;
          const unique = new Set();
          for (let c = 0; c < 11; c++) {
            const start = c * 16 * 276;
            unique.add(poses.slice(start, start + 16 * 276).join());
            assert.notDeepEqual(
              poses.slice(start, start + 276),
              poses.slice(start + 7 * 276, start + 8 * 276),
            );
          }
          assert.equal(unique.size, 11);
        }
      }
    }
  assert.deepEqual(
    [...seen].sort((a, b) => a - b),
    Array.from({ length: 33 }, (_, i) => i + 1),
  );
});
test('Missing or malformed scenery leaves other packs available', () => {
  const art = district({ ...assets, traffic18: new ArrayBuffer(8), salon18: null });
  assert.equal(art.item(5), null);
  assert.equal(art.item(15), null);
  assert.ok(art.item(24));
});
test('Street props block movement and Morin loot remains accessible', () => {
  const g = new Crossing(
    false,
    () => {},
    () => 0.37,
    true,
  );
  for (const [x, z] of streetProps) assert.ok(!g.nav.free(x, z));
  g.enterHotel();
  const flow = g.nav.field(g.player);
  for (const p of g.level.loot) assert.ok(g.nav.free(p.x, p.z) && flow[g.nav.nearest(p)] >= 0);
});
test('Fallen actors meet the floor for each model and animation', () => {
  const art = district(assets);
  for (let id = 4; id <= 7; id++) {
    const e = { root: new T.Group(), skin: new T.Mesh(), down: 1.3, scale: 1 };
    art.actor(e, { id, x: 0, z: 2, hp: 0, yaw: 0 }, { level: {}, player: { x: 0, z: 0 } }, 0);
    const { position, joint, weight } = e.skin.geometry.attributes;
    const pose = e.skin.material.uniforms.pose.value;
    let min = Infinity;
    for (let i = 0; i < position.count; i++) {
      let y = 0;
      for (let j = 0; j < 4; j++) {
        const at = 12 * joint.array[i * 4 + j] + 4;
        y +=
          (weight.array[i * 4 + j] / 255) *
          (position.getX(i) * pose[at] +
            position.getY(i) * pose[at + 1] +
            position.getZ(i) * pose[at + 2] +
            pose[at + 3]);
      }
      min = Math.min(min, e.root.position.y + e.root.scale.y * y);
    }
    assert.ok(Math.abs(min) < 0.002);
  }
});
