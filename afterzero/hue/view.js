import { movement } from './motion.js?day=23';
import { leafDrift } from './leaves.js?day=23';
import {searchView} from './search-view.js?day=21';
import { shower } from './rain.js?day=30';
import { districtFiles, district } from './district.js?day=31';
import { createAcidPools } from './acid.js?day=30';
import { parking, streetProps } from './route.js?day=32';
import { displayModel } from './display.js?day=13';
import { survivor } from './survivor.js?day=21';
import * as T from '../three.js';
import { buildBatch } from '../1997/scenery.js?day=5';
import { createCast } from '../1997/cast.js?day=31';
import { dress } from './wardrobe.js?day=8';
import { impacts } from '../1997/impacts.js?hu97=1';
import { limit } from '../1997/campaign.js?morning=32';
import { bridge, bridgeEnds } from './bridge.js?day=32';
import { banks, traffic } from './banks.js?day=32';
import { hotel, city, hotelDoors } from './morin.js?day=32';
import { streetscape } from './street.js?day=32';
import { breeze } from './wind.js?day=32';
import { parkedVehicles } from './vehicles.js?day=32';
import { daylight, river } from './materials.js?day=30';
import { bakeSun } from './sun.js?day=5';
import { prepareStreet, computeRenderResolution } from './detail-level.js?day=30';

import { salon } from './salon.js?day=30';
export async function loadArt(progress) {
  const loader = new T.TextureLoader();
  const urls = {
    ...districtFiles,
    grit: '../grit.jpg',
    streetMap: '../street6.jpg',
    weave: '../weave6.jpg',
    faceAtlas: '../face6.jpg',
    canopy: '../1997/canopy.webp',
    skyMap: 'sky.webp',
    road: 'road.webp',
    emblem: 'emblem13.jpg',
    displayMap: 'display13.jpg',
    displayFile: 'display13.bin',
    surfaceMap: 'surface13.jpg',
    portraitMap: 'face12.jpg',
    packMap: 'pack12.jpg',
    heroMap: 'hero12.jpg',
    heroFile: 'hero12.bin',
    walkerMap: 'walker10.jpg',
    walkerFile: 'walker10.bin',
    scooter: 'scooter9.jpg',
    scooterFile: 'scooter9.bin',
    armsFile: 'arms17.bin',
    armsMap: 'arms16.jpg',
    armsNormal: 'armsnormal16.jpg',
    grain: 'grain.webp',
    file: '../mesh.bin',
    propFile: '../props-202612145.bin',
    aoFile: '../bake6.bin',
    details: '../detail6.bin',
  };
  let count = 0;
  return Object.fromEntries(
    await Promise.all(
      Object.entries(urls).map(async ([name, url]) => {
        let data;
        try {
          if (url.endsWith('.bin')) {
            const r = await fetch(url);
            if (!r.ok) throw Error('Thiếu dữ liệu ' + name);
            data = await r.arrayBuffer();
          } else {
            data = await loader.loadAsync(url);
            if (name.endsWith('Normal') || name.endsWith('Roughness')) {
              data.flipY = false;
              data.colorSpace = T.NoColorSpace;
              data.needsUpdate = true;
            }
          }
        } catch (error) {
          if (
            !(name in districtFiles) &&
            ![
              'armsFile',
              'armsMap',
              'armsNormal',
              'emblem',
              'displayMap',
              'displayFile',
              'surfaceMap',
              'portraitMap',
              'packMap',
              'heroMap',
              'heroFile',
              'walkerMap',
              'walkerFile',
              'scooter',
              'scooterFile',
            ].includes(name)
          )
            throw error;
          // Keep the street playable when the optional near model cannot load.
          data = null;
        }
        progress(++count / Object.keys(urls).length);
        return [name, data];
      }),
    ),
  );
}
function supply(material, med) {
  const { box, end } = buildBatch(material);
  box(0, 0.186, 0, 0.651, 0.339, 0.446, med ? 0xc94025 : 0x475f46);
  box(0, 0.35, 0, 0.675, 0.062, 0.469, med ? 0x972c19 : 0x2a4534);
  for (let i of [-1, 1]) box(i * 0.222, 0.212, 0, 0.046, 0.366, 0.48, 0xe7b47a);
  if (med) {
    box(0, 0.385, 0, 0.277, 0.023, 0.097, 0xffefda);
    box(0, 0.385, 0, 0.097, 0.023, 0.277, 0xffefda);
  }
  return end();
}
const EMPTY_ARRAY = Object.freeze([]);
const CANOPY_RADII = Object.freeze([24, 43, 68]);
const HEADLIGHT_OFFSETS = Object.freeze([
  [-0.69, 0.64, -2.18],
  [0.69, 0.64, -2.18],
]);
const TAILLIGHT_OFFSETS = Object.freeze([
  [-0.68, 0.78, 2.15],
  [0.68, 0.78, 2.15],
]);
const FAN_OFFSETS = Object.freeze([
  [0, 0],
  [1, 0.5],
  [-1, 0.4],
  [0.2, -1],
]);
const DEFAULT_TRACER_STYLE = Object.freeze({
  color: 0xffe4a8,
  critColor: 0xffd27a,
  thickness: 1,
  fanCount: 1,
  fanSpread: 0,
});
const WEAPON_TRACER_STYLE = Object.freeze({
  m4a1: Object.freeze({ color: 0xffe29a, critColor: 0xffd27a, thickness: 1, fanCount: 1, fanSpread: 0 }),
  m870: Object.freeze({ color: 0xffc670, critColor: 0xff9a3c, thickness: 1.35, fanCount: 4, fanSpread: 0.048 }),
  m9: Object.freeze({ color: 0xfff0b8, critColor: 0xffdf80, thickness: 0.85, fanCount: 1, fanSpread: 0 }),
});
const CAR_ANCHORS = parking
  .filter(([type]) => type === 'car')
  .map(([, x, z, yaw]) => ({ x, z, yaw }));

