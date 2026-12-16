import { surface, skinProfile } from './special-surface.js?day=31';
import { specialIds, clipCount, specialMotion, poseBlender } from './special-motion.js?day=26';
import { patinaMap, weathering } from './patina.js?day=24';
import { shadows } from './sun.js?day=5';
import { pbrGlsl } from './pbr.js?day=30';
import * as T from '../three.js';

export const districtFiles = {
  traffic18: 'traffic18.bin',
  garden18: 'garden18.bin',
  salon18: 'salon18.bin',
  objects18: 'objects18.bin',
  districtAtlas: 'district18.webp',
  districtNormal: 'assets/district29-nrm.webp',
  districtRoughness: 'assets/district29-rgh.webp',
  infectedAtlas: 'infected18.jpg',
  infectedNormal: 'assets/infected29-nrm.webp',
  infectedRoughness: 'assets/infected29-rgh.webp',
  portraits: 'assets/faces31.webp',
  specialAtlas: 'infected26.webp',
  specialNormal: 'assets/special29-nrm.webp',
  specialRoughness: 'assets/special29-rgh.webp',
  ...Object.fromEntries(Object.values(specialIds).map((i) => ['infected' + i, 'infected26-' + i + '.bin'])),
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
    if (!id || id > 33 + clipCount.length || !n || n > 65535 || !count || count % 3 || out.has(id))
      throw Error('Invalid model');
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
    if (id <= 4 || id >= 34) {
      g.setAttribute('joint', new T.BufferAttribute(read(Uint8Array, n * 4), 4));
      g.setAttribute('weight', new T.BufferAttribute(read(Uint8Array, n * 4), 4, true));
      if (g.attributes.joint.array.some((j) => j >= 23)) throw Error('Invalid joint');
      g.userData.clips = read(Int16Array, (id <= 4 ? 11 : clipCount[id - 34]) * frames * stride);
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
// Weather only stationary scenery. Leave pickups, foliage and actors on
// their original atlas shader. World coordinates vary between parked vehicles.
const grime = `
 varying vec3 world,localPos;
 uniform float vehicle;
 vec3 ageProp(vec3 c,vec3 n){
   vec2 uv=surfaceUV(world,n);
   vec4 w=wearAt(uv*1.71);
   if(vehicle>.5){
     // Smaller, isotropic chips rather than long streaks across a bonnet.
     vec4 chip=texture2D(patina,uv*1.43);
     w.r=.53*w.r+.47*chip.r;
     w.g=mix(w.g,chip.b,.38+.58*abs(n.y));
     w.b=mix(w.b,chip.r,.34);
     w.a*=.49;
   }
   c=soil(c,w,world.y,indoor);
   if(vehicle>.5){
     float base=1.-smoothstep(.19,.79,world.y);
     float rust;
     vec3 metal=corrode(c,w,world.y+.73,0.,0.,rust);
     float pale=smoothstep(.12,.58,c.r);
     c=mix(c,metal,.28+.62*pale);
     vec3 ray=normalize(world-cameraPosition);
     float rim=pow(max(0.,1.-abs(dot(n,ray))),3.);
     float wet=smoothstep(.28,.72,w.b)*(1.-.8*rust);
     c+=vec3(.18,.224,.25)*wet*(rim+.31*max(n.y,0.));
     c*=1.-.32*base;
     // The front intake and the cabin are in local car coordinates.
     if(vehicle>1.5 && localPos.z< -2.224 && abs(localPos.x)<.421 && abs(localPos.y-.44)<.134){
       float slat=1.-smoothstep(.04,.25,abs(fract(localPos.y*22.)-.5));
       c=mix(vec3(.045,.042,.037),vec3(.46,.4,.31),slat*(1.-rust*.77));
     }
     if(vehicle>1.5 && world.y>.92 && world.y<1.395 && abs(n.y)<.92){
       // Dried rain channels on the cabin glass, with bright fracture edges.
       float streak=smoothstep(.47,.68,w.g);
       float sky=smoothstep(-.01,.47,reflect(ray,n).y);
       c=mix(c,vec3(.19,.27,.295)*(.64+.61*sky),.48+.24*rim);
       c*=.81-.42*streak;
       float trim=1.-smoothstep(.025,.044,abs(abs(localPos.x)-.71));
       c*=1.-.65*trim;
       c+=vec3(.03,.051,.062)*smoothstep(1.,1.34,localPos.y);
       c+=vec3(.48,.56,.54)*max(w.a,texture2D(patina,uv*.56).a);
     }
   }
   return c;
 }`;
function material(map, animated = false, wear = -1, normalMap = null, roughnessMap = null) {
  const aged = wear >= 0;
  return new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      sheet: { value: map },
      normalMap: { value: normalMap || map || null },
      roughnessMap: { value: roughnessMap || map || null },
      hasNormal: { value: normalMap ? 1 : 0 },
      hasRoughness: { value: roughnessMap ? 1 : 0 },
      normalScale: { value: new T.Vector2(1, 1) },
      ...(aged ? { patina: { value: patinaMap() }, vehicle: { value: wear }, dark: { value: 0 } } : {}),
      ...(animated
        ? { patina: { value: patinaMap() }, profile: { value: new T.Vector4() }, portraits: { value: null }, hasFaces: { value: 0 }, dark: { value: 0 } }
        : {}),
      hurt: { value: 0 },
      indoor: { value: 0 },
      flash: { value: 0 },
      stormFlash: { value: 0 },
      sunlight: { value: null },
      ground: { value: null },
      hasSun: { value: 0 },
      pose: { value: animated ? new Float32Array(stride) : null },
    },
    vertexShader: `
 varying vec3 world;
 ${aged ? 'varying vec3 localPos;' : ''}
 ${aged && !animated ? 'varying vec3 viewRay;' : ''}
 varying vec2 st; varying vec3 N; varying float depth;
 ${
   animated
     ? `
 varying vec3 bind,viewRay;
 attribute vec4 joint,weight;
 uniform vec4 profile;
 vec3 restPos;
 uniform vec4 pose[69];
 void bone(float id,float w,inout vec3 p,inout vec3 n){
 int k=int(id)*3;
 mat3 r=mat3(pose[k].xyz,pose[k+1].xyz,pose[k+2].xyz);
 p+=w*(restPos*r+vec3(pose[k].w,pose[k+1].w,pose[k+2].w));
 n+=w*(normal*r);
 }`
     : ''
 }
 void main(){
 ${
   animated
     ? `vec3 p=vec3(0.),n=vec3(0.);
 restPos=position;
 // Open the lower jaw before skinning, following the head through the whole clip.
 if(profile.z>0.){
   vec3 b=position*profile.x;
   float jaw=smoothstep(.166,.214,1.72-b.y)*(1.-smoothstep(.222,.275,1.72-b.y))
     *(1.-smoothstep(.014,.059,position.z+profile.y))*(1.-smoothstep(.028,.083,abs(b.x)));
   float drop=jaw*profile.w*(profile.z==5.?.026:.009);
   restPos.y-=drop;
   restPos.z+=drop*.38;
 }
 bone(joint.x,weight.x,p,n);bone(joint.y,weight.y,p,n);
 bone(joint.z,weight.z,p,n);bone(joint.w,weight.w,p,n);`
     : 'vec3 p=position,n=normal;'
 }
 world=(modelMatrix*vec4(p,1.)).xyz;
 ${aged ? 'localPos=p;' : ''}
 st=uv;N=normalize(mat3(modelMatrix)*n);
 vec4 v=modelViewMatrix*vec4(p,1.);
 ${animated ? 'bind=position;' : ''}
 ${animated || aged ? 'viewRay=v.xyz;' : ''}
 depth=-v.z;gl_Position=projectionMatrix*v;
 }`,
    fragmentShader:
      pbrGlsl +
      shadows +
      `
 ${aged ? '' : 'varying vec3 world;'}
 varying vec2 st; varying vec3 N; varying float depth;
 uniform sampler2D sheet,normalMap,roughnessMap,ground;
 uniform float hurt,indoor,hasSun,hasNormal,hasRoughness,flash,stormFlash;
 uniform vec2 normalScale;
 ${aged && !animated ? 'uniform float dark;varying vec3 viewRay;' : ''}
 ${aged ? weathering + grime : ''}
 ${animated ? surface : ''}
 void main(){
 vec4 paint=texture2D(sheet,st);
 if(paint.a<.41)discard;
 vec3 n=normalize(N)*(gl_FrontFacing?1.:-1.);
 vec3 ray=normalize(world-cameraPosition);
 if(depth<36.){
   if(hasNormal>.5){
     vec3 dpdx=dFdx(world),dpdy=dFdy(world);
     vec2 dstx=dFdx(st),dsty=dFdy(st);
     vec3 t=cross(dpdy,n)*dstx.x+cross(n,dpdx)*dsty.x;
     vec3 b=cross(dpdy,n)*dstx.y+cross(n,dpdx)*dsty.y;
     float mag=max(dot(t,t),dot(b,b));
     if(mag>1e-12){
       vec3 mapN=texture2D(normalMap,st).xyz*2.-1.;
       mapN.xy*=normalScale;
       float inv=inversesqrt(mag);
       n=normalize(mat3(t*inv,b*inv,n)*mapN);
     }
   }else if(depth<28.) n=bumpNormal(n,world,dot(paint.rgb,vec3(.299,.587,.114)),${animated ? '.11' : aged ? '.16' : '.08'});
 }
 float sun=max(0.,dot(n,normalize(vec3(-.823,1.,.464))));
 float irradiance=1.,ao=1.;
 if(indoor<.5 && hasSun>.5){
   if(depth<105.) irradiance=sunAt(world,n);
   if(world.y<1.02){
     vec2 guv=vec2((world.x+64.)/128.,(world.z+56.)/526.);
     ao=mix(texture2D(ground,guv).r,1.,smoothstep(0.,1.,world.y));
   }
 }
 float roughSpec=${animated ? '.52' : wear === 2 ? '.28' : wear === 1 ? '.34' : '.62'};
 if(hasRoughness>.5) roughSpec=clamp(texture2D(roughnessMap,st).g,.08,.98);
 float f0=${wear >= 1 ? '.08' : '.04'};
 vec3 sunDir=normalize(vec3(-.599,.728,.338));
 float sunLit=max(0.,dot(n,sunDir));
 vec3 light=mix(vec3(.48,.54,.60)+.14*n.y+sunLit*mix(.34,1.,irradiance)*vec3(.38,.36,.33),vec3(.92,.83,.72)*(.98+.15*n.y+.12*sun),indoor);
 float roomVis=1.;
 ${aged ? 'if(depth<45.)paint.rgb=ageProp(paint.rgb,n);' : ''}
 ${
   aged && !animated
     ? `if(indoor>.5 && world.z>0. && dark>0.){
 float cone=smoothstep(.84,.985,-normalize(viewRay).z);
 float falloff=1./(1.+.013*dot(viewRay,viewRay));
 float dim=1.-dark*(.79-.73*cone*falloff);
 light*=dim;
 roomVis*=dim;
 }`
     : ''
 }
 ${
   animated
     ? `
 if(profile.z>0.){
   float skin=1.-step(.5,fract(st.x*2.));
   paint.rgb=infectedSurface(paint.rgb,n,sun,skin);
   roughSpec=clamp(roughSpec, mix(.68,.42,skin), .96);
   ao*=.69+.31*smoothstep(.0,.24,world.y);
 }
 float cone=smoothstep(.90,.993,-normalize(viewRay).z);
 float dim=1.-indoor*dark*(.79-.73*cone);
 light*=dim;
 roomVis*=dim;
 `
     : ''
 }
 vec3 roomKey=normalize(vec3(-.32,.88,.36));
 float ggx=indoor<.5 ? ggxSpec(n,-ray,sunDir,roughSpec,f0)*irradiance : ggxSpec(n,-ray,roomKey,roughSpec,f0)*.38*roomVis;
 vec3 color=paint.rgb*light*ao+ggx*vec3(1.,.93,.85)*.55;
 if(indoor<.5 && stormFlash>.001){
   vec3 boltDir=normalize(vec3(-.2,.95,.2));
   color+=paint.rgb*vec3(.34,.42,.54)*stormFlash*(.3+.7*max(0.,n.y))*ao;
   color+=vec3(.55,.68,.84)*ggxSpec(n,-ray,boltDir,roughSpec,f0)*stormFlash*.75;
 }
 color+=paint.rgb*vec3(1.,.68,.3)*flash/(1.+depth*depth)+vec3(.34,.05,.015)*hurt;
 vec3 graded=filmicGrade(mix(color,vec3(.49,.55,.56),1.-exp(-max(0.,depth-6.)*.017)),1.16);
 gl_FragColor=vec4(graded,1.);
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
  const {
    districtAtlas,
    districtNormal,
    districtRoughness,
    infectedAtlas,
    infectedNormal,
    infectedRoughness,
    specialAtlas,
    specialNormal,
    specialRoughness,
  } = assets;
  for (const map of [districtAtlas, infectedAtlas, specialAtlas, assets.portraits])
    if (map) {
      map.flipY = false;
      map.needsUpdate = true;
    }
  for (const map of [
    districtNormal,
    districtRoughness,
    infectedNormal,
    infectedRoughness,
    specialNormal,
    specialRoughness,
  ])
    if (map) {
      map.flipY = false;
      map.colorSpace = T.NoColorSpace;
      map.needsUpdate = true;
    }
  const street = material(districtAtlas, false, -1, districtNormal, districtRoughness),
    props = material(districtAtlas, false, 0, districtNormal, districtRoughness),
    bikes = material(districtAtlas, false, 1, districtNormal, districtRoughness),
    car = material(districtAtlas, false, 2, districtNormal, districtRoughness),
    room = material(districtAtlas, false, 0, districtNormal, districtRoughness);
  room.uniforms.indoor.value = 1;
  const mats = [street, props, bikes, car, room];
  const sharedLights = { dark: 0, flash: 0, stormFlash: 0, sunlight: null, ground: null, hasSun: 0 };
  function syncMat(m) {
    const u = m.uniforms;
    u.flash.value = sharedLights.flash;
    u.stormFlash.value = sharedLights.stormFlash;
    u.sunlight.value = sharedLights.sunlight;
    u.ground.value = sharedLights.ground;
    u.hasSun.value = sharedLights.hasSun;
  }
  function item(id, indoors = false) {
    if (!districtAtlas || !models.has(id)) return null;
    let mat = street;
    if (indoors) mat = room;
    else if (id >= 5 && id <= 9) mat = id === 8 ? car : bikes;
    else if (id >= 29) mat = props;
    return new T.Mesh(models.get(id), mat);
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
  const blend = poseBlender();
  function actor(e, a, game, index) {
    const dist = Math.hypot(a.x - game.player.x, a.z - game.player.z);
    if (game.original || index >= limit || dist > reach) return;
    const special = specialAtlas && models.get(specialIds[a.type]);
    if (!special && (a.type === 'crawl' || !infectedAtlas)) return;
    const id = e.elite ? 3 : game.level.hotel && a.id % 2 === 0 ? 4 : 1 + (a.id % 4);
    const g = special || models.get(id);
    if (!g) return;
    const atlas = special ? specialAtlas : infectedAtlas;
    const nrm = special ? specialNormal : infectedNormal;
    const rgh = special ? specialRoughness : infectedRoughness;
    let mat = e.districtMaterial;
    if (!mat) {
      mat = e.districtMaterial = material(atlas, true, -1, nrm, rgh);
      mat.uniforms.portraits.value = assets.portraits || atlas;
      mat.uniforms.hasFaces.value = assets.portraits ? 1 : 0;
      mats.push(mat);
      syncMat(mat);
    }
    e.skin.material = mat;
    e.skin.geometry = g;
    e.root.rotation.set(0, -a.yaw, 0);
    e.root.position.y = 0;
    const u = mat.uniforms;
    u.sheet.value = atlas;
    u.normalMap.value = nrm || atlas;
    u.hasNormal.value = nrm ? 1 : 0;
    u.roughnessMap.value = rgh || atlas;
    u.hasRoughness.value = rgh ? 1 : 0;
    skinProfile(u, a, game, special && specialIds[a.type]);
    u.indoor.value = game.level.hotel && a.z > 0 ? 1 : 0;
    u.hurt.value = a.hp ? e.hit : 0;
    let clip = 1,
      time = a.phase / (Math.PI * 2);
    if (special) {
      // Model heights and ground offsets are baked into the special clips.
      [clip, time] = specialMotion(a, game.time, e.down, dist);
    } else {
      e.root.scale.y *= 1.78 / [1.74, 1.61, 1.81, 1.73][id - 1];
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
      } else if (!a.awake || dist < 1.28) {
        clip = 0;
        time = (game.time + a.id) / 3;
      } else if (a.speed > 2.5 || a.rush > 0) clip = 2;
    }
    const t = (clip < 3 ? time - Math.floor(time) : Math.min(1, Math.max(0, time))) * (frames - 1);
    const frame = Math.min(frames - 2, Math.floor(t)),
      f = t - frame;
    if (!special && clip >= 9) {
      const y = floorOffset[id - 1],
        k = (clip - 9) * frames + frame;
      e.root.position.y = (-e.root.scale.y * ((1 - f) * y[k] + f * y[k + 1])) / 1000;
    }
    const src = g.userData.clips,
      dst = u.pose.value,
      base = (clip * frames + frame) * stride;
    for (let k = 0; k < stride; k++) dst[k] = (src[base + k] * (1 - f) + src[base + k + stride] * f) / 4096;
    if (special) {
      blend(a, clip, game.time, dst);
      return true;
    }
  }
  function setShadows(sunTex, groundTex) {
    sharedLights.sunlight = sunTex || null;
    sharedLights.ground = groundTex || null;
    sharedLights.hasSun = sunTex ? 1 : 0;
    for (const m of mats) syncMat(m);
  }
  function lighting(dark = 0, flash = 0, stormFlash = 0) {
    sharedLights.dark = dark;
    sharedLights.flash = flash;
    sharedLights.stormFlash = stormFlash;
    room.uniforms.dark.value = dark;
    for (const m of mats) {
      m.uniforms.flash.value = flash;
      m.uniforms.stormFlash.value = stormFlash;
    }
  }
  return {
    item,
    place,
    actor,
    detail,
    setShadows,
    lighting,
    has: (id) => !!(id >= 34 ? specialAtlas : id <= 4 ? infectedAtlas : districtAtlas) && models.has(id),
  };
}
