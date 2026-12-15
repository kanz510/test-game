import { impacts } from './impacts.js?hu97=1';
import * as T from '../three.js';
import { createCast } from './cast.js?hu97=1';
import { furnish, buildBatch, helicopter } from './scenery.js?hu97=1';
import { bake, signage, vertex, fragment, skyMaterial } from './light.js?hu97=1';
import { limit } from './campaign.js?hu97=1';

export async function loadArt() {
  const loader = new T.TextureLoader();
  const entries = {
    grit: '../grit.jpg',
    streetMap: '../street6.jpg',
    weave: '../weave6.jpg',
    faceAtlas: '../face6.jpg',
    surfaces: 'surfaces.webp',
    fronts: 'fronts.webp',
    canopy: 'canopy.webp',
    file: '../mesh.bin',
    propFile: '../props-202612145.bin',
    aoFile: '../bake6.bin',
    details: '../detail6.bin',
  };
  return Object.fromEntries(
    await Promise.all(
      Object.entries(entries).map(async ([key, path]) => {
        if (path.endsWith('bin')) {
          const response = await fetch(path);
          if (!response.ok) throw Error('Thiếu dữ liệu ' + path);
          return [key, await response.arrayBuffer()];
        }
        return [key, await loader.loadAsync(path)];
      }),
    ),
  );
}

