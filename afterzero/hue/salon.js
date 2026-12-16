import { lobbyBase, panel } from './signs.js?day=25';
import { decay } from './ruins.js?day=24';
import { weathering } from './patina.js?day=24';
import { pbrGlsl } from './pbr.js?day=29';
import * as T from '../three.js';
import { buildBatch } from '../1997/scenery.js?day=5';
import { streetTree } from './trees.js?day=5';

const ivory = 0xf7e6bf,
  wood = 0x67351f,
  brass = 0xd3a054,
  black = 0x251816,
  green = 0x154239;
const fragment =
  pbrGlsl +
  weathering +
  `
varying vec3 wp,nor,base;
varying float id;
varying vec2 tc;
uniform sampler2D grit,grain,shade,details;
uniform float sway,flash,stormFlash;
uniform float outage;
uniform vec3 torchDir;
void main(){
 vec3 n=normalize(nor),c=base;
 float tag=floor(id+.5);
 vec2 p=wp.xz;
 float outside=1.-smoothstep(-2.,3.,wp.z);
 float cloud=texture2D(grain,p*.094).r;
 float shadeTree=smoothstep(4.,11.,abs(p.x));
 float dapples=texture2D(grit,p*.36).r;
 float sun=outside*(.28+.68*smoothstep(.34,.6,cloud+cos(p.x*.48)*.14));
 sun*=1.-shadeTree*.8;
 float spots=mix(.66,1.,smoothstep(.4,.62,dapples+.12*sin(p.y*3.4)+.07*cos(p.x*5.)));
 float awning=length(vec2(abs(p.x+1.)-7.8,abs(p.y+10.4)-4.6));
 float occlusion=mix(.55,1.,smoothstep(1.9,2.4,awning)+smoothstep(2.35,2.7,wp.y)*(1.-smoothstep(1.9,2.4,awning)));
 occlusion*=mix(1.,spots,shadeTree*outside);
 occlusion*=.65+.35*smoothstep(0.,1.45,min(15.-abs(p.x),p.y+25.));
 if(wp.z>2.)occlusion=1.;
 float glow=1./(1.+.14*dot(p-vec2(0.,25.),p-vec2(0.,25.)));
 vec2 uv=surfaceUV(wp,n);
 vec4 w=wearAt(uv);
 float foot=1.-smoothstep(.0,1.64,wp.y);
 float film=0.;
 float shadeAt=texture2D(shade,(p+vec2(16.,32.))/vec2(32.,66.)).r;
 float gritValue=texture2D(grit,uv*.45).r;
 if(tag>=${lobbyBase}.){
   // The atlas is top-down. Read only the inset portion of each plaque.
   float i=tag-${lobbyBase}.;
   vec2 origin=vec2(512.*(1.+mod(i,3.)),1408.+64.*floor(i/3.));
   vec2 texel=origin+vec2(3.,2.)+vec2(tc.x,1.-tc.y)*vec2(506.,60.);
   c=texture2D(details,vec2(texel.x/2048.,1.-texel.y/1536.)).rgb;
   c*=1.17-.175*smoothstep(.44,.65,w.g);
 }else if(id>19.5 && id<23.5){
   vec2 grid=fract(p*(id>21.5?2.3:1.3));
   vec2 edge=min(grid,1.-grid);
   c*=.76+.24*smoothstep(.0,.023,min(edge.x,edge.y));
   if(id<20.5){
    vec2 a=abs(p-vec2(0.,25.));
    float r=length(a);
    float angle=atan(a.y,a.x+.0001);
    float spoke=cos(16.*angle);
    if(abs(r-3.22)<.09 || abs(r-3.48)<.04 || r<1.85+spoke*.92)c=mix(vec3(.14,.09,.06),vec3(.78,.51,.22),step(.0,sin(16.*angle)));
    if(edge.x+edge.y<.105 && r>3.55)c*=.28;
   }
   if(id>20.5 && id<21.5)c*=.68+.38*texture2D(grain,vec2(uv.x*1.5,uv.y*.16)).r;
   // Tracked mud, cracks and damp joints. Keep some of the lobby mosaic.
   float seam=1.-smoothstep(.005,.038,min(edge.x,edge.y));
   float dirt=erosion(w)+.20*(1.-shadeAt)+.036*seam;
   float tracked=smoothstep(.48,.68,dirt);
   float stain=smoothstep(.415,.70,w.b+.23*w.r-.1);
   float moss=smoothstep(.533,.66,dirt+.034*w.a)*(.3+.7*outside);
   c*=shadeAt*(.874+.21*w.r-.24*stain-.13*seam);
   c=mix(c,vec3(.248,.156,.091)*(.56+.67*w.r),.73*tracked);
   c=mix(c,growth(w),moss*.95);
   c*=1.-.79*w.a;
   film=smoothstep(.38,.625,w.b+.18*(w.r-.5))*(1.-.86*moss)*(1.-w.a)*shadeAt;
   c*=1.-.33*film;
 }else if(tag<0. && tag!=-3.){
   float damp=foot+.48*smoothstep(3.9,4.98,wp.y)*(1.-outside);
   if(base.g>.55 && base.r>.59)c=stucco(c,w,damp,.67+.33*outside);
   else c=soil(c,w,wp.y,1.-outside);
   if(outside>.5&&wp.y<1.44)c=mix(c,growth(w),.67*foot*smoothstep(.41,.625,erosion(w)));

 }
 vec3 light=mix(vec3(.64,.56,.5)+vec3(.35,.25,.15)*glow,vec3(.62,.73,.84),outside);
 light+=max(dot(n,normalize(vec3(-.45,.8,.3))),0.)*(.18+.65*sun);
 light+=.10*n.y;
 light*=mix(vec3(.78,.814,.86),vec3(.646,.705,.74),outside);
 if(n.y<.5 && wp.z>2.){
   float h=1.-smoothstep(.0,.66,abs(wp.y-4.9));
   light*=.92-.26*h+.14*cos(wp.x*1.45+wp.z*1.35);
 }
 if(wp.z>2. && wp.y<.03)light*=.79+.21*smoothstep(0.,1.7,wp.z>18.?10.-abs(p.x):min(abs(p.x-3.),abs(p.x+3.)));
 if(outside>.5 && wp.y>4.9)light*=.74+.24*smoothstep(.0,1.,mod(13.28-wp.y,4.1));
 if(tag==22. && outside>.5)c+=vec3(.09,.13,.16)*cloud;
 c*=occlusion*light*(.87+.23*gritValue)*(.72+.28*smoothstep(0.,.48,wp.y+abs(n.y)));
 vec3 ray=wp-cameraPosition;
 vec3 ref=reflect(normalize(ray),n);
 if(tag==20. || tag==21. || tag==22.){
   float grazing=pow(max(0.,1.-abs(normalize(ray).y)),3.);
   // Reflected warm light pools and broken, cool strips from the window bays.
   vec3 lampDir=normalize(vec3(-p.x,3.9,25.-p.y));
   float bulb=ggxSpec(n,-normalize(ray),lampDir,mix(.48,.12,film),.04);
   c+=vec3(.32,.24,.15)*bulb*(.22+film*1.6);
   c+=vec3(.169,.202,.22)*film*(.31+grazing+.22*outside);
   if(p.y>18. && ref.x<-.02){
     vec3 hit=wp+ref*((-9.76-p.x)/ref.x);
     vec2 uvw=vec2(hit.y-2.5,mod(hit.z-25.+2.225,4.45)-2.225);
     float bars=smoothstep(.07,.23,abs(fract(uvw.y*2.)-.5));
     float reflection=(1.-smoothstep(1.,1.55,abs(uvw.x)))*(1.-smoothstep(.68,1.1,abs(uvw.y)));
     c+=vec3(.114,.18,.198)*reflection*film*(.45+.55*bars);
   }
 }
 if(tag==26.){
   float dust=.43*w.g+.3*w.b+.27*w.r;
   c=mix(vec3(.473,.604,.617),vec3(.091,.124,.121),smoothstep(.37,.658,dust));
   c+=vec3(.3,.32,.29)*w.a;
 }
 if(tag==24.)c=base*1.35;
 if(tag==25.){
   float rim=smoothstep(2.63,3.32,length(p-vec2(0.,-11.)));
   float scum=smoothstep(.46,.612,erosion(w)+.18*rim);
   c=mix(vec3(.043,.109,.094)+gritValue*.065,growth(w)*.7,scum);
   c+=vec3(.12,.154,.153)*(1.-scum)*pow(max(0.,1.-abs(normalize(ray).y)),2.);
 }
 if(wp.z>2. && wp.y<4.9){
   float window=exp(-.36*max(0.,10.-abs(wp.x)))*smoothstep(17.,19.,wp.z);
   c+=vec3(.08,.125,.16)*window*(.65+.35*cos(wp.z*2.1));
   c+=vec3(.22,.30,.40)*stormFlash*window*1.35;
   if(tag==20.||tag==21.) c+=vec3(.18,.145,.085)*glow*pow(1.-abs(normalize(ray).y),3.);
 }
 if(outside>.5 && stormFlash>.001){
   c+=vec3(.22,.30,.40)*stormFlash*.65;
 }
 if(outage>0. && wp.z>0.){
  float dDot=dot(normalize(ray),torchDir);
  float beamCore=smoothstep(.92,.99,dDot);
  float beamSpill=smoothstep(.82,.96,dDot);
  float falloff=1./(1.+.013*dot(ray,ray));
  float power=(beamCore*.85+beamSpill*.42)*falloff;
  c=mix(c,c*vec3(.26,.31,.38)+power*(c*1.15+vec3(.11,.095,.068)),outage);
 }
 gl_FragColor=vec4(filmicGrade(c+vec3(1.,.68,.3)*flash/(1.+dot(ray,ray)),1.14),1.);
}`;
function contact(level) {
  const data = new Uint8Array(256 * 528).fill(255);
  for (const o of level.solids) {
    if (o.kind === 'gate') continue;
    const x = (o.x + 16) * 8,
      z = (o.z + 32) * 8;
    for (let j = Math.max(0, Math.floor(z - o.d * 4 - 10)); j < Math.min(528, z + o.d * 4 + 10); j++)
      for (let i = Math.max(0, Math.floor(x - o.w * 4 - 10)); i < Math.min(256, x + o.w * 4 + 10); i++) {
        const d = Math.hypot(Math.max(0, Math.abs(i - x) - o.w * 4), Math.max(0, Math.abs(j - z) - o.d * 4));
        data[j * 256 + i] = Math.min(data[j * 256 + i], 255 - 150 * Math.exp(-d * 0.35));
      }
  }
  const map = new T.DataTexture(data, 256, 528, T.RedFormat);
  map.minFilter = map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  return map;
}
export function salon(level, street, leaves, software, art) {
  const group = new T.Group();
  const mat = software
    ? street
    : new T.ShaderMaterial({
        uniforms: { ...street.uniforms, shade: { value: contact(level) } },
        vertexShader: street.vertexShader,
        fragmentShader: fragment,
      });
  const put = (id, x, z, angle = 0, y = 0, scale = 1) => art?.place(group, id, x, z, angle, y, scale, true);
  put(28, -2.72, 15.9, 1.57, 0.6);
  put(23, 0, -30.78, Math.PI, 0, 1.45);
  const b = buildBatch(mat, true),
    plants = buildBatch(leaves, true, true);
  const { box, cyl, beam, at } = b;
  if (!software) {
    const { grass, vines, scatter, rand } = decay(b, 771);
    for (const [x, z] of [
      [-3.48, 28],
      [-4.6, 23.53],
      [3.56, 21],
      [1.34, 18.61],
      [-1.88, 14.5],
      [1.54, 7.16],
      [5.51, 5.24],
      [11, 12.85],
      [-2.65, -2.4],
      [3, -19.48],
    ])
      scatter(x, 0.004, z, 2.48, 1.25, 25, true);
    for (let i = 0; i < 22; i++) {
      const a = i * 2.4,
        r = 3.63 + rand() * 0.18;
      grass(r * Math.cos(a), 0, -11 + r * Math.sin(a), 0.23 + 0.47 * rand());
    }
    for (const s of [-1, 1]) {
      for (const x of [2.5, 7.5, 12.5]) {
        grass(s * x, 0.0, -2.015, 0.52);
        vines(s * x, 4.96, -1.787, 0.49, 2.1 * rand() + 0.9, 6);
      }
      for (let j = 0; j < 7; j++) {
        grass(s * (3.17 + 1.627 * j), 0, -24.11, 0.65);
        grass(s * 14.18, 0, -4 - j * 3, 0.72);
      }
      vines(s * 6.57, 5.04, -23.84, 3.44, 3.56, 13);
      vines(s * 13.81, 5.04, -12.7, 3.24, 2.75, 10, Math.PI / 2);
    }
  }
  const crystal = new T.SphereGeometry(0.5, 6, 4);
  const ball = (x, y, z, w, h, d, c) => b.shape(crystal, x, y, z, w, h, d, c);
  const cone = new T.CylinderGeometry(0.05, 0.5, 1, 12);
  const ring = new T.TorusGeometry(0.5, 0.029, 4, 16);
  const circle = (x, y, z, size, c) => b.shape(ring, x, y, z, size, size, size, c, -1, 0, Math.PI / 2);
  function sign(index, x, y, z, w, h, angle = 0) {
    if (!software) panel(b, lobbyBase + index, x, y, z, w, h, angle, false, 0.051, false);
  }
  for (const floor of level.floors) {
    const { x, z, w, d, outdoor, tile } = floor;
    box(
      x + w / 2,
      -0.08,
      z + d / 2,
      w,
      0.16,
      d,
      outdoor ? 0xbc7450 : tile ? 0xa86c47 : 0xede2c9,
      outdoor ? 22 : tile ? 21 : 20,
    );
    if (!outdoor || z === -2) box(x + w / 2, 5.12, z + d / 2, w, 0.24, d, ivory);
  }
  function cabinet(x, z, width) {
    box(x, 0.58, z, width, 1.16, 1.1, wood);
    box(x, 1.15, z, width + 0.22, 0.105, 1.28, black);
    for (const height of [0.1, 1.04]) box(x, height, z, width + 0.05, 0.07, 1.14, brass);
    const count = Math.round(width);
    for (let i = 0; i < count; i++)
      box(x - width / 2 + (width * (i + 0.5)) / count, 0.56, z, width / count - 0.11, 0.74, 1.14, 0x48271c);
  }
  function table(x, z, garden) {
    const frame = garden ? 0xfaf5ec : wood;
    cyl(x, 0.35, z, 0.18, 0.7, 0.18, frame);
    cyl(x, 0.06, z, 0.73, 0.08, 0.73, frame);
    cyl(x, 0.78, z, 1.7, 0.1, 1.7, 0xf5ece0);
    cyl(x, 0.92, z, 0.17, 0.24, 0.17, brass);
    if (garden) {
      cyl(x, 1.63, z, 0.072, 2.85, 0.072, wood);
      b.shape(cone, x, 2.97, z, 4.3, 0.82, 4.3, 0xbe3026);
      cyl(x, 2.53, z, 4.29, 0.13, 4.29, 0x9e2219);
    }
    for (let i = 0; i < 4; i++) {
      at(x, z, (i * Math.PI) / 2);
      for (const s of [-1, 1]) {
        for (const t of [0.91, 1.37]) box(0.215 * s, 0.23, t, 0.04, 0.46, 0.04, frame);
        box(s * 0.21, 0.71, 1.37, 0.04, 0.56, 0.04, frame);
      }
      box(0, 0.46, 1.14, 0.54, 0.09, 0.54, 0x93293c);
      if (garden && !software) b.shape(ring, 0, 0.91, 1.37, 0.46, 0.48, 0.63, frame);
      else box(0, 0.86, 1.37, 0.47, 0.41, 0.06, frame);
      cyl(0, 0.85, 0.57, 0.307, 0.025, 0.307, 0xffffff);
      cyl(0.26, 0.925, 0.52, 0.09, 0.16, 0.09, 0xc4d9d3);
    }
    at();
  }
  for (const o of level.solids) {
    const { kind, x, z, w, d, h } = o;
    if (kind === 'desk' && put(14, x, z, Math.PI, 0, [w / 2.86, 1, 1.3])) continue;
    if (kind === 'vase' && put(21, x, z, 0, 0, 1.83)) continue;
    if (kind === 'dinner' && art?.has(18) && art.has(19)) {
      put(18, x, z);
      for (let j = 0; j < 4; j++) {
        const a = (j * Math.PI) / 2;
        const tipped = j === (x > 9 ? 1 : 3) && z === 11;
        const chair = put(19, x + Math.sin(a) * 1.14, z + Math.cos(a) * 1.14, a + 0.27 * Math.sin(x + z + j));
        if (tipped && chair) {
          chair.rotateZ(Math.PI / 2);
          chair.position.y = 0.235;
        }
      }
      continue;
    }
    const decor = { sofa: 16, coffee: 17, luggage: 20, case: 25, cabinet: 22, box: 32 }[kind];
    if (decor) {
      if (!put(decor, x, z, kind === 'cabinet' ? -Math.PI / 2 : 0)) box(x, h / 2, z, w, h, d, wood);
      continue;
    }
    if (kind === 'wall') {
      box(x, h / 2, z, w, h, d, ivory);
      for (const y of [0.15, 1.04, 4.75])
        box(x, y, z, w + 0.09, y === 0.15 ? 0.3 : 0.1, d + 0.09, y > 4 ? 0xd4b885 : wood);
      box(x, 0.58, z, w + 0.04, 0.88, d + 0.04, 0x915338);
    } else if (kind === 'column') {
      cyl(x, 2.5, z, 0.58, 5, 0.58, ivory);
      for (const y of [0.22, 4.78]) box(x, y, z, 0.84, 0.44, 0.84, ivory);
      for (const y of [0.5, 4.5]) cyl(x, y, z, 0.77, 0.13, 0.77, brass);
    } else if (kind === 'desk') cabinet(x, z, w);
    else if (kind === 'bar') {
      at(x, z, Math.PI / 2);
      cabinet(0, 0, d);
      at();
    } else if (kind === 'dinner' || kind === 'cafe') table(x, z, kind === 'cafe');
    else if (kind === 'screen') {
      box(x, h / 2, z, w, h, d, wood);
      for (let k = -1; k <= 1; k++) box(x + (k * w) / 3, 1.2, z, w / 3 - 0.07, 1.88, d + 0.05, green);
    } else if (kind === 'tree') {
      cyl(x, 0.14, z, 3.15, 0.28, 3.15, 0x668738);
      if (software) plants.leaf(x, z, 10, 1, 0);
      else
        streetTree(
          {
            ...b,
            at(...args) {
              at(...args);
              plants.at(...args);
            },
            crown: plants.shape,
          },
          x,
          z,
          12,
          1,
          () => 0.47 + 0.23 * Math.sin(x * z),
        );
      at();
      plants.at();
    } else if (kind === 'vase' || kind === 'pot') {
      cyl(x, 0.08, z, w, 0.16, w, wood);
      ball(x, 0.61, z, 0.83, 1.15, 0.83, 0xf3efdf);
      cyl(x, 1.17, z, 0.4, 0.4, 0.4, 0xe4eef3);
      for (const y of [0.3, 0.67, 0.98, 1.34])
        cyl(x, y, z, y > 1 ? 0.51 : 0.84, 0.055, y > 1 ? 0.51 : 0.84, 0x244675);
      for (let i = 0; i < 15; i++) {
        const a = i * 2.4,
          tip = [x + 0.68 * Math.cos(a), 1.65 + (i % 4) * 0.18, z + 0.61 * Math.sin(a)];
        beam([x, 1.18, z], tip, 0.023, 0.023, green);
        ball(...tip, 0.17, 0.24, 0.16, i % 3 ? 0xed98a7 : 0xfaf0dc);
      }
    }
  }
  // Stagnant water sits below the dirty rim of the abandoned basin.
  for (const [y, size, h, c] of [
    [0.139, 7, 0.278, 0x233839],

    [0.288, 6.72, 0.054, 0x265241],
    [0.6, 2.4, 0.32, 0x8e8770],
    [1, 0.55, 1, ivory],
    [1.3, 1.65, 0.16, ivory],
    [1.7, 0.22, 0.73, ivory],
  ]) {
    if (y === 0.288) b.shape(new T.CylinderGeometry(0.5, 0.5, 1, 40), 0, y, -11, size, h, size, c, 25);
    else cyl(0, y, -11, size, h, size, c);
  }
  for (let k = 0; k < 40; k++) {
    at(0, -11, (k * Math.PI) / 20);
    box(0, k === 15 ? 0.302 : 0.353, 3.414, 0.544, 0.156, 0.228, 0x465555);
  }
  at();
  // Courtyard balconies, shutters and balustrades on three wings.
  for (const [x, z, a] of [
    [0, -25.28, 0],
    [-15.27, -11, Math.PI / 2],
    [15.27, -11, -Math.PI / 2],
    [0, 2.25, Math.PI],
  ]) {
    at(x, z, a);
    box(0, 9.25, 0, 30, 0.3 + 8.5, 0.4, ivory);
    for (const y of [5, 9.1, 13.2]) {
      box(0, y, 0.56, 30, 0.28, 1.73, 0xeadabb);
      if (y > 12) continue;
      box(0, y + 1.1, 1.37, 30, 0.08, 0.1, green);
      for (let j = -49; j <= 49; j++) box(j * 0.3, y + 0.57, 1.37, 0.04, 1.1, 0.04, green);
      for (let j = -4; j <= 4; j++) {
        box(j * 3.33, y + 1.64, 0.26, 1.67, 2.98, 0.12, 0x273e40);
        for (let s of [-1, 1]) box(j * 3.33 + s * 0.94, y + 1.61, 0.39, 0.29, 3, 0.22, green);
        box(j * 3.33, y + 1.6, 0.38, 0.09, 3, 0.1, ivory);
        box(j * 3.33, y + 2.36, 0.38, 1.7, 0.09, 0.1, ivory);
      }
    }
    if (z !== 2.25)
      for (let j = -3; j <= 3; j++) {
        if (!j && !x) continue;
        box(4 * j, 2.3, 0.53, 2.35, 3.12, 0.08, green);
        for (let k = 0; k < 8; k++) box(4 * j, 1.05 + k * 0.37, 0.59, 2.19, 0.048, 0.1, 0x447069);
      }
  }
  at();
  for (const x of [-6, 6]) {
    for (const z of [20, 25, 30]) {
      box(x, 4.92, z, 7, 0.16, 0.22, 0xb48751);
    }
    for (let j = -1; j <= 1; j++) {
      box(x + j * 2.3, 2.48, 18.22, 1.93, 2.31, 0.13, wood);
      box(x + j * 2.3, 2.48, 18.3, 1.73, 2.12, 0.08, green);
    }
  }
  // Painted shutters, glazed timber frames and brass sconces.
  function windowBay(x, z, angle) {
    at(x, z, angle);
    box(0, 2.54, 0, 2.24, 2.92, 0.12, wood);
    box(0, 2.54, 0.08, 1.96, 2.68, 0.08, 0xacd0cd, 26);
    for (const k of [-1, 0, 1]) {
      box(k * 0.49, 2.54, 0.17, 0.052, 2.7, 0.07, wood);
      box(0, 2.54 + k * 0.67, 0.17, 2.03, 0.053, 0.07, wood);
    }
    box(0, 1.12, 0.12, 2.46, 0.14, 0.39, wood);
    for (const side of [-1, 1]) {
      box(side * 1.32, 2.6, 0.14, 0.46, 2.86, 0.13, green);
      for (let j = 0; j < 10; j++) box(side * 1.32, 1.37 + j * 0.264, 0.23, 0.4, 0.1, 0.06, 0x376452);
    }
    if (z === 25 || z === 4.18 || x === -1.1) {
      box(0, 2.12, 0.252, 2.46, 0.217, 0.053, 0x553925, -1, 0.51);
      box(0, 2.96, 0.311, 2.34, 0.179, 0.062, 0x765338, -1, -0.19);
      box(-0.684, 3.53, 0.256, 0.41, 0.584, 0.026, 0x142120, -3);
    }
    at();
  }
  for (const z of [20.55, 25, 29.45]) windowBay(-9.76, z, Math.PI / 2);
  for (const z of [4.18, 8, 11.82]) windowBay(14.76, z, -Math.PI / 2);
  for (const x of [5.45, 9, 12.55]) windowBay(x, 13.73, Math.PI);
  for (const x of [-1.1, 1.1]) windowBay(x, 31.72, Math.PI);
  for (const z of [4.4, 8.2, 12.4, 16.1]) {
    at(-2.75, z, Math.PI / 2);
    box(0, 2.35, 0, 1.95, 1.48, 0.08, wood);
    box(0, 2.35, 0.05, 1.77, 1.32, 0.06, brass);
    box(0, 2.35, 0.1, 1.68, 1.23, 0.06, 0xc6aa7b);
    for (let j = 0; j < 4; j++) {
      const x = j * 0.38 - 0.58;
      box(x, 2.27, 0.145, 0.34, 0.46, 0.016, 0x77533b);
      for (let s of [-1, 1]) box(x + s * 0.09, 2.54, 0.15, 0.24, 0.035, 0.02, wood, -1, -s * 0.48);
      box(x, 2.23, 0.16, 0.12, 0.28, 0.02, black);
    }
    box(0, 3.4, 0.15, 0.42, 0.11, 0.47, brass);
    ball(0, 3.59, 0.18, 0.29, 0.38, 0.29, 0xffdc8c);
    at();
  }
  for (const x of [-8.1, -6, -3.9]) {
    cyl(x, 3.63, 18.46, 0.64, 0.12, 0.64, brass, 0, Math.PI / 2);
    cyl(x, 3.63, 18.54, 0.55, 0.075, 0.55, ivory, 0, Math.PI / 2);
    box(x, 3.73, 18.59, 0.023, 0.215, 0.021, black);
    box(x + 0.075, 3.65, 18.59, 0.18, 0.026, 0.022, black, -1, x * 0.57);
  }
  for (let k = 0; k < 3; k++) {
    const x = -7.8 + 2.22 * k;
    box(x, 1.44, 22.02, 0.075, 0.6, 0.06, black);
    box(x, 1.68, 22.1, 0.87, 0.48, 0.08, black);
    box(x, 1.68, 22.15, 0.81, 0.41, 0.025, 0x21343b);
    const y = 1.26;
    for (let j = 0; j < 3; j++)
      box(x + 0.68, y + j * 0.035, 22.63, 0.37, 0.033, 0.5, j === 1 ? wood : ivory, -1, 0, 0, 0.2 * j);
  }
  for (let k = 0; k < 4; k++) {
    box(9.64, 1.4 + k * 0.62, 24.6, 0.45, 0.09, 6.6, wood);
    for (let i = 0; i < 12; i++) {
      const z = 21.7 + i * 0.51;
      cyl(9.55, 1.61 + k * 0.62, z, 0.14, 0.34, 0.14, (i + k) % 2 ? green : 0x71381b);
      cyl(9.55, 1.84 + k * 0.62, z, 0.063, 0.15, 0.063, brass);
    }
  }
  for (const z of [25, 11, 5]) {
    const r = z === 25 ? 1.52 : 0.78;
    if (put(15, 0, z, 0, 5 - 1.3 * r, r)) continue;
    cyl(0, 4.55, z, 0.075, 0.9, 0.075, brass);
    for (let i = 0; i < 2; i++) circle(0, 4.1 - i * 0.37, z, r * (1.6 - i * 0.7), brass);
    for (let j = 0; j < 14; j++) {
      at(0, z, (j * Math.PI) / 7);
      box(0, 4.09, r * 0.4, 0.045, 0.045, r * 0.8, brass);
      b.shape(crystal, 0, 4.24, r * 0.8, 0.15, 0.27, 0.15, 0xffdd99, 24);
      for (let k = 0; k < 3; k++) ball(0, 4 - k * 0.22, r * (0.77 - 0.19 * k), 0.087, 0.29, 0.087, 0xffefc3);
    }
    at();
  }
  // Framed timber portals, ceiling above the exit and the latch.
  for (const [x, z, w] of [
    [0, 18, 4],
    [0, 2, 3],
    [9, 2, 3],
    [0, -25, 4],
  ]) {
    for (let s of [-1, 1]) box(x + s * w * 0.5, 1.86, z, 0.18, 3.72, 0.54, wood);
    box(x, 4.35, z, w + 0.15, 1.36, 0.48, ivory);
    box(x, 3.68, z, w + 0.36, 0.16, 0.63, wood);
  }
  box(0, 4, -28, 4, 0.2, 6, wood);
  box(0, 2, -31, 4, 4, 0.1, green);
  sign(0, -6, 2.66, 18.369, 4.52, 0.67, -0.015);
  // Rest the reception plate on the desk. The broad signs are wall mounted.
  box(-5.8, 1.254, 22.65, 1.06, 0.063, 0.19, wood);
  sign(1, -5.8, 1.395, 22.673, 0.974, 0.233, 0.016);
  sign(2, 0, 4.223, 18.271, 3.14, 0.499, 0.011);
  box(0, 3.11, 9, 2.97, 0.55, 0.12, wood);
  for (const s of [-1, 1]) box(s * 1.18, 4.14, 9, 0.04, 1.8, 0.04, brass);
  sign(3, 0, 3.11, 9.085, 2.875, 0.477);
  sign(4, 0, 4.2, -24.741, 2.22, 0.462, -0.016);
  const panels = [-1, 1].map((side) => {
    const door = buildBatch(mat);
    door.box(side, 1.86, -25, 2, 3.72, 0.26, green);
    for (const x of [0.5, 1.5]) door.box(side * x, 1.85, -24.84, 0.91, 3.42, 0.08, 0x24564b);
    door.box(side * 0.24, 1.33, -24.74, 0.49, 0.14, 0.14, brass);
    return door.end();
  });
  group.add(b.end(), plants.end(), ...panels);
  if (software)
    group.traverse((obj) => {
      const tiles = obj.geometry?.attributes.tile?.array;
      if (tiles) for (let i = 0; i < tiles.length; i++) if (tiles[i] >= 20) tiles[i] = -1;
    });
  return {
    group,
    slide(fraction) {
      const shift = 2.1 * (1 - (1 - fraction) ** 3);
      panels[0].position.x = -shift;
      panels[1].position.x = shift;
    },
  };
}