function resolveCarYaw(x, z) {
  let bestD2 = 20.25;
  let yaw = 0;
  for (let i = 0; i < CAR_ANCHORS.length; i++) {
    const c = CAR_ANCHORS[i];
    const dx = c.x - x;
    const dz = c.z - z;
    const d2 = dx * dx + dz * dz;
    if (d2 < bestD2) {
      bestD2 = d2;
      yaw = c.yaw;
    }
  }
  return yaw;
}

export function createReflectionTarget(width = 416, height = 214) {
  return new T.WebGLRenderTarget(width, height, {
    stencilBuffer: false,
    generateMipmaps: false,
    minFilter: T.LinearFilter,
    magFilter: T.LinearFilter,
  });
}

function silhouettes(scene) {
  const mesh = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      vertexShader: `varying vec2 co;void main(){co=uv-.5;gl_Position=projectionMatrix*viewMatrix*instanceMatrix*vec4(position,1.);}`,
      fragmentShader: `varying vec2 co;void main(){gl_FragColor=vec4(.023,.039,.066,.54*(1.-smoothstep(.086,.506,length(co))));}`,
    }),
    48,
  );
  mesh.frustumCulled = false;
  scene.add(mesh);
  const m = new T.Matrix4(),
    scale = new T.Vector3();
  return (enemies) => {
    const list = enemies ?? EMPTY_ARRAY;
    mesh.count = 0;
    for (let i = 0; i < list.length && mesh.count < 48; i++) {
      const e = list[i];
      // A crawling body casts a low contact shadow along the spine.
      // Keep it in the existing instanced batch, including during a turn.
      if (e.type === 'crawl' && e.hp) {
        m.makeRotationY(-e.yaw).scale(scale.set(.78, 1, 1.87)).setPosition(e.x, .035, e.z);
        mesh.setMatrixAt(mesh.count++, m);
        continue;
      }
      const size = e.type === 'brute' ? 1.42 : 1;
      mesh.setMatrixAt(mesh.count++, m.makeScale(1.3 * size, 1, 1.04 * size).setPosition(e.x, 0.035, e.z));
      m.makeRotationY(0.508)
        .scale(scale.set(e.hp ? 2.3 : 1.61, 1, 0.775))
        .setPosition(e.x + (e.hp ? 0.63 : 0), 0.038, e.z - (e.hp ? 0.36 : 0));
      mesh.setMatrixAt(mesh.count++, m);
    }
    mesh.instanceMatrix.needsUpdate = true;
  };
}
function group(stage, material, draw) {
  const b = buildBatch(material, true);
  draw(b);
  const meshes = b.end();
  stage.add(meshes);
  return meshes;
}

export function createTracers(scene) {
  const max = 32;
  const mesh = new T.InstancedMesh(
    new T.BoxGeometry(0.016, 0.016, 1),
    new T.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.88,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
    max,
  );
  mesh.frustumCulled = false;
  mesh.visible = false;
  const a = new T.Vector3(),
    b = new T.Vector3(),
    delta = new T.Vector3(),
    start = new T.Vector3(),
    end = new T.Vector3(),
    mid = new T.Vector3(),
    scale = new T.Vector3(),
    right = new T.Vector3(),
    up = new T.Vector3(),
    fanEnd = new T.Vector3(),
    zAxis = new T.Vector3(0, 0, 1);
  const quat = new T.Quaternion(),
    mat4 = new T.Matrix4(),
    col = new T.Color(0xffe4a8);
  mesh.setColorAt(0, col);
  mesh.count = 0;
  scene.add(mesh);
  return (game) => {
    const prevCount = mesh.count;
    const list = game?.tracers ?? EMPTY_ARRAY;
    const activeWeapon = game?.loadout?.active;
    mesh.count = 0;
    for (let i = 0; i < list.length && mesh.count < max; i++) {
      const tr = list[i];
      if (!tr) continue;
      const t = Math.min(1, tr.age / (tr.life || 0.11));
      const head = Math.min(1, t * 2.2),
        tail = Math.max(0, t * 1.4 - 0.35);
      if (head <= tail) continue;
      const weaponId = tr.weapon ?? activeWeapon;
      const style = WEAPON_TRACER_STYLE[weaponId] ?? DEFAULT_TRACER_STYLE;
      const fanCount =
        weaponId === 'm870' && tr.pellet == null && tr.fan !== false && list.length <= 2
          ? style.fanCount
          : 1;
      a.set(tr.x1, tr.y1, tr.z1);
      b.set(tr.x2, tr.y2, tr.z2);
      delta.subVectors(b, a);
      const len = delta.length();
      if (len < 0.05) continue;
      const baseThickness = (1 - t) * (tr.crit ? 1.5 : 1) * style.thickness;
      const hex = tr.color ?? (tr.crit ? style.critColor : style.color);
      if (fanCount > 1) {
        right.set(-delta.z, 0, delta.x);
        if (right.lengthSq() < 1e-6) right.set(1, 0, 0);
        else right.normalize();
        up.crossVectors(right, delta).normalize();
      }
      for (let f = 0; f < fanCount && mesh.count < max; f++) {
        if (f === 0) {
          fanEnd.copy(b);
        } else {
          const offset = FAN_OFFSETS[f];
          const spread = len * style.fanSpread;
          fanEnd
            .copy(b)
            .addScaledVector(right, offset[0] * spread)
            .addScaledVector(up, offset[1] * spread);
        }
        delta.subVectors(fanEnd, a);
        const segLen = delta.length();
        if (segLen < 0.05) continue;
        start.lerpVectors(a, fanEnd, tail);
        end.lerpVectors(a, fanEnd, head);
        mid.addVectors(start, end).multiplyScalar(0.5);
        quat.setFromUnitVectors(zAxis, delta.divideScalar(segLen));
        const thickness = f === 0 ? baseThickness : baseThickness * 0.78;
        scale.set(thickness, thickness, Math.max(0.2, start.distanceTo(end)));
        mesh.setMatrixAt(mesh.count, mat4.compose(mid, quat, scale));
        col.setHex(hex).multiplyScalar(1 - t * 0.65);
        mesh.setColorAt(mesh.count, col);
        mesh.count++;
      }
    }
    mesh.visible = mesh.count > 0;
    if (mesh.count > 0 || prevCount > 0) {
      mesh.instanceMatrix.needsUpdate = true;
      if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
    }
  };
}