export function gameView(renderer, assets) {
  const scene = new T.Scene(),
    hands = new T.Scene();
  const cam = new T.PerspectiveCamera(66, 2, 0.043, 166),
    eye = new T.PerspectiveCamera(63, 2, 0.018, 4);
  const reflection = new T.WebGLRenderTarget(400, 200),
    mirror = new T.PerspectiveCamera();
  for (let t of [assets.grit, assets.streetMap, assets.weave]) t.wrapS = t.wrapT = T.RepeatWrapping;
  assets.surfaces.anisotropy = 4;
  const cast = createCast(scene, cam, hands, assets, renderer.software);
  const splatter = impacts(scene, renderer.software);
  let zoom = 0,
    prev = 0,
    city;
  const u = {
    surfaces: assets.surfaces,
    fronts: assets.fronts,
    canopy: assets.canopy,
    bounds: new T.Vector4(),
    grit: assets.grit,
    boards: null,
    lightMap: null,
    night: 0,
    mirror: null,
    power: 1,
    reflected: 0,
    screen: new T.Vector2(),
    look: new T.Vector3(),
    flash: 0,
    torch: 0,
    clock: 0,
  };
  const uniforms = Object.fromEntries(Object.entries(u).map(([k, value]) => [k, { value }]));
  const mat = new T.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment });
  const sky = new T.Mesh(new T.SphereGeometry(133, 32, 16), skyMaterial(uniforms.night, assets.grit));
  sky.frustumCulled = false;
  sky.renderOrder = -1;
  scene.add(sky);
  scene.add(new T.HemisphereLight(0xe6eeff, 0x8e7662, 2));
  const stage = new T.Group();
  scene.add(stage);
  const lamps = new T.Group();
  scene.add(lamps);
  const wind = new T.Group();
  scene.add(wind);
  const moving = [];
  function register(mesh, type, data) {
    moving.push({ mesh, type, data });
    stage.add(mesh);
  }
  let level,
    frame = 0,
    rotor,
    quality,
    scale = 1;
  function resize(w, h, setting = 1, ratio = 1) {
    quality = renderer.software ? 0 : setting;
    scale = ratio;
    const native =
      Math.min(globalThis.devicePixelRatio || 1, Math.sqrt([545000, 1120000, 1900000][setting] / (w * h))) *
      scale;
    const width = Math.floor(w * native),
      height = Math.floor(h * native);
    renderer.setSize(width, height, false);
    uniforms.screen.value.set(width, height);
    reflection.setSize(Math.max(2, Math.round(width * 0.36)), Math.max(2, Math.round(height * 0.36)));
    eye.aspect = cam.aspect = w / h;
    cam.updateProjectionMatrix();
    eye.updateProjectionMatrix();
    frame = 0;
  }
  function halo(x, y, z, c, r, alpha) {
    const sprite = new T.Sprite(
      new T.SpriteMaterial({
        map: cast.haloTex,
        color: c,
        blending: T.AdditiveBlending,
        depthWrite: false,
        opacity: alpha,
      }),
    );
    sprite.position.set(x, y, z);
    sprite.scale.set(r, r, 1);
    lamps.add(sprite);
    return sprite;
  }
  const kit = {};
  for (const kind of ['med', 'ammo']) {
    const b = buildBatch(mat);
    b.box(0, 0.153, 0, 0.57, 0.29, 0.39, kind === 'med' ? 0xb32d1d : 0x64744d);
    b.box(0, 0.28, 0, 0.592, 0.034, 0.411, kind === 'med' ? 0xeddacf : 0xdfac44, -2);
    if (kind === 'med') {
      b.box(0, 0.31, 0, 0.26, 0.034, 0.086, 0xfff1e5, -2);
      b.box(0, 0.31, 0, 0.086, 0.034, 0.255, 0xfff1e5, -2);
    } else for (let s of [-1, 1]) b.box(s * 0.18, 0.16, 0, 0.05, 0.32, 0.42, 0x474938);
    kit[kind] = b.end();
  }
  const shadeTexture = document.createElement('canvas');
  shadeTexture.width = shadeTexture.height = 64;
  const sc = shadeTexture.getContext('2d'),
    gradient = sc.createRadialGradient(32, 32, 1, 32, 32, 31);
  gradient.addColorStop(0, '#000e');
  gradient.addColorStop(1, '#0000');
  sc.fillStyle = gradient;
  sc.fillRect(0, 0, 64, 64);
  const shadow = new T.InstancedMesh(
    new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ map: new T.CanvasTexture(shadeTexture), transparent: true, depthWrite: false }),
    26,
  );
  shadow.frustumCulled = false;
  scene.add(shadow);
  const acid = new T.InstancedMesh(
    new T.CircleGeometry(1.87, 32).rotateX(-Math.PI / 2),
    new T.MeshBasicMaterial({ color: 0x91cf2b, transparent: true, opacity: 0.62, depthWrite: false }),
    16,
  );
  acid.frustumCulled = false;
  scene.add(acid);
  const drops = new Float32Array(6 * 1100);
  for (let i = 0; i < drops.length; i += 6) {
    const x = 24 * Math.random() - 12,
      y = 14 * Math.random(),
      z = 24 * Math.random() - 12;
    drops.set([x, y, z, x + 0.034, y - 0.27, z], i);
  }
  const rainGeometry = new T.BufferGeometry();
  rainGeometry.setAttribute('position', new T.BufferAttribute(drops, 3));
  const rain = new T.LineSegments(
    rainGeometry,
    new T.LineBasicMaterial({ color: 0xb4dbda, transparent: true, opacity: 0.26, depthWrite: false }),
  );
  wind.add(rain);
  rain.frustumCulled = false;
  function rebuild(next) {
    level = next;
    frame = 0;
    for (const s of lamps.children) s.material.dispose();
    lamps.clear();
    stage.traverse((o) => {
      if (o.geometry && !o.userData.shared) o.geometry.dispose();
    });
    stage.clear();
    moving.length = 0;
    const { mesh, signs } = furnish(level, mat, register);
    city = mesh;
    stage.add(city);
    zoom = 0;
    for (const field of ['boards', 'lightMap']) uniforms[field].value?.dispose();
    uniforms.boards.value = signage(signs);
    uniforms.lightMap.value = bake(level, uniforms.bounds.value);
    uniforms.night.value = level.night;
    for (const l of level.lights) halo(l.x, l.y - 0.1, l.z, l.color, 3.6, 0.29);
    for (const prop of level.props)
      if (prop.type === 'fire') {
        for (let i = 0; i < 12; i++) {
          const fire = halo(
            prop.x + Math.random() * 1.6 - 0.8,
            1.22,
            prop.z + Math.random() - 0.5,
            0xff6820,
            1.8,
            0.7,
          );
          moving.push({ mesh: fire, type: 'fire', data: i });
        }
      }
    if (level.id === 7) {
      rotor = helicopter(mat);
      stage.add(rotor.body);
    }
  }
  function objects(game) {
    for (const o of level.loot) {
      if (!o.model) {
        o.model = kit[o.type].clone();
        o.model.userData.shared = true;
        o.model.position.set(o.x, 0.055, o.z);
        stage.add(o.model);
        o.glow = halo(o.x, 0.52, o.z, o.type === 'ammo' ? 0xffc450 : 0x91ffdf, 1.12, 0.64);
      }
      o.glow.visible = o.model.visible = !o.used;
      o.glow.position.y = 0.5 + 0.08 * Math.sin(game.time * 3);
    }
    for (const { mesh, type, data } of moving) {
      if (type === 'barrier') mesh.visible = !data.open;

      if (type === 'fire') {
        const t = (game.time * 1.16 + data * 0.148) % 1;
        mesh.position.y = 0.86 + t * 1.97;
        mesh.material.opacity = (1 - t) * 0.88;
        mesh.scale.set(1.26 - t * 0.8, 2.16, 1);
      }
    }
    if (level.id === 7) {
      const arrival = game.step >= 3 ? limit(game.left / 15, 0, 1) : 1;
      rotor.body.visible = arrival < 1;
      rotor.body.position.set(arrival * 19, 0.05 + arrival * 17, -10 - arrival * 50);
      rotor.body.rotation.y = 1.24;
      rotor.spin.rotation.y = game.time * 36;
    }
    const bodies = game.enemies;
    const m = new T.Matrix4();
    shadow.count = Math.min(26, bodies.length);
    for (let i = 0; i < shadow.count; i++) {
      const a = bodies[i],
        size = a === game.boss ? 3 : 1.56;
      shadow.setMatrixAt(i, m.makeScale(size, 1, size).setPosition(a.x, 0.027, a.z));
    }
    shadow.instanceMatrix.needsUpdate = true;
    acid.count = Math.min(16, game.pools.length);
    for (let i = 0; i < acid.count; i++) {
      const a = game.pools[i];
      const f = limit((6 - a.life) * 1.3, 0.1, 1);
      acid.setMatrixAt(i, m.makeScale(f, 1, f).setPosition(a.x, 0.037, a.z));
    }
    acid.instanceMatrix.needsUpdate = true;
  }
  function render(game, moving, aiming, torch) {
    if (level !== game.level) rebuild(game.level);
    objects(game);
    splatter(game);
    const radius = renderer.software ? 57 : quality === 0 ? 89 : 129;
    for (const mesh of city.children) {
      const bounds = mesh.geometry.boundingBox;
      mesh.visible = game.player.z >= bounds.min.z - radius && game.player.z <= bounds.max.z + radius;
    }
    for (const l of lamps.children) l.visible = Math.abs(game.player.z - l.position.z) < 80;
    zoom += ((aiming ? 1 : 0) - zoom) * (1 - Math.exp(-17 * limit(game.time - prev, 0, 0.1)));
    prev = game.time;
    const a = game.player,
      sway = a.pace * 0.017,
      clock = game.time;
    cam.position.set(a.x, game.eyeHeight, a.z);
    cam.rotation.set(
      game.pitch + a.kick,
      -a.yaw,
      0.135 * a.hurt + sway * 0.43 * Math.cos(a.phase) + a.kick * 0.22 * Math.sin(game.ammo * 8),
      'YXZ',
    );
    cam.fov = 66 - 17 * zoom;
    cam.updateProjectionMatrix();
    eye.fov = 63 - 8 * zoom;
    eye.updateProjectionMatrix();
    cam.getWorldDirection(uniforms.look.value);
    uniforms.clock.value = clock;
    uniforms.flash.value = a.flash * 10;
    uniforms.torch.value = torch ? 1 : 0;
    uniforms.power.value = game.power ? 1 : 0.04 + 0.04 * Math.cos(27 * clock);
    lamps.visible = game.power;
    const outdoor = game.nav.floor(a.x, a.z)?.outdoor;
    wind.visible = !!outdoor;
    if (outdoor) {
      wind.position.set(a.x, -((clock * 9) % 7), a.z);
      rainGeometry.setDrawRange(0, Math.floor(1100 * level.rain) * 2);
    }
    cast.show(game, moving, zoom);
    renderer.autoClear = false;
    const wet = quality > 0 && outdoor;
    if (wet && (frame % 2 === 0 || !uniforms.reflected.value)) {
      mirror.copy(cam);
      mirror.position.y *= -1;
      mirror.rotation.x *= -1;
      mirror.rotation.z *= -1;
      uniforms.mirror.value = null;
      uniforms.reflected.value = 0;
      renderer.setRenderTarget(reflection);
      renderer.clear();
      renderer.render(scene, mirror);
      renderer.setRenderTarget(null);
    }
    uniforms.reflected.value = wet ? 1 : 0;
    uniforms.mirror.value = reflection.texture;
    renderer.clear();
    renderer.render(scene, cam);
    renderer.clearDepth();
    renderer.render(hands, eye);
    frame++;
  }
  return { render, resize, cam };
}
