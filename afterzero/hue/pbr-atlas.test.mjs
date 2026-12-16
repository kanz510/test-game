import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as T from '../three.js';
import { district, districtFiles } from './district.js';

function pack(name) {
  const bytes = readFileSync(new URL(name + '.bin', import.meta.url));
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

function webpSize(buf) {
  assert.equal(buf.subarray(0, 4).toString('ascii'), 'RIFF');
  assert.equal(buf.subarray(8, 12).toString('ascii'), 'WEBP');
  const chunk = buf.subarray(12, 16).toString('ascii');
  if (chunk === 'VP8 ') {
    assert.equal(buf[23], 0x9d);
    assert.equal(buf[24], 0x01);
    assert.equal(buf[25], 0x2a);
    return [buf.readUInt16LE(26) & 0x3fff, buf.readUInt16LE(28) & 0x3fff];
  }
  if (chunk === 'VP8L') {
    assert.equal(buf[20], 0x2f);
    const bits = buf.readUInt32LE(21);
    return [(bits & 0x3fff) + 1, ((bits >> 14) & 0x3fff) + 1];
  }
  if (chunk === 'VP8X') {
    const w = 1 + buf[24] + (buf[25] << 8) + (buf[26] << 16);
    const h = 1 + buf[27] + (buf[28] << 8) + (buf[29] << 16);
    return [w, h];
  }
  assert.fail(`Unexpected WebP chunk ${chunk}`);
}

const ATLAS_SPECS = [
  ['districtNormal', 'assets/district29-nrm.webp', 2048, 1536, 40_000],
  ['districtRoughness', 'assets/district29-rgh.webp', 2048, 1536, 40_000],
  ['infectedNormal', 'assets/infected29-nrm.webp', 2048, 1024, 40_000],
  ['infectedRoughness', 'assets/infected29-rgh.webp', 2048, 1024, 40_000],
  ['specialNormal', 'assets/special29-nrm.webp', 2048, 1536, 40_000],
  ['specialRoughness', 'assets/special29-rgh.webp', 2048, 1536, 40_000],
];

test('All 29 PBR WebP atlases exist, have valid WebP headers, dimensions, and sensible sizes', () => {
  for (const [key, relPath, expectedW, expectedH, minBytes] of ATLAS_SPECS) {
    assert.equal(districtFiles[key], relPath);
    const bytes = readFileSync(new URL(relPath, import.meta.url));
    assert.ok(bytes.byteLength >= minBytes, `${relPath} too small: ${bytes.byteLength}`);
    assert.ok(bytes.byteLength < 1_500_000, `${relPath} unexpectedly large: ${bytes.byteLength}`);
    const [w, h] = webpSize(bytes);
    assert.equal(w, expectedW, `${relPath} width`);
    assert.equal(h, expectedH, `${relPath} height`);
  }
});

test('district() sets NoColorSpace + flipY=false and wires normalMap/roughnessMap on static and actor materials', () => {
  const linearTex = () => {
    const tex = new T.Texture();
    tex.colorSpace = T.SRGBColorSpace;
    tex.flipY = true;
    return tex;
  };
  const assets = {
    districtAtlas: new T.Texture(),
    districtNormal: linearTex(),
    districtRoughness: linearTex(),
    infectedAtlas: new T.Texture(),
    infectedNormal: linearTex(),
    infectedRoughness: linearTex(),
    specialAtlas: new T.Texture(),
    specialNormal: linearTex(),
    specialRoughness: linearTex(),
    traffic18: pack('traffic18'),
    objects18: pack('objects18'),
    salon18: pack('salon18'),
    infected1: pack('infected18-1'),
    infected36: pack('infected26-36'),
  };

  const art = district(assets);

  for (const key of [
    'districtNormal',
    'districtRoughness',
    'infectedNormal',
    'infectedRoughness',
    'specialNormal',
    'specialRoughness',
  ]) {
    assert.equal(assets[key].colorSpace, T.NoColorSpace, `${key} must be NoColorSpace`);
    assert.equal(assets[key].flipY, false, `${key} must have flipY=false`);
  }

  for (const [id, indoors] of [
    [8, false],
    [5, false],
    [29, false],
    [23, true],
    [24, false],
  ]) {
    const mesh = art.item(id, indoors);
    const u = mesh.material.uniforms;
    assert.equal(u.normalMap.value, assets.districtNormal);
    assert.equal(u.roughnessMap.value, assets.districtRoughness);
    assert.equal(u.hasNormal.value, 1);
    assert.equal(u.hasRoughness.value, 1);
    assert.ok(u.normalScale.value instanceof T.Vector2);
    assert.ok(u.normalScale.value.x > 0 && u.normalScale.value.y > 0);
    assert.match(mesh.material.fragmentShader, /normalMap/);
    assert.match(mesh.material.fragmentShader, /roughnessMap/);
    assert.match(mesh.material.fragmentShader, /normalScale/);
  }

  const slot = {
    root: new T.Group(),
    skin: new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial()),
    down: 0,
    hit: 0,
  };
  const game = { time: 0.5, player: { x: 0, z: 12 }, level: { hotel: false, dark: 0 } };
  art.actor(slot, { x: 0, z: 10, yaw: 0, hp: 100, id: 0, type: 'walker', phase: 0, awake: true }, game, 0);
  let u = slot.skin.material.uniforms;
  assert.equal(u.normalMap.value, assets.infectedNormal);
  assert.equal(u.roughnessMap.value, assets.infectedRoughness);
  assert.equal(u.hasNormal.value, 1);
  assert.equal(u.hasRoughness.value, 1);

  art.actor(slot, { x: 0, z: 10, yaw: 0, hp: 100, id: 2, type: 'spit', phase: 0, awake: true }, game, 0);
  u = slot.skin.material.uniforms;
  assert.equal(u.normalMap.value, assets.specialNormal);
  assert.equal(u.roughnessMap.value, assets.specialRoughness);
  assert.equal(u.hasNormal.value, 1);
  assert.equal(u.hasRoughness.value, 1);

  const sunTex = new T.Texture();
  const groundTex = new T.Texture();
  art.setShadows(sunTex, groundTex);
  art.lighting(0.5, 2.0, 0.4);
  assert.equal(u.sunlight.value, sunTex);
  assert.equal(u.ground.value, groundTex);
  assert.equal(u.flash.value, 2.0);
  assert.equal(u.stormFlash.value, 0.4);
});

test('district() falls back cleanly when optional normal/roughness atlases are omitted', () => {
  const art = district({
    districtAtlas: new T.Texture(),
    objects18: pack('objects18'),
  });
  const barrier = art.item(29, false);
  assert.equal(barrier.material.uniforms.hasNormal.value, 0);
  assert.equal(barrier.material.uniforms.hasRoughness.value, 0);
});
