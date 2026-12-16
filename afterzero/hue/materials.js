import * as T from '../three.js';
import { patinaMap, weathering } from './patina.js?day=24';
import { shadows } from './sun.js?day=5';
import { makeDetails } from './details.js?day=25';
import { pbrGlsl } from './pbr.js?day=29';

const lighting =
  pbrGlsl +
  `
uniform sampler2D skyMap;
uniform float stormFlash;
const vec3 sun=vec3(-.599,.728,.338);
const vec3 haze=vec3(.789,.855,.892);
vec3 skyColor(vec3 ray){
 float alignment=max(dot(ray,sun),0.);
 vec2 st=vec2(.698+atan(ray.x,ray.z+.00001)*.159155, asin(clamp(ray.y,0.,1.))*.633+.019);
 vec3 clouds=textureLod(skyMap,st,0.).rgb;
 float height=smoothstep(-.05,.56,ray.y);
 float cloud=dot(clouds,vec3(.26,.64,.10));
 vec3 skyCol=mix(vec3(.52,.58,.59),vec3(.16,.21,.25),height)+.23*(cloud-.54);
 skyCol+=vec3(.42,.50,.62)*stormFlash*smoothstep(.18,.86,cloud)*(.45+.55*height);
 return skyCol;
}
vec3 finish(vec3 c,float distanceTo,vec3 ray){
 float air=1.-exp(-max(0.,distanceTo-6.)*.017);
 float l=dot(c,vec3(.26,.64,.10));
 vec3 shade=mix(vec3(l),c,.69)*vec3(.68,.77,.81);
 vec3 fog=mix(vec3(.49,.55,.56),vec3(.66,.74,.82),stormFlash*.55);
 return filmicGrade(mix(shade,fog,air),1.16);
}
`;
const vertex = `
attribute vec3 tone;
attribute float tile;
varying vec3 wp,nor,base;
varying vec2 tc;
varying float id;
void main(){
 wp=(modelMatrix*vec4(position,1.)).xyz;
 nor=normalize(mat3(modelMatrix)*normal);tc=uv;id=tile;base=tone;
 gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
}`;

