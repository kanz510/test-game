import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import * as T from '../three.js';
import {
  PIXEL_BUDGETS,
  HIGH_QUALITY_PIXEL_CAP,
  QUALITY_TIERS,
  pixelBudget,
  resolveQualityTier,
  adaptRenderScale,
  computeRenderResolution,
  prepareStreet,
} from './detail-level.js?day=30';
import {
  createReflectionTarget,
  createTracers,
  createAlarmLights,
  createBlastWaves,
  createCanisters,
} from './view.js?day=33';

test('detail-level.js sets High quality pixel cap to 2150000 and preserves Balanced/Low/Auto scaling', () => {
  assert.equal(HIGH_QUALITY_PIXEL_CAP, 2150000);
  assert.deepEqual(PIXEL_BUDGETS, [412000, 854000, 2150000]);
  assert.equal(QUALITY_TIERS.low, 0);
  assert.equal(QUALITY_TIERS.balanced, 1);
  assert.equal(QUALITY_TIERS.high, 2);

  assert.equal(pixelBudget(0), 412000);
  assert.equal(pixelBudget(1), 854000);
  assert.equal(pixelBudget(2), 2150000);
  assert.equal(pixelBudget('low'), 412000);
  assert.equal(pixelBudget('balanced'), 854000);
  assert.equal(pixelBudget('auto'), 854000);
  assert.equal(pixelBudget('high'), 2150000);

  // Adaptive quality drops to Low when hardware scale dips below 0.78 or on software fallback
  assert.equal(resolveQualityTier(2, 1.0, false), 2);
  assert.equal(resolveQualityTier(2, 0.77, false), 0);
  assert.equal(resolveQualityTier(1, 0.85, false), 1);
  assert.equal(resolveQualityTier(2, 1.0, true), 0);

  // Adaptive scale adjusts smoothly within [0.61, 1.0]
  assert.ok(adaptRenderScale(1.0, 18) < 0.85);
  assert.ok(adaptRenderScale(0.75, 59) > 0.75);
  assert.equal(adaptRenderScale(0.75, 18, true), 1);
  assert.equal(adaptRenderScale(0.65, 10), 0.61);

  // iPhone 16 Pro Max logical landscape viewport (932x430 @ 3x)
  const highRes = computeRenderResolution(932, 430, { setting: 2, scale: 1, dpr: 3 });
  assert.equal(highRes.budget, 2150000);
  assert.equal(highRes.quality, 2);
  assert.equal(highRes.refWidth, 484);
  assert.ok(highRes.fullWidth * highRes.fullHeight <= 2150000);
  assert.ok(highRes.fullWidth * highRes.fullHeight > 2050000);

  const balancedRes = computeRenderResolution(932, 430, { setting: 1, scale: 1, dpr: 3 });
  assert.equal(balancedRes.budget, 854000);
  assert.equal(balancedRes.refWidth, 320);
  assert.ok(balancedRes.fullWidth * balancedRes.fullHeight <= 854000);

  const lowRes = computeRenderResolution(932, 430, { setting: 0, scale: 1, dpr: 3 });
  assert.equal(lowRes.budget, 412000);
  assert.equal(lowRes.refWidth, 320);
  assert.ok(lowRes.fullWidth * lowRes.fullHeight <= 412000);
});

test('view.js planar reflection WebGLRenderTarget disables stencilBuffer and generateMipmaps with LinearFilter', () => {
  const rt = createReflectionTarget(484, 224);
  assert.equal(rt.stencilBuffer, false);
  assert.equal(rt.texture.generateMipmaps, false);
  assert.equal(rt.texture.minFilter, T.LinearFilter);
  assert.equal(rt.texture.magFilter, T.LinearFilter);

  const viewSrc = readFileSync(new URL('./view.js', import.meta.url), 'utf8');
  assert.match(viewSrc, /stencilBuffer:\s*false/);
  assert.match(viewSrc, /generateMipmaps:\s*false/);
  assert.match(viewSrc, /minFilter:\s*T\.LinearFilter/);
  assert.match(viewSrc, /magFilter:\s*T\.LinearFilter/);
});

