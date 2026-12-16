import * as T from '../three.js';

// One periodic, linear data texture for the entire route. R: broken paint,
// G: gravity streaks, B: broad damp patches, A: branching fractures.
// Store the masks separately so light can still move over the surface.
function randomStream(seed) {
  return () => {
    seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
    return seed / 4294967296;
  };
}

let shared;
export function patinaMap() {
  if (shared) return shared;
  const side = 512,
    mask = side - 1;
  const rng = randomStream(24601);
  const pixels = new Uint8ClampedArray(4 * side * side);
  const field = new Float32Array(side * side);
  function octave(nx, ny, amplitude) {
    const values = Float32Array.from({ length: nx * ny }, () => (rng() - 0.5) * amplitude);
    for (let y = 0; y < side; y++) {
      const v = (y * ny) / side,
        row = Math.floor(v),
        t = v - row,
        fy = t * t * (3 - 2 * t);
      const r = row * nx,
        s = ((row + 1) % ny) * nx;
      for (let x = 0; x < side; x++) {
        const u = (x * nx) / side,
          i = Math.floor(u),
          j = (i + 1) % nx,
          a = u - i,
          fx = a * a * (3 - 2 * a);
        const lo = values[r + i] + fx * (values[r + j] - values[r + i]);
        const hi = values[s + i] + fx * (values[s + j] - values[s + i]);
        field[y * side + x] += lo + fy * (hi - lo);
      }
    }
  }
  function channel(index, octaves, noise) {
    field.fill(0);
    for (const layer of octaves) octave(...layer);
    for (let i = 0; i < field.length; i++)
      pixels[4 * i + index] = (index === 2 ? 156 : 128) + 255 * (field[i] + noise * (rng() - 0.5));
  }
  channel(
    0,
    [
      [7, 7, 0.43],
      [16, 16, 0.34],
      [31, 31, 0.27],
      [67, 67, 0.23],
      [129, 129, 0.21],
      [252, 252, 0.17],
    ],
    0.27,
  );
  channel(
    1,
    [
      [18, 3, 0.33],
      [61, 6, 0.5],
      [119, 9, 0.41],
      [237, 16, 0.29],
    ],
    0.08,
  );
  channel(
    2,
    [
      [3, 3, 0.64],
      [6, 6, 0.35],
      [13, 13, 0.22],
      [27, 27, 0.16],
      [52, 52, 0.11],
      [100, 100, 0.06],
    ],
    0.05,
  );

  function fissure(x, y, angle, length, width, branch) {
    let heading = angle;
    for (let i = 0; i < length; i++) {
      if (i % 9 === 0) heading += (rng() - 0.5) * 1.04 + 0.18 * (angle - heading);
      const a = heading + (rng() - 0.5) * 1.38;
      x += Math.cos(a);
      y += Math.sin(a);
      const w = width * (1 - (0.79 * i) / length) * (0.64 + 0.7 * rng());
      const ix = Math.floor(x),
        iy = Math.floor(y);
      for (let by = iy - 2; by <= iy + 2; by++)
        for (let bx = ix - 2; bx <= ix + 2; bx++) {
          const at = 4 * ((by & mask) * side + (bx & mask)) + 3;
          const d = Math.sqrt((x - bx) ** 2 + (y - by) ** 2);
          pixels[at] = Math.max(pixels[at], 255 * (w + 0.49 - d));
        }
      if (branch && i > 10 && rng() < 0.034)
        fissure(x, y, heading + (rng() < 0.5 ? -0.91 : 0.94), 18 + rng() * 63, w * 0.61, false);
    }
  }
  for (let i = 0; i < 9; i++)
    fissure(rng() * side, rng() * side, rng() * 6.28, 76 + rng() * 240, 0.78 + rng() * 1.75, true);
  shared = new T.DataTexture(new Uint8Array(pixels.buffer), side, side);
  shared.wrapS = shared.wrapT = T.RepeatWrapping;
  shared.generateMipmaps = true;
  shared.minFilter = T.LinearMipmapLinearFilter;
  shared.magFilter = T.LinearFilter;
  shared.needsUpdate = true;
  return shared;
}

