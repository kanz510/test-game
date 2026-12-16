import * as T from '../three.js';

export const districtFiles = {
  traffic18: 'traffic18.bin',
  garden18: 'garden18.bin',
  salon18: 'salon18.bin',
  objects18: 'objects18.bin',
  districtAtlas: 'district18.webp',
  infectedAtlas: 'infected18.jpg',
  ...Object.fromEntries([1, 2, 3, 4].map((i) => ['infected' + i, 'infected18-' + i + '.bin'])),
};
// Minimum skinned vertex height in mm at each sample of the two fall clips.
const floorOffset = [
  [
    1, -3, -2, 41, 133, 238, 336, 447, 572, 573, 575, 573, 568, 566, 565, 564, 1, -5, -20, -22, -2, 28, 37,
    57, 107, 179, 257, 319, 348, 361, 365, 366,
  ],
  [
    1, -1, 6, 55, 149, 252, 346, 453, 511, 514, 516, 514, 508, 505, 504, 504, 1, -4, -18, -21, -4, 22, 23, 34,
    73, 135, 204, 259, 286, 298, 302, 303,
  ],
  [
    1, -5, -9, 29, 118, 223, 321, 435, 568, 577, 581, 580, 576, 574, 572, 572, 1, -6, -23, -27, -6, 31, 41,
    59, 109, 184, 265, 329, 359, 373, 377, 378,
  ],
  [
    1, -3, -3, 39, 129, 233, 329, 441, 568, 570, 572, 570, 566, 563, 562, 562, 1, -5, -21, -23, -4, 28, 35,
    54, 102, 173, 251, 311, 340, 353, 357, 358,
  ],
];
const stride = 23 * 12,
  frames = 16;
