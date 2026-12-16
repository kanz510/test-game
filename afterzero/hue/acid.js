import * as T from '../three.js';
import { patinaMap } from './patina.js?day=24';
import { pbrGlsl } from './pbr.js?day=28';

// Pooled corrosive acid puddles for Spitter projectiles/attacks.
// Shares one unit quad geometry and avoids runtime buffer/mesh churn.
export function createAcidPools(scene) {
  const quad = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const pools = [];
  const patina = patinaMap();

  function makePool() {
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        time: { value: 0 },
        life: { value: 1 },
        patina: { value: patina },
        seed: { value: 0 },
      },
      vertexShader: `
        varying vec2 uvCoord;
        varying vec3 worldPos, viewPos;
        void main(){
          uvCoord=uv;
          vec4 wp=modelMatrix*vec4(position,1.);
          worldPos=wp.xyz;
          vec4 vp=viewMatrix*wp;
          viewPos=vp.xyz;
          gl_Position=projectionMatrix*vp;
        }`,
      fragmentShader:
        pbrGlsl +
        `
        uniform sampler2D patina;
        uniform float time,life,seed;
        varying vec2 uvCoord;
        varying vec3 worldPos,viewPos;
        void main(){
          vec2 p=uvCoord*2.-1.;
          vec4 noise=texture2D(patina,uvCoord*.85+vec2(seed*.37,seed*.61));
          vec4 swirl=texture2D(patina,uvCoord*1.9-vec2(time*.04,-time*.03));
          float r=length(p)+.24*(noise.r-.5)+.14*(noise.b-.5);
          if(r>.94)discard;
          float core=1.-smoothstep(.35,.74,r);
          float rim=smoothstep(.60,.82,r)*(1.-smoothstep(.82,.94,r));
          float bubble=smoothstep(.62,.84,swirl.g+.22*sin(time*8.+r*14.+swirl.r*6.28));
          vec3 scorch=vec3(.04,.045,.025);
          vec3 acidCore=mix(vec3(.24,.46,.06),vec3(.62,.92,.14),core*(.55+.45*bubble));
          acidCore=mix(acidCore,vec3(.86,.98,.38),bubble*core*.55);
          vec3 col=mix(scorch,acidCore,1.-smoothstep(.58,.86,r));
          vec3 V=normalize(-viewPos);
          float fres=pow(1.-max(0.,V.y),3.);
          col+=vec3(.32,.46,.12)*fres*(.4+.4*core);
          float alpha=clamp(life,0.,1.)*(core*.84+rim*.68);
          float fadeOut=life>5.1?.45:1.;
          gl_FragColor=vec4(filmicGrade(col,1.12),alpha*fadeOut);
        }`,
    });
    const mesh = new T.Mesh(quad, mat);
    scene.add(mesh);
    return mesh;
  }

  return (game) => {
    const active = game.pools || [];
    for (let i = 0; i < Math.max(pools.length, active.length); i++) {
      const pool = active[i];
      if (!pools[i]) pools[i] = makePool();
      const mesh = pools[i];
      mesh.visible = !!pool;
      if (!pool) continue;
      mesh.position.set(pool.x, 0.042, pool.z);
      mesh.scale.setScalar(3.85);
      const u = mesh.material.uniforms;
      u.time.value = game.time;
      u.life.value = Math.min(1, pool.life);
      u.seed.value = (Math.abs(pool.x * 1.7 + pool.z * 0.9) % 1) + i * 0.19;
    }
  };
}
