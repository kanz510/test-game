import * as T from '../three.js';
import { pbrGlsl } from './pbr.js?day=28';

// The artist's articulated poses are baked to two compact independent meshes.
// Both are carried by the existing view-model rig, including its recoil and reload motion.
export function fpsArms(bytes, atlas, normalMap, parent) {
  if (!bytes || !atlas) return null;
  const data = new DataView(bytes);
  let offset = 0;
  const geometries = [];
  for (let i = 0; i < 2; i++) {
    if (offset + 8 > bytes.byteLength) return null;
    const n = data.getUint32(offset, true),
      k = data.getUint32(offset + 4, true);
    offset += 8;
    if (!n || n > 65535 || !k || k % 3 || offset + n * 32 + k * 2 > bytes.byteLength) return null;
    const g = new T.BufferGeometry();
    for (const [name, size] of [
      ['position', 3],
      ['normal', 3],
      ['uv', 2],
    ]) {
      g.setAttribute(name, new T.BufferAttribute(new Float32Array(bytes, offset, n * size), size));
      offset += n * size * 4;
    }
    g.setIndex(new T.BufferAttribute(new Uint16Array(bytes, offset, k), 1));
    offset += k * 2;
    geometries.push(g);
    if (offset % 4 && i === 0) return null;
  }
  if (offset !== bytes.byteLength) return null;
  atlas.flipY = false;
  atlas.needsUpdate = true;
  if (normalMap) {
    normalMap.flipY = false;
    normalMap.needsUpdate = true;
  }
  const material = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms: {
      atlas: { value: atlas },
      normalMap: { value: normalMap || atlas },
      hasNormal: { value: normalMap ? 1 : 0 },
      room: { value: 0 },
      flash: { value: 0 },
      dark: { value: 0 },
      lightning: { value: 0 },
    },
    vertexShader: `
      varying vec3 norm, eye; varying vec2 tex;
      void main() {
        vec4 pos=modelViewMatrix*vec4(position,1.);
        eye=pos.xyz; norm=normalMatrix*normal; tex=uv;
        gl_Position=projectionMatrix*pos;
      }`,
    fragmentShader:
      pbrGlsl +
      `
      uniform sampler2D atlas,normalMap; uniform float flash,room,hasNormal,dark,lightning;
      varying vec3 norm,eye; varying vec2 tex;
      void main() {
        vec3 n=normalize(norm); if(!gl_FrontFacing)n=-n;
        vec3 base=texture2D(atlas,tex).rgb;
        if(hasNormal>.5){
          vec3 p1=dFdx(eye),p2=dFdy(eye);
          vec2 t1=dFdx(tex),t2=dFdy(tex);
          vec3 t=cross(p2,n)*t1.x+cross(n,p1)*t2.x;
          vec3 b=cross(p2,n)*t1.y+cross(n,p1)*t2.y;
          float mag=max(dot(t,t),dot(b,b));
          if(mag>1e-12){
            vec3 detail=texture2D(normalMap,tex).xyz*2.-1.;
            detail.xy*=.42;
            n=normalize(mat3(t*inversesqrt(mag),b*inversesqrt(mag),n)*detail);
          }
        }
        vec3 key=normalize(vec3(-.49,.81,.43));
        float lambert=max(0.,dot(n,key));
        float bounce=.5+.5*n.y;
        vec3 color=base*(.60+.42*lambert+.14*bounce);
        color*=mix(vec3(1.),vec3(.88,.80,.72),room);
        color*=mix(1.,.34,dark);
        color+=base*vec3(.13,.15,.18)*dark;
        color+=base*vec3(.22,.26,.34)*lightning*(1.-room);
        color+=base*vec3(1.,.48,.17)*flash*(.26+.24*dark);
        float lum=dot(base,vec3(.299,.587,.114));
        float rough=mix(.38,.82,smoothstep(.20,.55,lum));
        float spec=ggxSpec(n,normalize(-eye),key,rough,.04);
        vec3 lit=color+spec*vec3(1.,.95,.88)*.45*(1.-.6*dark)*(1.-.35*room);
        gl_FragColor=vec4(filmicGrade(lit,1.12),1.);
      }`,
  });
  const [left, right] = geometries.map((g) => {
    const mesh = new T.Mesh(g, material);
    parent.add(mesh);
    return mesh;
  });
  return (fallback, room, flash, dark = 0, lightning = 0) => {
    left.position.copy(fallback.position);
    left.rotation.copy(fallback.rotation);
    material.uniforms.room.value = room ? 1 : 0;
    material.uniforms.flash.value = flash;
    material.uniforms.dark.value = dark;
    material.uniforms.lightning.value = lightning;
    fallback.visible = false;
  };
}
