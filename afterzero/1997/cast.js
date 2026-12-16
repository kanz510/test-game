import { heightScale } from './campaign.js?hu97=1';
// Shares Afterzero's Sculta meshes, skinning, material shaders and first-person rig.
import * as T from '../three.js';
import { fpsArms } from '../hue/fps-arms.js?day=30';
const V = T.Vector3,
  M = T.Matrix4,
  PI = Math.PI,
  TAU = PI * 2,
  { sin, cos, abs, max, min, atan2, sqrt, hypot, floor, pow, exp } = Math;
const sat = (x) => max(0, min(1, x)),
  mix = (a, b, k) => a + (b - a) * k,
  smooth = (a, b, x) => {
    let t = sat((x - a) / (b - a));
    return t * t * (3 - 2 * t);
  };
function rgb(c) {
  return [((c >> 16) & 255) / 255, ((c >> 8) & 255) / 255, (c & 255) / 255];
}
const uniforms = (obj) => Object.fromEntries(Object.entries(obj).map(([k, v]) => [k, { value: v }]));
function readModels(bytes) {
  const models = Object.create(null);
  for (let at = 0; at < bytes.byteLength; ) {
    if (at + 24 > bytes.byteLength) throw Error('Mesh header incomplete');
    const name = new TextDecoder().decode(new Uint8Array(bytes, at, 16)).replace(/\0/g, '');
    const [n, k] = new Uint32Array(bytes, at + 16, 2);
    at += 24;
    if (n < 3 || k < 3 || k % 3 !== 0 || at + n * 8 + k * 2 > bytes.byteLength)
      throw Error('Mesh data incomplete');
    const p = new Int16Array(bytes, at, 4 * n);
    at += n * 8;
    const ix = new Uint16Array(bytes, at, k);
    at += k * 2;
    models[name] = { p, ix, n };
  }
  return models;
}
function canvasTexture(w, h, draw) {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new T.CanvasTexture(c);
  t.wrapS = t.wrapT = T.RepeatWrapping;
  t.anisotropy = 4;
  return t;
}
function geom(attrs, ix) {
  let g = new T.BufferGeometry();
  for (const [k, [a, n]] of Object.entries(attrs)) g.setAttribute(k, new T.Float32BufferAttribute(a, n));
  if (ix) g.setIndex(new T.BufferAttribute(ix, 1));
  g.computeVertexNormals();
  return g;
}

