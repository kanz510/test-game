import * as T from '../three.js';

// Leading indices are the lower body. Share the buffers with the portrait and projected silhouette.
export function survivor(scene, { heroFile, heroMap, portraitMap, packMap }, prop) {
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
    portrait: { value: portraitMap || heroMap },
    pack: { value: packMap || heroMap },
    detail: { value: new T.Vector2(+!!portraitMap, +!!packMap) },
    carry: { value: new T.Vector2() },
    lift: { value: 0 },
    cloth: { value: heroMap },
    motion: { value: new T.Vector4() },
    breath: { value: 0 },
    room: { value: 0 },
    firstPerson: { value: 0 },
  };
  const vertexShader = `
 uniform vec4 motion; uniform vec2 carry;
 uniform float breath,room,firstPerson,lift;
 varying vec2 tex;
 varying vec3 N,rest;
 vec2 around(vec2 point,vec2 pivot,float angle){
  float c=cos(angle),s=sin(angle);
  return pivot+mat2(c,s,-s,c)*(point-pivot);
 }
 void main(){
 vec3 p=position;
 float side=sign(p.x);
 float phase=motion.x+step(0.,side)*3.14159;
 float swing=max(0.,cos(phase));
 float stride=sin(phase);
 // Local pivots in metres. Blend across the thigh seam to keep the two legs joined.
 float leg=1.-smoothstep(.73,.925,p.y);
 float knee=1.-smoothstep(.40,.55,p.y);
 float ankle=1.-smoothstep(.09,.17,p.y);
 float flex=.72*swing*motion.w+1.48*lift;
 float hip=-stride*motion.y*1.16-.52*flex;
 p.yz=around(p.yz,vec2(.105,.01),-(hip+flex)*ankle*.83);
 p.yz=around(p.yz,vec2(.465,.05),flex*knee);
 p.yz=around(p.yz,vec2(.889,.027),hip*leg);
 p.xy=around(p.xy,vec2(side*.11,.89),stride*motion.z*leg);
 p.y+=lift+motion.w*.018*abs(stride);
 p.z+=breath*smoothstep(.99,1.46,position.y);
 float arm=smoothstep(.196,.265,abs(position.x))*smoothstep(.68,.81,position.y)*(1.-smoothstep(1.32,1.49,position.y));
 float elbow=arm*(1.-smoothstep(1.,1.205,position.y));
 p.yz=around(p.yz,vec2(1.138,.02),-elbow*(firstPerson*.95+.25*motion.w));
 p.yz=around(p.yz,vec2(1.425,.025),arm*(.2*motion.w*stride-.15*firstPerson));
 #ifdef SHADE
 // Keep the portrait's neutral pose separate from the carried silhouette.
 if(firstPerson>.5){
   float reach=clamp((1.43-position.y)/.66,0.,1.);
   float bend=smoothstep(.38,.96,reach);
   float mask=smoothstep(.197,.256,abs(position.x))*smoothstep(.59,.72,position.y);
   vec3 held=vec3(side*mix(.235,.065,bend)+.055*bend,
     1.43-.29*sin(reach*3.14159)-.09*reach+lift,
     .04+reach*(side>0.?.32:.64));
   held.x+=position.x-side*(.24+.095*reach);
   held.y+=.58*position.z;
   held.yz=around(held.yz,vec2(1.37+lift,.08),-carry.x*reach);
   held.y+=carry.y*bend;
   p=mix(p,held,mask);
 }
 #endif
 #ifndef SHADE
 p.z-=firstPerson*.43*smoothstep(.12,1.0,position.y);
 #endif
 vec4 w=modelMatrix*vec4(p,1.);
 #ifdef SHADE
 w.xz+=vec2(.82,-.464)*p.y*(1.-room*.81);
 w.y=.033;
 #else
 rest=position;N=mat3(modelMatrix)*normal;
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
 varying vec2 tex; varying vec3 N,rest;
 uniform sampler2D cloth,portrait,pack;uniform vec2 detail;uniform float room;
 void main(){
 vec3 n=normalize(N);
 vec3 base=texture2D(cloth,tex).rgb;
 // Project reference patches in bind space. Feather edges into the generated atlas.
 if(rest.y>1.55 && rest.z>.044){
   vec2 q=vec2(.5+(rest.x+.004)/.258,.48+(rest.y-1.672)/.287);
   float mask=(1.-smoothstep(.302,.403,length((q-vec2(.5,.477))*vec2(1.,.86))))*smoothstep(.052,.09,rest.z);
   base=mix(base,texture2D(portrait,q).rgb,mask*detail.x);
 }else if(rest.z<-.12){
   vec2 q=vec2(.5-rest.x/.363,.5+(rest.y-1.188)/.485);
   vec2 edge=abs(q-.5);
   float mask=(1.-smoothstep(.34,.486,max(edge.x,edge.y)))*smoothstep(.14,.228,-rest.z);
   base=mix(base,texture2D(pack,q).rgb,mask*detail.y);
 }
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
  // Reuse the first-person geometry without its texture or another shadow map.
  const carried = prop && new T.Mesh(prop, new T.ShaderMaterial({
    uniforms, transparent:true, side:T.DoubleSide,forceSinglePass:true,depthFunc:T.LessDepth,
    vertexShader:`
      uniform float room,lift;
      uniform vec2 carry;
      void main(){
        vec3 q=position*vec3(-.72,.63,-.82)+vec3(.065,1.37,.52);
        float c=cos(carry.x),s=sin(carry.x);
        q.yz=mat2(c,-s,s,c)*(q.yz-vec2(1.37,.08))+vec2(1.37+lift+carry.y,.08);
        vec4 w=modelMatrix*vec4(q,1.);
        w.xz+=vec2(.82,-.464)*q.y*(1.-room*.81);
        w.y=.033;
        gl_Position=projectionMatrix*viewMatrix*w;
      }`,
    fragmentShader:shadow.material.fragmentShader
  }));
  if(carried){carried.frustumCulled=false;scene.add(carried);}

  return (game) => {
    const p = game.player,
      show = game.portrait;
    body.visible = !!show || (!game.explore && game.pitch < -0.56);
    shadow.visible = !!show || (!game.explore && game.pitch < -0.05);
    if(carried) carried.visible=shadow.visible && !show;
    if (!body.visible && !shadow.visible) return;
    const forward = p.vx * Math.sin(p.yaw) - p.vz * Math.cos(p.yaw),
      side = p.vx * Math.cos(p.yaw) + p.vz * Math.sin(p.yaw);
    uniforms.lift.value = game.lift || 0;
    uniforms.motion.value.set(p.phase, (forward || 0) * 0.066, -(side || 0) * 0.043, p.pace);
    if (show && game.gait) {
      const fast = game.gait === 2;
      uniforms.motion.value.set(game.time * (fast ? 11 : 7), fast ? 0.38 : 0.22, 0, fast ? 1 : 0.64);
    }
    uniforms.firstPerson.value = show ? 0 : 1;
    uniforms.room.value = game.level.hotel ? 1 : 0;
    uniforms.breath.value = 0.008 * Math.sin(game.time * 2.45);
    body.position.set(p.x, 0.009, show ? 82 : p.z);
    body.rotation.y = show ? game.turn : Math.PI - p.yaw;
    body.geometry.setDrawRange(0, show ? g.index.count : lower);
    uniforms.carry.value.set(Math.max(-.45,Math.min(.42,game.pitch*.45+p.kick)),game.reloadTime>0?-.12:game.aiming?.07:0);
    if(carried){carried.position.copy(body.position);carried.rotation.copy(body.rotation);}
    shadow.position.copy(body.position);
    shadow.rotation.copy(body.rotation);
  };
}
