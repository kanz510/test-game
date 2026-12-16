import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
import * as T from '../three.js';
import {createCast} from '../1997/cast.js?day=33';
import {Crossing} from './route.js';
import {displayModel} from './display.js';

function bin(name) {
  const b = readFileSync(new URL(name, import.meta.url));
  return b.buffer.slice(b.byteOffset, b.byteOffset + b.byteLength);
}

for (const software of [false, true]) {
  test('Distinct cached first-person meshes, software=' + software, t => {
    const prior = globalThis.document;
    t.after(() => {
      if (prior) globalThis.document = prior;
      else delete globalThis.document;
    });
    globalThis.document = {createElement: () => ({getContext: () => ({
      createRadialGradient: () => ({addColorStop(){}}), fillRect(){}
    })})};
    const assets = {
      file: bin('../mesh.bin'), propFile: bin('../props-202612145.bin'),
      details: bin('../detail6.bin'), aoFile: bin('../bake6.bin'),
      displayFile: bin('display13.bin'), displayMap: new T.Texture(),
      grit: new T.Texture(), streetMap: new T.Texture(), weave: new T.Texture(), faceAtlas: new T.Texture()
    };
    const hands = new T.Group();
    const cast = createCast(new T.Scene(), new T.PerspectiveCamera(), hands, assets,
      software, true, null, software ? null : displayModel(assets));
    const game = new Crossing(false, () => {}, () => .7, true);
    game.enemies = [];
    function select(slot) {
      game.selectWeapon(slot);
      cast.show(game, false, 0);
      const seen = [];
      hands.traverseVisible(o => { if (o.name.startsWith('view-')) seen.push(o); });
      assert.equal(seen.length, 1);
      const geometry = seen[0].children[0].geometry;
      assert.ok(geometry?.isBufferGeometry);
      return geometry;
    }
    const first = select(1);
    assert.ok(!hands.getObjectByName('view-ember'));
    const second = select(2);
    assert.equal(new Set([first, second, select(3)]).size, 3);
    assert.ok(select(1) === first);
    assert.ok(select(2) === second);
  });
}
