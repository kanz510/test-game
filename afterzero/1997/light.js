import * as T from '../three.js';

// RGB stores irradiance at floor level. Alpha holds contact occlusion around furniture.
export function bake(level) {
  const size = 384,
    data = new Uint8Array(size * size * 4);
  const color = [0, 0, 0];
  for (let j = 0; j < size; j++)
    for (let i = 0; i < size; i++) {
      const x = (i + 0.5) / 6,
        z = (j + 0.5) / 6,
        k = (j * size + i) * 4;
      const outdoor = level.floors.some(
        (r) => r.outdoor && x >= r.x && z >= r.z && x <= r.x + r.w && z <= r.z + r.d,
      );
      const intensity = outdoor ? [0.55, 0.39, 0.39, 0.36, 0.35, 0.22][level.id] : 0.17;
      color[0] = intensity * 0.74;
      color[1] = intensity;
      color[2] = intensity * 1.16;
      for (const l of level.lights) {
        const d2 = (x - l.x) ** 2 + (z - l.z) ** 2;
        if (d2 > l.range * l.range * 3.6) continue;
        const n = 1 / (1 + (d2 * 6) / (l.range * l.range)) - 0.043;
        color[0] += (n * (l.color >> 16)) / 255;
        color[1] += (n * ((l.color >> 8) & 255)) / 255;
        color[2] += (n * (l.color & 255)) / 255;
      }
      for (let c = 0; c < 3; c++) data[k + c] = Math.min(255, Math.round(color[c] * 133));
      data[k + 3] = 255;
    }
  for (const o of level.solids) {
    if (o.kind === 'gate' || o.kind === 'fragile') continue;
    const radius = Math.min(1.7, o.h * 0.55);
    for (
      let i = Math.max(0, Math.floor((o.x - o.w / 2 - radius) * 6));
      i < (o.x + o.w / 2 + radius) * 6 && i < size;
      i++
    ) {
      for (
        let j = Math.max(0, Math.floor((o.z - o.d / 2 - radius) * 6));
        j < (o.z + o.d / 2 + radius) * 6 && j < size;
        j++
      ) {
        const dx = Math.max(0, Math.abs((i + 0.5) / 6 - o.x) - o.w / 2),
          dz = Math.max(0, Math.abs((j + 0.5) / 6 - o.z) - o.d / 2);
        const k = (j * size + i) * 4 + 3;
        data[k] = Math.min(
          data[k],
          Math.round(255 * (1 - 0.86 * Math.exp((-3.1 * Math.hypot(dx, dz)) / radius))),
        );
      }
    }
  }
  const map = new T.DataTexture(data, size, size);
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
uniform sampler2D surfaces,boards,lightMap,grit,mirror;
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
 if(tag>=16.){
  float t=tag-16.;
  vec2 atlas=vec2(mod(t,4.),7.-floor(t/4.));
  albedo=texture2D(boards,(atlas+tc*.988+.006)/vec2(4.,8.)).rgb;
 }else if(tag>=0.){
  vec2 atlas=vec2(mod(tag,4.),3.-floor(tag/4.));
  vec2 wrapped=(atlas+fract(tc)*.964+.018)*.25;
  albedo*=textureGrad(surfaces,wrapped,dFdx(tc)*.24,dFdy(tc)*.24).rgb;
 }else albedo*=.86+.25*grain;
 bool floorFace=n.y>.95&&abs(wp.y)<.01;
 vec4 bake=texture2D(lightMap,wp.xz/64.);
 vec3 light=bake.rgb*1.86*mix(vec3(.29,.22,.23),vec3(1.),power);
 light+=mix(vec3(.12,.148,.178),vec3(.061,.08,.112),night);
 float ao=mix(bake.a,1.,smoothstep(0.,.97,wp.y));
 float side=.81+.17*n.y+.12*n.x;
 light*=side;
 float sky=smoothstep(3.4,7.,wp.y);
 light=mix(light,vec3(.62,.72,.78)*(.91-.41*night)*side,sky);
 if(tag>=16.)light=max(light,vec3(.93,.9,.84));
 float cone=smoothstep(.838,.987,dot(look,-view));
 float beam=(.61*cone+.47*pow(cone,5.))*(.43+.57*abs(dot(n,view)))/(1.+.019*dist*dist);
 light+=vec3(1.,.915,.71)*beam*torch;
 light+=vec3(1.,.87,.48)*flash*1.6/(1.+.3*dist*dist);
 vec3 c=albedo*light*ao;
 float rim=pow(1.-abs(dot(view,n)),3.);
 if(tag==-3.)c+=vec3(.18,.28,.34)*(.21+.84*rim);
 if(tag==-2.)c=base*(.37+power*.86)+vec3(.31,.045,.013)*(1.-power);
 if(floorFace&&reflected>.5){
  vec2 uv=gl_FragCoord.xy/screen;
  vec2 disturbance=(grain.rg-.5)*vec2(.014,.065);
  vec3 reflection=texture2D(mirror,vec2(uv.x,1.-uv.y)+disturbance).rgb;
  float wet=smoothstep(.255,.663,damp+.088*grain.b);
  c=mix(c,reflection,ao*wet*(.067+.51*rim)*(tag==4.?1.:.55));
 }
 vec3 haze=mix(vec3(.386,.463,.461),vec3(.1,.16,.2),night);
 float fog=1.-exp(-.025*max(0.,dist-5.));
 c=mix(c,haze,fog);
 c*=vec3(1.03,1.024,1.012);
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
  c+=vec3(.615,.288,.042)*warmth;
  c=mix(c,vec3(.064,.11,.157)+.095*warmth,night);
  gl_FragColor=vec4(c*(.58+.74*clouds),1.);
 }`,
  });
}
