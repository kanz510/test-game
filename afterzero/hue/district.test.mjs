import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as T from '../three.js';
import { district, districtFiles, unpack } from './district.js';
import { Crossing, streetProps } from './route.js';
import { specialIds, clipCount, specialMotion } from './special-motion.js';
import { infectedPreview } from './special-preview.js';

const assets = {};
for (const [key, file] of Object.entries(districtFiles)) {
  const bytes = readFileSync(new URL(file, import.meta.url));
  assets[key] = file.endsWith('.bin')
    ? bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.length)
    : new T.Texture();
}
test('All 39 models have indexed geometry and all zombie poses are distinct', () => {
  const seen = new Set();
  for (const data of Object.values(assets))
    if (data instanceof ArrayBuffer) {
      for (const [id, g] of unpack(data)) {
        assert.ok(!seen.has(id));
        seen.add(id);
        g.computeBoundingBox();
        assert.ok(g.boundingBox.max.y > 0);
        assert.ok(g.attributes.uv.array.every(Number.isFinite));
        if (id <= 4 || id >= 34) {
          const count = id <= 4 ? 11 : clipCount[id - 34];
          assert.ok(g.attributes.joint.array.every((j) => j < 23));
          const poses = g.userData.clips;
          const unique = new Set();
          for (let c = 0; c < count; c++) {
            const start = c * 16 * 276;
            unique.add(poses.slice(start, start + 16 * 276).join());
            assert.notDeepEqual(
              poses.slice(start, start + 276),
              poses.slice(start + 7 * 276, start + 8 * 276),
            );
          }
          assert.equal(unique.size, count);
        }
      }
    }
  assert.deepEqual(
    [...seen].sort((a, b) => a - b),
    Array.from({ length: 39 }, (_, i) => i + 1),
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

function slot() {
  return { root: new T.Group(), skin: new T.Mesh(), hit: 0, down: 0 };
}
function enemy(type) {
  return { type, x: 0, z: 3, phase: 1.8, id: 1, speed: 2, awake: true, hp: 1, yaw: 0 };
}
test('Specials use their own geometry and atlas, even as render slots change owners', () => {
  const art = district(assets);
  const game = { time: 0, level: {}, player: { x: 0, z: 0 } };
  const e = slot();
  const geometries = new Set();
  for (const [type, id] of Object.entries(specialIds)) {
    const a = enemy(type);
    assert.equal(art.actor(e, a, game, 0), true);
    const g = e.skin.geometry;
    assert.equal(e.skin.material.uniforms.sheet.value, assets.specialAtlas);
    assert.equal(e.skin.material.uniforms.profile.value.z, id - 33);
    assert.ok(g.userData.clips.length === clipCount[id - 34] * 16 * 276);
    assert.ok(e.skin.material.uniforms.pose.value.every(Number.isFinite));
    geometries.add(g);
    const w = enemy('walker');
    art.actor(e, w, game, 1);
    assert.equal(e.skin.material.uniforms.profile.value.z, 0);
    assert.equal(e.skin.material.uniforms.sheet.value, assets.infectedAtlas);
    art.actor(e, a, game, 0);
    assert.equal(e.skin.geometry, g);
  }
  assert.equal(geometries.size, 6);
});
test('Animation follows real windup, dash, release, recovery and death without changing the simulation', () => {
  for (const [type, id] of Object.entries(specialIds)) {
    const g = new Crossing(
      false,
      () => {},
      () => 0.5,
      true,
    );
    const a = g.spawn({ x: g.player.x, z: g.player.z - (type === 'crawl' ? 3 : 4) }, type);
    a.skill = 0;
    a.tried = true;
    g.enemies = [a];
    const clips = new Set();
    for (let i = 0; i < 180; i++) {
      g.time += 1 / 60;
      g.elapsed += 1 / 60;
      g.infected(a, 1 / 60);
      const [clip, phase] = specialMotion(a, g.time, 0, 3);
      assert.ok(phase >= 0 && phase <= 1);
      clips.add(clip);
    }
    for (let n = 11; n < clipCount[id - 34]; n++) assert.ok(clips.has(n), type + ' skipped clip ' + n);
    a.hp = 0;
    assert.deepEqual(specialMotion(a, g.time, 1.6, 2), [9 + (a.id % 2), 1]);
  }
});
test('Crawler stays low, including idle, flinch, lunge and collapse', () => {
  const art = district(assets);
  const game = { time: 0, level: { hotel: true }, player: { x: 0, z: 0 } };
  const e = slot(),
    a = enemy('crawl');
  for (const state of [
    { lurking: true },
    { lurking: false, stun: 0.4 },
    { stun: 0, hit: 0.1 },
    { hit: 0, swipe: 0.6 },
    { move: { t: 0.18, travel: 0.35, delay: 0.48 } },
    { hp: 0 },
  ]) {
    Object.assign(a, state);
    game.time += 1;
    e.down = a.hp ? 0 : 1.4;
    assert.equal(art.actor(e, a, game, 0), true);
    const { position, joint, weight } = e.skin.geometry.attributes;
    const m = e.skin.material.uniforms.pose.value;
    let floor = Infinity,
      top = -Infinity;
    for (let i = 0; i < position.count; i++) {
      let y = 0;
      for (let j = 0; j < 4; j++) {
        const k = joint.array[4 * i + j] * 12 + 4;
        y +=
          (weight.array[4 * i + j] / 255) *
          (position.getX(i) * m[k] + position.getY(i) * m[k + 1] + position.getZ(i) * m[k + 2] + m[k + 3]);
      }
      floor = Math.min(floor, y);
      top = Math.max(top, y);
    }
    assert.ok(
      Math.abs(floor) < 0.02 && top < 0.9 && (a.hp ? top > 0.69 : top < 0.46),
      [floor, top].join(' '),
    );
  }
});
test('A broken special model or missing atlas leaves the old actors and the rest of the pack available', () => {
  const game = { time: 0, level: {}, player: { x: 0, z: 0 } };
  const art = district({ ...assets, infected35: new ArrayBuffer(10) });
  const e = slot();
  assert.equal(art.actor(e, enemy('grab'), game, 0), undefined);
  assert.equal(e.skin.material.uniforms.sheet.value, assets.infectedAtlas);
  assert.ok(art.actor(e, enemy('crawl'), game, 0));
  assert.equal(district({ ...assets, specialAtlas: null }).actor(slot(), enemy('crawl'), game, 0), undefined);
  art.detail(0);
  assert.equal(art.actor(slot(), enemy('brute'), game, 5), undefined);
  assert.equal(art.actor(slot(), { ...enemy('brute'), z: 16 }, game, 0), undefined);
});
test('The opt-in preview cycles six actors without entering combat', () => {
  const game = new Crossing(true, () => {});
  const gallery = infectedPreview(game, assets);
  const types = new Set();
  for (let i = 0; i < 6; i++) {
    const a = game.enemies[0];
    types.add(a.type);
    if (a.type === 'crawl') {
      gallery.close = true;
      gallery.camera();
      assert.ok(gallery.eyeY < 1 && Math.abs(game.pitch) < .15);
    } else assert.equal(gallery.eyeY, undefined);
    const seen = new Set();
    for (let t = 0; t < 500; t++) {
      gallery.tick(1 / 60);
      if (a.move) seen.add(a.move.t < 0 ? 'prep' : 'move');
      if (a.follow) seen.add('follow');
    }
    assert.ok(seen.has('prep') && seen.has('follow'));
    assert.equal(game.enemies.length, 1);
    gallery.next();
  }
  assert.equal(types.size, 6);
  assert.equal(game.player.hp, 100);
  assert.equal(game.pools.length, 0);
  assert.equal(game.enemies[0].type, 'runner');
  assert.equal(gallery.eyeY, undefined);
});

test('Portraits stay aligned with the model and the jaw releases after a call', () => {
  const e = slot(), a = enemy('scream');
  const game = { time: 1, level: {}, player: { x: 0, z: 0 } };
  const art = district(assets);
  a.move = { delay: 1.45, t: -.01, travel: 1 };
  art.actor(e, a, game, 0);
  const u = e.skin.material.uniforms;
  assert.equal(u.portraits.value, assets.portraits);
  assert.equal(u.portraits.value.flipY, false);
  assert.equal(u.hasFaces.value, 1);
  assert.equal(u.profile.value.w, 1);
  a.move = null;
  a.follow = { start: .82, end: 1.14 };
  art.actor(e, a, game, 0);
  assert.ok(Math.abs(u.profile.value.w - .5) < 1e-5);
  art.actor(e, enemy('walker'), game, 0);
  assert.equal(u.profile.value.w, 0);
  const fallback = slot();
  assert.equal(district({ ...assets, portraits: null }).actor(fallback, a, game, 0), true);
  assert.equal(fallback.skin.material.uniforms.hasFaces.value, 0);
});
