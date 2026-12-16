// Heights of the uncovered skulls in the source meshes. The hood and hair
// extend above them. X and Y are scaled to a common face in bind space.
const height = [1.72, 1.74, 1.63, 1.88, 1.62, 1.66];
const front = [0.066, 0.068, 0.099, 0.092, 0.099, 0.057];
export function skinProfile(u, a, game, special) {
  const id = special || 0;
  let tension = 0;
  if (a.hp && id) {
    const m = a.move;
    if (m) tension = Math.min(1, Math.max(0, (1 + m.t / m.delay - .38) * 2.2));
    else if (a.follow?.end > game.time)
      tension = Math.min(1, (a.follow.end - game.time) / .28);
    else tension = a.swipe > 0 ? Math.sin(Math.PI * a.swipe) : .055 * (1 + Math.sin(a.phase || 0));
  }
  u.profile.value.set(
    id ? 1.72 / height[id - 34] : 1,
    front[id - 34] || 0,
    id ? id - 33 : 0,
    tension,
  );
  u.dark.value = game.level.dark || 0;
}

// Stains use the original mesh coordinates, so the fabric stretches with
// the underlying rig. Reuse the street's repeating damage texture.
export const surface = `
varying vec3 bind,viewRay;
uniform sampler2D patina,portraits;
uniform float hasFaces;
uniform vec4 profile;
uniform float dark;
vec3 infectedSurface(vec3 c,vec3 n,float sun,float isSkin) {
  float kind=profile.z;
  vec3 p=bind*profile.x;
  vec2 uv=vec2(p.x+.73*p.z,p.y+.13*p.z)+vec2(.27,.43)*kind;
  vec4 v=texture2D(patina,uv*.784);
  vec4 grain=texture2D(patina,uv*2.76);
  vec4 runoff=texture2D(patina,uv*vec2(1.62,.324));
  float mottling=.44*v.r+.32*grain.r+.24*v.b;
  float fine=grain.r-.5;
  float width=abs(p.x);
  float shoulder=1.-smoothstep(.14,.27,width);

  float front=1.-smoothstep(.0,.046,bind.z+profile.y);
  float y=1.72-p.y;
  float mouth=length(vec2(p.x,y-.187)*vec2(1.,1.13));
  float jaw=1.-smoothstep(.018,.061,mouth+.033*fine+.25*p.x*cos(kind*3.));
  float chest=length(vec2(p.x-.043*cos(kind*4.),y-.327)*vec2(1.,.62));
  float bib=(1.-smoothstep(.053,.209,chest+.09*fine))*smoothstep(.012,.109,-bind.z)*smoothstep(.207,.27,y);
  float cuff=smoothstep(.271,.387,width)*(1.-smoothstep(1.,1.26,p.y));
  float mud=1.-smoothstep(.07,.47,p.y+.26*(mottling-.5));
  float stain=smoothstep(.62,.715,mottling+.12*(runoff.g-.5)+.205*bib+.17*cuff+.225*jaw*front);
  stain*=.33+.67*smoothstep(.123,.218,y);
  float drip=smoothstep(.56,.74,runoff.g+.25*fine)*smoothstep(.24,.28,y)*(1.-smoothstep(.35,.76,y));
  stain=max(stain,drip*(.3+.62*bib));
  float grime=smoothstep(.44,.73,.69*v.b+.31*grain.r+.14*mud);
  float seam=exp(-134.*abs(y-.29))*shoulder;
  c=clamp((c-.34)*1.24+.34,.024,1.);
  c*=1.12+.66*fine+.42*(v.r-.5)-.39*grime-.29*seam;
  c*=1.-.55*mud;
  c=mix(c,vec3(.158,.12,.072)*(.56+.6*v.r),.51*mud*grime);
  vec3 dry=vec3(.25,.035,.019);
  if(kind==1.) {
    // Worn twin shoulder stripes on the runner.
    float tape=1.-smoothstep(.006,.009,abs(abs(width-.169)-.014));
    c=mix(c,vec3(.82,.74,.45),tape*smoothstep(1.31,1.4,p.y)*.78*(1.-grime));
  }else if(kind==2.) c*=vec3(.64,.75,.84);
  else if(kind==3.){
    dry=vec3(.29,.31,.078);
    c*=vec3(.83,.858,.78);
  }else if(kind==4.){
    c*=vec3(.89,.80,.76);
    c=mix(c,vec3(.196,.061,.044),smoothstep(.545,.72,mottling)*smoothstep(.245,.46,width)*.62);
  }else if(kind==5.){
    c*=vec3(.93,.895,.79);
    stain=max(stain,.81*smoothstep(.55,.695,mottling+.28*drip)*smoothstep(.09,.32,y));
  }
  c=mix(c,dry*(.45+1.05*grain.b),stain*.93);
  // One 3x2 sheet. Project onto the undeformed head so looking around
  // and opening the jaw cannot slide the texture across the skin.
  // Soften the pale limbs and roughen the fabric with directional folds.
  if(isSkin>.5){
    float limb=smoothstep(.22,.35,y);
    c*=mix(vec3(1.),vec3(.79,.77,.75)*(.97+.35*fine),limb);
    float bruise=smoothstep(.52,.74,mottling+.14*cuff);
    c=mix(c,c*vec3(.61,.42,.45),bruise*limb);
  }else if(y>.29){
    float coord=(p.y+.29*width+.15*bind.z+.052*v.r)*139.;
    float folds=sin(coord)+.49*sin(coord*1.89+grain.r);
    float fade=1.-smoothstep(.6,2.1,fwidth(coord));
    float tension=smoothstep(.075,.20,width)+.68*smoothstep(.61,.85,y);
    c*=1.+.098*folds*fade*min(tension,1.)-.16*grime;
  }
  float neck=smoothstep(.235,.283,y)*(1.-smoothstep(.286,.351,y))*shoulder;
  c*=1.-neck*.33;
  if(isSkin>.5 && y<.26 && front>.01 && hasFaces>.5){
    bool scream=kind==5.;
    float span=kind==4.?.192:kind==6.?.136:.154;
    float x=p.x/span;
    float u=x+.008*sign(x)*smoothstep(.2,.45,abs(x))+.51;
    float eyeY=scream?.214:kind==3.?.30:.263;
    float vFace=eyeY+(y-.111)*(scream?4.88:5.95);
    // Close the scream between calls while keeping the teeth attached to the lips.
    if(scream){
      float gap=vFace-.68;
      float aperture=mix(.26,1.,profile.w);
      float offset=.074*(1.-aperture);
      vFace+=clamp(gap/aperture,-.1,.1)*(1.-aperture)+offset;
    }
    vec2 f=vec2(u,vFace);
    vec2 cell=vec2(mod(kind-1.,3.),floor((kind-1.)/3.));
    vec3 portrait=texture2D(portraits,(cell+clamp(f,.016,.984))/vec2(3.,2.)).rgb;
    float luma=dot(portrait,vec3(.299,.587,.114));
    portrait=mix(vec3(luma),portrait, .61+smoothstep(.07,.21,portrait.r-portrait.g)*.55);
    portrait=clamp((portrait-.31)*1.48+.394,.016,.92)*vec3(.96,1.04,1.);
    if(kind==3.)portrait*=vec3(.96,1.,.89);
    float blend=(1.-smoothstep(.32,.472,abs(x)))*smoothstep(.0,.087,vFace)
      *(1.-smoothstep(.915,1.04,vFace))*smoothstep(.16,.84,front);
    c=mix(c,portrait,blend);
  }
  // Blend short flyaway strands over the stepped mesh hairline.
  if(y<.168 && width<.115){
    float side=smoothstep(.038,.075,width);
    float fringe=.068+.006*sin(87.*p.x+kind*2.)+.049*side;
    if(kind==4. || kind==6.) fringe-=.014;
    float lock=p.x+.28*p.z+.22*y+.004*sin(76.*y+kind);
    vec3 hairNoise=texture2D(patina,vec2(lock*8.,y*1.75)).rgb;
    float strands=.56*hairNoise.r+.44*hairNoise.g;
    float edge=fringe+.042*(strands-.5)+.018*fine;
    float tuft=(1.-smoothstep(edge-.009,edge+.008,y))*front;
    float hair=max(tuft,(1.-isSkin)*(1.-smoothstep(.115,.155,y)));
    float grey=kind==6.?.19:kind==2.?.13:.045;
    vec3 fiber=vec3(.104,.083,.072)*(.46+strands)+vec3(grey)*smoothstep(.42,.69,strands);
    c=mix(c,fiber,hair*.89);
  }
  vec3 eyeDir=normalize(-viewRay)*mat3(viewMatrix);
  float rim=pow(1.-clamp(dot(eyeDir,n),0.,1.),3.);
  float wet=pow(max(0.,dot(normalize(eyeDir+vec3(-.54,.86,.22)),n)),24.);
  c*=.94+.11*n.y+.14*sun;
  c+=vec3(.19,.203,.194)*(wet*(.06+.29*isSkin+.42*stain)+rim*.18);
  return c;
}`;
