import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../three.js';
import { breeze } from './wind.js';
import { streetscape } from './street.js';
import { board } from './details.js';

function poles(anchors) {
  let boxes = 0;
  const noop = () => {};
  streetscape(
    {
      box(...args) {
        if (args[7] === board.flag) boxes++;
      },
      at: noop,
      cyl: noop,
      beam: noop,
      ball: noop,
    },
    anchors,
  );
  return boxes;
}

test('Software keeps the six flags. WebGL uses one cloth batch with stable seams.', () => {
  const anchors = [];
  assert.equal(poles(null), 6);
  assert.equal(poles(anchors), 0);
  assert.equal(anchors.length, 6);
  const scene = new T.Scene();
  const wind = breeze(scene, new T.ShaderMaterial(), anchors);
  const [cloth, petals] = scene.children;
  const { position, uv } = cloth.geometry.attributes;
  const v = new T.Vector3(),
    prev = new T.Vector3();
  const before = position.array.slice();
  wind(1.3, { z: 50 }, 1);
  assert.notDeepEqual(before, position.array);
  assert.ok(petals.visible);
  for (let i = 0; i < position.count; i++) {
    v.fromBufferAttribute(position, i);
    if (uv.getX(i) === 1) {
      assert.equal(v.x, before[i * 3]);
      assert.equal(v.y, before[i * 3 + 1]);
      assert.equal(v.z, before[i * 3 + 2]);
    } else {
      const rest = prev.fromArray(before, 3 * i).distanceTo(new T.Vector3().fromArray(before, 3 * i - 3));
      assert.ok(Math.abs(v.distanceTo(prev.fromBufferAttribute(position, i - 1)) - rest) < 0.00001);
    }
  }
  wind(1.4, { z: 50 }, 0);
  assert.ok(!petals.visible);
  const version = position.version;
  wind(1.7, { z: 260 }, 2);
  assert.ok(!cloth.visible && !petals.visible);
  assert.equal(position.version, version);
});