test('view.js and detail-level.js hot render/update loops allocate zero per-frame scratch math objects', () => {
  const viewSrc = readFileSync(new URL('./view.js', import.meta.url), 'utf8');
  const detailSrc = readFileSync(new URL('./detail-level.js', import.meta.url), 'utf8');

  const renderStart = viewSrc.indexOf('  function render(game) {');
  const renderEnd = viewSrc.indexOf('  return { cam, resize, render };');
  assert.ok(renderStart > 0 && renderEnd > renderStart);
  const renderBody = viewSrc.slice(renderStart, renderEnd);

  const hotFunctions = [
    renderBody,
    viewSrc.slice(viewSrc.indexOf('function silhouettes(scene)'), viewSrc.indexOf('function group(stage')),
    viewSrc.slice(viewSrc.indexOf('export function createTracers(scene)'), viewSrc.indexOf('export function createAlarmLights(scene)')),
    viewSrc.slice(viewSrc.indexOf('export function createAlarmLights(scene)'), viewSrc.indexOf('export function createBlastWaves(scene)')),
    viewSrc.slice(viewSrc.indexOf('export function createBlastWaves(scene)'), viewSrc.indexOf('function mergeCanisterParts(')),
    viewSrc.slice(viewSrc.indexOf('export function createCanisters(scene)'), viewSrc.indexOf('export function gameView(')),
  ];

  for (const snippet of hotFunctions) {
    // Only inspect inside the returned per-frame closure where applicable
    const arrowIdx = snippet.indexOf('return (');
    const hotLoop = arrowIdx >= 0 ? snippet.slice(arrowIdx) : snippet;
    assert.doesNotMatch(hotLoop, /new\s+(?:T|THREE)\.(?:Vector2|Vector3|Vector4|Matrix4|Quaternion|Color|Euler|Object3D)\b/);
    assert.doesNotMatch(hotLoop, /\|\|\s*\[\s*\]/);
    assert.doesNotMatch(hotLoop, /\[24,\s*43,\s*68\]/);
  }

  const detailArrow = detailSrc.indexOf('return (p, quality, camera, reflect)');
  assert.ok(detailArrow > 0);
  const detailHot = detailSrc.slice(detailArrow);
  assert.doesNotMatch(detailHot, /new\s+(?:T|THREE)\.(?:Vector3|Matrix4|Quaternion|Color|Euler)\b/);
  assert.doesNotMatch(detailHot, /\[0\.68,\s*1,\s*1\.39\]/);
});

test('prepareStreet culls and sets drawRange cleanly without creating objects across repeated ticks', () => {
  const geom = new T.BoxGeometry(2, 2, 2);
  geom.computeBoundingBox();
  const mesh = new T.Mesh(geom, new T.MeshBasicMaterial());
  const streetGroup = new T.Group();
  streetGroup.add(mesh);
  const groves = new T.Group();
  const updateStreet = prepareStreet([streetGroup], groves);

  const camera = new T.PerspectiveCamera(60, 2, 0.1, 500);
  camera.position.set(0, 1.6, 5);
  camera.lookAt(0, 1, 0);
  camera.updateMatrixWorld();

  for (let i = 0; i < 60; i++) {
    updateStreet({ x: 0, z: 5 }, i % 3, camera, false);
  }
  assert.equal(streetGroup.children.length, 1);
  assert.equal(mesh.matrixAutoUpdate, false);
});

