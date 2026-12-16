import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as T from '../three.js';
import { fpsArms } from './fps-arms.js';

test('Anti arms use two valid meshes and follow the existing reload animation', () => {
  const bytes = readFileSync(new URL('./arms17.bin', import.meta.url));
  const copy = bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  const parent = new T.Group(),
    atlas = new T.Texture();
  assert.equal(fpsArms(copy.slice(0, 24), atlas, null, parent), null);
  assert.equal(parent.children.length, 0);
  const advance = fpsArms(copy, atlas, new T.Texture(), parent);
  assert.ok(advance);
  assert.equal(parent.children.length, 2);
  assert.equal(atlas.flipY, false);
  const triangles = parent.children.reduce((sum, m) => {
    const p = m.geometry.attributes.position,
      ix = m.geometry.index.array;
    assert.ok(p.array.every(Number.isFinite));
    assert.ok(ix.every((i) => i < p.count));
    return sum + ix.length / 3;
  }, 0);
  assert.equal(triangles, 9224);
  const old = new T.Group();
  old.position.set(-0.04, -0.1, 0.12);
  old.rotation.z = 0.3;
  advance(old, true, 0.5);
  assert.equal(old.visible, false);
  assert.deepEqual(parent.children[0].position.toArray(), old.position.toArray());
  assert.equal(parent.children[0].rotation.z, 0.3);
  assert.equal(parent.children[1].position.length(), 0);
});