// Keep alpha discard away from opaque objects so mobile GPUs can reject
// hidden fragments before sampling the road, metal and shadow textures.
const foliage =
  lighting +
  `
uniform sampler2D canopy;
varying vec3 tint;
varying vec2 tc;
varying vec3 wp;
void main(){
 vec4 l=texture2D(canopy,tc);
 float key=min(l.r,min(l.g,l.b));
 if(key>.56||l.a<.46)discard;
 vec3 ray=wp-cameraPosition;
 float d=max(.001,length(ray));
 vec3 leaves=max(vec3(0.),l.rgb-max(.0,key-.27)*.66)*vec3(.773,.847,.725);
 leaves*=mix(.69,1.22,smoothstep(.4,12.,wp.y))*tint;
 leaves=mix(leaves,vec3(dot(leaves,vec3(.22,.56,.22))),.078);
 gl_FragColor=vec4(finish(leaves,d,ray/d),1.);
}`;
const fragment =
  lighting +
  shadows +
  weathering +
  `
varying vec3 wp,nor,base;
varying vec2 tc;
varying float id;
uniform sampler2D grit,road,grain,details,ground,scooter;
uniform float quick,wetPass,puddles,sway;
uniform mat4 wetMatrix;
uniform sampler2D puddleMap;
uniform float flash;
vec3 scooterPaint(){
 vec3 c=texture2D(scooter,tc).rgb;
 return mix(c,vec3(.065,.062,.068)+.22*dot(c,vec3(.3,.59,.11)),smoothstep(.18,.84,base.r));
}
vec3 signColor(float i){
 if(i==20.)return texture2D(details,vec2((3.+tc.x*506.)/2048.,(3.+tc.y*122.)/1536.)).rgb;
 float row=floor(i*.25);
 float h=i<12.?128.:512.;
 float y=i<12.?row*128.:384.+(row-3.)*512.;
 vec2 sz=vec2(512.,h);
 vec2 texel=vec2(mod(i,4.)*512.,y)+vec2(tc.x,1.-tc.y)*(sz-vec2(6.))+3.;
 return texture2D(details,vec2(texel.x/2048.,1.-texel.y/1536.)).rgb;
}
void main(){
 vec3 n=normalize(nor);
 vec3 ray=wp-cameraPosition;
 float dist=max(.01,length(ray));
 ray/=dist;
 float tile=floor(id+.5);
 if(wetPass>.5 && wp.y<.05)discard;

 float lateral=abs(wp.x-clamp(.00175*wp.z-.795,-.71,0.));
 float curb=wp.z>46.&&wp.z<455.?smoothstep(1.87,2.76,lateral):0.;
 vec2 u=surfaceUV(wp,n);
 // Offset the opposing truss faces and the parallel railings independently.
 if(wp.z>45.&&abs(n.x)<.69&&abs(n.y)<.74)u.x+=wp.z*.613;
 float path=1.-smoothstep(.68,1.98,abs(dot(wp.xz-vec2(16.61,-16.305),vec2(.67,.743))));
 path*=1.-smoothstep(4.,7.,length(wp.xz-vec2(16.61,-16.305)));
 bool steel=tile==-2.||tile==3.;
 bool enamel=tile>=17.&&tile<=19.;
 bool plaster=tile==1.||tile==2.||tile==6.;
 vec2 border=min(tc,1.-tc);
 float edge=1.-smoothstep(.004,.061,min(border.x,border.y));
 float foot=1.-smoothstep(.1,1.24,wp.y);
 // Reduced quality avoids normal-map filtering, specular highlights and
 // four-tap shadow filtering. Use the same shortcut on the distant banks.
 if(quick>.5||dist>91.){
   vec3 surface=base;
   if(tile==0.){
    surface=texture2D(road,wp.xz*.222).rgb*vec3(.69,.764,.82);
    surface+=vec3(.078,.098,.124)*pow(max(0.,1.-abs(ray.y)),4.);
   }else if(tile==14.)surface=scooterPaint();else if(tile>=16.)surface=signColor(tile-16.);
   else if(tile==8.)surface*=.6+.37*texture2D(grit,wp.xz*.38).g;
   else if(dist<52.)surface*=.875+.245*texture2D(grit,(wp.xz+wp.y*.79)*.384).r;
   // Keep distinctive damage when the adaptive scaler drops resolution.
   if(dist<65. && wetPass<.5){
     vec4 v=dist<24.?wearAt(u):texture2D(patina,u*.237);
     float rust;
     if(steel){
       surface=corrode(surface,v,wp.y,edge,0.,rust);
       if(tile==3. && dist<12.){
         vec2 bolt=fract(surfaceUV(wp,n)/.122)-.5;
         surface*=.54+.46*smoothstep(.105,.197,length(bolt));
         surface+=.21*(1.-smoothstep(.03,.10,length(bolt+vec2(.021,-.054))));
       }
     }
     else if(tile==0.||tile==4.){
       surface=roadWear(surface,v,curb,tile);
       surface+=vec3(.156,.203,.249)*smoothstep(.486,.613,v.b+.14*(v.r-.5))*(1.-abs(ray.y))*(1.-.75*curb);
     }else if(plaster || (tile==-1.&&base.r>.65)){
       surface=stucco(surface,v,foot*(1.-path),1.-.82*path);
       surface+=max(0.,n.y)*vec3(.126,.155,.183)*smoothstep(.36,.56,v.b);
     }else if(enamel)surface*=1.09-.09*smoothstep(.45,.70,v.g);
     else if(tile>=16.)surface*=.96-.32*smoothstep(.42,.665,v.g)-.38*v.a;
     else if(tile!=-3.&&tile!=8.&&tile!=13.)surface=soil(surface,v,wp.y,0.);
   }
   float ao=1.,sunlit=1.;
   if(dist<82.){
     vec2 q=solar(wp+n*.059);
     float strip=q.y<94.?0.:q.y<279.?1.:2.;
     vec2 uv=tileUV(q,strip);
     if(min(uv.x,uv.y)>0.&&max(uv.x,uv.y)<1.){
       uv.x=strip<.5?uv.x*.75:.75+.125*(uv.x+strip-1.);
       sunlit=step(texture2D(sunlight,uv).r*26.,wp.y+.16);
       if(tile==0.)sunlit=mix(.58,sunlit,.65);
     }
     if(wp.y<1.)ao=mix(texture2D(ground,vec2((wp.x+64.)/128.,(wp.z+56.)/526.)).r,1.,smoothstep(.0,1.,wp.y));
   }
   vec3 light=vec3(.522,.565,.613)+.113*n.y+max(0.,dot(n,sun))*mix(.3,1.,sunlit)*vec3(.42,.41,.392);
   gl_FragColor=vec4(finish(surface*light*ao+vec3(1.,.72,.38)*flash/(1.+dist*dist),dist,ray),1.);
   return;
 }
 float pool=0.; vec2 ripple=vec2(0.);
 vec3 albedo=base;
 float ao=1., spec=.04,gloss=19.,roughSpec=.58,f0=.04;
 { 
   vec4 w=wearAt(u);
   vec3 dust=texture2D(grit,u*.394).rgb;
   float stain=texture2D(grit,u*.102).r;
   if(tile==0. || tile==4.){
     vec2 street=wp.xz;
     vec2 t=street*.222;
     vec3 pixels=texture2D(road,t).rgb;
     float macro=texture2D(road,street.yx*.046).g;
     vec3 bumps=texture2D(grain,t).rgb*2.-1.;
     float wet=.31+.66*smoothstep(.42,.74,stain*.9+dust.b*.206);
     if(tile==0. && puddles>.5 && dist<34.){
       pool=smoothstep(.501,.551,macro*.26+stain*.36+dust.b*.08+w.b*.30)*(1.-smoothstep(18.,34.,dist));
       vec2 cell=street*2.4;
       float phase=fract(sway*1.8+fract(dot(floor(cell),vec2(.719,.317))));
       vec2 local=fract(cell)-.5;
       float ring=length(local)-.42*phase;
       ripple=local*exp(-abs(ring)*36.)*(1.-phase)*.098;
       wet=mix(wet,.96,pool);
     }

     float track=wp.z>45.5?abs(lateral-1.385):4.;
     float ruts=1.-smoothstep(.1,.49,abs(track-.674));
     if(tile==0.){
      albedo=pixels*vec3(.774,.808,.849)*(.435+.85*macro+.223*dust.b-ruts*.085);
      albedo*=1.-wet*.26;
      float traffic=wp.z>21.?lateral:abs(wp.z-.081*wp.x);
      float dirt=pow(clamp(stain+.16*dust.g,0.,1.),2.);
      albedo*=1.-.139*dirt-.088*smoothstep(.61,.86,dust.b+dirt*.38);
      if(wp.z<25.)albedo*=1.-.057*(1.-smoothstep(.18,.62,abs(mod(traffic+.69,1.58)-.82)));
      if(wp.z>46.&&wp.z<455.)ao*=1.-.4*smoothstep(2.38,3.,lateral);
     }else{
      albedo=mix(base*(.69+.296*pixels.r),pixels*.65,smoothstep(.472,.69,dust.g)*.76);
     }
     albedo=roadWear(albedo,w,curb,tile);
     // Thin wet film breaks up the hard pool boundary with reflected sky.
     albedo+=vec3(.06,.085,.106)*pool;
     float rough=clamp(.86*w.a+curb*smoothstep(.33,.61,erosion(w)),0.,1.);
     pool*=1.-.83*rough;
     wet*=1.-.77*rough;
     n=normalize(n+bumps.xzy*vec3(.23,.033,.23)*(1.-wet*.77));
     float fresnel=pow(max(0.,1.-abs(dot(n,-ray))),4.);
     albedo+=vec3(.38,.51,.59)*fresnel*(.07+.41*wet);
     if(tile==0. && quick<.5){
       vec3 echo=reflect(ray,n);
       albedo=mix(albedo,skyColor(echo),wet*(.08+.32*fresnel));
     }
     spec=.123+wet*.7;
     gloss=31.+wet*90.;
     roughSpec=mix(.64,.12,wet);
     f0=mix(.04,.06,wet);
   }else if(plaster){
     float moss=foot;
     if(tile==6.&&n.y>.7){
       vec2 seam=abs(fract(wp.xz*2.42)-.5);
       float joint=max(seam.x,seam.y);
       float width=max(fwidth(joint),.005);
       albedo*=.96+.281*(dust.r-.5)-.32*smoothstep(.48-width,.49+width,joint);
       albedo*=.976+.04*cos(floor(wp.x*2.42)*14.+floor(wp.z*2.42)*2.3);
       moss=.24+.42*smoothstep(.46,.493,joint)+.32*smoothstep(.44,.63,w.b);
     }
     albedo=stucco(albedo,w,moss*(1.-path),1.-.82*path);
     n=normalize(n+(dust-.5)*.18);
     if(n.y>.7){
       float film=smoothstep(.28,.6,.61*w.b+.39*stain)*(1.-.88*w.a);
       float rim=pow(1.-abs(ray.y),3.);
       albedo*=.95-.27*film;
       albedo=mix(albedo,vec3(.52,.61,.675),film*(.18+.53*rim));
       albedo+=vec3(.11,.127,.142)*film;
       spec=.14+.58*film;
       gloss=48.+82.*film;
       roughSpec=mix(.82,.20,film);
       if(puddles>.5&&wp.y<.4&&dist<21.)pool=.78*film;
     }
   }else if(tile==13.){
     vec2 barkUV=vec2(wp.x*.84+wp.z*.62,wp.y*.217);
     vec3 bark=texture2D(grit,barkUV*vec2(4.3,1.)).rgb;
     albedo*=.232+.91*bark.r+.442*dust.g;
     albedo*=.86+.14*smoothstep(.0,3.,wp.y);
     n=normalize(n+(bark-.5)*.56);
     spec=.012;
     roughSpec=.88;f0=.03;
   }else if(tile==10.||tile==12.){
     // Clearcoat and chrome pick up the sky above and a darker tree line below.
     vec3 reflected=reflect(ray,n);
     float rim=pow(max(0.,1.-abs(dot(n,ray))),3.);
     float band=smoothstep(.04,.22,reflected.y+.04*sin(reflected.x*26.+wp.z*.78));
     vec3 sky=mix(vec3(.19,.208,.18),vec3(.692,.809,.886),band);
     float shine=tile==12.?.51+.27*rim:.061+.47*rim;
     albedo=mix(base*(.945+dust.r*.084),sky,shine);
     spec=tile==12.?.85:.635;
     gloss=105.;
     roughSpec=tile==12.?.12:.18;
     f0=tile==12.?.75:.08;
   }else if(tile==14.){
   albedo=scooterPaint();
   float coat=smoothstep(.11,.38,albedo.r-albedo.g);
   float rim=pow(1.-max(0.,dot(-ray,n)),3.);
   albedo+=vec3(.13,.17,.22)*rim*(.35+coat);
   spec=.08+coat*.45;gloss=42.;
   roughSpec=mix(.46,.20,coat);f0=.05;
   }else if(tile==15.){albedo*=.77+.45*texture2D(grit,tc*3.).g;spec=.13;
}else if(tile==11.){
     albedo*=.746+.25*dust.r+.17*max(n.y,0.);
     spec=.082;gloss=14.;
   }else if(tile==7.){
     vec3 reflection=reflect(ray,n);
     float rim=pow(max(0.,1.-abs(dot(n,ray))),3.);
     vec3 reflected=mix(vec3(.117,.173,.158),vec3(.671,.798,.865),smoothstep(-.05,.29,reflection.y));
     float streetLine=.076+.055*sin(reflection.x*16.+wp.x*.36)+.047*cos(reflection.z*13.);
     reflected*=.47+.53*smoothstep(streetLine-.03,streetLine+.04,reflection.y);
     albedo=mix(base,reflected,.26+.56*rim);spec=.511;gloss=81.;roughSpec=.10;f0=.08;
   }else if(tile==8.){
     albedo*=.386+dust.g*.46+stain*.31;spec=.013;roughSpec=.88;f0=.03;
     albedo+=vec3(.083,.026,-.046)*smoothstep(.34,.66,stain+.17*dust.g);
   }else if(tile==9.){
     albedo*=.84+.16*sin(u.x*38.)+.085*stain+.059*sin(u.y*24.);
   }else if(tile>=16.){
     albedo=signColor(tile-16.);
     // Windows rot faster than signs so the street names are still readable.
     if(tile>=28.&&tile<=33.){
       albedo=soil(albedo,w,wp.y,0.);
       albedo*=1.-.57*smoothstep(.49,.734,w.b+.18*w.g);
       albedo+=vec3(.14,.161,.156)*w.a;
     }else if(enamel){
       // Enamel already carries chipped paint. Keep the masonry cracks off it.
       albedo*=1.09-.09*smoothstep(.45,.70,w.g);
     }else albedo*=.924-.218*smoothstep(.45,.714,.66*w.g+.34*w.r)-.32*w.a;
     spec=enamel?.08:.02;
   }else if(steel){
     vec2 cell=fract(surfaceUV(wp,n)/.122)-.5;
     float radius=length(cell);
     float joint=0.;
     if(tile==3.){
       float runoff=(1.-smoothstep(.024,.149,abs(cell.x)))*step(cell.y,0.);
       joint=max(1.-smoothstep(.14,.36,radius),runoff*.83);
     }
     float rust;
     albedo=corrode(base,w,wp.y,edge,joint,rust);
     // A narrow exposed metal lip catches cold sky light around paint chips.
     float lip=1.-smoothstep(.0,.017,min(border.x,border.y));
     float chips=4.*rust*(1.-rust);
     n=normalize(n+(dust-.5)*(.18+.34*rust));
     vec3 echo=reflect(ray,n);
     float glint=.08+.2*smoothstep(-.015,.29,echo.y)+.24*pow(max(0.,1.-abs(dot(ray,n))),3.);
     albedo+=vec3(.179,.204,.228)*(lip*(1.-.77*rust)+.45*chips);
     albedo=mix(albedo,vec3(.63,.705,.764),glint*(1.-rust)*.77);
     if(tile==3.){
       float bolt=1.-smoothstep(.104,.166,radius);
       albedo*=1.-.56*(1.-smoothstep(.126,.223,length(cell+vec2(.0,.042))));
       albedo+=bolt*(.157+cell.y*.85)*(1.-.29*rust);
       albedo+=.21*(1.-smoothstep(.025,.09,length(cell+vec2(.035,-.066))));
     }
     spec=.056+.48*(1.-rust);gloss=63.-41.*rust;
     roughSpec=mix(.26,.84,rust);f0=mix(.55,.06,rust);
   }else if(tile==-3.){
     albedo*=.66+.61*dust.b;spec=.012;roughSpec=.88;f0=.03;
   }else{
     albedo=base.r>.66?stucco(albedo,w,foot,.86):soil(albedo,w,wp.y,0.);
     n=normalize(n+(dust-.5)*.16);
     spec=.106;gloss=36.;roughSpec=.64;
   }
   if(tile==7.||tile==9.||tile==10.||tile==11.||tile==12.||tile==14.){
     albedo=soil(albedo,w,wp.y,0.);
     float clean=1.-smoothstep(.36,.63,erosion(w));
     spec*=.9-.63*(1.-clean);
     roughSpec=mix(.78,roughSpec,clean);
   }
 }
 if(wp.y<1.02){
  vec2 guv=vec2((wp.x+64.)/128.,(wp.z+56.)/526.);
  ao*=mix(texture2D(ground,guv).r,1.,smoothstep(0.,1.,wp.y));
 }
 float diffuse=max(0.,dot(n,sun));
 float irradiance=dist>118.?1.:sunAt(wp,n);
 vec3 ambient=mix(vec3(.301,.337,.373),vec3(.596,.65,.737),.5+.5*n.y);
 vec3 bounce=vec3(.088,.068,.057)*(1.-abs(n.y));
 vec3 direct=vec3(.41,.405,.388)*diffuse*mix(.34,1.,irradiance);
 float ggx=ggxSpec(n,-ray,sun,roughSpec,f0)*irradiance;
 vec3 color=albedo*(ambient+bounce+direct)*ao+ggx*(.45+.95*spec)*vec3(1.,.93,.85);
 if(stormFlash>.001){
   vec3 boltDir=normalize(vec3(-.2,.95,.2));
   float boltSpec=ggxSpec(n,-ray,boltDir,roughSpec,f0);
   color+=albedo*vec3(.34,.42,.54)*stormFlash*(.3+.7*max(0.,n.y))*ao;
   color+=vec3(.55,.68,.84)*boltSpec*stormFlash*(.55+.85*spec);
 }

 if(tile==7.||tile==12.)color+=albedo*.15;
 color+=vec3(1.,.72,.38)*flash/(1.+dist*dist);
 vec3 graded=finish(color,dist,ray);
 if(pool>.01){
   vec4 proj=wetMatrix*vec4(wp.x,0.,wp.z,1.);
   vec2 uv=proj.xy/max(.001,proj.w)*.5+.5+ripple+n.xz*.026;
   vec2 frameEdge=min(uv,1.-uv);
   float fade=smoothstep(.0,.058,min(frameEdge.x,frameEdge.y));
   float weight=pool*fade*(.34+.51*pow(1.-abs(ray.y),3.));
   graded=mix(graded,texture2D(puddleMap,uv).rgb*1.05+vec3(.028,.039,.05),weight);
 }
 gl_FragColor=vec4(graded,1.);
}`;