test('Alarm, blast shockwave, canister, and tracer helpers safely tolerate missing/empty telemetry and render active events', () => {
  const scene = new T.Scene();
  const updateAlarms = createAlarmLights(scene);
  const updateBlasts = createBlastWaves(scene);
  const updateTracers = createTracers(scene);
  const updateCanisters = createCanisters(scene);
  const baseChildCount = scene.children.length;
  assert.equal(baseChildCount, 7);

  // Empty / missing telemetry must not throw or add scene children
  for (const stub of [
    undefined,
    null,
    {},
    { level: {} },
    { alarms: [], blasts: [], tracers: [], canisters: [], loadout: null },
  ]) {
    updateAlarms(stub);
    updateBlasts(stub);
    updateTracers(stub);
    updateCanisters(stub);
  }
  for (const child of scene.children) assert.equal(child.visible, false);

  // Triggered alarm car (encounters.js shape: y = 0.78, h = 1.47) renders bulbs + road beams near ground
  updateAlarms({
    time: 1.25,
    level: { hotel: false },
    alarms: [
      { id: 'car-1', x: -2.02, y: 0.78, h: 1.47, yaw: Math.PI - 0.072, z: 71, triggered: true, timer: 6.5, flash: 0.9 },
      { id: 'car-2', x: 1.36, y: 0.78, h: 1.47, yaw: -0.055, z: 321, triggered: false, timer: 0, flash: 0 },
    ],
  });
  const [alarmLights, alarmBeams] = scene.children;
  assert.equal(alarmLights.visible, true);
  assert.equal(alarmLights.count, 4);
  assert.equal(alarmBeams.visible, true);
  assert.equal(alarmBeams.count, 2);

  const beamMat = new T.Matrix4();
  const beamPos = new T.Vector3();
  const beamQuat = new T.Quaternion();
  const beamScale = new T.Vector3();
  alarmBeams.getMatrixAt(0, beamMat);
  beamMat.decompose(beamPos, beamQuat, beamScale);
  assert.ok(beamPos.y < 0.2, `Expected road beam near ground, got y=${beamPos.y}`);

  // Indoor hotel hides exterior alarm lights
  updateAlarms({
    time: 1.4,
    level: { hotel: true },
    alarms: [{ id: 'car-1', x: -2.02, y: 0.78, h: 1.47, z: 71, triggered: true, timer: 5.0, flash: 1 }],
  });
  assert.equal(alarmLights.visible, false);
  assert.equal(alarmLights.count, 0);

  // Unexploded canisters and extinguishers render in separate instanced batches and hide on explosion
  const canMesh = scene.children[5];
  const extMesh = scene.children[6];
  updateCanisters({
    level: { hotel: false, dark: 0, lightning: 0 },
    player: { flash: 0 },
    canisters: [
      { id: 'can-1', kind: 'canister', x: 1.85, y: 0, z: 396, exploded: false },
      { id: 'ext-1', kind: 'extinguisher', x: -1.95, y: 0, z: 274, exploded: false },
      { id: 'can-2', kind: 'canister', x: 1.9, y: 0, z: 68, exploded: true },
    ],
  });
  assert.equal(canMesh.visible, true);
  assert.equal(canMesh.count, 1);
  assert.equal(extMesh.visible, true);
  assert.equal(extMesh.count, 1);

  updateCanisters({
    level: { hotel: true, dark: 1, lightning: 0 },
    player: { flash: 0.5 },
    canisters: [{ id: 'can-1', kind: 'canister', x: 1.85, y: 0, z: 396, exploded: true }],
  });
  assert.equal(canMesh.visible, false);
  assert.equal(canMesh.count, 0);
  assert.equal(extMesh.visible, false);
  assert.equal(extMesh.count, 0);

  // Pooled shockwaves render expanding ring + blast flash and decay cleanly
  const mEarly = new T.Matrix4();
  const mLate = new T.Matrix4();
  const sEarly = new T.Vector3();
  const sLate = new T.Vector3();
  const pTmp = new T.Vector3();
  const qTmp = new T.Quaternion();

  updateBlasts({
    blasts: [
      { kind: 'canister', x: 3, y: 0, z: 12, radius: 5, life: 0.42, maxLife: 0.45 },
      { kind: 'extinguisher', x: -4, y: 0, z: 18, radius: 4, life: 0.25, maxLife: 0.5 },
    ],
  });
  const [, , blastRings, blastFlashes] = scene.children;
  assert.equal(blastRings.visible, true);
  assert.equal(blastRings.count, 2);
  assert.equal(blastFlashes.visible, true);
  assert.equal(blastFlashes.count, 2);
  blastRings.getMatrixAt(0, mEarly);
  mEarly.decompose(pTmp, qTmp, sEarly);

  updateBlasts({
    blasts: [{ kind: 'canister', x: 3, y: 0, z: 12, radius: 5, life: 0.08, maxLife: 0.45 }],
  });
  blastRings.getMatrixAt(0, mLate);
  mLate.decompose(pTmp, qTmp, sLate);
  assert.ok(sLate.x > sEarly.x);

  updateBlasts({ blasts: [{ kind: 'canister', x: 3, y: 0, z: 12, radius: 5, life: 0, maxLife: 0.45 }] });
  assert.equal(blastRings.visible, false);
  assert.equal(blastFlashes.visible, false);

  // Tracer sync with m870 fans out buckshot streaks when loadout is m870
  const tracerMesh = scene.children[4];
  updateTracers({
    loadout: { active: 'm870' },
    tracers: [{ x1: 0, y1: 1.5, z1: 10, x2: 0, y2: 1.5, z2: 0, age: 0.05, life: 0.11 }],
  });
  assert.equal(tracerMesh.visible, true);
  assert.equal(tracerMesh.count, 4);

  // Safe with loadout absent and m4a1/m9 single-pellet tracer
  updateTracers({
    tracers: [{ x1: 0, y1: 1.5, z1: 10, x2: 0, y2: 1.5, z2: 0, age: 0.05, life: 0.11 }],
  });
  assert.equal(tracerMesh.visible, true);
  assert.equal(tracerMesh.count, 1);

  assert.equal(scene.children.length, baseChildCount);
});
