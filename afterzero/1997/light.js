import * as T from '../three.js';

// RGB stores irradiance at floor level. Alpha holds contact occlusion around furniture.

export function bake(level, bounds) {
  const scale = level.route ? 2 : level.id === 2 ? 3 : 5;
  const left = Math.min(...level.floors.map((f) => f.x)) - 12;
  const top = Math.min(...level.floors.map((f) => f.z)) - 6;
  const width = Math.ceil((Math.max(...level.floors.map((f) => f.x + f.w)) - left + 12) * scale);
  const height = Math.ceil((Math.max(...level.floors.map((f) => f.z + f.d)) - top + 6) * scale);
  bounds.set(left, top, width / scale, height / scale);
  const data = new Uint8Array(width * height * 4);
  const ambient = level.id === 5 ? 0.085 : 0.082 + (0.92 - level.night) * 0.74;
  for (let k = 0; k < data.length; k += 4) {
    data[k] = ambient * 100;
    data[k + 1] = ambient * 132;
    data[k + 2] = ambient * 160;
    data[k + 3] = 255;
  }
  function visit(o, w, d, fn) {
    const x = (o.x - left) * scale,
      z = (o.z - top) * scale;
    const hiX = Math.min(width, x + w * scale),
      hiZ = Math.min(height, z + d * scale);
    for (let i = Math.max(0, Math.floor(x - w * scale)); i < hiX; i++) {
      for (let j = Math.max(0, Math.floor(z - d * scale)); j < hiZ; j++) {
        fn((j * width + i) * 4, (i + 0.5 - x) / scale, (j + 0.5 - z) / scale);
      }
    }
  }
  for (const l of level.lights) {
    const radius = l.range * 1.53;
    visit(l, radius, radius, (k, x, z) => {
      const brightness = 113 * Math.max(0, 1 / (1 + (6.8 * (x * x + z * z)) / (l.range * l.range)) - 0.058);
      for (let i = 0; i < 3; i++)
        data[k + i] = Math.min(
          255,
          data[k + i] + Math.round((brightness * ((l.color >> (16 - 8 * i)) & 255)) / 255),
        );
    });
  }
  for (const o of level.solids) {
    if (o.kind === 'gate' || o.kind === 'fragile') continue;
    const radius = Math.min(2.3, o.h * 0.73);
    visit(o, o.w / 2 + radius, o.d / 2 + radius, (k, x, z) => {
      const dx = Math.max(0, Math.abs(x) - o.w / 2),
        dz = Math.max(0, Math.abs(z) - o.d / 2);
      data[k + 3] = Math.min(
        data[k + 3],
        Math.round(255 * (1 - 0.84 * Math.exp((-3 * Math.hypot(dx, dz)) / radius))),
      );
    });
  }
  const map = new T.DataTexture(data, width, height);
  map.minFilter = map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  return map;
}
export function signage(signs) {
  const canvas = document.createElement('canvas');
  canvas.width = 2048;
  canvas.height = 1024;
  const ctx = canvas.getContext('2d');
  signs.forEach(({ text, color }, i) => {
    ctx.save();
    ctx.translate((i % 4) * 512, Math.floor(i / 4) * 128);
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 512, 128);
    ctx.strokeStyle = '#e2d4b9';
    ctx.lineWidth = 3;
    ctx.strokeRect(9, 9, 494, 110);
    ctx.fillStyle = '#ffefd1';
    ctx.font = '72px az, sans-serif';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, 256, 66, 463);
    for (let n = 0; n < 440; n++) {
      ctx.fillStyle = 'rgba(20,10,4,0.21)';
      ctx.fillRect(Math.random() * 510, Math.random() * 128, 2 + Math.random() * 6, Math.random() * 2);
    }
    ctx.restore();
  });
  const t = new T.CanvasTexture(canvas);
  t.anisotropy = 4;
  return t;
}
export const vertex = `
attribute vec3 tone;
attribute float tile;
varying vec3 wp,nor,base;
varying vec2 tc;
varying float id;
void main(){
 vec4 p=modelMatrix*vec4(position,1.);
 wp=p.xyz;nor=normalize(mat3(modelMatrix)*normal);tc=uv;id=tile;base=tone;
 gl_Position=projectionMatrix*viewMatrix*p;
}`;
export const fragment = `
varying vec3 wp,nor,base;
varying vec2 tc;
varying float id;
uniform sampler2D surfaces,boards,lightMap,grit,mirror,fronts,canopy;
uniform vec4 bounds;
uniform float night,power,flash,torch,clock,reflected;
uniform vec2 screen;
uniform vec3 look;
void main(){
 if(cameraPosition.y<0.&&wp.y<.02) discard;
 vec3 n=normalize(nor),view=cameraPosition-wp;
 float dist=max(.04,length(view));
 view/=dist;
 float tag=floor(id+.5);
 vec3 albedo=base;
 vec2 noiseUV=vec2(wp.x+wp.y,wp.z-wp.y*.63);
 vec3 grain=texture2D(grit,noiseUV*.58).rgb;
 float damp=texture2D(grit,noiseUV*.081).r;
 if(tag<=-20.){
  vec4 leaf=texture2D(canopy,tc);
  float matte=min(leaf.r,min(leaf.g,leaf.b));
  if(matte>.79||leaf.a<.4)discard;
  albedo=leaf.rgb*vec3(.69,.81,.76);
 }else if(tag<=-5.){
  float cell=-tag-5.;
  vec2 atlas=vec2(mod(cell,3.),2.-floor(cell/3.));
  albedo=texture2D(fronts,(atlas+tc*.974+.013)/3.).rgb;
 }else if(tag==-4.){
  vec2 ripple=wp.xz*vec2(.037,.51)+vec2(clock*.03,clock*.042);
  float glitter=texture2D(grit,ripple).r;
  float band=pow(max(0.,cos(wp.z*.188+glitter*.67)),16.);
  albedo=vec3(.13,.28,.33)*(1.+glitter)+band*glitter*vec3(.96,.51,.19);
 }else if(tag>=16.){
  float t=tag-16.;
  vec2 atlas=vec2(mod(t,4.),7.-floor(t/4.));
  albedo=texture2D(boards,(atlas+tc*.988+.006)/vec2(4.,8.)).rgb;
 }else if(tag>=0.){
  vec2 atlas=vec2(mod(tag,4.),3.-floor(tag/4.));
  vec2 wrapped=(atlas+fract(tc)*.964+.018)*.25;
  albedo*=textureGrad(surfaces,wrapped,dFdx(tc)*.24,dFdy(tc)*.24).rgb;
 }else albedo*=.86+.25*grain;
 bool floorFace=n.y>.95&&abs(wp.y)<.083;
 vec4 bake=texture2D(lightMap,(wp.xz-bounds.xy)/bounds.zw);
 vec3 light=bake.rgb*1.78*mix(vec3(.29,.22,.23),vec3(1.),power);
 light+=mix(vec3(.12,.148,.178),vec3(.047,.067,.092),night);
 float ao=mix(bake.a,1.,smoothstep(0.,.97,wp.y));
 float side=.81+.17*n.y+.12*n.x;
 light*=side;
 float sky=smoothstep(3.4,7.,wp.y);
 light=mix(light,vec3(.51,.61,.69)*(1.04-.55*night)*side,sky);
 if(tag>=16.)light=max(light,vec3(.82,.78,.72));
 float cone=smoothstep(.838,.987,dot(look,-view));
 float beam=(.43*cone+.59*pow(cone,6.))*(.43+.57*abs(dot(n,view)))/(1.+.012*dist*dist);
 light+=vec3(1.,.915,.71)*beam*torch;
 light+=vec3(1.,.87,.48)*flash*1.6/(1.+.3*dist*dist);
 vec3 c=albedo*light*ao;
 float rim=pow(1.-abs(dot(view,n)),3.);
 if(tag==-4.)c=albedo*(.67-.29*night);
 if(tag==-3.)c+=vec3(.18,.28,.34)*(.21+.84*rim);
 if(tag==-2.)c=base*(.27+power*.9)+vec3(.31,.045,.013)*(1.-power);
 if(floorFace&&reflected>.5){
  vec2 uv=gl_FragCoord.xy/screen;
  vec2 disturbance=(grain.rg-.5)*vec2(.014,.065);
  vec3 reflection=texture2D(mirror,vec2(uv.x,1.-uv.y)+disturbance).rgb;
  float wet=smoothstep(.255,.663,damp+.088*grain.b);
  c=mix(c,reflection,ao*wet*(.067+.51*rim)*(tag==4.?1.:.55));
 }
 vec3 haze=mix(vec3(.352,.435,.451),vec3(.046,.096,.132),night);
 float fog=1.-exp(-(.014+.008*night)*max(0.,dist-6.));
 c=mix(c,haze,fog);
 c*=vec3(1.01,1.02,1.018);
 c=max(vec3(0.),(c-.16)*1.065+.16);
 c+=.016*(grain.g-.48);
 gl_FragColor=vec4(c,1.);
}`;
export function skyMaterial(night, grit) {
  return new T.ShaderMaterial({
    side: T.BackSide,
    depthWrite: false,
    uniforms: { night, grit: { value: grit } },
    vertexShader: `
 varying vec3 ray;
 void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}
 `,
    fragmentShader: `
 uniform float night;
 uniform sampler2D grit;
 varying vec3 ray;
 void main(){
  vec3 d=normalize(ray);
  float warmth=pow(max(0.,dot(d,normalize(vec3(.32,.14,-1.)))),9.);
  float clouds=texture2D(grit,d.xz/(.52+abs(d.y))*.39).g;
  vec3 c=mix(vec3(.58,.673,.676),vec3(.071,.15,.193),smoothstep(.04,.84,d.y));
  c+=vec3(.54,.214,.054)*warmth;
  c=mix(c,vec3(.037,.076,.116)+vec3(.17,.078,.026)*warmth,night);
  gl_FragColor=vec4(c*(.58+.74*clouds),1.);
 }`,
  });
}
