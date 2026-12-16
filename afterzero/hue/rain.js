import * as T from '../three.js';
// One depth-tested draw. Stable world cells wrap around the moving camera.
export function shower(scene) {
  const geo = new T.BufferGeometry(),
    points = new Float32Array(1800 * 6);
  for (let i = 0; i < points.length; i += 6) {
    points[i] = Math.random() * 20;
    points[i + 1] = Math.random() * 8;
    points[i + 2] = Math.random() * 20;
    points[i + 3] = points[i] + 0.032;
    points[i + 4] = points[i + 1] + 0.24;
    points[i + 5] = points[i + 2];
  }
  geo.setAttribute('position', new T.BufferAttribute(points, 3));
  const mat = new T.ShaderMaterial({
    transparent: true,
    depthWrite: false,
    uniforms: { time: { value: 0 }, garden: { value: 0 }, stormFlash: { value: 0 } },
    vertexShader: `uniform float time,garden; varying float alpha;
  void main(){
    vec3 v=position; float tip=mod(float(gl_VertexID),2.); v.y-=tip*.24; v.x-=tip*.032;
    v.xz=mod(v.xz-cameraPosition.xz+vec2(10.-2.4*time,10.),20.)-10.;
    v.y=mod(v.y-13.*time,8.)-.15; v.xy+=tip*vec2(.032,.24);
    alpha=.33*(1.-smoothstep(3.,10.,length(v.xz)))*smoothstep(0.,.45,v.y)*(1.-smoothstep(6.,7.8,v.y));
    if(garden>.5 && v.z+cameraPosition.z>-2.)alpha=0.;
    gl_Position=projectionMatrix*viewMatrix*vec4(v+vec3(cameraPosition.x,0.,cameraPosition.z),1.);
  }`,
    fragmentShader: `uniform float stormFlash;varying float alpha;void main(){vec3 col=mix(vec3(.74,.85,.94),vec3(.98,1.,1.),stormFlash*.75);gl_FragColor=vec4(col,alpha*(1.+stormFlash*.9));}`,
  });
  const streaks = new T.LineSegments(geo, mat);
  streaks.frustumCulled = false;
  scene.add(streaks);
  return (g, q) => {
    streaks.visible = !!g.level.rain && !g.explore;
    geo.setDrawRange(0, 2 * Math.floor([540, 1100, 1800][q] * g.level.rain));
    mat.uniforms.time.value = g.time;
    mat.uniforms.garden.value = g.level.hotel ? 1 : 0;
    mat.uniforms.stormFlash.value = g.level.lightning || 0;
  };
}