export function createAlarmLights(scene) {
  const maxAlarms = 8;
  const lightsMesh = new T.InstancedMesh(
    new T.SphereGeometry(0.16, 8, 6),
    new T.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.94,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
    maxAlarms * 4,
  );
  const beamsMesh = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.42,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
    maxAlarms * 2,
  );
  lightsMesh.frustumCulled = false;
  beamsMesh.frustumCulled = false;
  lightsMesh.visible = false;
  beamsMesh.visible = false;
  lightsMesh.count = 0;
  beamsMesh.count = 0;
  const pos = new T.Vector3(),
    scale = new T.Vector3(),
    up = new T.Vector3(0, 1, 0),
    quat = new T.Quaternion(),
    mat4 = new T.Matrix4(),
    col = new T.Color(0xfff0b8);
  lightsMesh.setColorAt(0, col);
  beamsMesh.setColorAt(0, col);
  scene.add(lightsMesh, beamsMesh);

  return (game) => {
    const prevLights = lightsMesh.count;
    const prevBeams = beamsMesh.count;
    lightsMesh.count = 0;
    beamsMesh.count = 0;
    const list = !game?.level?.hotel ? (game?.alarms ?? EMPTY_ARRAY) : EMPTY_ARRAY;
    const time = game?.time ?? 0;

    for (let i = 0; i < list.length && lightsMesh.count + 4 <= maxAlarms * 4; i++) {
      const alarm = list[i];
      if (!alarm || !alarm.triggered || !(alarm.timer > 0)) continue;
      const ax = alarm.x || 0;
      const ay = alarm.groundY ?? (alarm.h ? Math.max(0, (alarm.y ?? 0) - alarm.h * 0.5) : (alarm.y ?? 0));
      const az = alarm.z || 0;
      const yaw = Number.isFinite(alarm.yaw) ? alarm.yaw : resolveCarYaw(ax, az);
      const cosY = Math.cos(yaw);
      const sinY = Math.sin(yaw);
      const strobe =
        typeof alarm.flash === 'number'
          ? Math.max(0.06, Math.min(1, alarm.flash))
          : 0.5 + 0.5 * Math.sin(time * 18 + i * 1.7);
      const headGain = 0.22 + 0.78 * strobe;
      const tailGain = 0.22 + 0.78 * (1 - strobe * 0.65);

      quat.setFromAxisAngle(up, yaw);

      for (let k = 0; k < 2; k++) {
        const hl = HEADLIGHT_OFFSETS[k];
        pos.set(ax + hl[0] * cosY + hl[2] * sinY, ay + hl[1], az - hl[0] * sinY + hl[2] * cosY);
        const hs = 0.95 + 0.45 * strobe;
        scale.set(hs, hs, hs);
        lightsMesh.setMatrixAt(lightsMesh.count, mat4.compose(pos, quat, scale));
        col.setHex(0xfff0b8).multiplyScalar(headGain);
        lightsMesh.setColorAt(lightsMesh.count, col);
        lightsMesh.count++;

        const tl = TAILLIGHT_OFFSETS[k];
        pos.set(ax + tl[0] * cosY + tl[2] * sinY, ay + tl[1], az - tl[0] * sinY + tl[2] * cosY);
        const ts = 0.9 + 0.4 * (1 - strobe * 0.5);
        scale.set(ts, ts, ts);
        lightsMesh.setMatrixAt(lightsMesh.count, mat4.compose(pos, quat, scale));
        col.setHex(0xff2e1c).multiplyScalar(tailGain);
        lightsMesh.setColorAt(lightsMesh.count, col);
        lightsMesh.count++;
      }

      if (beamsMesh.count + 2 <= maxAlarms * 2) {
        pos.set(ax - 3.45 * sinY, ay + 0.045, az - 3.45 * cosY);
        scale.set(2.2, 1, 3.2);
        beamsMesh.setMatrixAt(beamsMesh.count, mat4.compose(pos, quat, scale));
        col.setHex(0xffe8a6).multiplyScalar(headGain * 0.8);
        beamsMesh.setColorAt(beamsMesh.count, col);
        beamsMesh.count++;

        pos.set(ax + 3.25 * sinY, ay + 0.045, az + 3.25 * cosY);
        scale.set(1.9, 1, 2.3);
        beamsMesh.setMatrixAt(beamsMesh.count, mat4.compose(pos, quat, scale));
        col.setHex(0xff3020).multiplyScalar(tailGain * 0.75);
        beamsMesh.setColorAt(beamsMesh.count, col);
        beamsMesh.count++;
      }
    }

    lightsMesh.visible = lightsMesh.count > 0;
    beamsMesh.visible = beamsMesh.count > 0;
    if (lightsMesh.count > 0 || prevLights > 0) {
      lightsMesh.instanceMatrix.needsUpdate = true;
      if (lightsMesh.instanceColor) lightsMesh.instanceColor.needsUpdate = true;
    }
    if (beamsMesh.count > 0 || prevBeams > 0) {
      beamsMesh.instanceMatrix.needsUpdate = true;
      if (beamsMesh.instanceColor) beamsMesh.instanceColor.needsUpdate = true;
    }
  };
}

