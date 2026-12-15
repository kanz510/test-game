import * as T from '../three.js';

// Project onto ground along the sun direction. The intersection and the two
// halves of the narrow deck have separate atlas strips to preserve thin beams.
const projection = `
vec2 solar(vec3 p){return p.xz-vec2(-.823,.464)*p.y;}
vec2 tileUV(vec2 p,float stripIndex){
 if(stripIndex<.5) return (p-vec2(-71.,-64.))/vec2(142.,166.);
 return (p-vec2(-12.,stripIndex<1.5?85.:275.))/vec2(27.,198.);
}
`;

export function bakeSun(renderer, stage, canopy, compact) {
  const side = compact ? 1536 : 2304;
  const target = new T.WebGLRenderTarget(side, side, {
    format: T.RedFormat,
    minFilter: T.NearestFilter,
    magFilter: T.NearestFilter,
  });
  const mat = new T.ShaderMaterial({
    uniforms: { stripIndex: { value: 0 }, leaves: { value: canopy } },
    side: T.DoubleSide,
    vertexShader:
      projection +
      `
   attribute float tile;
   varying float id,height;
   varying vec2 tc;
   uniform float stripIndex;
   void main(){
    vec3 p=(modelMatrix*vec4(position,1.)).xyz;
    id=tile;height=p.y;tc=uv;
    vec2 coord=tileUV(solar(p),stripIndex);
    gl_Position=vec4(coord*2.-1.,.93-height*.038,1.);
   }`,
    fragmentShader: `
   varying float id,height;
   varying vec2 tc;
   uniform sampler2D leaves;
   void main(){
    if(height<.235)discard;
    if(id< -19.5){
      vec4 l=texture2D(leaves,tc);
      if(min(l.r,min(l.g,l.b))>.56||l.a<.46)discard;
    }
    gl_FragColor=vec4(min(1.,height/26.),0.,0.,1.);
   }`,
  });
  const camera = new T.Camera();
  const original = renderer.getRenderTarget(),
    clear = renderer.getClearColor(new T.Color()),
    auto = renderer.autoClear;
  // The atlas has three disjoint strips. Project each object's world bounds
  // once so a street object is not drawn into both distant river strips.
  const casters = [];
  stage.updateMatrixWorld(true);
  const bounds = new T.Box3();
  stage.traverseVisible((mesh) => {
    if (!mesh.isMesh) return;
    const geo = mesh.geometry;
    if (!geo.boundingBox) geo.computeBoundingBox();
    bounds.copy(geo.boundingBox).applyMatrix4(mesh.matrixWorld);
    const { min, max } = bounds;
    const west = min.x + 0.823 * min.y,
      east = max.x + 0.823 * max.y;
    const from = min.z - 0.464 * max.y,
      to = max.z - 0.464 * min.y;
    const mask =
      max.y < 0.235
        ? 0
        : (east >= -71 && west <= 71 && to >= -64 && from <= 102 ? 1 : 0) |
          (east >= -12 && west <= 15 && to >= 85 && from <= 283 ? 2 : 0) |
          (east >= -12 && west <= 15 && to >= 275 && from <= 473 ? 4 : 0);
    casters.push({ mesh, mask, culled: mesh.frustumCulled });
    mesh.frustumCulled = false;
  });
  stage.overrideMaterial = mat;
  renderer.autoClear = false;
  renderer.setClearColor(0);
  renderer.setRenderTarget(target);
  renderer.clear();
  for (let i = 0; i < 3; i++) {
    for (const { mesh, mask } of casters) mesh.visible = !!(mask & (1 << i));
    mat.uniforms.stripIndex.value = i;
    target.viewport.set(!i ? 0 : (0.75 + (i - 1) * 0.125) * side, 0, (!i ? 0.75 : 0.125) * side, side);
    renderer.setRenderTarget(target);
    renderer.render(stage, camera);
  }
  renderer.setRenderTarget(original);
  renderer.setClearColor(clear);
  renderer.autoClear = auto;
  stage.overrideMaterial = null;
  for (const { mesh, culled } of casters) {
    mesh.frustumCulled = culled;
    mesh.visible = true;
  }
  mat.dispose();
  return target.texture;
}

export const shadows =
  projection +
  `
uniform sampler2D sunlight;
float sunAt(vec3 p,vec3 n){
 vec2 q=solar(p+n*.052);
 float stripIndex=q.y<94.?0.:q.y<279.?1.:2.;
 vec2 uv=tileUV(q,stripIndex);
 if(min(uv.x,uv.y)<0.||max(uv.x,uv.y)>1.)return 1.;
 uv.x=stripIndex<.5?uv.x*.75:.75+.125*(uv.x+(stripIndex-1.));
 vec2 size=vec2(textureSize(sunlight,0));
 vec2 px=uv*size-.5;
 vec2 a=fract(px);
 vec2 st=(floor(px)+.5)/size,dx=1./size;
 float bias=.104+.044*(1.-abs(n.y));
 vec4 samples=vec4(texture2D(sunlight,st).r,texture2D(sunlight,st+vec2(dx.x,0.)).r,
 texture2D(sunlight,st+vec2(0.,dx.y)).r,texture2D(sunlight,st+dx).r);
 vec4 shade=smoothstep(vec4(.0),vec4(.108),samples*26.-p.y-bias);
 return 1.-mix(mix(shade.x,shade.y,a.x),mix(shade.z,shade.w,a.x),a.y);
}
`;
