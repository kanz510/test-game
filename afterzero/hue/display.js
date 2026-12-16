import * as T from '../three.js';

// Single cosmetic mesh shared by the first-person view and turntable.
export function displayModel({ displayFile: bytes, emblem, displayMap, surfaceMap }) {
  if (!bytes || !displayMap) return null;
  const n = new DataView(bytes).getUint32(0, true);
  const g = new T.BufferGeometry();
  g.setAttribute(
    'position',
    new T.BufferAttribute(
      Float32Array.from(new Int16Array(bytes, 4, 3 * n), (v) => v / 32000),
      3,
    ),
  );
  g.setAttribute('uv', new T.BufferAttribute(new Uint16Array(bytes, 4 + 6 * n, 2 * n), 2, true));
  g.setAttribute('normal', new T.BufferAttribute(new Int8Array(bytes, 4 + 10 * n, 3 * n), 3, true));
  g.setIndex(new T.BufferAttribute(new Uint16Array(bytes, 4 + 13 * n + (n % 2)), 1));
  const material = new T.ShaderMaterial({
    uniforms: {
      insignia: { value: emblem || displayMap },
      marked: { value: emblem ? 1 : 0 },
      paint: { value: displayMap },
      grainMap: { value: surfaceMap || displayMap },
      room: { value: 0 },
      pulse: { value: 0 },
    },
    vertexShader: `
 varying vec3 point,nor,local;
 varying vec2 tex;
 void main(){
  vec4 eye=modelViewMatrix*vec4(position,1.);
  point=eye.xyz;local=position;nor=normalMatrix*normal;tex=uv;
  gl_Position=projectionMatrix*eye;
 }`,
    fragmentShader: `
 uniform sampler2D paint,grainMap,insignia;uniform float marked;
 uniform float room,pulse;
 varying vec3 point,nor,local;
 varying vec2 tex;
 void main(){
  vec3 base=texture2D(paint,tex).rgb;
  if(local.z>.46&&marked>.5){
    vec2 q=vec2(.5+(local.x+.022)/.15,.5+(local.y-.136)/.23);
    base=mix(base,texture2D(insignia,q).rgb,smoothstep(.465,.49,local.z));
  }
  vec3 n=normalize(nor),v=normalize(-point);
  float fabric=1.-smoothstep(-.022,.03,local.y);
  vec2 detail=abs(fract((local.zy+local.x*vec2(.7,.31))*6.)*2.-1.);
  detail.y=detail.y*.46+.02+.5*(1.-fabric);
  float patina=texture2D(grainMap,detail).r-.5;
  base*=1.+patina*(.18+.22*fabric);
  vec3 key=normalize(vec3(-.49,.81,.43));
  float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
  float glint=pow(max(0.,dot(n,normalize(v+key))),38.);
  vec3 reflection=reflect(-v,n);
  vec3 sky=mix(vec3(.06,.048,.036),vec3(.48,.57,.62),smoothstep(-.2,.4,reflection.y));
  float metal=(1.-fabric)*(.8+.25*patina);
  vec3 color=base*(.69+.43*max(0.,dot(n,key))+.12*n.y);
  color+=metal*(glint*.25+sky*(.092+.32*rim));
  color*=mix(vec3(1.),vec3(.88,.78,.68),room);
  color+=vec3(1.,.61,.24)*pulse*.21;
  gl_FragColor=vec4(color,1.);
 }`,
  });
  return new T.Mesh(g, material);
}