export function createBlastWaves(scene) {
  const maxBlasts = 16;
  const ringMesh = new T.InstancedMesh(
    new T.RingGeometry(0.72, 1.0, 28).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({
      color: 0xffffff,
      side: T.DoubleSide,
      transparent: true,
      opacity: 0.92,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
    maxBlasts,
  );
  const flashMesh = new T.InstancedMesh(
    new T.SphereGeometry(1, 14, 10),
    new T.MeshBasicMaterial({
      color: 0xffffff,
      transparent: true,
      opacity: 0.85,
      blending: T.AdditiveBlending,
      depthWrite: false,
    }),
    maxBlasts,
  );
  ringMesh.frustumCulled = false;
  flashMesh.frustumCulled = false;
  ringMesh.visible = false;
  flashMesh.visible = false;
  ringMesh.count = 0;
  flashMesh.count = 0;
  const pos = new T.Vector3(),
    scale = new T.Vector3(),
    quat = new T.Quaternion(),
    mat4 = new T.Matrix4(),
    col = new T.Color(0xff9636);
  ringMesh.setColorAt(0, col);
  flashMesh.setColorAt(0, col);
  scene.add(ringMesh, flashMesh);

  return (game) => {
    const prevRings = ringMesh.count;
    const prevFlashes = flashMesh.count;
    ringMesh.count = 0;
    flashMesh.count = 0;
    const list = game?.blasts ?? EMPTY_ARRAY;

    for (let i = 0; i < list.length && ringMesh.count < maxBlasts; i++) {
      const blast = list[i];
      if (!blast) continue;
      const maxLife = blast.maxLife > 0 ? blast.maxLife : 0.45;
      const rawLife = Number.isFinite(blast.life) ? blast.life : 0;
      const lifeRatio = Math.max(0, Math.min(1, rawLife / maxLife));
      if (lifeRatio <= 0) continue;

      const progress = 1 - lifeRatio;
      const radius = blast.radius > 0 ? blast.radius : 4.2;
      const bx = blast.x || 0;
      const by = blast.y ?? 0;
      const bz = blast.z || 0;
      const isExtinguisher = blast.kind === 'extinguisher';
      const decay = lifeRatio * lifeRatio;

      const ringRadius = radius * (0.2 + 0.95 * (1 - (1 - progress) * (1 - progress)));
      pos.set(bx, by + 0.08, bz);
      scale.set(ringRadius, 1, ringRadius);
      ringMesh.setMatrixAt(ringMesh.count, mat4.compose(pos, quat, scale));
      col.setHex(isExtinguisher ? 0xb8ecff : 0xff9636).multiplyScalar(decay);
      ringMesh.setColorAt(ringMesh.count, col);
      ringMesh.count++;

      const flashPulse = Math.sin(Math.min(1, progress * 3.0) * Math.PI * 0.5);
      const flashScale = Math.max(0.18, radius * (0.16 + 0.36 * flashPulse) * (0.3 + 0.7 * lifeRatio));
      pos.set(bx, by + 0.52, bz);
      scale.set(flashScale, flashScale * 0.82, flashScale);
      flashMesh.setMatrixAt(flashMesh.count, mat4.compose(pos, quat, scale));
      col.setHex(isExtinguisher ? 0xdcf6ff : 0xffb854).multiplyScalar(decay);
      flashMesh.setColorAt(flashMesh.count, col);
      flashMesh.count++;
    }

    ringMesh.visible = ringMesh.count > 0;
    flashMesh.visible = flashMesh.count > 0;
    if (ringMesh.count > 0 || prevRings > 0) {
      ringMesh.instanceMatrix.needsUpdate = true;
      if (ringMesh.instanceColor) ringMesh.instanceColor.needsUpdate = true;
    }
    if (flashMesh.count > 0 || prevFlashes > 0) {
      flashMesh.instanceMatrix.needsUpdate = true;
      if (flashMesh.instanceColor) flashMesh.instanceColor.needsUpdate = true;
    }
  };
}

function mergeCanisterParts(parts) {
  const pos = [];
  const norm = [];
  const col = [];
  const idx = [];
  const radial = 12;
  const tmpColor = new T.Color();
  for (const part of parts) {
    const g = new T.CylinderGeometry(part.rTop, part.rBot, part.h, radial);
    g.translate(0, part.y, 0);
    const pAttr = g.attributes.position;
    const nAttr = g.attributes.normal;
    const base = pos.length / 3;
    tmpColor.setHex(part.color);
    for (let i = 0; i < pAttr.count; i++) {
      pos.push(pAttr.getX(i), pAttr.getY(i), pAttr.getZ(i));
      norm.push(nAttr.getX(i), nAttr.getY(i), nAttr.getZ(i));
      col.push(tmpColor.r, tmpColor.g, tmpColor.b);
    }
    const gIdx = g.index;
    for (let i = 0; i < gIdx.count; i++) idx.push(base + gIdx.getX(i));
    g.dispose();
  }
  const out = new T.BufferGeometry();
  out.setAttribute('position', new T.Float32BufferAttribute(pos, 3));
  out.setAttribute('normal', new T.Float32BufferAttribute(norm, 3));
  out.setAttribute('color', new T.Float32BufferAttribute(col, 3));
  out.setIndex(idx);
  out.computeBoundingSphere();
  return out;
}

export function createCanisters(scene) {
  const maxCanisters = 16;
  const mat = new T.ShaderMaterial({
    uniforms: {
      dark: { value: 0 },
      flash: { value: 0 },
      stormFlash: { value: 0 },
      indoor: { value: 0 },
    },
    vertexShader: `
      attribute vec3 color;
      varying vec3 vColor, vNorm, vView;
      void main() {
        vec4 world = modelMatrix * instanceMatrix * vec4(position, 1.0);
        vNorm = normalize(mat3(modelMatrix) * mat3(instanceMatrix) * normal);
        vColor = color;
        vec4 mv = viewMatrix * world;
        vView = -mv.xyz;
        gl_Position = projectionMatrix * mv;
      }`,
    fragmentShader: `
      varying vec3 vColor, vNorm, vView;
      uniform float dark, flash, stormFlash, indoor;
      void main() {
        vec3 n = normalize(vNorm);
        vec3 v = normalize(vView);
        vec3 sunDir = normalize(vec3(-0.55, 0.78, 0.32));
        float diff = max(0.0, dot(n, sunDir));
        float hemi = 0.5 + 0.5 * n.y;
        float spec = pow(max(0.0, dot(reflect(-sunDir, n), v)), 18.0) * 0.26;
        vec3 light = mix(
          vec3(0.46, 0.52, 0.56) + 0.14 * hemi + diff * vec3(0.42, 0.39, 0.34),
          vec3(0.68, 0.61, 0.53) * (0.85 + 0.22 * hemi),
          indoor
        );
        float cone = smoothstep(0.84, 0.985, v.z);
        float falloff = 1.0 / (1.0 + 0.015 * dot(vView, vView));
        float dim = 1.0 - indoor * dark * (0.78 - 0.72 * cone * falloff);
        vec3 c = vColor * light * dim + vec3(1.0, 0.94, 0.86) * spec * dim;
        if (indoor < 0.5 && stormFlash > 0.001) {
          c += vColor * vec3(0.32, 0.40, 0.52) * stormFlash * (0.35 + 0.65 * hemi);
        }
        c += vColor * vec3(1.0, 0.68, 0.30) * flash / (1.0 + dot(vView, vView));
        gl_FragColor = vec4(c, 1.0);
      }`,
  });

  const canGeom = mergeCanisterParts([
    { rTop: 0.145, rBot: 0.155, h: 0.05, y: 0.025, color: 0x3b3d40 },
    { rTop: 0.165, rBot: 0.175, h: 0.42, y: 0.26, color: 0xc92a1a },
    { rTop: 0.171, rBot: 0.171, h: 0.07, y: 0.31, color: 0xf0b832 },
    { rTop: 0.11, rBot: 0.162, h: 0.08, y: 0.51, color: 0xb42214 },
    { rTop: 0.045, rBot: 0.055, h: 0.09, y: 0.59, color: 0xd9a84e },
    { rTop: 0.115, rBot: 0.115, h: 0.06, y: 0.58, color: 0x991c12 },
  ]);
  const extGeom = mergeCanisterParts([
    { rTop: 0.098, rBot: 0.102, h: 0.48, y: 0.24, color: 0xd9231b },
    { rTop: 0.103, rBot: 0.103, h: 0.14, y: 0.27, color: 0xeae6da },
    { rTop: 0.055, rBot: 0.098, h: 0.06, y: 0.51, color: 0xc21e16 },
    { rTop: 0.036, rBot: 0.048, h: 0.11, y: 0.59, color: 0x262b30 },
    { rTop: 0.024, rBot: 0.042, h: 0.07, y: 0.66, color: 0x1a1e22 },
  ]);

  const canMesh = new T.InstancedMesh(canGeom, mat, maxCanisters);
  const extMesh = new T.InstancedMesh(extGeom, mat, maxCanisters);
  canMesh.frustumCulled = false;
  extMesh.frustumCulled = false;
  canMesh.visible = false;
  extMesh.visible = false;
  canMesh.count = 0;
  extMesh.count = 0;
  scene.add(canMesh, extMesh);

  const pos = new T.Vector3(),
    scale = new T.Vector3(1, 1, 1),
    quat = new T.Quaternion(),
    mat4 = new T.Matrix4();

  return (game) => {
    const prevCan = canMesh.count;
    const prevExt = extMesh.count;
    canMesh.count = 0;
    extMesh.count = 0;
    const list = game?.canisters ?? EMPTY_ARRAY;

    mat.uniforms.dark.value = game?.level?.dark || 0;
    mat.uniforms.flash.value = (game?.player?.flash || 0) * 9;
    mat.uniforms.stormFlash.value = game?.level?.lightning || 0;
    mat.uniforms.indoor.value = game?.level?.hotel ? 1 : 0;

    for (let i = 0; i < list.length; i++) {
      const c = list[i];
      if (!c || c.exploded) continue;
      pos.set(c.x || 0, c.y ?? 0, c.z || 0);
      mat4.compose(pos, quat, scale);
      if (c.kind === 'extinguisher') {
        if (extMesh.count < maxCanisters) extMesh.setMatrixAt(extMesh.count++, mat4);
      } else if (canMesh.count < maxCanisters) {
        canMesh.setMatrixAt(canMesh.count++, mat4);
      }
    }

    canMesh.visible = canMesh.count > 0;
    extMesh.visible = extMesh.count > 0;
    if (canMesh.count > 0 || prevCan > 0) canMesh.instanceMatrix.needsUpdate = true;
    if (extMesh.count > 0 || prevExt > 0) extMesh.instanceMatrix.needsUpdate = true;
  };
}

export function gameView(renderer, assets, level, compact = false) {
  const empty = new T.Scene(),
    scene = new T.Scene(),
    stage = new T.Scene(),
    hands = new T.Scene();
  const cam = new T.PerspectiveCamera(60, 2, 0.072, 875);
  const eye = new T.PerspectiveCamera(63, 2, 0.018, 4);
  const mirror = new T.PerspectiveCamera();
  const reflection = createReflectionTarget(416, 214);
  for (const t of [assets.grit, assets.weave, assets.streetMap, assets.grain, assets.road])
    t.wrapS = t.wrapT = T.RepeatWrapping;
  assets.road.anisotropy = 2;
  assets.skyMap.wrapS = T.RepeatWrapping;
  const { mat, leaves, sky, uniforms } = daylight(assets, level);
  const art = renderer.software ? null : district(assets);
  const spans = bridge(mat, stage);
  const flagAnchors = renderer.software ? null : [];
  const groups = [bridgeEnds, (b) => streetscape(b, flagAnchors), hotel, city].map((draw) =>
    group(stage, mat, draw),
  );
  const canopies = [];
  const plants = buildBatch(leaves, true, !renderer.software);
  groups.push(
    group(stage, mat, (solid) =>
      banks({
        art,
        stage,
        canopies,
        leafMaterial: leaves,
        ...solid,
        leaf: plants.leaf,
        crown: renderer.software ? null : plants.shape,
        at(...args) {
          solid.at(...args);
          plants.at(...args);
        },
      }),
    ),
  );
  const groves = plants.end();
  for (const mesh of groves.children) mesh.renderOrder = 1;
  stage.add(groves);
  const setDetail = prepareStreet(groups, groves);
  const doors = hotelDoors(stage, mat);
  const parked = renderer.software
    ? null
    : parkedVehicles(stage, mat, assets.scooter && assets.scooterFile, art);
  if (!art?.has(29))
    group(stage, mat, (b) => {
      for (const [x, z, w, d, h] of streetProps) b.box(x, h / 2, z, w, h, d, 0x9d6748);
    });
  if (art) {
    for (const [x, z, , , , id, yaw] of streetProps) art.place(stage, id, x, z, yaw);
    art.place(stage, 33, 1.86, 87.1, 0.8);
    art.place(stage, 32, 2.34, 31.76, 0.1);
    art.place(stage, 13, 10.7, -15.7, 0.3, 0, 0.79);
    art.place(stage, 13, 17.6, -9.6, 0.8, 0, 0.79);
  }
  if (!renderer.software) {
    uniforms.sunlight.value = bakeSun(renderer, stage, assets.canopy, compact);
    art?.setShadows(uniforms.sunlight.value, uniforms.ground.value);
  }
  const water = river(assets),
    flow = water.material.uniforms;
  if (renderer.software) {
    const flat = new T.Mesh(
      new T.PlaneGeometry(1270, 410).rotateX(-Math.PI / 2),
      new T.MeshBasicMaterial({ color: 0x7fb6ba, side: T.DoubleSide }),
    );
    flat.position.set(0, -4.71, 251);
    scene.add(stage, flat);
  } else scene.add(stage, sky, water);
  const exterior = new T.Group();
  exterior.add(...scene.children.filter((child) => child !== sky));
  scene.add(exterior);
  const wind = flagAnchors ? breeze(exterior, mat, flagAnchors) : null;
  const wildlife = traffic(exterior, mat);
  let inside;
  const prop = renderer.software ? null : displayModel(assets);
  const hero = !renderer.software && survivor(scene, assets, prop?.geometry);
  const cast = createCast(
    scene,
    cam,
    hands,
    assets,
    !!renderer.software,
    true,
    dress,
    prop,
    (model, enemy, game, i) => {
      if (art?.actor(model, enemy, game, i)) return true;
      if (!enemy.hp || !enemy.move) return;
      const t=enemy.move.t;
      if(t<0) model.root.scale.y*=enemy.type==="grab"?0.73:0.91;
      else if(enemy.type==="grab") model.root.position.y+=0.38*Math.sin(Math.PI*Math.min(1,t/0.68));
    },
  );
  const splatter = impacts(scene, !!renderer.software),
    shadows = renderer.software ? () => {} : silhouettes(scene);
  const supplies = { med: supply(mat, true), ammo: supply(mat, false) };
  if (art)
    for (const [key, id, size] of [
      ['med', 24, 1.55],
      ['ammo', 26, 1.16],
    ]) {
      const bag = art.item(id);
      if (bag) {
        bag.scale.setScalar(size);
        supplies[key] = bag;
      }
    }
  const cache = [];
  const glow = new T.SpriteMaterial({
    map: cast.haloTex,
    opacity: 0.72,
    transparent: true,
    blending: T.AdditiveBlending,
    depthWrite: false,
    color: 0xfac948,
  });
  const searches=renderer.software ? null : searchView(scene,glow);
  let quality = 1,
    zoom = 0,
    previous = 0,
    frame = 0;
  let bufferWidth = 0,
    bufferHeight = 0,
    preset = -1;
  function resize(w, h, setting = 1, scale = 1) {
    const res = computeRenderResolution(w, h, {
      setting,
      scale,
      dpr: globalThis.devicePixelRatio || 1,
      software: !!renderer.software,
    });
    quality = res.quality;
    art?.detail(quality);
    uniforms.quick.value = quality === 0 ? 1 : 0;
    const { fullWidth, fullHeight } = res;
    let { width, height } = res;
    if (renderer.software) renderer.setSize(width, height, false);
    else {
      // A new WebGL drawing buffer can flash black on WebKit. Reuse it when
      // scaling resolution or adjusting for Safari's toolbars, and draw only
      // the visible lower-left rectangle. The parent clips the unused margin.
      if (preset !== setting || fullWidth > bufferWidth * 1.22 || fullHeight > bufferHeight * 1.22) {
        bufferWidth = fullWidth;
        bufferHeight = fullHeight;
        preset = setting;
        renderer.setSize(bufferWidth, bufferHeight, false);
      }
      width = Math.min(width, bufferWidth);
      height = Math.min(height, bufferHeight);
      renderer.setViewport(0, 0, width, height);
      const style = renderer.domElement.style;
      style.inset = 'auto auto 0 0';
      style.width = (100 * bufferWidth) / width + '%';
      style.height = (100 * bufferHeight) / height + '%';
    }
    flow.screen.value.set(width, height);
    eye.aspect = cam.aspect = w / h;
    const refHeight = Math.max(1, Math.ceil((res.refWidth * h) / Math.max(1, w)));
    if (reflection.width !== res.refWidth || reflection.height !== refHeight) {
      reflection.setSize(res.refWidth, refHeight);
      wetReady = false;
      flow.useMirror.value = 0;
    }
    eye.updateProjectionMatrix();
    cam.updateProjectionMatrix();
    frame = 0;
  }
  const motion=movement(), drift=renderer.software?null:leafDrift(scene);
  const reduce=globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
  let wetReady=false;
  const rain=renderer.software?null:shower(scene);
  const showAcid=renderer.software?()=>{}:createAcidPools(scene);
  const showTracers=renderer.software?null:createTracers(scene);
  const showAlarms=renderer.software?null:createAlarmLights(scene);
  const showBlasts=renderer.software?null:createBlastWaves(scene);
  const showCanisters=renderer.software?null:createCanisters(scene);
  function render(game) {
    rain?.(game,quality);
    searches?.(game);
    showAcid(game);
    showTracers?.(game);
    showAlarms?.(game);
    showBlasts?.(game);
    showCanisters?.(game);
    const p = game.player;
    const dt = limit(game.time - previous, 0, 0.1);
    previous = game.time;
    zoom += ((game.aiming ? 1 : 0) - zoom) * (1 - Math.exp(-18 * dt));
    const reduced = !!reduce?.matches;
    const shakeX = reduced ? 0 : game.shakeX || 0;
    const shakeY = reduced ? 0 : game.shakeY || 0;
    const hitstopScale = !reduced && (game.hitstop || 0) > 0 ? 0.35 : 1;
    const move=motion(game,dt*hitstopScale,zoom,reduce?.matches);
    drift?.(game,reduce?.matches?0:quality);
    hands.position.set(move.lag+move.sway+shakeX*.18,move.landing*.46+shakeY*.18,0);
    hands.rotation.z=move.bank*.5;
    const inHotel = !!game.level.hotel;
    if (inHotel && !inside) {
      inside = salon(game.level, mat, leaves, renderer.software, art);
      scene.add(inside.group);
    }
    exterior.visible = !inHotel;
    if (inside) {
      inside.group.visible = inHotel;
      if (inHotel)
        inside.slide(game.level.gate.open ? limit((game.elapsed - game.level.gate.since) / 0.32, 0, 1) : 0);
    }
    if (!inHotel) {
      spans(p.z, quality, renderer.software);
      parked?.(p, quality, game.original);
      for (const { near, far, x, z } of canopies) {
        const radius = CANOPY_RADII[quality] + (near.visible ? 3 : 0);
        near.visible = (p.x - x) ** 2 + (p.z - z) ** 2 < radius * radius;
        far.visible = !near.visible;
      }
      doors(game);
      wind?.(game.time, p, quality);
      wildlife(game.time);
    }
    cast.show(game, !game.explore && p.pace > 0.1, game.explore ? 0 : zoom);
    shadows(game.enemies ?? EMPTY_ARRAY);
    splatter(game);
    const available = game.level?.cases ?? game.level?.loot ?? EMPTY_ARRAY;
    for (let i = 0; i < Math.max(cache.length, available.length); i++) {
      const item = available[i];
      if (item && cache[i]?.userData.type !== item.type) {
        if (cache[i]) scene.remove(cache[i]);
        const marker = new T.Sprite(glow);
        const model = supplies[item.type].clone();
        model.add(marker);
        model.userData.type = item.type;
        cache[i] = model;
        scene.add(model);
      }
      const model = cache[i];
      model.visible = !!item && !item.used && Math.abs(item.z - p.z) < 60;
      if (model.visible) {
        model.position.set(item.x, 0.03, item.z);
        model.children[0].position.y = (0.68 + 0.084 * Math.sin(game.time * 2.65)) / model.scale.y;
      }
    }
    cam.position.set(p.x + shakeX * 0.35, (game.preview?.eyeY ?? game.eyeHeight) + move.landing + shakeY * 0.35 + (game.explore ? 0.055 : 0), p.z);
    cam.rotation.set(
      game.pitch + p.kick + shakeY * 0.55,
      -p.yaw + shakeX * 0.45,
      move.bank +
        p.hurt * 0.128 +
        p.pace * 0.005 * Math.cos(p.phase) +
        p.kick * 0.23 * Math.sin(game.ammo * 8) +
        shakeX * 0.85,
      'YXZ',
    );
    if (hero) hero(game);
    cam.fov = 60 - 17 * zoom - (!reduced && (game.hitstop || 0) > 0 ? 1.4 : 0);
    cam.updateProjectionMatrix();
    eye.fov = 63 - 8 * zoom;
    eye.updateProjectionMatrix();
    uniforms.outage.value = game.level.dark || 0;
    cam.getWorldDirection(uniforms.torchDir.value);
    uniforms.flash.value = p.flash * 9;
    uniforms.stormFlash.value = game.level.lightning || 0;
    flow.stormFlash.value = game.level.lightning || 0;
    art?.lighting(game.level.dark || 0, p.flash * 9, game.level.lightning || 0);
    flow.clock.value = game.time;
    uniforms.sway.value = game.time;

    renderer.autoClear = false;
    // Refresh a small river reflection only when the water is likely to be visible.
    const riverView = quality>0 && !inHotel && p.z>64 &&
      (Math.abs(Math.sin(p.yaw))>.37 || Math.abs(p.x)>2.45);
    const wetView=quality>0 && !inHotel && !riverView &&
      game.pitch<.21 && Math.abs(p.x)<42;
    const reflect = (riverView && (!flow.useMirror.value || frame%4===0)) ||
      (wetView && (!wetReady || frame%(quality===2?4:7)===0));
    cam.updateMatrixWorld();
    if (reflect) {
      mirror.copy(cam);
      mirror.position.y = (riverView?-9.42:0) - cam.position.y;
      mirror.rotation.x *= -1;
      mirror.rotation.z *= -1;
      mirror.updateMatrixWorld();
      // At this resolution the narrow rods, litter and vines are subpixel.
      // Cull both views individually instead of redrawing the entire district.
      setDetail(p, quality, mirror, false);
      spans(p.z,quality,true);
      uniforms.puddleMap.value=null;
      uniforms.wetPass.value=wetView?1:0;
      const quick=uniforms.quick.value;
      uniforms.quick.value=1;
      water.visible = false;
      renderer.setRenderTarget(reflection);
      renderer.clear();
      renderer.render(scene, mirror);
      renderer.setRenderTarget(null);
      water.visible = true;
      spans(p.z,quality,renderer.software);
      uniforms.quick.value=quick;
      uniforms.wetPass.value=0;
      uniforms.wetMatrix.value.multiplyMatrices(mirror.projectionMatrix,mirror.matrixWorldInverse);
    }
    if (!inHotel) setDetail(p, quality, cam, false);
    wetReady=wetView;
    uniforms.puddleMap.value=wetView?reflection.texture:null;
    uniforms.puddles.value=wetView?1:0;
    flow.useMirror.value = riverView ? 1 : 0;
    flow.mirror.value = reflection.texture;
    renderer.clear();
    renderer.render(scene, cam);
    if (!game.explore || game.displayProp || renderer.software) {
      renderer.clearDepth();
      renderer.render(game.explore && !game.displayProp ? empty : hands, eye);
    }
    frame++;
  }
  return { cam, resize, render };
}