// Project in metres. Axes stay fixed on inclined beams, skirting and columns.
// The second scale runs across many panels, breaking up identical spans.
export const weathering = `
uniform sampler2D patina;
vec2 surfaceUV(vec3 p, vec3 n){
 if(abs(n.y)>.74) return p.xz;
 return vec2(abs(n.x)>.69 ? p.z+p.x*.21 : p.x-p.z*.21,p.y);
}
vec4 wearAt(vec2 uv){
 vec4 w=texture2D(patina,uv*.237);
 vec4 broad=texture2D(patina,uv*.076+vec2(.12,.34));
 w.b=.58*broad.b+.42*w.b;
 w.g=.70*w.g+.30*broad.g;
 w.a=max(w.a,.79*broad.a*smoothstep(.36,.64,broad.r));
 return w;
}
float erosion(vec4 w){return .51*w.r+.33*w.b+.16*w.g;}
vec3 growth(vec4 w){
 return mix(vec3(.072,.091,.045),vec3(.395,.443,.176),smoothstep(.25,.82,w.r*.65+w.g*.35));
}
vec3 stucco(vec3 c,vec4 w,float damp,float exterior){
 float leak=.29*w.g+.41*w.b+.30*w.r;
 float stain=smoothstep(.44,.73,leak+.14*damp);
 float bare=smoothstep(.602,.667,erosion(w)+.085*damp+.045*w.a);
 float moss=smoothstep(.58,.68,leak+.19*damp)*exterior;
 c*=.81+.24*w.r-.2*damp;
 c=mix(c,c*vec3(.41,.38,.30),stain*.87);
 c=mix(c,vec3(.31,.256,.19)*(.44+.84*w.r),bare*.78);
 c=mix(c,growth(w),moss*.88);
 return c*(1.-w.a*.74);
}
vec3 roadWear(vec3 c,vec4 w,float curb,float mark){
 float grime=smoothstep(.49,.665,erosion(w)+.12*curb);
 float grass=curb*smoothstep(.41,.655,erosion(w)+.09*w.a);
 if(mark>.5)c=mix(c,vec3(.265,.26,.247),smoothstep(.475,.622,erosion(w)));
 c=mix(c,vec3(.205,.15,.095)*(.67+.65*w.r),grime*(.34+.46*curb));
 c=mix(c,growth(w),grass*.94);
 return c*(.85+.22*w.r-.80*w.a);
}
vec3 corrode(vec3 c,vec4 w,float y,float edge,float joint,out float rust){
 float foot=1.-smoothstep(.32,1.52,y);
 float damage=.45*w.r+.31*w.b+.24*w.g+.077*foot+.091*edge+.13*joint;
 rust=smoothstep(.55,.597,damage);
 float oxide=smoothstep(.57,.702,damage);
 vec3 pitted=mix(vec3(.668,.325,.135),vec3(.204,.091,.051),oxide)*(.63+.66*w.r);
 float run=smoothstep(.47,.72,w.g+.09*w.b);
 c*=.84+.24*w.r-.22*run-.17*foot;
 c=mix(c,vec3(.515,.294,.138),.41*smoothstep(.475,.585,damage));
 c=mix(c,pitted,rust);
 float algae=foot*smoothstep(.492,.64,.52*w.b+.32*w.r+.16*(1.-w.g));
 return mix(c,growth(w),.88*algae);
}
vec3 soil(vec3 c,vec4 w,float y,float indoor){
 float low=1.-smoothstep(.015,.67,y);
 float mud=smoothstep(.51,.65,erosion(w)+.12*low-.072*indoor);
 float drips=smoothstep(.46,.7,w.g+.085*w.b);
 c*=.95+.095*w.r-.24*drips-.18*low;
 c=mix(c,vec3(.24,.192,.13)*(.51+.79*w.r),mud*.84);
 return c*(1.-.49*w.a);
}
`;
