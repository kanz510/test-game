// Heights of the uncovered skulls in the source meshes. The hood and hair
// extend above them. X and Y are scaled to a common face in bind space.
const height = [1.72, 1.74, 1.63, 1.88, 1.62, 1.66];
const front = [0.066, 0.068, 0.099, 0.092, 0.099, 0.057];
export function skinProfile(u, a, game, special) {
  const id = special || 0;
  u.profile.value.set(
    id ? 1.72 / height[id - 34] : 1,
    front[id - 34] || 0,
    id ? id - 33 : 0,
    a.hp && (a.move || a.swipe > 0.2 || a.follow?.end > game.time) ? 1 : 0,
  );
  u.dark.value = game.level.dark || 0;
}

// Stains use the original mesh coordinates, so the fabric stretches with
// the underlying rig. Reuse the street's repeating damage texture.
export const surface = `
varying vec3 bind,viewRay;
uniform sampler2D patina;
uniform vec4 profile;
uniform float dark;
vec3 infectedSurface(vec3 c,vec3 n,float sun) {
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
  float face=1.-smoothstep(.064,.096,width);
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
  // Dark orbital cavities, cloudy eyes and a broken lip line.
  if(y<.32 && front*face>.01){
    vec2 q=vec2(width-(kind==4.?.035:.032),y-.113+.042*width);
    float socket=length(q*vec2(1.,1.23));
    float hollow=1.-smoothstep(.012,.038,socket+.009*fine);
    float tear=1.-smoothstep(.0,.009,abs(q.x+.005*v.r));
    tear*=smoothstep(.0,.015,q.y)*(1.-smoothstep(.019,.076,q.y));
    float cut=1.-smoothstep(.0,.006,abs(p.x+.06*cos(kind*3.14)-.145*(y-.145)+.014*fine));
    vec3 skin=c*vec3(1.15,1.22,1.17)*(.87+.53*grain.r);
    skin=mix(skin,vec3(.139,.029,.026),max(tear,cut)*.81);
    skin=mix(skin,vec3(.032,.016,.02),hollow*.97);
    float eye=1.-smoothstep(.006,.012,length(q*vec2(.87,1.94)));
    float pupil=1.-smoothstep(.002,.005,length(q+vec2(.001,-.001)));
    float cloudy=.56+.39*smoothstep(-.002,.004,p.x*cos(kind*3.14));
    vec3 iris=kind==3.?vec3(.827,.94,.318):vec3(.86,.817,.65);
    skin=mix(skin,iris*(.94+.34*profile.w)*(cloudy-pupil*.32),eye);
    float nostril=1.-smoothstep(.002,.007,length((vec2(width,y)-vec2(.009,.155))*vec2(1.,1.47)));
    skin*=1.-nostril*.78;
    float open=kind==5. ? .21+.79*profile.w : profile.w*.58;
    float lip=length(vec2(p.x,(y-.187+.003*cos(kind*2.)+width*.074)*mix(1.99,.94,open)));
    lip+=.07*p.x*sin(kind*4.);
    skin=mix(skin,dry*(.48+.48*v.r),(1.-smoothstep(.021,.046,lip+.022*fine))*.8);
    float teeth=smoothstep(.06,.18,abs(fract((p.x+.001)*115.)-.5));
    float gap=abs(y-.185+.003*fine+.083*width)-.009*open;
    vec3 bite=mix(vec3(.019,.007,.006),vec3(.64,.56,.4)*teeth*(.73+.21*grain.r),1.-smoothstep(.001,.005,abs(gap-.005)));
    skin=mix(skin,bite,1.-smoothstep(.018,.026,lip+.008*fine));
    c=mix(c,skin,front*face*smoothstep(.052,.083,y)*(1.-smoothstep(.228,.266,y)));
  }
  vec3 eyeDir=normalize(-viewRay)*mat3(viewMatrix);
  float rim=pow(1.-clamp(dot(eyeDir,n),0.,1.),3.);
  float wet=pow(max(0.,dot(normalize(eyeDir+vec3(-.54,.86,.22)),n)),24.);
  c*=.89+.22*n.y+.22*sun;
  c+=vec3(.19,.203,.194)*(wet*(.42+.56*stain)+rim*.39);
  return c;
}`;