// Contact occlusion of stationary objects in map coordinates, sampled with the sun pass.
function contactMap(level) {
  const width = 512,
    height = 2048,
    scale = height / 526;
  const bytes = new Uint8Array(width * height).fill(255);
  for (const o of level.solids) {
    const x0 = (64 + o.x) * 4,
      z0 = (o.z + 56) * scale;
    const w = o.w * 2,
      d = o.d * scale * 0.5;
    for (let z = Math.max(0, Math.floor(z0 - d - 6)); z < Math.min(height, z0 + d + 6); z++)
      for (let x = Math.max(0, Math.floor(x0 - w - 6)); x < Math.min(width, x0 + w + 6); x++) {
        const dist = Math.hypot(
          Math.max(0, Math.abs(x + 0.5 - x0) - w),
          Math.max(0, Math.abs(z + 0.5 - z0) - d),
        );
        const at = z * width + x;
        bytes[at] = Math.min(bytes[at], Math.round(255 - 158 * Math.exp(-0.74 * dist)));
      }
  }
  const map = new T.DataTexture(bytes, width, height, T.RedFormat);
  map.minFilter = map.magFilter = T.LinearFilter;
  map.needsUpdate = true;
  return map;
}
export function daylight(assets, level) {
  const uniforms = {};
  for (const key of ['grit', 'grain', 'road', 'canopy', 'skyMap']) uniforms[key] = { value: assets[key] };
  Object.assign(uniforms, {
    wetMatrix:{value:new T.Matrix4()},puddleMap:{value:null},wetPass:{value:0},puddles:{value:0},
    patina: { value: patinaMap() },
    quick: { value: 0 },
    outage: { value: 0 }, torchDir: { value: new T.Vector3() },
    sway: { value: 0 },
    stormFlash: { value: 0 },
    ground: { value: contactMap(level) },
    sunlight: { value: null },
    flash: { value: 0 },
    details: { value: makeDetails() },
    scooter: { value: assets.scooter || assets.grit },
  });
  const mat = new T.ShaderMaterial({ uniforms, vertexShader: vertex, fragmentShader: fragment });
  const sky = new T.Mesh(
    new T.SphereGeometry(750, 22, 12),
    new T.ShaderMaterial({
      side: T.BackSide,
      depthWrite: false,
      uniforms,
      vertexShader: `varying vec3 ray;void main(){ray=position;gl_Position=projectionMatrix*viewMatrix*vec4(cameraPosition+position,1.);}`,
      fragmentShader:
        lighting +
        `
    varying vec3 ray;
    void main(){
      vec3 d=normalize(ray);
      vec3 c=skyColor(d);
      float a=atan(d.x,d.z);
      float h=.048+.018*sin(a*12.)+.013*sin(a*21.)+.004*sin(a*63.)+.0018*cos(a*174.);
      c=mix(c,vec3(.52,.66,.689),1.-smoothstep(h-.002,h+.003,d.y));
      float h2=.03+.008*sin(a*19.)+.009*cos(a*8.)+.003*sin(a*48.);
      c=mix(c,vec3(.405,.552,.563),1.-smoothstep(h2-.002,h2+.002,d.y));
      gl_FragColor=vec4(filmicGrade(c,1.16),1.);
    }`,
    }),
  );
  sky.frustumCulled = false;
  sky.renderOrder = 3;
  const leaves = new T.ShaderMaterial({
    side: T.DoubleSide,
    uniforms,
    vertexShader: `
     uniform float sway;
     attribute vec3 tone;
     varying vec3 tint;
     varying vec2 tc;
     varying vec3 wp;
     void main(){
       tc=uv;
       tint=tone;
       wp=(modelMatrix*vec4(position,1.)).xyz;
       float phase=wp.z*.396+wp.x*.17;
       float amount=smoothstep(2.,12.,wp.y);
       wp.xz+=amount*vec2(-.134*sin(sway*1.61+phase*.45)-.046*cos(3.38*sway+phase),.091*sin(phase+sway*1.9));
       gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);
     }`,
    fragmentShader: foliage,
  });
  return { mat, leaves, sky, uniforms };
}