export function unpack(bytes) {
  const out = new Map();
  if (!bytes) return out;
  const data = new DataView(bytes);
  let at = 0;
  function read(Type, n) {
    const v = new Type(bytes, at, n);
    at += v.byteLength;
    return v;
  }
  while (at < bytes.byteLength) {
    const [id, n, count] = read(Uint32Array, 3);
    if (!id || id > 33 || !n || n > 65535 || !count || count % 3 || out.has(id)) throw Error('Invalid model');
    const g = new T.BufferGeometry();
    g.setAttribute(
      'position',
      new T.BufferAttribute(
        Float32Array.from(read(Int16Array, n * 3), (v) => v / 2048),
        3,
      ),
    );
    g.setAttribute('uv', new T.BufferAttribute(read(Uint16Array, n * 2), 2, true));
    g.setAttribute('normal', new T.BufferAttribute(read(Int8Array, n * 3), 3, true));
    at += at % 2;
    if (id <= 4) {
      g.setAttribute('joint', new T.BufferAttribute(read(Uint8Array, n * 4), 4));
      g.setAttribute('weight', new T.BufferAttribute(read(Uint8Array, n * 4), 4, true));
      g.userData.clips = read(Int16Array, 11 * frames * stride);
      g.boundingSphere = new T.Sphere(new T.Vector3(0, 0.8, 0), 2.4);
    }
    const ix = read(Uint16Array, count);
    if (ix.some((v) => v >= n)) throw Error('Invalid index');
    g.setIndex(new T.BufferAttribute(ix, 1));
    at = (at + 3) & ~3;
    out.set(id, g);
  }
  return out;
}
function material(map, animated = false) {
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      sheet: { value: map },
      hurt: { value: 0 },
      indoor: { value: 0 },
      pose: { value: animated ? new Float32Array(stride) : null },
    },
    vertexShader: `
 varying vec2 st; varying vec3 N; varying float depth;
 ${
   animated
     ? `
 attribute vec4 joint,weight;
 uniform vec4 pose[69];
 void bone(float id,float w,inout vec3 p,inout vec3 n){
 int k=int(id)*3;
 mat3 r=mat3(pose[k].xyz,pose[k+1].xyz,pose[k+2].xyz);
 p+=w*(position*r+vec3(pose[k].w,pose[k+1].w,pose[k+2].w));
 n+=w*(normal*r);
 }`
     : ''
 }
 void main(){
 ${
   animated
     ? `vec3 p=vec3(0.),n=vec3(0.);
 bone(joint.x,weight.x,p,n);bone(joint.y,weight.y,p,n);
 bone(joint.z,weight.z,p,n);bone(joint.w,weight.w,p,n);`
     : 'vec3 p=position,n=normal;'
 }
 st=uv;N=normalize(mat3(modelMatrix)*n);
 vec4 v=modelViewMatrix*vec4(p,1.);
 depth=-v.z;gl_Position=projectionMatrix*v;
 }`,
    fragmentShader: `
 varying vec2 st; varying vec3 N; varying float depth;
 uniform sampler2D sheet;uniform float hurt,indoor;
 void main(){
 vec4 paint=texture2D(sheet,st);
 if(paint.a<.41)discard;
 vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
 float sun=max(0.,dot(n,normalize(vec3(-.823,1.,.464))));
 vec3 light=mix(vec3(.69,.72,.76)+.15*n.y+sun*vec3(.46,.42,.36),vec3(.92,.83,.72)*(.98+.15*n.y+.12*sun),indoor);
 vec3 color=paint.rgb*light+vec3(.34,.05,.015)*hurt;
 gl_FragColor=vec4(mix(color,vec3(.765,.834,.865),1.-exp(-max(0.,depth-3.)*.004)),1.);
 }`,
  });
}
export function district(assets) {
  const models = new Map();
  for (const key of Object.keys(districtFiles)) {
    if (!districtFiles[key].endsWith('.bin')) continue;
    try {
      for (const [id, g] of unpack(assets[key])) models.set(id, g);
    } catch {
      /* Each missing pack falls back independently. */
    }
  }
  const { districtAtlas, infectedAtlas } = assets;
  for (const map of [districtAtlas, infectedAtlas])
    if (map) {
      map.flipY = false;
      map.needsUpdate = true;
    }
  const street = material(districtAtlas),
    room = material(districtAtlas);
  room.uniforms.indoor.value = 1;
  function item(id, indoors = false) {
    if (!districtAtlas || !models.has(id)) return null;
    return new T.Mesh(models.get(id), indoors ? room : street);
  }
  function place(parent, id, x, z, yaw = 0, y = 0, scale = 1, indoors = false) {
    const m = item(id, indoors);
    if (!m) return null;
    m.position.set(x, y, z);
    m.rotation.y = yaw;
    if (Array.isArray(scale)) m.scale.set(...scale);
    else m.scale.setScalar(scale);
    parent.add(m);
    return m;
  }
  let limit = 8,
    reach = 20;
  function detail(q) {
    limit = [5, 8, 10][q];
    reach = [13, 20, 25][q];
  }
  function actor(e, a, game, index) {
    const id = e.elite ? 3 : game.level.hotel && a.id % 2 === 0 ? 4 : 1 + (a.id % 4);
    const g = models.get(id);
    if (
      !infectedAtlas ||
      !g ||
      a.type === 'crawl' ||
      game.original ||
      index >= limit ||
      Math.hypot(a.x - game.player.x, a.z - game.player.z) > reach
    )
      return;
    const mat = (e.districtMaterial ??= material(infectedAtlas, true));
    e.skin.material = mat;
    e.skin.geometry = g;
    e.root.rotation.set(0, -a.yaw, 0);
    e.root.position.y = 0;
    // Match character proportions to the game-space head and feet.
    e.root.scale.y *= 1.78 / [1.74, 1.61, 1.81, 1.73][id - 1];
    const u = mat.uniforms;
    u.indoor.value = game.level.hotel && a.z > 0 ? 1 : 0;
    u.hurt.value = a.hp ? e.hit : 0;
    let clip = 1,
      time = a.phase / (Math.PI * 2);
    if (!a.hp) {
      clip = 9 + (a.id % 2);
      time = e.down / 1.23;
    } else if (a.stun > 0) {
      clip = 8;
      time = 1 - a.stun / 1.3;
    } else if (a.hit > 0) {
      clip = Math.abs(a.twist) > 0.23 ? (a.twist > 0 ? 6 : 7) : 5;
      time = 1 - a.hit / 0.18;
    } else if (a.swipe > 0) {
      clip = 3 + (a.id % 2);
      time = 1 - a.swipe;
    } else if (!a.awake || Math.hypot(a.x - game.player.x, a.z - game.player.z) < 1.28) {
      clip = 0;
      time = (game.time + a.id) / 3;
    } else if (a.speed > 2.5 || a.rush > 0) clip = 2;
    const t = (clip < 3 ? time - Math.floor(time) : Math.min(1, Math.max(0, time))) * (frames - 1);
    const frame = Math.min(frames - 2, Math.floor(t)),
      f = t - frame;
    if (clip >= 9) {
      const y = floorOffset[id - 1],
        k = (clip - 9) * frames + frame;
      e.root.position.y = (-e.root.scale.y * ((1 - f) * y[k] + f * y[k + 1])) / 1000;
    }
    const src = g.userData.clips,
      dst = u.pose.value,
      base = (clip * frames + frame) * stride;
    for (let k = 0; k < stride; k++) dst[k] = (src[base + k] * (1 - f) + src[base + k + stride] * f) / 4096;
  }
  return { item, place, actor, detail, has: (id) => !!districtAtlas && models.has(id) };
}
