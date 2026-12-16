import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../three.js';
import { patinaMap } from './patina.js?day=24';
import { bridge } from './bridge.js';
import { south, span } from './route.js';
import { district } from './district.js';
import { readFileSync } from 'node:fs';

test('One repeatable mask, vertical water trails and sparse cracks', () => {
  const map = patinaMap();
  assert.equal(map, patinaMap());
  assert.equal(map.wrapS, T.RepeatWrapping);
  assert.equal(map.wrapT, T.RepeatWrapping);
  assert.ok(map.generateMipmaps);
  const { width, height, data } = map.image;
  assert.equal(data.byteLength, 4 * width * height);
  assert.ok(data.byteLength <= 1024 * 1024);
  let vertical = 0,
    horizontal = 0,
    cracks = 0;
  for (let i = 0; i < data.length; i += 4) {
    vertical += Math.abs(data[i + 1] - data[(i + 1 + 4 * width) % data.length]);
    horizontal += Math.abs(data[i + 1] - data[(i + 5) % data.length]);
    if (data[i + 3] > 128) cracks++;
  }
  assert.ok(vertical * 2 < horizontal);
  assert.ok(cracks > width && cracks < width * height * 0.09);
});

test('All six spans share two 16-bit meshes, with rubble only at close range', () => {
  const stage = new T.Scene();
  const update = bridge(new T.MeshBasicMaterial(), stage);
  const unique = [...new Set(stage.children.map((m) => m.geometry))];
  assert.equal(unique.length, 2);
  const [near, far] = unique;
  for (const mesh of unique) {
    assert.ok(mesh.index.array instanceof Uint16Array);
    const tiles = mesh.attributes.tile.array;
    for (const tag of [-2, 0, 1, 4, 6]) assert.ok(tiles.includes(tag));
    for (const attribute of Object.values(mesh.attributes)) assert.ok(attribute.array.every(Number.isFinite));
  }
  assert.ok(near.attributes.tile.array.includes(-3));
  assert.ok(!far.attributes.tile.array.includes(-3));
  update(south + span / 2, 1, false);
  assert.equal(stage.children.filter((m) => m.visible).length, 6);
  assert.equal(stage.children.filter((m) => m.visible && m.geometry === near).length, 1);
  update(south + span / 2, 0, true);
  assert.ok(stage.children.every((m) => m.visible === (m.geometry === far)));
});

test('Shading is shared across vehicles and scenery and skips pickups', () => {
  function pack(name) {
    const bytes = readFileSync(new URL(name + '.bin', import.meta.url));
    return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
  }
  const art = district({
    districtAtlas: new T.Texture(),
    traffic18: pack('traffic18'),
    objects18: pack('objects18'),
    salon18: pack('salon18'),
  });
  for (const id of [5, 8, 9, 14, 31]) {
    const m = art.item(id, id === 14);
    assert.equal(m.material.uniforms.patina.value, patinaMap());
  }
  for (const id of [24, 26]) assert.ok(!art.item(id).material.uniforms.patina);
});
