import * as T from '../three.js';

// Leading indices are the lower body. Share the buffers with the portrait and projected silhouette.
export function survivor(scene, { heroFile, heroMap }) {
  if (!heroFile || !heroMap) return null;
  const header = new DataView(heroFile),
    n = header.getUint32(0, true),
    lower = header.getUint32(4, true);
  const g = new T.BufferGeometry();
  g.setAttribute(
    'position',
    new T.BufferAttribute(
      Float32Array.from(new Int16Array(heroFile, 8, n * 3), (v) => v / 16000),
      3,
    ),
  );
  g.setAttribute('uv', new T.BufferAttribute(new Uint16Array(heroFile, 8 + 6 * n, n * 2), 2, true));
  g.setAttribute('normal', new T.BufferAttribute(new Int8Array(heroFile, 8 + 10 * n, n * 3), 3, true));
  g.setIndex(new T.BufferAttribute(new Uint16Array(heroFile, 8 + 13 * n + (n % 2)), 1));
  const outline = new T.BufferGeometry();
  outline.setAttribute('position', g.attributes.position);
  outline.setIndex(g.index);
  const uniforms = {
    cloth: { value: heroMap },
    motion: { value: new T.Vector4() },
    breath: { value: 0 },
    room: { value: 0 },
    firstPerson: { value: 0 },
  };
  const vertexShader = `
 uniform vec4 motion;
 uniform float breath,room,firstPerson;
 varying vec2 tex;
 varying vec3 N;
 void main(){
 vec3 p=position;
 float side=sign(p.x),leg=1.-smoothstep(.64,.96,p.y);
 float phase=motion.x+step(0.,side)*3.14159;
 float stepLength=sin(phase)*leg;
 p.z+=stepLength*motion.y;
 p.x+=stepLength*motion.z;
 p.y+=max(0.,cos(phase))*.118*motion.w*(1.-smoothstep(.09,.64,p.y));
 p.z+=breath*smoothstep(.99,1.46,p.y);
 float arm=smoothstep(.17,.31,abs(p.x))*smoothstep(.77,.81,p.y)*(1.-smoothstep(1.32,1.51,p.y));
 p.x-=side*arm*max(0.,1.45-p.y)*.25;
 #ifndef SHADE
 p.z-=firstPerson*.43*smoothstep(.12,1.0,position.y);
 #endif
 vec4 w=modelMatrix*vec4(p,1.);
 #ifdef SHADE
 w.xz+=vec2(.82,-.464)*p.y*(1.-room*.81);
 w.y=.033;
 #else
 N=mat3(modelMatrix)*normal;
 tex=uv;
 #endif
 gl_Position=projectionMatrix*viewMatrix*w;
 }`;
  const body = new T.Mesh(
    g,
    new T.ShaderMaterial({
      uniforms,
      vertexShader,
      fragmentShader: `
 varying vec2 tex; varying vec3 N;
 uniform sampler2D cloth;uniform float room;
 void main(){
 vec3 n=normalize(N);
 vec3 base=texture2D(cloth,tex).rgb;
 float direct=max(0.,dot(n,vec3(-.599,.728,.338)));
 vec3 light=vec3(.67,.71,.75)+.13*n.y+direct*vec3(.57,.52,.44);
 gl_FragColor=vec4(base*mix(light,vec3(.76,.69,.61)+.12*n.y,room),1.);
 }`,
    }),
  );
  const shadow = new T.Mesh(
    outline,
    new T.ShaderMaterial({
      uniforms,
      vertexShader,
      defines: { SHADE: 1 },
      side: T.DoubleSide,
      transparent: true,
      forceSinglePass: true,
      depthFunc: T.LessDepth,
      fragmentShader: `
 uniform float room;
 void main(){gl_FragColor=vec4(.03,.05,.09,.39-.19*room);}`,
    }),
  );
  shadow.frustumCulled = false;
  scene.add(body, shadow);
  return (game) => {
    const p = game.player,
      show = game.portrait;
    body.visible = !!show || (!game.explore && game.pitch < -0.56);
    shadow.visible = !!show || (!game.explore && game.pitch < -0.05);
    if (!body.visible && !shadow.visible) return;
    const forward = p.vx * Math.sin(p.yaw) - p.vz * Math.cos(p.yaw),
      side = p.vx * Math.cos(p.yaw) + p.vz * Math.sin(p.yaw);
    uniforms.motion.value.set(p.phase, (forward || 0) * 0.066, -(side || 0) * 0.043, p.pace);
    uniforms.firstPerson.value = show ? 0 : 1;
    uniforms.room.value = game.level.hotel ? 1 : 0;
    uniforms.breath.value = 0.008 * Math.sin(game.time * 2.45);
    body.position.set(p.x, 0.009, show ? 82 : p.z);
    body.rotation.y = show ? game.turn : Math.PI - p.yaw;
    body.geometry.setDrawRange(0, show ? g.index.count : lower);
    shadow.position.copy(body.position);
    shadow.rotation.copy(body.rotation);
  };
}
