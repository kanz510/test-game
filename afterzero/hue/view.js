import { movement } from './motion.js?day=23';
import { leafDrift } from './leaves.js?day=23';
import {searchView} from './search-view.js?day=21';
import { shower } from './rain.js?day=29';
import { districtFiles, district } from './district.js?day=29';
import { createAcidPools } from './acid.js?day=29';
import { streetProps } from './route.js?day=29';
import { displayModel } from './display.js?day=13';
import { survivor } from './survivor.js?day=21';
import * as T from '../three.js';
import { buildBatch } from '../1997/scenery.js?day=5';
import { createCast } from '../1997/cast.js?day=29';
import { dress } from './wardrobe.js?day=8';
import { impacts } from '../1997/impacts.js?hu97=1';
import { limit } from '../1997/campaign.js?morning=1';
import { bridge, bridgeEnds } from './bridge.js?day=25';
import { banks, traffic } from './banks.js?day=25';
import { hotel, city, hotelDoors } from './morin.js?day=25';
import { streetscape } from './street.js?day=25';
import { breeze } from './wind.js?day=25';
import { parkedVehicles } from './vehicles.js?day=25';
import { daylight, river } from './materials.js?day=29';
import { bakeSun } from './sun.js?day=5';
import { prepareStreet } from './detail-level.js?day=5';

import { salon } from './salon.js?day=29';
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
    mesh.count = 0;
    for (const e of enemies) {
      if (mesh.count >= 48) break;
      mesh.setMatrixAt(mesh.count++, m.makeScale(1.3, 1, 1.04).setPosition(e.x, 0.035, e.z));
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

function createTracers(scene) {
  const max = 24;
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
  const a = new T.Vector3(),
    b = new T.Vector3(),
    delta = new T.Vector3(),
    start = new T.Vector3(),
    end = new T.Vector3(),
    mid = new T.Vector3(),
    scale = new T.Vector3(),
    zAxis = new T.Vector3(0, 0, 1);
  const quat = new T.Quaternion(),
    mat4 = new T.Matrix4(),
    col = new T.Color(0xffe4a8);
  mesh.setColorAt(0, col);
  mesh.count = 0;
  scene.add(mesh);
  return (game) => {
    const list = game.tracers || [];
    mesh.count = 0;
    for (let i = 0; i < list.length && mesh.count < max; i++) {
      const tr = list[i];
      const t = Math.min(1, tr.age / (tr.life || 0.11));
      const head = Math.min(1, t * 2.2),
        tail = Math.max(0, t * 1.4 - 0.35);
      if (head <= tail) continue;
      a.set(tr.x1, tr.y1, tr.z1);
      b.set(tr.x2, tr.y2, tr.z2);
      delta.subVectors(b, a);
      const len = delta.length();
      if (len < 0.05) continue;
      start.lerpVectors(a, b, tail);
      end.lerpVectors(a, b, head);
      mid.addVectors(start, end).multiplyScalar(0.5);
      quat.setFromUnitVectors(zAxis, delta.divideScalar(len));
      const thickness = (1 - t) * (tr.crit ? 1.5 : 1);
      scale.set(thickness, thickness, Math.max(0.2, start.distanceTo(end)));
      mesh.setMatrixAt(mesh.count, mat4.compose(mid, quat, scale));
      col.setHex(tr.color ?? (tr.crit ? 0xffd27a : 0xffe4a8)).multiplyScalar(1 - t * 0.65);
      mesh.setColorAt(mesh.count, col);
      mesh.count++;
    }
    mesh.instanceMatrix.needsUpdate = true;
    if (mesh.instanceColor) mesh.instanceColor.needsUpdate = true;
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
  const reflection = new T.WebGLRenderTarget(416, 214);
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
    quality = renderer.software || scale < 0.78 ? 0 : setting;
    art?.detail(quality);
    uniforms.quick.value = quality === 0 ? 1 : 0;
    const budget = [412000, 854000, 1560000][setting];
    const native = Math.min(globalThis.devicePixelRatio || 1, Math.sqrt(budget / (w * h)));
    const fullWidth = Math.max(1, Math.floor(w * native)),
      fullHeight = Math.max(1, Math.floor(h * native));
    let width = Math.max(1, Math.floor(fullWidth * scale)),
      height = Math.max(1, Math.floor(fullHeight * scale));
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
    const refWidth = setting === 2 ? 484 : 320;
    reflection.setSize(refWidth, Math.ceil((refWidth * h) / w));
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
  function render(game) {
    rain?.(game,quality);
    searches?.(game);
    showAcid(game);
    showTracers?.(game);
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
        const radius = [24, 43, 68][quality] + (near.visible ? 3 : 0);
        near.visible = (p.x - x) ** 2 + (p.z - z) ** 2 < radius * radius;
        far.visible = !near.visible;
      }
      doors(game);
      wind?.(game.time, p, quality);
      wildlife(game.time);
    }
    cast.show(game, !game.explore && p.pace > 0.1, game.explore ? 0 : zoom);
    shadows(game.enemies);
    splatter(game);
    const available = game.level.cases ?? game.level.loot;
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
    cam.position.set(p.x + shakeX * 0.35, game.eyeHeight + move.landing + shakeY * 0.35 + (game.explore ? 0.055 : 0), p.z);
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