export function createCast(
  scene,
  cam,
  hands,
  assets,
  software,
  daylight = false,
  dress = null,
  cosmetic = null,
  districtActor = null,
) {
  const { grit, streetMap, weave, faceAtlas, file, propFile, details, aoFile } = assets;
  const models = readModels(file),
    props = readModels(propFile);
  Object.assign(models, readModels(details));
  const ambient = new Uint8Array(aoFile);
  let offsetAO = models.infected.n;
  for (const item of Object.values(props)) {
    item.ao = ambient.subarray(offsetAO, offsetAO + item.n);
    offsetAO += item.n;
  }
  if (offsetAO !== ambient.length) throw Error('Mismatched lighting data');
  function mesh(g, m, parent = scene, x = 0, y = 0, z = 0) {
    let o = new T.Mesh(g, m);
    o.position.set(x, y, z);
    parent.add(o);
    return o;
  }
  function group(parent, x = 0, y = 0, z = 0) {
    let o = new T.Group();
    parent.add(o);
    o.position.set(x, y, z);
    return o;
  }
  const stageLights = Array.from({ length: 6 }, () => new T.Vector4(0, 0, 0, 0));

  const common = uniforms({ grit, streetMap, weave, faceAtlas, clk: 0, lights: stageLights });
  const fogCode = `
${daylight ? '#define SUNNY' : ''}
uniform sampler2D grit,streetMap,weave;
uniform vec4 lights[6];
uniform float clk;
vec3 fogCol(vec3 d){
 vec3 ray=normalize(d);
 float r=pow(max(0.,dot(ray,normalize(vec3(.32,.165,-1.)))),6.);
 float c=pow(max(0.,dot(ray,normalize(vec3(-.72,.31,-1.)))),4.);
 vec3 haze=mix(vec3(.155,.236,.27),vec3(.038,.067,.098),smoothstep(.06,.84,ray.y));
 return haze+vec3(.55,.235,.107)*r+vec3(.078,.168,.17)*c;
}
vec3 azFog(vec3 color,vec3 delta){
 float distanceTo=length(delta);
 #ifdef SUNNY
 return mix(color,vec3(.765,.834,.865),1.-exp(-distanceTo*.004));
 #endif
 return mix(color,fogCol(delta),1.-exp(-max(0.,distanceTo-3.)*.0168));
}
vec3 flashes(vec3 wp, vec3 n){
 vec3 fc=vec3(0.);
 for(int i=0;i<6;i++){
  vec3 l=lights[i].xyz-wp;
  fc+=vec3(1.,.39,.095)*lights[i].w*(.16+.84*max(0.,dot(n,normalize(l))))/(1.+dot(l,l)*.35);
 }
 return fc;
}
`;
  const handMat = new T.ShaderMaterial({
    uniforms: { ...common, ...uniforms({ flash: 0, charge: 1, art: 0 }) },
    side: T.DoubleSide,
    vertexShader: `
 attribute vec3 tint;
 attribute float kind;
 varying vec3 col,wp,nn,obj,localN;
 varying float code,occ;
 void main(){
  vec4 w=modelMatrix*vec4(position,1.);
  wp=w.xyz;obj=position;nn=normalize(mat3(modelMatrix)*normal);localN=normal;
  code=kind;occ=uv.x;col=tint;
  gl_Position=projectionMatrix*viewMatrix*w;
 }`,
    fragmentShader: `
 varying vec3 col,wp,nn,obj,localN;
 varying float code,occ;
 uniform sampler2D weave,grit,streetMap;
 uniform float flash,charge,art;
 void main(){
  vec3 V=normalize(-wp),n=normalize(nn),q=abs(localN);
  if(dot(n,V)<0.)n=-n;
  vec2 u=q.z>.74?obj.xy:vec2(obj.z,q.y>q.x?obj.x:obj.y);
  vec3 raw=texture2D(weave,u*3.6).rgb;
  vec3 fine=texture2D(weave,u*10.7).rgb;
  vec3 grain=texture2D(grit,u*7.3).rgb;
  vec3 fleck=texture2D(streetMap,u*6.4).rgb;
  float scuff=raw.r*.58+fine.r*.24+grain.g*.18;
  float rough=clamp(.37+1.73*(scuff-.43),.12,.92);
  float steel=1.,sheen=1.;
  vec3 alb=col;
  if(code>12.5&&code<13.5){
   gl_FragColor=vec4(col*(.69+.22*charge),1.);return;
  }
  if(code>13.5&&localN.y>.75){
   float z=art<.5?.096:art<1.5?.056:.069;
   vec2 q=vec2(obj.x/.042,(obj.z-z)/.073)+.5;
   float ticks=smoothstep(.08,.30,abs(fract(q.x*7.)-.5))*step(.12,q.x)*step(q.x,.89);
   float fill=step(q.x,charge)*ticks*(1.-smoothstep(.204,.248,abs(q.y-.48)));
   vec3 pixels=mix(vec3(.82,.49,.19),vec3(.28,.85,.79),step(.28,charge));
   gl_FragColor=vec4(.024+pixels*(fill*.73+.16*ticks),1.);return;
  }
  if(code>9.5&&code<10.5){
    float pores=texture2D(weave,u*21.).r-.5;
    float mottling=texture2D(grit,u*2.2).g-.5;
    vec3 arm=obj-vec3(-.142,-.106,-.155);
    float along=dot(arm,vec3(.625,.28,-.73));
    float across=dot(arm,vec3(.79,-.075,.59));
    float tendon=abs(across+.014+.065*along+.0018*sin(51.*along));
    float wrist=1.-smoothstep(.038,.108,abs(along));
    float shade=1.-.23*(1.-smoothstep(.017,.029,abs(along)));
    float crease=1.-smoothstep(.0002,.0014,abs(along-.037+.13*across+.0012*sin(across*160.)));
    alb*=shade*(.92+.21*pores+.26*mottling-.12*crease);
    alb+=wrist*(1.-smoothstep(.001,.005,tendon))*vec3(-.045,-.008,-.004);
    alb*=1.-.14*smoothstep(.06,.104,along);
    alb+=.017*(raw.r-.5);
    alb+=vec3(.026,-.009,-.011)*smoothstep(.48,.69,raw.g);
    n=normalize(n+(fine-.5)*.12);
    steel=0.;sheen=.1;
  }else if(code>10.5){
   alb*=.62+.71*fine.b+.36*raw.b;
   if(code>11.5)alb*=.86+.21*grain.b;
   else{
    float piping=col.r>.53?0.:1.-smoothstep(.0007,.0028,abs(obj.x+obj.z*.422+.175));
    alb*=.96+.45*piping+.27*(grain.r-.51);
   }
   steel=0.;sheen=.17;
   n=normalize(n+(fine-.5)*.35);
  }else if(code>3.5&&code<6.5){
   vec2 wood=vec2(u.x*3.6,u.y*24.+sin(u.x*34.)*.077+raw.r*.075);
   float knots=texture2D(grit,wood*.55).b;
   float rings=sin(wood.y*31.+knots*8.+fine.g*1.2);
   alb=mix(vec3(.18,.078,.032),col,clamp(.39+.59*knots+.72*(raw.r-.5)+.089*rings,0.,1.));
   alb*=.79+.43*fine.r;
   steel=.07;sheen=.5;
  }else{
   vec2 pin=vec2(u.x*2.6,u.y*31.3);
   float streak=texture2D(weave,pin).r;
   float wear=smoothstep(.67,.775,scuff+.086*streak);
   float chips=smoothstep(.74,.86,raw.r*.6+fleck.r*.3+grain.b*.23);
   alb=mix(alb,vec3(.62,.576,.494),.55*wear+.57*chips);
   alb*=.48+.59*raw.r+.27*fine.g+.22*streak;
   alb+=.073*(streak-.5);
   n=normalize(n+vec3(fleck.g-.5,fleck.b-.5,raw.r-.5)*.156);
   if(code>7.5&&code<9.5)alb*=vec3(.89,.84,.79);
  }
  vec3 R=reflect(-V,n);
  float rim=pow(1.-abs(dot(n,V)),3.);
  float bevel=1.-smoothstep(.868,.997,max(q.x,max(q.y,q.z)));
  vec3 soft=normalize(vec3(-.65,.59,.45));
  float slope=.5+.5*n.y;
  vec3 light=vec3(.264,.287,.302)+vec3(.4,.488,.536)*max(0.,dot(n,soft));
  light+=vec3(.306,.337,.349)*slope+vec3(.72,.39,.184)*max(0.,dot(n,normalize(vec3(.36,.51,-1.))));
  float bar=pow(max(0.,1.-abs(R.y-.34-.05*R.x)),13.);
  float edge=pow(max(0.,1.-abs(R.x+.729)),17.);
  float sky=max(0.,R.y)*.42+smoothstep(.67,.85,R.y)*.48;
  vec3 env=vec3(.11,.18,.229)*sky+vec3(.122,.216,.232)*(bar+.55*edge);
  env+=vec3(.282,.126,.044)*pow(max(0.,dot(R,normalize(vec3(.56,.35,-.84)))),8.);
  float ao=clamp(occ*1.12,.33,1.);
  vec3 c=alb*light*.83+env*sheen*(.16+rough*.77+.48*rim);
  c+=vec3(.086,.102,.117)*bevel*steel*(.28+.69*rough);
  c+=vec3(.104,.14,.163)*rim*(.32+.68*steel);
  c+=vec3(1.,.52,.18)*flash*(.27+max(0.,-n.z))*(.32+alb);
  ${daylight ? 'c=c*1.15+alb*(vec3(.15,.19,.22)+max(0.,dot(n,soft))*.32);' : ''}
  gl_FragColor=vec4(c*ao,1.);
 }`,
  });
  const palette = [
    0x0e1823, 0x182433, 0x3e5060, 0x9ea8b3, 0xff8537, 0x162e41, 0xd4e4df, 0xfe3216, 0x939a99, 0xc5eeff,
    0xff9a28, 0xff1524, 0x18eeff, 0xffbd35, 0x88aabb, 0x44ffff,
  ];
  // Merge fixed surfaces and Sculta sub-parts without a draw call per panel.
  class Batch {
    constructor() {
      this.p = [];
      this.c = [];
      this.k = [];
      this.uv = [];
      this.ix = [];
    }
    model(name, x, y, z, a = 0, s = 1, paint = 0xe7af42, beam = 0x77faff) {
      const { p, ix } = models[name],
        t = s * 0.001,
        cs = cos(a) * t,
        sn = sin(a) * t;
      for (const i of ix) {
        let j = i * 4,
          u = p[j],
          v = p[j + 1],
          w = p[j + 2],
          q = p[j + 3];
        this.ix.push(this.p.length / 3);
        this.p.push(x + cs * u + sn * w, y + v * t, z + cs * w - sn * u);
        this.uv.push(0, 0);
        this.c.push(...rgb(q === 4 || q === 14 ? paint : q === 15 ? beam : palette[q]));
        this.k.push(q > 8 && q !== 14 ? 1 : q === 5 ? 0.2 : q === 4 ? 0.3 : 0);
      }
    }
    build() {
      return geom(
        { position: [this.p, 3], tint: [this.c, 3], kind: [this.k, 1], uv: [this.uv, 2] },
        new Uint32Array(this.ix),
      );
    }
  }
  function anatomy() {
    const { n, p, ix } = models.infected;
    const pos = [],
      data = [];
    for (let i = 0; i < n; i++) {
      let k = 4 * i,
        x = p[k] * 0.0001,
        y = p[k + 1] * 0.0001,
        z = p[k + 2] * 0.0001,
        u = abs(x),
        part = p[k + 3],
        side = x > 0 ? 0 : 1;
      if (part === 4 || part === 5) {
        z += 0.004;
        y += part === 4 ? 0.002 : -(0.0045 + 0.0015 * sin(x * 280));
      } else if (part === 2 || part === 3) {
        z -= 0.0025;
      } else if (part === 1) {
        const hem = smooth(1.11, 1.235, y) * smooth(1.578, 1.405, y);
        const fold = 0.0047 * sin(y * 94 + 17 * x + 39 * z) + 0.0029 * sin(x * 57 - y * 50);
        z += Math.sign(z - 0.02) * (0.007 + 0.007 * hem + fold);
        x += Math.sign(x) * (0.003 + 0.005 * hem + fold * 0.47);
      } else if (part === 0 && u > 0.48 && z > 0.263) {
        let curl = smooth(0.266, 0.382, z);
        y -= 0.041 * curl;
        z -= 0.025 * curl;
        x -= Math.sign(x) * 0.018 * curl;
      }
      pos.push(x, y, z);
      let arm = 3 + side * 3,
        leg = 9 + side * 3,
        a = 0,
        b = 1,
        t = smooth(1.02, 1.38, y);
      if (y < 1.041 && u < 0.39) {
        a = 0;
        b = leg;
        t = smooth(1.041, 0.919, y);
        if (y < 0.782) {
          a = leg;
          b = leg + 1;
          t = smooth(0.625, 0.472, y);
        }
        if (y < 0.24) {
          a = leg + 1;
          b = leg + 2;
          t = smooth(0.149, 0.053, y);
        }
      } else if (u > 0.153 && y > 0.978 && y < 1.607 && u > 0.19 + max(0, 1.44 - y) * 0.28 - 0.038) {
        a = 1;
        b = arm;
        t = smooth(0.157, 0.248, u + min(0, 1.53 - y) * 0.5);
        if (u > 0.282) {
          a = arm;
          b = arm + 1;
          t = smooth(0.285, 0.479, u + (1.29 - y) * 0.44);
        }
        if (u > 0.455 && z > 0.12) {
          a = arm + 1;
          b = arm + 2;
          t = smooth(0.15, 0.28, z);
        }
      } else if (y > 1.445) {
        a = 1;
        b = 2;
        t = smooth(1.538, 1.645, y);
      }
      data.push(a, b, t, part);
    }
    return geom({ position: [pos, 3], skin: [data, 4], occlusion: [ambient.subarray(0, n), 1] }, ix);
  }
  const human = anatomy();
  function simplify(src, step) {
    const p = src.attributes.position.array,
      d = src.attributes.skin.array,
      newPos = [],
      newData = [],
      newAO = [],
      map = [],
      idx = [],
      lookup = new Map();
    for (let i = 0; i < p.length / 3; i++) {
      const j = 3 * i,
        k = 4 * i,
        scale = p[j + 1] > 1.61 ? step * 0.52 : step;
      const key = [
        Math.round(p[j] / scale),
        Math.round(p[j + 1] / scale),
        Math.round(p[j + 2] / scale),
        d[k + 3],
      ].join('_');
      if (!lookup.has(key)) {
        lookup.set(key, newPos.length / 3);
        newAO.push(src.attributes.occlusion.array[i]);
        newPos.push(p[j], p[j + 1], p[j + 2]);
        newData.push(d[k], d[k + 1], d[k + 2], d[k + 3]);
      }
      map.push(lookup.get(key));
    }
    let ix = src.index.array;
    for (let j = 0; j < ix.length; j += 3) {
      let a = map[ix[j]],
        b = map[ix[j + 1]],
        c = map[ix[j + 2]];
      if (a !== b && b !== c && a !== c) idx.push(a, b, c);
    }
    return geom({ position: [newPos, 3], skin: [newData, 4], occlusion: [newAO, 1] }, new Uint16Array(idx));
  }
  const medium = simplify(human, 0.018),
    far = simplify(human, 0.042);
  const distant = daylight && !software ? simplify(human, 0.089) : far;
  const tailoredBody = dress && !software ? dress(human, geom) : null;
  const dressed = tailoredBody && simplify(tailoredBody, 0.0075);
  const nearby = tailoredBody && simplify(tailoredBody, 0.021);
  // Packed rest pose matched to the existing 15 joints, with two weights per vertex.
  function readWalker(bytes) {
    if (!bytes || !assets.walkerMap || software) return null;
    const n = new DataView(bytes).getUint32(0, true);
    const g = new T.BufferGeometry();
    const vertex = (name, arr, size, norm = false) =>
      g.setAttribute(name, new T.BufferAttribute(arr, size, norm));
    vertex(
      'position',
      Float32Array.from(new Int16Array(bytes, 4, 3 * n), (v) => v / 16000),
      3,
    );
    vertex('uv', new Uint16Array(bytes, 4 + 6 * n, 2 * n), 2, true);
    vertex('normal', new Int8Array(bytes, 4 + 10 * n, 3 * n), 3, true);
    const data = new Uint8Array(bytes, 4 + 13 * n, 3 * n);
    const skin = new Float32Array(4 * n);
    for (let i = 0; i < n; i++) {
      skin.set([data[i * 3], data[i * 3 + 1], data[i * 3 + 2] / 255, 8], 4 * i);
    }
    vertex('skin', skin, 4);
    vertex('occlusion', new Uint8Array(n).fill(226), 1);
    g.setIndex(new T.BufferAttribute(new Uint16Array(bytes, 4 + 16 * n), 1));
    g.boundingSphere = new T.Sphere(new V(0, 0.96, 0), 1.55);
    return g;
  }
  const walker = readWalker(assets.walkerFile);
  const skinVS = `
uniform float jaw,variant,tailored;
attribute vec4 skin;
attribute float occlusion;
uniform mat4 bones[15];
varying vec2 skinUV;
varying vec3 bindPos,wp,nn;
varying float part,occ;
void main(){
 mat4 bone=bones[int(skin.x)]*(1.-skin.z)+bones[int(skin.y)]*skin.z;
 mat4 obj=modelMatrix*bone;
 skinUV=uv; bindPos=position;part=skin.w;occ=occlusion/255.;
 vec3 sculpt=position;
 if(tailored>1.5){
  float sleeve=1.-smoothstep(.21,.31,abs(position.x));
  float mid=smoothstep(.8,1.1,position.y)*(1.-smoothstep(1.41,1.57,position.y));
  sculpt.x*=1.-.09*mid*sleeve;
  sculpt.z*=1.-.12*mid*sleeve;
  if(part>5.5&&part<6.5){
   float fringe=smoothstep(.074,.151,position.z)*smoothstep(1.772,1.843,position.y);
   sculpt.x-=.042*fringe;
   sculpt.y-=.057*fringe*smoothstep(-.01,.067,-position.x);
   sculpt.z+=.035*fringe;
  }
 }
 float skull=smoothstep(1.595,1.674,position.y);
 sculpt.x*=1.+.104*skull*sin(variant*2.07);
 sculpt.y+=skull*(position.y-1.73)*.081*cos(variant*1.72);
 sculpt.z+=skull*(position.z-.048)*.087*cos(variant*.9);
 if(part>5.5 && part<6.5){
   float style=mod(variant,3.);
   float crown=smoothstep(1.76,1.9,position.y);
   sculpt.x+=crown*.029*cos(variant*2.);
   sculpt.y+=crown*(style-.85)*.022;
   if(style>1.5)sculpt.y-=.077*(1.-crown)*(1.-smoothstep(.02,.105,position.z));
 }
 float lip=(1.-smoothstep(1.641,1.663,position.y))*smoothstep(1.575,1.613,position.y);
 if(part<.5||part>3.5){
  sculpt.y-=jaw*lip*smoothstep(.047,.119,position.z);
  sculpt.z-=jaw*.32*lip;
 }
 vec4 w=obj*vec4(sculpt,1.);
 wp=w.xyz;nn=normalize(mat3(obj)*normal);
 gl_Position=projectionMatrix*viewMatrix*w;
}`;
  const skinFS =
    fogCode +
    `
varying vec2 skinUV;
varying vec3 bindPos,wp,nn;
varying float part,occ;
uniform sampler2D faceAtlas,walkerMap;
uniform vec3 shirt;
uniform float damage,mutant,variant,tailored;
void main(){
 vec3 u=bindPos;u.x=abs(u.x);
 vec2 aa=vec2(bindPos.x+bindPos.z*.46,u.y+u.z*.53)+variant*vec2(.343,.67);
 vec3 dust=texture2D(weave,aa*1.73).rgb;
 vec3 fiber=texture2D(weave,aa*6.6).rgb;
 vec3 pore=texture2D(streetMap,aa*3.4).rgb;
 vec3 f=texture2D(grit,aa*2.1).rgb;
 float dirt=dust.g*.52+f.b*.32+fiber.r*.16;
 vec3 n=normalize(nn+(pore-.5)*.29+(fiber-.5)*.11);
 vec3 v=normalize(cameraPosition-wp);
 if(dot(n,v)<0.)n=-n;
 float edge=pow(1.-clamp(dot(n,v),0.,1.),2.8);
 float eye=length((u.xy-vec2(.032,1.751))*vec2(.85,1.28));
 float mouth=length((u.xy-vec2(0.,1.656))*vec2(.76,1.12));
 vec3 c=vec3(.465,.419,.367);
 float wet=.36;
 float vis=clamp(.19+occ*.89,0.,1.);
 float face=smoothstep(1.59,1.628,u.y);
 float front=smoothstep(.067,.122,u.z);
 float lightEye=0.;
 if(part>7.5){
  c=texture2D(walkerMap,skinUV).rgb;
  c*=.8+.17*fiber.g+.15*dust.r;
  float cloth=smoothstep(.9,1.05,u.y)*(1.-smoothstep(1.52,1.61,u.y))*(1.-smoothstep(.24,.34,u.x));
  float spill=length((bindPos.xy-vec2(-.066,1.536))*vec2(1.45,.48))+.115*(dirt-.5)+.028*(fiber.g-.5);
  c=mix(c,c*vec3(.67,.145,.106),cloth*front*(1.-smoothstep(.05,.119,spill)));
  c*=1.-.19*cloth;
  wet=.095+.24*face;
 }else if(part>6.5){
  c=shirt*(.55+.38*fiber.g+.23*dust.b);
  c*=.6+.4*smoothstep(.012,.061,u.x);
  wet=.11;
 }else if(part>5.5){
  float locks=sin(atan(bindPos.x,bindPos.z-.056)*94.+u.y*62.+f.b*4.);
  c=mix(vec3(.041,.032,.029),vec3(.168,.134,.111),.32+.25*locks+.26*dust.g);
  wet=.13;
 }else if(part>.5&&part<1.5){
  float cut=step(1.03+.04*dust.g,u.y);
  c=mix(vec3(.195,.219,.225),shirt,cut);
  float cuff=step(.305+.015*dust.r,u.x)*step(1.28,u.y);
  float seam=abs(u.x-.13+(.875-u.y)*.078);
  if(cut>.5){
   if((mod(variant,3.)<1.5||mutant>.5)&&u.y>1.205&&u.x<.18){
    float seamDist=abs(u.x-(.093+.087*(u.y-1.21)));
    float strip=1.-smoothstep(.021,.026,seamDist);
    vec3 webbing=vec3(.069,.084,.087)*(.77+.31*fiber.b);
    webbing+=.092*step(.017,seamDist)*step(.446,fract(u.y*81.));
    c=mix(c,webbing,strip);
    c*=.56+.44*smoothstep(.024,.041,seamDist);
    if(u.y<1.35)c*=mix(.55,1.,smoothstep(1.3,1.35,u.y));
   }
   if(u.x<.008&&u.z>.04)c=mix(vec3(.04,.05,.056),vec3(.5,.46,.37),step(.61,fract(u.y*131.))*.45);
   if((u.y<1.109&&u.y>1.048)||cuff>.5)c*=.36;
   if(abs(u.y+u.x*.21-1.527)<.008&&u.x>.117)c=mix(c,vec3(.61,.55,.41),.69);
   if(bindPos.x<-.177&&u.y>1.343&&u.y<1.412)c*=.54;
   if(abs(u.y-1.372)<.012&&bindPos.x<-.199)c=mix(c,vec3(.67,.63,.54),.54);
   if(variant>2.5&&variant<5.5&&u.x>.183&&u.y>1.314){
    c=mix(c,vec3(.176,.194,.167),.84);
   }
   if(abs(bindPos.x-.09)<.057&&abs(u.y-1.318)<.052&&u.z>.07){
    c*=.77;
    if(abs(u.y-1.352)<.004)c*=.36;
   }
  }else{
   if(seam<.006||abs(u.y-.18)<.015)c*=.44;
   if(u.y>.53&&u.y<.81&&abs(u.x-.195)<.069)c*=.75;
   if(u.y<.225)c*=.46;
  }
  if(tailored>.5 && cut>.5){
   float pattern=mod(variant,3.);
   vec2 weaveUV=vec2(bindPos.x+.24*u.z,u.y)+.011*(dust.xy-.5);
   if(tailored>1.5){
    float y=weaveUV.y+.025*sin(weaveUV.x*16.);
    c=shirt*(.82+.12*sin(weaveUV.x*68.+y*4.)+.055*sin(y*93.));
    if(u.x>.267)c*=.66;
    if(u.z>.055){
     float placket=abs(bindPos.x-.006*sin(y*17.));
     c*=.47+.53*smoothstep(.001,.005,abs(placket-.012));
     float button=length(vec2(placket,(fract(y*13.)-.5)/13.));
     c=mix(c,vec3(.69,.625,.48),1.-smoothstep(.004,.006,button));
     float pocket=max(abs(bindPos.x+.095)-.047,abs(y-1.34)-.052);
     c*=.42+.58*smoothstep(.001,.004,abs(pocket));
     if(pocket<0.&&y>1.37)c*=.7;
    }
   }else if(pattern<.5){
    vec2 plaid=abs(fract(weaveUV*13.)-.5);
    c*=.72+.28*smoothstep(.12,.22,min(plaid.x,plaid.y));
    c=mix(c,vec3(.72,.64,.48),.4*(1.-smoothstep(.02,.06,min(plaid.x,plaid.y))));
   }else if(pattern<1.5){
    float tape=abs(weaveUV.y-1.255);
    if(tape<.024 && u.x<.21)c=mix(c,vec3(.72,.75,.67),.83);
    if(tape>.025&&tape<.032)c*=.35;
   }else{
    c*=.68+.32*smoothstep(.014,.11,abs(fract(weaveUV.x*48.)-.5));
   }
   float trail=length((bindPos.xy-vec2(.064*sin(variant*7.),1.52))*vec2(1.54,.51));
   float mark=trail+.062*(dirt-.5)+.027*(fiber.g-.5);
   c=mix(c,vec3(.19,.033,.015)*(.6+dust.r),.88*(1.-smoothstep(.04,.102,mark)));
  }
  c*=(.64+.51*dust.b+.45*fiber.b)*(.65+.52*dirt);
  c*=.82+.18*sin(68.*u.y+u.x*27.+dust.r*3.4+f.g);
  float stain=smoothstep(.58,.704,dirt+.09*fiber.g);
  c=mix(c,vec3(.132,.041,.029),stain*.86);
  wet=.15;
 }else if(part>1.5&&part<3.5){
  float iris=length((u.xy-vec2(.032,1.75))*vec2(1.,.96));
  c=mix(vec3(.66,.7,.586),vec3(.25,.145,.112),smoothstep(.008,.015,iris));
  c*=.21+.79*smoothstep(.002,.005,iris);
  lightEye=(1.-smoothstep(.004,.01,iris))*(.138+.32*mutant);
  wet=1.65;vis=.82;
 }else if(part>3.5){
  float gap=smoothstep(.08,.23,abs(fract((bindPos.x+.003)*112.+.092*fract(fiber.g*2.))-.5));
  c=mix(vec3(.15,.066,.038),vec3(.62,.53,.368),gap*(.71+.5*dust.g))*(.55+.45*front);
  wet=.37;vis=.85;lightEye=.053*gap;
 }else if(u.y<.2){
  c=vec3(.11,.10,.084)*(.61+f.b);
 }else{
  float discolor=.72+.32*f.b+.22*fiber.r+.27*(pore.r-.5);
  c*=discolor*(.93+.07*sin(variant*8.9));
  if(u.y>1.59){
   vec2 chart=vec2(.5+atan(bindPos.x,u.z-.056)*.159155,clamp((u.y-1.585)/.29,0.,1.));
   vec3 original=texture2D(faceAtlas,chart).rgb;
   vec3 faceTone=mix(original,vec3(dot(original,vec3(.32,.58,.1))),.72)*vec3(1.03,.948,.861);
   c=mix(c,faceTone*(.61+.5*discolor+.49*(fiber.r-.5)),face);
   if(tailored>.5){
    c*=mix(vec3(.8,.89,.77),vec3(1.13,1.,.88),.5+.5*sin(variant*3.4));
    float cheek=length((bindPos.xy-vec2(.047*sign(sin(variant)),1.707))*vec2(1.,1.45));
    c=mix(c,vec3(.185,.051,.042)*(.6+f.g),front*(1.-smoothstep(.009,.035,cheek+.029*(dust.g-.5))));
   }
   float hollow=(1.-smoothstep(.006,.028,eye+.009*(fiber.r-.5)+.005*(f.b-.47)))*front;
   float jaw=(1.-smoothstep(.012,.038,mouth+.043*(dirt-.49)+.018*(pore.r-.48)))*front;
   c*=mix(vec3(1.),vec3(.41,.227,.227),hollow);
   c*=mix(vec3(1.),vec3(.53,.205,.17),jaw);
   float bruise=length((bindPos.xy-vec2(.05,1.71))*vec2(1.42,.66));
   float patchTone=(1.-smoothstep(.02,.057,bruise+(dirt-.47)*.108))*front;
   c*=mix(vec3(1.),vec3(.45,.19,.16),patchTone);
   float broken=(1.-smoothstep(.001,.005,abs(u.x-.029-.006*f.b)))*smoothstep(1.675,1.712,u.y)*(1.-smoothstep(1.714,1.741,u.y));
   c*=mix(vec3(1.),vec3(.37,.21,.18),front*broken);
   c*=mix(vec3(.72,.63,.59),vec3(1.),smoothstep(.25,.538,dirt));
   float hairline=1.833-.10*max(0.,.1-u.z)-.33*u.x+.014*dust.r+.027*cos(variant*2.4);
   c*=1.-(.27+.61*fract(variant*.71))*smoothstep(hairline-.014,hairline+.011,u.y);
   if(u.z<.05&&u.y<1.643)c*=.75;
  }
  float vein=(1.-smoothstep(.002,.022,abs(dirt-.401)))*smoothstep(.3,.66,f.b);
  c*=mix(vec3(1.),vec3(.44,.34,.325),vein);
  float wound=smoothstep(.61,.725,dirt+.065*pore.r+.055*fiber.g);
  c=mix(c,vec3(.19,.041,.022)*(.46+.73*fiber.g),wound*.94);
  wet+=wound*.58;
  float decay=smoothstep(.495,.72,dirt+.18*(fiber.g-.5));
  c*=mix(vec3(1.),vec3(.54,.393,.298),decay);
  c+=.036*(pore.r-.5);
 }
 vec3 left=normalize(vec3(-.63,.68,.42)),right=normalize(vec3(.71,.25,-.74));
 vec3 R=reflect(-v,n);
 vec3 light=vec3(.325,.345,.366)+vec3(.42,.57,.63)*max(0.,dot(n,left))+vec3(.81,.35,.13)*max(0.,dot(n,right));
 vec3 fc=flashes(wp,n);
 light+=min(fc,vec3(.94,.59,.27))+.095*max(0.,n.y);
 vec3 col=c*light*vis+edge*vec3(.076,.157,.17)*vis;
 col+=pow(max(dot(R,left),0.),23.)*vec3(.29,.38,.4)*wet*vis;
 col+=vec3(.59,.21,.075)*(edge*.52+pow(max(dot(R,right),0.),12.)*wet)*max(0.,n.x)*vis;
 col+=vec3(.93,.86,.65)*lightEye;
 if(mutant>.5&&part<.5)col+=vec3(.75,.095,.026)*smoothstep(.67,.78,dirt+.06*pore.r);
 #ifdef SUNNY
 col=col*1.05+c*(vec3(.24,.31,.36)+max(0.,dot(n,left))*.54)*vis;
 #endif
 col=col*.84+vec3(.43,.075,.018)*damage;
 col*=.44+.56*smoothstep(.016,.73,wp.y);
 gl_FragColor=vec4(azFog(col,wp-cameraPosition),1.);
}`;
  const identity = new M(),
    euler = new T.Euler(),
    toJoint = new M(),
    fromJoint = new M();
  const fabrics = [0x6a8082, 0x9e5432, 0xa9a394, 0x435365, 0x455e53, 0x957233];
  function actor(i) {
    let bones = Array.from({ length: 15 }, () => new M()),
      root = group(scene),
      material = new T.ShaderMaterial({
        vertexShader: skinVS,
        fragmentShader: skinFS,
        side: T.DoubleSide,
        uniforms: {
          ...common,
          ...uniforms({
            bones,

            walkerMap: assets.walkerMap || faceAtlas,
            jaw: 0,
            variant: i,
            tailored: 0,
            shirt: rgb(fabrics[i % 6]),
            damage: 0,
            mutant: 0,
          }),
        },
      });
    let skin = mesh(human, material, root);
    skin.frustumCulled = true;
    human.boundingSphere =
      medium.boundingSphere =
      far.boundingSphere =
      distant.boundingSphere =
        new T.Sphere(new V(0, 0.96, 0), 1.5);
    let neck = new T.Group();
    root.add(neck);
    neck.matrixAutoUpdate = false;
    root.visible = false;
    return {
      root,
      skin,
      material,
      bones,
      neck,
      life: 0,
      x: 0,
      z: 0,
      id: i,
      phase: i,
      scale: 1,
      hit: 0,
      swipe: 0,
      down: 0,
      elite: false,
    };
  }
  function animate(e, player) {
    const { root, bones, neck, material, phase: p, swipe, hit, down } = e;
    function bend(i, j, x, y, z, rx, ry, rz) {
      const rot = toJoint.makeRotationFromEuler(euler.set(rx, ry, rz, 'YXZ')).setPosition(x, y, z);
      bones[i]
        .multiplyMatrices(j < 0 ? identity : bones[j], rot)
        .multiply(fromJoint.makeTranslation(-x, -y, -z));
    }
    let stride = sin(p),
      w = cos(p),
      fall = smooth(0, 0.51, down),
      bob = 0.031 * w * w,
      attack = sin(PI * swipe);
    let limp = sin(p * 0.5 + e.id) * 0.075;
    bend(0, -1, 0, 1, 0, 0, 0.122 * stride, 0.041 * w + limp * 0.22);
    bend(
      1,
      0,
      0,
      1.113,
      0,
      0.266 + 0.063 * w + 0.24 * attack - hit * 0.42,
      -0.235 * stride,
      0.047 * stride + limp * 0.62,
    );
    bend(
      2,
      1,
      0,
      1.579,
      0.017,
      -0.238 + sin(p * 1.26) * 0.079,
      0.114 * stride + 0.057 * sin(p * 0.64),
      0.108 * sin(p * 0.88 + e.id) + 0.04 + hit * 0.39,
    );
    for (let h = 0; h < 2; h++) {
      let s = h ? -1 : 1,
        k = 3 + 3 * h,
        i = 9 + 3 * h,
        a = s * stride,
        t = s * w;
      let reach = 0.48 + 0.26 * sin(e.id * 2.8 + 2.35 * h) + 0.53 * attack;
      bend(
        k,
        1,
        s * 0.2,
        1.493,
        0.015,
        -0.459 - reach + 0.49 * a + fall,
        s * (-0.097 + 0.145 * t),
        s * (-0.595 + 0.107 * t + 0.58 * fall),
      );
      bend(
        k + 1,
        k,
        s * 0.378,
        1.293,
        0.018,
        0.27 - 0.17 * t - 0.193 * attack,
        s * (-0.133 + 0.092 * a),
        -0.045 * s,
      );
      bend(k + 2, k + 1, s * 0.514, 1.163, 0.211, 0.397 + 0.21 * t, -0.09 * s, 0.142 * s);
      bend(
        i,
        0,
        s * 0.121,
        0.99,
        -0.008,
        -a * (0.427 + s * 0.065) - 0.097 + 0.14 * fall,
        0,
        -s * 0.093 + limp * 0.19,
      );
      bend(i + 1, i, s * 0.164, 0.548, 0.028, 0.137 + 0.571 * max(0, t) + 0.26 * fall, 0, 0);
      bend(i + 2, i + 1, s * 0.202, 0.076, 0.009, -0.13 + 0.22 * a, 0, 0);
    }
    neck.matrix.multiplyMatrices(bones[1], fromJoint.makeTranslation(0, 1.109, 0.008));
    neck.matrixWorldNeedsUpdate = true;
    const dist = hypot(e.x - player.x, e.z - player.z);

    const upgraded = dressed;
    const civilian = upgraded && !e.elite && e.id % 3 === 1;
    e.material.uniforms.tailored.value = civilian ? 2 : upgraded ? 1 : 0;
    if (civilian) e.material.uniforms.shirt.value = rgb(0x3a6e6a);
    e.skin.geometry = software
      ? far
      : dist < 5.66
        ? upgraded
          ? dressed
          : human
        : dist < 13
          ? upgraded
            ? nearby
            : medium
          : dist < 31
            ? far
            : distant;
    if (walker && !e.original && e.walker) {
      if (dist < 24) e.skin.geometry = walker;
      else material.uniforms.shirt.value = rgb(0xb0a255);
    }
    root.scale.set(e.scale * (0.946 + 0.052 * (e.id % 3)), e.scale, e.scale);
    root.position.set(e.x, (-0.039 + bob + 0.84 * sin(fall * 1.57) - 0.74 * fall * fall) * e.scale, e.z);
    root.rotation.set(-1.53 * fall, e.yaw, 0.21 * fall, 'YXZ');
    if (down > 0 && e.launch > 0) {
      const air = sat(down / 0.67),
        arc = 4 * air * (1 - air);
      root.position.y += arc * (0.37 + e.launch * 0.96);
      root.rotation.x -= arc * e.launch * 0.96;
      root.rotation.z += arc * e.roll * 0.84;
      root.rotation.y += air * e.roll * 0.63;
    }
    material.uniforms.jaw.value = 0.004 * sin(p * 1.7) + 0.009 * attack;
    material.uniforms.damage.value = hit * 0.85;
    material.uniforms.mutant.value = e.elite ? 1 : 0;
  }
  const devices = ['viper', 'ember', 'helix'];
  // Original stylized Sculta exterior props, packed separately from the city assets.
  const propColors = [
    0x333a3b, 0x242929, 0x686761, 0x1c2020, 0x87482b, 0x96613d, 0x6b3823, 0x495339, 0x95815d, 0x836c3d,
    0x282c28,
  ];
  function gameProp(name) {
    const { p, ix } = props[name],
      b = new Batch();
    for (const v of ix) {
      const j = v * 4;
      b.ix.push(b.p.length / 3);
      b.p.push(p[j] * 0.001, p[j + 1] * 0.001, p[j + 2] * 0.001);
      b.c.push(...rgb(propColors[p[j + 3]]));
      b.k.push(p[j + 3]);
      b.uv.push(props[name].ao[v] / 255, 1);
    }
    // Keep the Sculta engraving, trim and glowing decals in the prop's existing draw.
    const shell = models[name + 'Trim'];
    if (shell) {
      const colors = [
        0x242829, 0x12191b, 0x444c4b, 0x777871, 0x8e7448, 0x121d22, 0x9c9675, 0x803729, 0xaaa49d, 0xb0e4e3,
        0xff9237, 0xed4632, 0x84e8ed, 0x8e7245, 0x526142, 0x92eaee,
      ];
      for (const v of shell.ix) {
        const j = v * 4,
          p = shell.p,
          k = p[j + 3];
        b.ix.push(b.k.length);
        b.p.push(p[j] * 0.001, p[j + 1] * 0.001, p[j + 2] * 0.001);
        b.c.push(...rgb(colors[k]));
        b.k.push(k === 10 || k === 12 ? 13 : k === 5 ? 14 : 1);
        b.uv.push(k === 1 ? 0.55 : k === 3 ? 0.876 : 0.78, 1);
      }
    }
    return new T.Mesh(b.build(), handMat);
  }
  // Existing Sculta artwork is already packed with the game. Allocate a variant
  // only when first shown and keep its transforms separate from the hand rig.
  const weaponRig = group(hands);
  const projectors = [];
  let activeProp = null;
  function showProp(index) {
    let pivot = projectors[index];
    if (!pivot) {
      const key = devices[index];
      pivot = projectors[index] = group(weaponRig);
      pivot.name = 'view-' + key;
      if (index === 0 && cosmetic) pivot.add(cosmetic);
      else {
        const art = gameProp(key);
        pivot.add(art);
        if (index === 1) {
          art.scale.set(1.14, 1.04, .95);
          art.position.set(.005, -.014, -.068);
        } else if (index === 2) {
          art.scale.set(.71, .73, .40);
          art.position.set(.002, -.023, .024);
        } else {
          pivot.reloadProp = gameProp(key + 'feed');
          pivot.add(pivot.reloadProp);
        }
      }
    }
    if (pivot !== activeProp) {
      if (activeProp) activeProp.visible = false;
      activeProp = pivot;
      pivot.visible = true;
      handMat.uniforms.art.value = index;
    }
    return pivot;
  }
  // A continuous rounded sleeve, cuff and finger joints in one indexed draw.
  function gloveMesh() {
    const b = new Batch();
    function form(a, c, rx, rz, tone, mode = 11, ao = 0.96, bead = 0) {
      const p = new V(...a),
        d = new V(...c).sub(p),
        mid = p.clone().addScaledVector(d, 0.5),
        height = d.length();
      const rot = new T.Quaternion().setFromUnitVectors(new V(0, 1, 0), d.normalize());
      const st = b.k.length,
        count = rx < 0.004 ? 5 : 16,
        rows = rx < 0.004 ? 3 : 12,
        flat = bead > 0 ? 0.25 : 0.63;
      let tint = rgb(tone);
      for (let j = 0; j <= rows; j++) {
        const u = j / rows,
          y = -cos(u * PI),
          s = pow(max(0.001, sin(u * PI)), flat);
        let width = s * (1 + bead * sin(22 * u) * sin(PI * u) + bead * 0.74 * y);
        for (let l = 0; l < count; l++) {
          const a = (TAU * l) / count,
            k = st + j * count + l,
            k1 = st + j * count + ((l + 1) % count);
          let v = new V(rx * width * cos(a), height * 0.5 * y, rz * width * sin(a))
            .applyQuaternion(rot)
            .add(mid);
          b.p.push(v.x, v.y, v.z);
          b.k.push(mode);
          b.c.push(...tint);
          b.uv.push(ao * (0.72 + 0.28 * s), 1);
          if (j < rows) b.ix.push(k, k + count, k1, k1, k + count, k1 + count);
        }
      }
    }
    if (daylight) {
      // Elliptical wrist sections share a frame with the strap and dial.
      const wrist = new V(-0.142, -0.106, -0.155);
      const axis = new V(0.625, 0.28, -0.73).normalize();
      const across = new V().crossVectors(axis, new V(-0.22, 0.94, 0.37)).normalize();
      const up = new V().crossVectors(across, axis).normalize();
      const at = (d, x = 0, y = 0) =>
        wrist.clone().addScaledVector(axis, d).addScaledVector(across, x).addScaledVector(up, y);
      function surface(sections, color, kind, segments = 24, wrinkle = 0) {
        const start = b.k.length;
        sections.forEach(([origin, right, top, r, h, shade = 1], row) => {
          for (let i = 0; i < segments; i++) {
            const t = (TAU * i) / segments;
            const scale = 1 + wrinkle * (sin(3 * t + row * 0.48) + 0.42 * cos(7 * t - row * 0.65));
            const v = origin
              .clone()
              .addScaledVector(right, cos(t) * r * scale)
              .addScaledVector(top, sin(t) * h * scale);
            const k = start + row * segments + i,
              next = start + row * segments + ((i + 1) % segments);
            b.p.push(v.x, v.y, v.z);
            b.k.push(kind);
            b.c.push(...rgb(color));
            b.uv.push(shade, 1);
            if (row) b.ix.push(k - segments, k, next, next, next - segments, k - segments);
          }
        });
      }
      function band(rows, color, kind = 12, w = 0) {
        surface(
          rows.map(([d, r, h, shade]) => [at(d), across, up, r, h, shade]),
          color,
          kind,
          28,
          w,
        );
      }
      const skin = 0x925f48;
      band(
        [
          [-0.36, 0.068, 0.064],
          [-0.22, 0.061, 0.057],
          [-0.17, 0.057, 0.051, 0.77],
          [-0.135, 0.053, 0.047, 0.93],
          [-0.09, 0.048, 0.041],
          [-0.046, 0.043, 0.035],
          [-0.023, 0.04, 0.032, 0.86],
          [0, 0.039, 0.031, 0.62],
          [0.019, 0.038, 0.031, 0.81],
          [0.03, 0.039, 0.032],
          [0.04, 0.038, 0.032],
          [0.054, 0.04, 0.033],
          [0.075, 0.045, 0.034],
          [0.094, 0.039, 0.032],
          [0.11, 0.029, 0.02],
          [0.121, 0.001, 0.001],
        ],
        skin,
        10,
        0.016,
      );
      band(
        [
          [-0.42, 0.081, 0.075],
          [-0.25, 0.078, 0.067],
          [-0.221, 0.073, 0.068, 0.7],
          [-0.202, 0.075, 0.068],
          [-0.19, 0.069, 0.061, 0.74],
          [-0.178, 0.073, 0.065],
          [-0.16, 0.07, 0.063],
          [-0.158, 0.057, 0.05, 0.52],
        ],
        0x454730,
        12,
        0.046,
      );
      band(
        [
          [-0.186, 0.071, 0.064],
          [-0.182, 0.076, 0.068],
          [-0.166, 0.075, 0.066],
          [-0.155, 0.071, 0.063],
          [-0.153, 0.056, 0.05, 0.6],
        ],
        0x616043,
        12,
        0.032,
      );
      band(
        [
          [-0.02, 0.04, 0.031, 0.58],
          [-0.018, 0.045, 0.037],
          [-0.014, 0.045, 0.037],
          [0.013, 0.043, 0.036],
          [0.016, 0.042, 0.035],
          [0.018, 0.037, 0.03, 0.6],
        ],
        0x281f1a,
      );
      for (const d of [-0.013, 0.01])
        band(
          [
            [d, 0.045, 0.037],
            [d + 0.0015, 0.045, 0.037],
          ],
          0x76563b,
        );
      const dial = (rows, col, kind) =>
        surface(
          rows.map(([y, r]) => [at(0, 0, y), across, axis, r, r]),
          col,
          kind,
          40,
        );
      dial(
        [
          [0.028, 0.023],
          [0.033, 0.028],
          [0.04, 0.028],
          [0.043, 0.026],
          [0.044, 0.022],
        ],
        0x484543,
        1,
      );
      dial(
        [
          [0.042, 0.026],
          [0.0435, 0.026],
          [0.044, 0.024],
        ],
        0x948774,
        1,
      );
      dial(
        [
          [0.044, 0.0235],
          [0.0445, 0.022],
          [0.0446, 0.0001],
        ],
        0x10191b,
        12,
      );
      const point = (x, z) => at(z, x, 0.045).toArray();
      for (let i = 0; i < 12; i++) {
        const a = (i * PI) / 6,
          d = i % 3 === 0 ? 0.015 : 0.017;
        form(
          point(d * cos(a), d * sin(a)),
          point(0.02 * cos(a), 0.02 * sin(a)),
          0.0009,
          0.0008,
          0xd6c8a8,
          12,
        );
      }
      form(point(-0.011, 0.005), point(0.002, -0.001), 0.0011, 0.001, 0xedd9ae, 12);
      form(point(0, 0), point(0.006, 0.015), 0.0008, 0.0007, 0xffebca, 12);
      // Tapered digits with continuous joints and a recessed nail bed.
      function digit(points, tone) {
        const path = points.map((p) => new V(...p));
        let ref = new V(0, 1, 0);
        const rows = path.map((p, i) => {
          const tangent = path[Math.min(i + 1, path.length - 1)]
            .clone()
            .sub(path[Math.max(0, i - 1)])
            .normalize();
          const right = new V().crossVectors(tangent, ref).normalize();
          ref = new V().crossVectors(right, tangent).normalize();
          return [p, right, ref, points[i][3], points[i][3] * 0.88, points[i][4]];
        });
        surface(rows, tone, 10, 14);
      }
      form([-0.112, -0.093, -0.178], [-0.049, -0.061, -0.284], 0.042, 0.036, skin, 10);
      digit(
        [
          [-0.112, -0.082, -0.196, 0.024],
          [-0.105, -0.062, -0.218, 0.025],
          [-0.097, -0.044, -0.236, 0.02],
          [-0.092, -0.038, -0.251, 0.017, 0.83],
          [-0.089, -0.033, -0.267, 0.016],
          [-0.079, -0.029, -0.281, 0.015],
          [-0.076, -0.031, -0.288, 0.01],
          [-0.076, -0.032, -0.292, 0.001],
        ],
        0x9d684e,
      );
      form([-0.096, -0.023, -0.263], [-0.086, -0.018, -0.282], 0.008, 0.003, 0xb77961, 10);
      for (let j = 0; j < 4; j++) {
        const z = -0.285 + j * 0.024;
        digit(
          [
            [-0.077, -0.071, z, 0.012],
            [-0.058, -0.078, z, 0.014],
            [-0.027, -0.085, z, 0.012],
            [0.006, -0.082, z, 0.012, 0.82],
            [0.035, -0.072, z, 0.011],
            [0.044, -0.052, z, 0.011],
            [0.046, -0.035, z, 0.009],
            [0.046, -0.03, z, 0.001],
          ],
          skin,
        );
      }
      return b.build();
    }
    const a = 0x323836,
      pad = 0x555442,
      bone = 0x46483c;
    form([-0.262, -0.245, 0.17], [-0.092, -0.093, -0.172], 0.082, 0.074, 0x3c4943, 11, 1, 0.112);
    form([-0.147, -0.147, -0.083], [-0.083, -0.083, -0.176], 0.065, 0.063, 0x26312f, 12, 0.96, 0.08);
    form([-0.128, -0.127, -0.11], [-0.109, -0.109, -0.139], 0.068, 0.065, 0x545143, 12, 1, 0.061);
    form([-0.111, -0.111, -0.14], [-0.084, -0.084, -0.177], 0.064, 0.061, 0x17201f, 12, 0.94, 0.048);
    form([-0.107, -0.091, -0.133], [-0.039, -0.042, -0.276], 0.052, 0.047, a);
    form([-0.108, -0.052, -0.161], [-0.069, -0.013, -0.232], 0.029, 0.025, bone, 12);
    form([-0.064, -0.032, -0.183], [-0.067, 0.021, -0.224], 0.024, 0.024, bone, 12);
    form([-0.067, 0.012, -0.216], [-0.041, 0.031, -0.285], 0.019, 0.018, pad, 12);
    form([-0.068, 0.025, -0.236], [-0.055, 0.035, -0.264], 0.015, 0.012, 0x33362e);
    for (let j = 0; j < 4; j++) {
      const z = -0.282 + j * 0.029;
      form([-0.074, -0.051, z + 0.013], [0.008, -0.055, z], 0.016, 0.017, bone, 12, 0.86);
      form([-0.004, -0.057, z], [0.053, -0.032, z], 0.016, 0.016, a, 12);
      form([0.047, -0.047, z], [0.053, 0.007 - j * 0.004, z], 0.014, 0.015, pad, 12);
      form([-0.08, -0.044, z + 0.009], [-0.059, -0.063, z - 0.003], 0.017, 0.015, pad, 12);
    }
    const tag = new Batch();
    tag.model('badge', -0.138, -0.091, -0.137, 0.91, 0.366, 0xef6b26);
    for (let j = 0; j < tag.k.length; j++) {
      b.ix.push(b.k.length);
      b.p.push(...tag.p.slice(j * 3, j * 3 + 3));
      b.c.push(...tag.c.slice(j * 3, j * 3 + 3));
      b.k.push(1);
      b.uv.push(0.93, 1);
    }
    return b.build();
  }
  const reloadHand = mesh(gloveMesh(), handMat, weaponRig);
  const updateArms =
    cosmetic && !software ? fpsArms(assets.armsFile, assets.armsMap, assets.armsNormal, weaponRig) : null;
  function reloadPose(progress) {
    const p = sat(progress);
    const tilt = smooth(0, 0.21, p) * (1 - smooth(0.78, 1, p));
    const oldOut = smooth(0.08, 0.42, p),
      newIn = smooth(0.51, 0.88, p);
    const offset = p < 0.47 ? oldOut : 1 - newIn;
    return { tilt, offset, prop: p < 0.4 || p > 0.53, hand: p > 0.45 && p < 0.97 };
  }
  const haloTex = canvasTexture(96, 96, (ctx) => {
    let g = ctx.createRadialGradient(48, 48, 0, 48, 48, 47);
    g.addColorStop(0, '#fffffd');
    g.addColorStop(0.16, '#fff7b8e2');
    g.addColorStop(0.4, '#ffa23e83');
    g.addColorStop(1, '#ff4f0000');
    ctx.fillStyle = g;
    ctx.fillRect(0, 0, 96, 96);
  });
  const flashSprite = new T.Sprite(
    new T.SpriteMaterial({
      map: haloTex,
      transparent: true,
      depthWrite: false,
      blending: T.AdditiveBlending,
    }),
  );
  weaponRig.add(flashSprite);

  const turntable = cosmetic ? cosmetic.clone() : null;
  if (turntable) hands.add(turntable);
  showProp(0);
  const pool = Array.from({ length: 24 }, (_, i) => actor(i + 1));

  const special = {
    brute: 0x874021,
    spit: 0x83b645,
    scream: 0xe4bb6d,
    grab: 0x905d77,
    boss: 0x9e352a,
    crawl: 0x465f57,
  };
  function show(game, moving, aiming) {
    const p = game.player,
      clock = game.time,
      step = p.phase,
      walk = p.pace,
      aim = aiming;
    const weaponId = game.loadout?.active || 'm4a1';
    const slotIdx = weaponId === 'm870' ? 1 : weaponId === 'm9' ? 2 : 0;
    const reloadDur = game.loadout ? (slotIdx === 1 ? 2.1 : slotIdx === 2 ? 1.35 : 1.8) : 1.42;
    const kick = p.flash * 10,
      reloading = game.reloadTime,
      index = slotIdx,
      drop = Math.max(0, (p.pushTime || 0) - 0.56) * 1.8;
    const loading = reloading > 0,
      pose = reloadPose(loading ? 1 - reloading / reloadDur : 0);
    const tilt = loading ? pose.tilt : 0;
    const wx = mix(slotIdx === 2 ? 0.205 : 0.242, 0, aim),
      wy = mix(slotIdx === 1 ? -0.244 : -0.234, slotIdx === 2 ? -0.182 : slotIdx === 1 ? -0.156 : -0.148, aim);
    weaponRig.position.set(
      wx + 0.017 * walk * sin(step) + 0.048 * tilt,
      wy +
        0.009 * walk * cos(step * 2) -
        0.19 * drop -
        0.067 * tilt +
        sin(clock * 2.6) * 0.003 +
        (assets.heroFile ? 0.005 * (walk + Math.max(0, 1 - p.hp / 55)) * sin(clock * 4.4) : 0),
      -0.553 + (slotIdx === 2 ? 0.045 : slotIdx === 1 ? -0.025 : 0) + 0.116 * aim + kick * (slotIdx === 1 ? 0.135 : 0.097),
    );
    weaponRig.rotation.set(
      0.084 - 0.086 * aim + kick * (slotIdx === 1 ? 0.15 : 0.108) - drop * 0.39 - 0.14 * tilt,
      0.147 * (1 - aim) + drop * 0.45 + 0.28 * tilt,
      -0.042 * (1 - aim) + drop * 0.81 + 0.51 * tilt,
      'YXZ',
    );
    const part = showProp(index).reloadProp,
      fall = loading ? pose.offset : 0;
    if (part) {
      part.visible = !loading || pose.prop;
      part.position.set(.057 * fall, -.032 - .235 * fall, -.07 + .042 * fall);
      part.rotation.z = .38 * fall;
    }
    reloadHand.visible = true;
    const travel = loading ? pose.tilt : 0;
    reloadHand.position.set(
      (slotIdx === 2 ? .016 : slotIdx === 1 ? .021 : -.008) - 0.027 * travel,
      (slotIdx === 2 ? .029 : slotIdx === 1 ? .022 : .014) - 0.087 * travel - 0.132 * fall,
      (slotIdx === 2 ? .055 : 0) + 0.121 * travel,
    );
    reloadHand.rotation.z = -0.07 * travel + 0.34 * fall + (slotIdx === 1 ? -0.06 : slotIdx === 2 ? 0.05 : 0);
    if (updateArms) updateArms(reloadHand, game.level.hotel, kick, game.level.dark || 0, game.level.lightning || 0);

    flashSprite.position.set(0, 0.012, index === 1 ? -.67 : index === 2 ? -.21 : -.575);
    flashSprite.visible = kick > 0.19;
    flashSprite.scale.setScalar(kick * (slotIdx === 1 ? 0.92 : slotIdx === 2 ? 0.52 : 0.69));
    flashSprite.material.color.setHex(slotIdx === 1 ? 0xff9a44 : slotIdx === 2 ? 0xffe082 : 0xffb347);
    flashSprite.material.opacity = kick;
    handMat.uniforms.flash.value = kick;

    handMat.uniforms.charge.value = game.ammo / (game.magSize || 36);
    const inspecting = cosmetic && game.displayProp && !game.inHand;
    weaponRig.visible = p.hp > 0 && !inspecting;
    if (cosmetic) {
      cosmetic.position.set(.01, -.079 - .012 * aim, -.074);
      cosmetic.scale.setScalar(.692 * .9);
      cosmetic.material.uniforms.room.value = game.level.hotel ? 1 : 0;
      cosmetic.material.uniforms.pulse.value = kick;
      turntable.visible = !!inspecting;
      if (inspecting) {
        turntable.rotation.set(game.tilt, game.turn, 0, 'XYZ');
        turntable.position.set(0, -0.036, -1.08);
      }
    }
    common.clk.value = clock;
    stageLights.forEach((v) => (v.w = 0));
    stageLights[0].set(p.x, 1.54, p.z, kick * 2 + 0.24);
    const bodies = game.enemies
      .filter((a) => Math.abs(a.z - p.z) < 88)
      .sort((a, b) => Math.hypot(a.x - p.x, a.z - p.z) - Math.hypot(b.x - p.x, b.z - p.z));
    for (let i = 0; i < pool.length; i++) {
      const e = pool[i],
        a = bodies[i];
      e.root.visible = !!a;
      if (!a) continue;
      e.scale = a.type === 'crawl' ? 1 : heightScale(a.type);
      e.id = a.id;
      e.original = game.original;
      e.walker = a.type === 'walker' && (a.id % 3 === 1 || (game.compare && i === 0));
      e.material.uniforms.variant.value = a.id % 17;
      e.x = a.x;
      e.z = a.z;
      e.yaw = PI - a.yaw;
      e.phase = a.phase;
      e.hit = a.hit * 3.6;
      e.down = a.hp ? 0 : 1.9 - a.dead;
      e.swipe = a.swipe || 0;
      e.elite = a.type === 'boss' || a.type === 'brute';
      e.material.uniforms.shirt.value = rgb(special[a.type] || fabrics[a.id % 6]);
      e.skin.material = e.material;
      animate(e, p);
      const specialPose = districtActor?.(e, a, game, i);
      if (a.hp && a.twist && a.hit > 0) e.root.rotation.y += a.twist * a.hit * 2;
      if (a.hp && a.buckle) {
        const bend = Math.sin((Math.PI * a.buckle) / 0.42);
        e.root.scale.y *= 1 - 0.17 * bend;
        e.root.rotation.x += 0.19 * bend;
      }
      if (a.type === 'crawl' && a.hp && !specialPose) {
        e.root.scale.y *= 0.44;
        e.root.rotation.x = 0.26;
      }
      if (e.elite && !specialPose) {
        e.root.scale.x *= 1.35;
        e.root.scale.z *= 1.26;
      }
      if (!a.hp) e.root.position.y -= Math.max(0, 0.6 - a.dead) * 1.2;
    }
  }
  return { show, haloTex, stageLights };
}
