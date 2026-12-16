import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as T from '../three.js';
import { pbrGlsl } from './pbr.js?day=30';
import { createAcidPools } from './acid.js?day=30';
import { district } from './district.js?day=31';
import { daylight, river } from './materials.js?day=30';
import { shower } from './rain.js?day=30';

function pack(name) {
  const bytes = readFileSync(new URL(name + '.bin', import.meta.url));
  return bytes.buffer.slice(bytes.byteOffset, bytes.byteOffset + bytes.byteLength);
}

test('pbr.js exposes ACES Filmic, GGX specular, and derivative bump GLSL helpers', () => {
  assert.match(pbrGlsl, /vec3 acesTone\(/);
  assert.match(pbrGlsl, /vec3 filmicGrade\(/);
  assert.match(pbrGlsl, /float ggxSpec\(/);
  assert.match(pbrGlsl, /vec3 bumpNormal\(/);
});

test('createAcidPools reuses pooled ShaderMaterial meshes without runtime churn', () => {
  const scene = new T.Scene();
  const update = createAcidPools(scene);

  update({ time: 1.5, pools: [{ x: 2, z: 8, life: 5.5 }, { x: -1, z: 6, life: 2.2 }] });
  assert.equal(scene.children.length, 2);
  assert.equal(scene.children[0].visible, true);
  assert.equal(scene.children[1].visible, true);
  assert.equal(scene.children[0].material.uniforms.time.value, 1.5);
  assert.equal(scene.children[1].material.uniforms.life.value, 1);

  update({ time: 2.1, pools: [{ x: 2, z: 8, life: 0.4 }] });
  assert.equal(scene.children.length, 2);
  assert.equal(scene.children[0].visible, true);
  assert.equal(scene.children[0].material.uniforms.life.value, 0.4);
  assert.equal(scene.children[1].visible, false);
});

test('district.setShadows and lighting sync static and dynamic actor materials', () => {
  const art = district({
    districtAtlas: new T.Texture(),
    infectedAtlas: new T.Texture(),
    traffic18: pack('traffic18'),
    objects18: pack('objects18'),
    salon18: pack('salon18'),
    infected1: pack('infected18-1'),
  });
  const sunTex = new T.Texture();
  const groundTex = new T.Texture();
  art.setShadows(sunTex, groundTex);
  art.lighting(1, 3.5, 0.8);

  const car = art.item(8, false);
  const door = art.item(23, true);
  assert.equal(car.material.uniforms.sunlight.value, sunTex);
  assert.equal(car.material.uniforms.ground.value, groundTex);
  assert.equal(car.material.uniforms.hasSun.value, 1);
  assert.equal(car.material.uniforms.stormFlash.value, 0.8);
  assert.equal(door.material.uniforms.dark.value, 1);
  assert.equal(door.material.uniforms.flash.value, 3.5);

  const actorModel = {
    root: new T.Group(),
    skin: new T.Mesh(new T.BufferGeometry(), new T.MeshBasicMaterial()),
    down: 0,
    hit: 0,
  };
  const actorState = { x: 0, z: 10, yaw: 0, hp: 100, id: 0, type: 'walker', phase: 0, awake: true };
  art.actor(actorModel, actorState, { player: { x: 0, z: 12 }, time: 0.5, level: { hotel: false, dark: 0 } }, 0);
  const u = actorModel.skin.material.uniforms;
  assert.equal(u.sunlight.value, sunTex);
  assert.equal(u.ground.value, groundTex);
  assert.equal(u.hasSun.value, 1);
  assert.equal(u.stormFlash.value, 0.8);
  assert.equal(u.flash.value, 3.5);
});

test('daylight, river, and rain expose and update stormFlash for 3D lightning', () => {
  const tex = () => new T.Texture();
  const assets = { grit: tex(), grain: tex(), road: tex(), canopy: tex(), skyMap: tex(), scooter: tex() };
  const prevDoc = globalThis.document;
  const noop = () => {};
  const ctx = new Proxy({}, {
    get(_, prop) {
      if (prop === 'measureText') return () => ({ width: 10 });
      if (prop === 'getImageData') return (x, y, w, h) => ({ data: new Uint8ClampedArray(w * h * 4) });
      if (prop === 'createLinearGradient' || prop === 'createRadialGradient') return () => ({ addColorStop: noop });
      return noop;
    },
  });
  globalThis.document = {
    createElement: () => ({ width: 2048, height: 1536, getContext: () => ctx }),
  };
  let dl;
  try {
    dl = daylight(assets, { solids: [] });
  } finally {
    if (prevDoc === undefined) delete globalThis.document;
    else globalThis.document = prevDoc;
  }
  const rv = river(assets);
  assert.ok('stormFlash' in dl.uniforms);
  assert.ok('stormFlash' in rv.material.uniforms);

  const scene = new T.Scene();
  const updateRain = shower(scene);
  updateRain({ level: { rain: 0.8, lightning: 0.75, hotel: false }, time: 3.2, explore: false }, 1);
  assert.equal(scene.children[0].material.uniforms.stormFlash.value, 0.75);
});

test('Hue 31 entry points load the expected revisions', () => {
  const html = readFileSync(new URL('./index.html', import.meta.url), 'utf8');
  const mainSrc = readFileSync(new URL('./main.js', import.meta.url), 'utf8');
  const viewSrc = readFileSync(new URL('./view.js', import.meta.url), 'utf8');
  const matSrc = readFileSync(new URL('./materials.js', import.meta.url), 'utf8');
  const salonSrc = readFileSync(new URL('./salon.js', import.meta.url), 'utf8');
  const distSrc = readFileSync(new URL('./district.js', import.meta.url), 'utf8');
  const acidSrc = readFileSync(new URL('./acid.js', import.meta.url), 'utf8');
  const armsSrc = readFileSync(new URL('./fps-arms.js', import.meta.url), 'utf8');
  const routeSrc = readFileSync(new URL('./route.js', import.meta.url), 'utf8');
  const encSrc = readFileSync(new URL('./encounters.js', import.meta.url), 'utf8');
  const castSrc = readFileSync(new URL('../1997/cast.js', import.meta.url), 'utf8');

  assert.match(html, /href="screen\.css\?day=30"/);
  assert.match(html, /src="main\.js\?day=31"/);
  assert.match(mainSrc, /from '\.\/special-preview\.js\?day=31'/);
  assert.match(mainSrc, /from '\.\/view\.js\?day=31'/);
  assert.match(mainSrc, /from '\.\/route\.js\?day=30'/);
  assert.match(mainSrc, /from '\.\/weapons\.js\?day=30'/);
  assert.match(viewSrc, /from '\.\/rain\.js\?day=30'/);
  assert.match(viewSrc, /from '\.\/district\.js\?day=31'/);
  assert.match(viewSrc, /from '\.\/acid\.js\?day=30'/);
  assert.match(viewSrc, /from '\.\/route\.js\?day=30'/);
  assert.match(viewSrc, /from '\.\/materials\.js\?day=30'/);
  assert.match(viewSrc, /from '\.\/salon\.js\?day=30'/);
  assert.match(viewSrc, /from '\.\/detail-level\.js\?day=30'/);
  assert.match(viewSrc, /from '\.\.\/1997\/cast\.js\?day=31'/);
  assert.match(matSrc, /from '\.\/pbr\.js\?day=30'/);
  assert.match(salonSrc, /from '\.\/pbr\.js\?day=30'/);
  assert.match(distSrc, /special-surface\.js\?day=31/);
  assert.match(distSrc, /from '\.\/pbr\.js\?day=30'/);
  assert.match(acidSrc, /from '\.\/pbr\.js\?day=30'/);
  assert.match(armsSrc, /from '\.\/pbr\.js\?day=30'/);
  assert.match(routeSrc, /from '\.\/encounters\.js\?day=30'/);
  assert.match(routeSrc, /from '\.\/interior\.js\?day=30'/);
  assert.match(routeSrc, /from '\.\/skills\.js\?day=30'/);
  assert.match(routeSrc, /from '\.\/director\.js\?day=30'/);
  assert.match(routeSrc, /from '\.\/weapons\.js\?day=30'/);
  assert.match(encSrc, /from '\.\/weapons\.js\?day=30'/);
  assert.match(encSrc, /from '\.\/skills\.js\?day=30'/);
  assert.match(castSrc, /from '\.\.\/hue\/fps-arms\.js\?day=30'/);
});