export function river(assets) {
  const mat = new T.ShaderMaterial({
    uniforms: {
      skyMap: { value: assets.skyMap },
      grit: { value: assets.grit },
      clock: { value: 0 },
      mirror: { value: null },
      useMirror: { value: 0 },
      stormFlash: { value: 0 },
      screen: { value: new T.Vector2() },
    },
    vertexShader: `varying vec3 point;void main(){point=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(point,1.);}`,
    fragmentShader:
      lighting +
      `
   uniform float clock,useMirror;
   uniform sampler2D grit,mirror;
   uniform vec2 screen;
   varying vec3 point;
   void main(){
    vec3 ray=normalize(point-cameraPosition);
    vec2 uv=point.xz;
    vec3 ripples=texture2D(grit,uv*vec2(.052,.282)+vec2(.006,.038)*clock).rgb;
    ripples+=texture2D(grit,uv*vec2(.032,.069)-vec2(.014,.017)*clock).bgr;
    ripples-=1.;
    vec3 n=normalize(vec3(.13*ripples.r,1.,.179*ripples.g));
    vec3 reflected=reflect(ray,n);
    float depth=length(point-cameraPosition);
    vec3 color=vec3(.093,.325,.315)+ripples.b*vec3(.067,.089,.068);
    float f=pow(clamp(1.-abs(dot(n,ray)),0.,1.),4.);
    vec3 rgb=skyColor(reflected)*.785;
    if(useMirror>.5){
      vec2 st=gl_FragCoord.xy/screen;
      rgb=mix(rgb,texture2D(mirror,vec2(st.x,1.-st.y)+ripples.rg*vec2(.021,.067)).rgb,.784);
    }
    color=mix(color,rgb,.239+.516*f);
    color+=vec3(1.,.937,.784)*pow(max(0.,dot(sun,reflected)),187.);
    color+=vec3(.55,.68,.82)*stormFlash*(.25+.75*f);
    color*=.69+.31*smoothstep(-3.,6.,abs(point.x+4.));
    gl_FragColor=vec4(finish(color,depth,ray),1.);
   }`,
  });
  const mesh = new T.Mesh(new T.PlaneGeometry(1300, 407).rotateX(-Math.PI / 2), mat);
  mesh.position.set(0, -4.71, 274);
  return mesh;
}
