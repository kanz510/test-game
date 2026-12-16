import * as T from '../three.js';
import { patinaMap } from './patina.js?day=24';
import { pbrGlsl } from './pbr.js?day=29';

// Pooled corrosive acid puddles and lazy Spitter arc projectile globs.
// Shares unit geometries and avoids runtime buffer/mesh churn.
export function createAcidPools(scene) {
  const quad = new T.PlaneGeometry(1, 1).rotateX(-Math.PI / 2);
  const globGeom = new T.SphereGeometry(0.16, 10, 8);
  const pools = [];
  const globs = [];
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
          vec4 swirlA=texture2D(patina,uvCoord*1.85-vec2(time*.045,-time*.032));
          vec4 swirlB=texture2D(patina,uvCoord*2.65+vec2(time*.028,time*.041)+seed);
          float r=length(p)+.24*(noise.r-.5)+.14*(noise.b-.5);
          if(r>.95)discard;
          float core=1.-smoothstep(.30,.73,r);
          float rim=smoothstep(.58,.82,r)*(1.-smoothstep(.82,.95,r));
          float caustic=smoothstep(.46,.82,swirlA.g*.62+swirlB.r*.38);
          float bubble=smoothstep(.60,.86,swirlA.g+.24*sin(time*8.5+r*14.+swirlB.r*6.28));
          vec3 scorch=vec3(.032,.036,.020);
          vec3 acidBase=mix(vec3(.20,.44,.05),vec3(.56,.90,.12),core*(.50+.50*caustic));
          acidBase=mix(acidBase,vec3(.88,.99,.42),bubble*core*.64);
          vec3 col=mix(scorch,acidBase,1.-smoothstep(.56,.86,r));
          vec3 V=normalize(-viewPos);
          vec3 N=normalize(vec3((swirlA.r-.5)*.28,1.,(swirlB.g-.5)*.28));
          float fres=pow(1.-max(0.,V.y),3.);
          float wet=ggxSpec(N,V,normalize(vec3(.25,.9,.32)),.16,.04);
          col+=vec3(.34,.52,.12)*fres*(.42+.45*core)+vec3(.65,.92,.28)*wet*(.28*core+.12*rim);
          float alpha=clamp(life,0.,1.)*(core*.88+rim*.74);
          float fadeOut=life>5.1?.35:1.;
          gl_FragColor=vec4(filmicGrade(col,1.14),alpha*fadeOut);
        }`,
    });
    const mesh = new T.Mesh(quad, mat);
    scene.add(mesh);
    return mesh;
  }

  function makeGlob() {
    const mat = new T.ShaderMaterial({
      transparent: true,
      depthWrite: false,
      uniforms: {
        time: { value: 0 },
        patina: { value: patina },
      },
      vertexShader: `
        varying vec3 vNorm, vView;
        varying vec2 vUv;
        void main(){
          vUv=uv;
          vNorm=normalize(normalMatrix*normal);
          vec4 vp=viewMatrix*modelMatrix*vec4(position,1.);
          vView=-vp.xyz;
          gl_Position=projectionMatrix*vp;
        }`,
      fragmentShader:
        pbrGlsl +
        `
        uniform float time;
        uniform sampler2D patina;
        varying vec3 vNorm, vView;
        varying vec2 vUv;
        void main(){
          vec3 N=normalize(vNorm);
          vec3 V=normalize(vView);
          float fres=pow(1.-max(0.,dot(N,V)),2.2);
          float n=texture2D(patina,vUv*1.6+vec2(time*.18,-time*.12)).g;
          vec3 col=mix(vec3(.32,.72,.08),vec3(.88,.99,.36),clamp(n*.6+fres*.7,0.,1.));
          gl_FragColor=vec4(filmicGrade(col,1.25),0.92);
        }`,
    });
    const mesh = new T.Mesh(globGeom, mat);
    scene.add(mesh);
    return mesh;
  }

  return (game) => {
    const active = game.pools || [];
    const total = Math.max(pools.length, globs.length, active.length);
    for (let i = 0; i < total; i++) {
      const pool = active[i];
      if (!pools[i] && i < Math.max(pools.length, active.length)) pools[i] = makePool();
      const mesh = pools[i];
      if (mesh) {
        mesh.visible = !!pool;
        if (pool) {
          const radius = pool.radius ? pool.radius * 2.02 : 3.85;
          mesh.position.set(pool.x, 0.042, pool.z);
          mesh.scale.setScalar(radius);
          const u = mesh.material.uniforms;
          u.time.value = game.time;
          u.life.value = Math.min(1, pool.life);
          u.seed.value = (Math.abs(pool.x * 1.7 + pool.z * 0.9) % 1) + i * 0.19;
        }
      }

      const maxLife = pool?.maxLife ?? 6;
      const flight = pool?.flight ?? 0.9;
      const landAt = maxLife - flight;
      const airborne =
        !!pool && pool.fromX !== undefined && pool.fromZ !== undefined && pool.life > landAt && flight > 0;
      if (airborne) {
        if (!globs[i]) globs[i] = makeGlob();
        const glob = globs[i];
        const t = Math.max(0, Math.min(1, (maxLife - pool.life) / flight));
        const gx = pool.fromX + (pool.x - pool.fromX) * t;
        const gz = pool.fromZ + (pool.z - pool.fromZ) * t;
        const y0 = pool.fromY ?? 1.45;
        const y1 = 0.06;
        const arc = Math.max(1.2, Math.hypot(pool.x - pool.fromX, pool.z - pool.fromZ) * 0.28);
        const gy = y0 * (1 - t) + y1 * t + 4 * arc * t * (1 - t);
        glob.visible = true;
        glob.position.set(gx, gy, gz);
        glob.rotation.set(game.time * 7, Math.atan2(pool.x - pool.fromX, pool.z - pool.fromZ), 0);
        glob.scale.set(1, 1, 1.35);
        glob.material.uniforms.time.value = game.time;
      } else if (globs[i]) {
        globs[i].visible = false;
      }
    }
  };
}
