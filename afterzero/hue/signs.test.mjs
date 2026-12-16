import test from 'node:test';
import assert from 'node:assert/strict';
import * as T from '../three.js';
import { buildBatch } from '../1997/scenery.js?day=5';
import { bridgeEnds } from './bridge.js';
import { streetscape } from './street.js';
import { board } from './details.js';
import { panel, lobbyBase } from './signs.js';

function lettering(build, tag) {
  const batch = buildBatch(null);
  build(batch, []);
  const { position, tile, normal, uv } = batch.end().geometry.attributes;
  const faces = [];
  for (let i = 0; i < tile.count; i++) {
    if (tile.getX(i) !== tag) continue;
    const point = (j) => new T.Vector3().fromBufferAttribute(position, i + j);
    const n = new T.Vector3().fromBufferAttribute(normal, i);
    // Read every label from left to right as seen from its outward normal.
    const across = point(1).sub(point(0));
    assert.ok(uv.getX(i) < uv.getX(i + 1) && across.x * n.z - across.z * n.x > 0);
    assert.ok(uv.getY(i) > uv.getY(i + 2) && point(0).y > point(2).y);
    faces.push({ n, w: across.length(), h: point(0).distanceTo(point(2)), top: point(0) });
    i += 3;
  }
  return faces;
}
function checkPairs(faces, w, h) {
  assert.equal(faces.length, 4);
  for (const f of faces) {
    assert.ok(Math.abs(f.w - w) < 0.015 && Math.abs(f.h - h) < 0.015);
  }
  for (const i of [0, 2]) {
    assert.ok(faces[i].n.dot(faces[i + 1].n) < -0.99);
  }
}
test('Intersection keeps two compact, two-sided plates for each street, aligned with its axis', () => {
  for (const name of [board.leLoi, board.hung]) {
    const faces = lettering(streetscape, name);
    checkPairs(faces, 1.18, 0.37);
    assert.ok(faces.every((f) => Math.abs(name === board.leLoi ? f.n.x : f.n.z) > 0.99));
  }
});
test('Bridge marker dimensions stay distinct from the four small truss plaques', () => {
  const faces = lettering(bridgeEnds, board.bridge);
  assert.equal(faces.filter((f) => f.w < 0.35).length, 4);
  const markers = faces.filter((f) => f.w > 0.35);
  checkPairs(markers, 1.42, 0.39);
  assert.ok(markers.every((f) => Math.abs(f.top.z - 42) < 0.02));
});
test('A single-sided plaque puts no lettering on its backing, edges or reverse', () => {
  const faces = lettering((b) => panel(b, lobbyBase, 0, 1, 0, 2, 0.4, -0.02, false, 0.05, false), lobbyBase);
  assert.equal(faces.length, 1);
  assert.ok(faces[0].top.z > 0.025 && faces[0].n.z > 0.99);
});
