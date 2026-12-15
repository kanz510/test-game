// Small CPU fallback for browsers with GPU acceleration disabled. It consumes
// the campaign meshes and joint transforms, using a reciprocal depth buffer.
import * as T from '../three.js';

const clamp = (x, high) => Math.min(high, Math.max(0, x));
const bytes = new WeakMap();
function sampleSource(texture) {
  const image = texture.image;
  if (!bytes.has(image)) {
    const c = document.createElement('canvas');
    c.width = image.width;
    c.height = image.height;
    const ctx = c.getContext('2d');
    ctx.drawImage(image, 0, 0);
    bytes.set(image, { data: ctx.getImageData(0, 0, c.width, c.height).data, w: c.width, h: c.height });
  }
  return bytes.get(image);
}
const near = 0.055;
function clipPoint(a, b) {
  const t = (near - a.z) / (b.z - a.z);
  return {
    x: a.x + (b.x - a.x) * t,
    y: a.y + (b.y - a.y) * t,
    z: near,
    u: a.u + (b.u - a.u) * t,
    v: a.v + (b.v - a.v) * t,
  };
}
export class Software {
  constructor(canvas, daylight = false) {
    this.daylight = daylight;
    this.software = true;
    this.canvas = canvas;
    this.ctx = canvas.getContext('2d', { alpha: false });
    this.verts = [];
    this.mv = new T.Matrix4();
    this.temp = new T.Vector3();
    this.bone = new T.Vector3();
  }
  setSize(w, h) {
    const k = Math.min(1, Math.sqrt(129000 / (w * h)));
    this.width = this.canvas.width = Math.max(1, Math.floor(w * k));
    this.height = this.canvas.height = Math.max(1, Math.floor(h * k));
    this.image = this.ctx.createImageData(this.width, this.height);
    this.depth = new Float32Array(this.width * this.height);
  }
  clear() {
    this.first = true;
    this.depth.fill(0);
    const px = this.image.data;
    for (let i = 0; i < px.length; i += 4) {
      px[i] = this.daylight ? 126 : 27;
      px[i + 1] = this.daylight ? 185 : 44;
      px[i + 2] = this.daylight ? 225 : 55;
      px[i + 3] = 255;
    }
  }
  clearDepth() {
    this.first = false;
    this.depth.fill(0);
  }
  render(scene, camera) {
    camera.updateMatrixWorld();
    scene.updateMatrixWorld();
    this.f = 0.5 * this.height * camera.projectionMatrix.elements[5];
    const front = new T.Frustum().setFromProjectionMatrix(
      this.mv.multiplyMatrices(camera.projectionMatrix, camera.matrixWorldInverse),
    );
    scene.traverseVisible((obj) => {
      if (obj.isInstancedMesh) {
        if (!obj.material.map) {
          const m = new T.Matrix4();
          for (let i = 0; i < obj.count; i++) {
            obj.getMatrixAt(i, m);
            this.mv.multiplyMatrices(camera.matrixWorldInverse, m);
            this.drawMesh(obj.geometry, obj.material, m.elements);
          }
        }
        return;
      }
      if (!obj.isMesh || !obj.geometry.index || !front.intersectsObject(obj)) return;
      const g = obj.geometry;
      if (!g.attributes.tone && !g.attributes.skin && !g.attributes.tint && !obj.material.color) return;
      this.mv.multiplyMatrices(camera.matrixWorldInverse, obj.matrixWorld);
      this.drawMesh(g, obj.material, obj.matrixWorld.elements);
    });
    if (!this.first) this.ctx.putImageData(this.image, 0, 0);
  }
  drawMesh(g, mat, world) {
    const a = g.attributes,
      xyz = a.position.array,
      uv = a.uv?.array,
      norm = a.normal.array,
      colors = (a.tone || a.tint)?.array;
    const skin = a.skin?.array,
      indices = g.index.array,
      ids = a.tile?.array,
      uniforms = mat.uniforms;
    const m = this.mv.elements,
      verts = this.verts;
    const joints = skin && uniforms.bones.value;
    const lit = ids && !this.daylight;
    const map = lit ? uniforms.lightMap.value.image.data : null;
    const surface = ids ? sampleSource(this.daylight ? uniforms.road.value : uniforms.surfaces.value) : null;
    const board = ids ? sampleSource(this.daylight ? uniforms.details.value : uniforms.boards.value) : null;
    const flashlight = lit && uniforms.torch.value;
    const on = lit && uniforms.power.value;
    const tint = mat.color;
    const shirt = skin && uniforms.shirt.value;

    for (let i = 0; i < xyz.length / 3; i++) {
      const k = i * 3,
        v = verts[i] || (verts[i] = { x: 0, y: 0, z: 0, u: 0, v: 0, light: 1 });
      let x = xyz[k],
        y = xyz[k + 1],
        z = xyz[k + 2];
      if (skin) {
        const p = i * 4;
        this.temp.set(x, y, z).applyMatrix4(joints[skin[p]]);
        this.bone.set(x, y, z).applyMatrix4(joints[skin[p + 1]]);
        this.temp.lerp(this.bone, skin[p + 2]);
        x = this.temp.x;
        y = this.temp.y;
        z = this.temp.z;
      }
      v.x = m[0] * x + m[4] * y + m[8] * z + m[12];
      v.y = -m[1] * x - m[5] * y - m[9] * z - m[13];
      v.z = -m[2] * x - m[6] * y - m[10] * z - m[14];
      v.u = ids ? uv[2 * i] : 0;
      v.v = ids ? uv[2 * i + 1] : 0;
      v.light = 0.74 + 0.21 * norm[k + 1] + 0.13 * norm[k] + 0.09 * norm[k + 2];
    }
    const clipX = (this.width * 0.5) / this.f,
      clipY = (this.height * 0.5) / this.f;
    const end = Math.min(indices.length, g.drawRange.start + g.drawRange.count);
    for (let i = g.drawRange.start; i < end; i += 3) {
      const j = indices[i],
        a = verts[j],
        b = verts[indices[i + 1]],
        c = verts[indices[i + 2]];
      if (a.z < near && b.z < near && c.z < near) continue;
      if (
        (a.x > a.z * clipX && b.x > b.z * clipX && c.x > c.z * clipX) ||
        (a.x < -a.z * clipX && b.x < -b.z * clipX && c.x < -c.z * clipX) ||
        (a.y > a.z * clipY && b.y > b.z * clipY && c.y > c.z * clipY) ||
        (a.y < -a.z * clipY && b.y < -b.z * clipY && c.y < -c.z * clipY)
      )
        continue;
      const k = j * 3,
        id = ids ? ids[j] : -1;
      let r = 1,
        green = 1,
        blue = 1;
      let shade = (a.light + b.light + c.light) / 3;
      if (colors) {
        r = colors[k];
        green = colors[k + 1];
        blue = colors[k + 2];
        if (!ids) shade += 0.14 + uniforms.flash.value;
      } else if (skin) {
        const part = skin[j * 4 + 3];
        let col =
          part === 1
            ? xyz[k + 1] > 1.04
              ? shirt
              : [0.21, 0.235, 0.24]
            : part === 0
              ? [0.595, 0.463, 0.36]
              : [0.34, 0.26, 0.21];
        if (xyz[k + 1] < 0.18 || xyz[k + 1] > 1.81) col = [0.135, 0.12, 0.11];
        r = col[0] + uniforms.damage.value;
        green = col[1];
        blue = col[2];
        shade += 0.15;
      } else {
        r = tint.r;
        green = tint.g;
        blue = tint.b;
      }
      if (ids && this.daylight) {
        shade = id >= 16 ? 1 : shade * 1.063 + 0.19 * uniforms.flash.value;
      } else if (ids) {
        const x = xyz[k] + world[12],
          z = xyz[k + 2] + world[14];
        const bounds = uniforms.bounds.value,
          tex = uniforms.lightMap.value.image;
        const ix =
          4 *
          (clamp(Math.floor(((z - bounds.y) * tex.height) / bounds.w), tex.height - 1) * tex.width +
            clamp(Math.floor(((x - bounds.x) * tex.width) / bounds.z), tex.width - 1));
        const amb = 0.14 + on * 0.14;
        const flash = 0.35 * uniforms.flash.value;
        if (id === -2 || id >= 16) shade = 1;
        else {
          r *= amb + map[ix] * 0.0055 * on + flash;
          green *= amb + map[ix + 1] * 0.0055 * on + flash;
          blue *= amb + map[ix + 2] * 0.0055 * on + flash;
        }
      }
      this.red = r * shade;
      this.green = green * shade;
      this.blue = blue * shade;
      this.texture =
        id <= -20
          ? sampleSource(uniforms.canopy.value)
          : id <= -5
            ? sampleSource(uniforms.fronts.value)
            : id < 0
              ? null
              : id < 16
                ? this.daylight && id !== 0
                  ? null
                  : surface
                : board;
      this.tile = id;
      this.torch = flashlight;
      if (a.z >= near && b.z >= near && c.z >= near) this.triangle(a, b, c);
      else {
        let list = [],
          prev = c;
        for (const v of [a, b, c]) {
          if (prev.z < near !== v.z < near) list.push(clipPoint(prev, v));
          if (v.z >= near) list.push(v);
          prev = v;
        }
        for (let n = 2; n < list.length; n++) this.triangle(list[0], list[n - 1], list[n]);
      }
    }
  }
  triangle(a, b, c) {
    const f = this.f,
      w = this.width,
      h = this.height,
      za = 1 / a.z,
      zb = 1 / b.z,
      zc = 1 / c.z;
    const ax = w * 0.5 + f * a.x * za,
      ay = h * 0.5 + f * a.y * za,
      bx = w * 0.5 + f * b.x * zb,
      by = h * 0.5 + f * b.y * zb,
      cx = w * 0.5 + f * c.x * zc,
      cy = h * 0.5 + f * c.y * zc;
    const det = (by - cy) * (ax - cx) + (cx - bx) * (ay - cy);
    if (Math.abs(det) < 0.24 || (this.tile !== -1 && det > 0)) return;
    const x1 = Math.max(0, Math.ceil(Math.min(ax, bx, cx))),
      x2 = Math.min(w - 1, Math.floor(Math.max(ax, bx, cx)));
    const y1 = Math.max(0, Math.ceil(Math.min(ay, by, cy))),
      y2 = Math.min(h - 1, Math.floor(Math.max(ay, by, cy)));
    if (x1 > x2 || y1 > y2) return;
    const da = (by - cy) / det,
      db = (cy - ay) / det,
      ea = (cx - bx) / det,
      eb = (ax - cx) / det;
    const depth = this.depth,
      out = this.image.data,
      t = this.texture,
      tag = this.tile,
      sign = tag >= 16,
      baseX = tag <= -5 ? (-5 - tag) % 3 : tag % 4,
      baseY = tag <= -5 ? Math.floor((-5 - tag) / 3) : Math.floor((sign ? tag - 16 : tag) / 4);
    for (let y = y1; y <= y2; y++) {
      let u = da * (x1 - cx) + ea * (y - cy),
        v = db * (x1 - cx) + eb * (y - cy);
      for (let x = x1; x <= x2; x++, u += da, v += db) {
        if (u < -0.00001 || v < -0.00001 || u + v > 1.00001) continue;
        const i = y * w + x,
          mu = u * za,
          mv = v * zb,
          mw = (1 - u - v) * zc,
          z = mu + mv + mw;
        if (depth[i] >= z) continue;

        let r = 255,
          g = 255,
          bv = 255;
        if (t) {
          let s = (a.u * mu + b.u * mv + c.u * mw) / z,
            l = (a.v * mu + b.v * mv + c.v * mw) / z;
          const tx =
            this.daylight && tag === 0
              ? Math.floor((s - Math.floor(s)) * t.w)
              : tag <= -20
                ? Math.floor(s * t.w)
                : Math.floor(
                    (baseX + 0.018 + 0.964 * (s - Math.floor(s))) * t.w * (tag <= -5 ? 1 / 3 : 0.25),
                  );
          const ty =
            this.daylight && tag === 0
              ? Math.floor((l - Math.floor(l)) * t.h)
              : this.daylight && sign
                ? Math.floor(
                    (baseY < 3 ? baseY * 128 : 384 + (baseY - 3) * 512) +
                      (0.984 - 0.968 * (l - Math.floor(l))) * (baseY < 3 ? 128 : 512),
                  )
                : tag <= -20
                  ? Math.floor((1 - l) * t.h)
                  : Math.floor(
                      (baseY + 0.982 - 0.964 * (l - Math.floor(l))) *
                        t.h *
                        (tag <= -5 ? 1 / 3 : sign ? 0.125 : 0.25),
                    );
          const offset = 4 * (ty * t.w + tx);
          r = t.data[offset];
          g = t.data[offset + 1];
          bv = t.data[offset + 2];
          if (tag <= -20 && (Math.min(r, g, bv) > 199 || t.data[offset + 3] < 100)) continue;
        }
        depth[i] = z;
        const fog = this.daylight
          ? Math.min(0.75, Math.max(0, 0.0031 / z - 0.023))
          : Math.min(0.85, Math.max(0, 0.017 / z - 0.11));
        const illumination = this.torch
          ? Math.max(0, 1 - (((x - w * 0.5) ** 2 + (y - h * 0.5) ** 2) * 8) / (h * h)) * 0.67
          : 0;
        const fade = (1 - fog) * (1 + illumination);
        out[4 * i] = r * this.red * fade + fog * (this.daylight ? 159 : 30);
        out[4 * i + 1] = g * this.green * fade + fog * (this.daylight ? 197 : 50);
        out[4 * i + 2] = bv * this.blue * fade + fog * (this.daylight ? 216 : 63);
      }
    }
  }
}
