import * as T from './three.js';
// Afterzero: touch aim, target lighting and dynamic iPhone rendering.
const BUILD_VERSION='2026.12.14.4';
function parseBuild(s){
 if(typeof s!=='string'||!/^\d{4}\.\d{1,2}\.\d{1,2}\.\d{1,5}$/.test(s))return null;
 const v=s.split('.').map(Number);
 return v[0]>=2020&&v[1]>=1&&v[1]<=12&&v[2]>=1&&v[2]<=31&&v[3]>=1?v:null;
}
function compareBuild(a,b){
 const x=parseBuild(a),y=parseBuild(b);
 if(!x||!y)return null;
 for(let i=0;i<4;i++)if(x[i]!==y[i])return Math.sign(x[i]-y[i]);
 return 0;
}
function updateHref(current,version,stamp){
 const next=new URL(current);next.searchParams.set('v',version);
 next.searchParams.set('fresh',String(stamp));return next.href;
}
const SHOW_FPS=new URLSearchParams(location.search).get('fps')==='1';
const DPR_CAP=[1.33,2.2,3], PIXEL_CAP=[820000,1820000,2950000];
const PERF_SCALES=[1,1,.90,.80,.70], MIRROR_SCALE=[1,.90,.78,.66,.56];
function nextTier(tier,fps,goodWindows){
 if(fps<34)return [Math.min(PERF_SCALES.length-1,tier+2),0];
 if(fps<49)return [Math.min(PERF_SCALES.length-1,tier+1),0];
 if(fps>=57&&tier>0){if(goodWindows>=2)return [tier-1,0];return [tier,goodWindows+1]}
 return [tier,0];
}
const $=id=>document.getElementById(id),V=T.Vector3,M=T.Matrix4,PI=Math.PI,TAU=PI*2,{sin,cos,abs,max,min,atan2,sqrt,hypot,floor,pow,exp}=Math;
const sat=x=>max(0,min(1,x)),mix=(a,b,k)=>a+(b-a)*k,smooth=(a,b,x)=>{let t=sat((x-a)/(b-a));return t*t*(3-2*t)};
let seed=3457913;
function ran(a=0,b=1){seed=(Math.imul(seed,1664525)+1013904223)>>>0;return mix(a,b,seed/4294967296)}
function pick(ar){return ar[floor(ran(0,ar.length))]}
function rgb(c){return [(c>>16&255)/255,(c>>8&255)/255,(c&255)/255]}
function pref(k,d){try{return Number(localStorage.getItem('az07'+k)??d)}catch{return d}}
function save(k,d){try{localStorage.setItem('az07'+k,d)}catch{}}
let level=pref('q',1),sensitivity=pref('s',1),soundOn=pref('a',1),record=pref('r',0);
const uniforms=(obj)=>Object.fromEntries(Object.entries(obj).map(([k,v])=>[k,{value:v}]));
const renderer=new T.WebGLRenderer({canvas:$('game'),alpha:false,antialias:false,stencil:false,powerPreference:'high-performance'}),scene=new T.Scene(),cam=new T.PerspectiveCamera(65,2,.045,340),mirror=new T.PerspectiveCamera(),hands=new T.Scene(),eye=new T.PerspectiveCamera(63,2,.018,3);
renderer.autoClear=false;renderer.setClearColor(0x192634);
const load=new T.TextureLoader();
const get=async url=>{const f=await fetch(url);if(!f.ok)throw Error(url);return f.arrayBuffer()};
async function start(){
$('progress').style.width='28%';
const [grit,volume,file]=await Promise.all([load.loadAsync('./grit.jpg'),load.loadAsync('./volume.jpg'),get('./mesh.bin'),document.fonts.load('20px az')]);
$('progress').style.width='61%';
grit.wrapS=grit.wrapT=T.RepeatWrapping;
const models={};
for(let at=0;at<file.byteLength;){
 const name=new TextDecoder().decode(new Uint8Array(file,at,16)).replace(/\0/g,'');
 const [n,k]=new Uint32Array(file,at+16,2);at+=24;
 const p=new Int16Array(file,at,4*n);at+=n*8;
 const ix=new Uint16Array(file,at,k);at+=k*2;
 models[name]={p,ix,n};
}
function canvasTexture(w,h,draw){
 const c=document.createElement('canvas');c.width=w;c.height=h;draw(c.getContext('2d'),w,h);
 const t=new T.CanvasTexture(c);t.wrapS=t.wrapT=T.RepeatWrapping;t.anisotropy=4;return t;
}
const atlas=canvasTexture(2048,2048,(ctx,w,h)=>{
 let signs=['KAIROS','ĐIỆN ẢNH','NEO  07','PHỞ ĐÊM','SYNAPSE','NOVA  •  9','HOTEL','TÂN SÀI GÒN','HYPER','MỞ 24H','QUẬN  07','CÁCH LY','AURORA','METRO','LUMEN','LỐI RA  →'];
 for(let i=0;i<32;i++){
  ctx.save();ctx.translate(i%4*512,floor(i/4)*256);
  ctx.fillStyle='#030711';ctx.fillRect(0,0,512,256);
  if(i<16){
   ctx.fillStyle='#0c1421';ctx.fillRect(4,6,504,244);
   for(let j=0;j<100;j++){ctx.fillStyle='rgba(240,250,255,'+ran(0,.08)+')';ctx.fillRect(ran(4,446),ran(6,250),ran(5,60),ran(1,4))}
   ctx.strokeStyle='#8da1aa';ctx.lineWidth=3;ctx.strokeRect(10,10,492,236);ctx.fillStyle='#f8fffd';
   if(i%3===0){ctx.fillRect(26,30,458,194);ctx.fillStyle='#101016'}
   ctx.textAlign='center';ctx.textBaseline='middle';ctx.font='128px az';ctx.fillText(signs[i],256,129,430);
   ctx.font='bold 15px monospace';ctx.fillText(i%2?'S   E   C   T   O   R      /      0   7':'T Â N   S À I   G Ò N    •    2 0 9 1',256,207,450);
   for(let j=0;j<3;j++)ctx.fillRect(195+j*43,48,36,5);
   ctx.fillStyle='#03091539';for(let j=0;j<64;j++)ctx.fillRect(0,j*4,512,1);
  }else{
   ctx.fillStyle='#11202c';ctx.fillRect(0,0,512,256);
   for(let j=0;j<32;j++)for(let k=0;k<8;k++){
    const x=j*16,y=k*32;let c=ran()<(i%3===0?.35:.17)?ran(.32,1):ran(.025,.105);
    ctx.fillStyle='rgb('+floor(c*225)+','+floor(c*248)+','+floor(c*255)+')';ctx.fillRect(x,y,14,23);
    ctx.fillStyle='#121b2c85';ctx.fillRect(x,y+ran(3,17),14,6);ctx.fillRect(x+7,y,1,25);
    if(ran()<.34)ctx.fillRect(x+ran(0,8),y,6,23)
   }
  }
  ctx.restore()
 }
});
let clock=0,state='home',gameTime=0,lastTime=0,frameNo=0;
const reflection=new T.WebGLRenderTarget(512,256,{depthBuffer:true,minFilter:T.LinearFilter});
let width=0,height=0,perfTier=0,perfGood=0,reflectionFresh=false;
function size(){
 width=innerWidth;height=innerHeight;
 const full=min(devicePixelRatio||1,DPR_CAP[level],sqrt(PIXEL_CAP[level]/max(1,width*height)));
 const ratio=full*PERF_SCALES[perfTier];
 renderer.setSize(max(2,Math.round(width*ratio/2)*2),max(2,Math.round(height*ratio/2)*2),false);
 cam.aspect=eye.aspect=width/height;cam.updateProjectionMatrix();eye.updateProjectionMatrix();
 const h=max(2,Math.round(min(440,height*full*[.24,.33,.43][level])*MIRROR_SCALE[perfTier]));
 reflection.setSize(max(2,Math.round(h*width/max(1,height))),h);reflectionFresh=false;
}
size();
function mesh(g,m,parent=scene,x=0,y=0,z=0){
 let o=new T.Mesh(g,m);o.position.set(x,y,z);parent.add(o);return o
}
function group(parent,x=0,y=0,z=0){let o=new T.Group();parent.add(o);o.position.set(x,y,z);return o}
function geom(attrs,ix){
 let g=new T.BufferGeometry();for(const [k,[a,n]] of Object.entries(attrs))g.setAttribute(k,new T.Float32BufferAttribute(a,n));
 if(ix)g.setIndex(new T.BufferAttribute(ix,1));
 g.computeVertexNormals();return g;
}
const stageLights=Array.from({length:6},()=>new T.Vector4(0,0,0,0));
const common=uniforms({grit,atlas,clk:0,lights:stageLights,lens:new T.Vector2(),mirrorTex:reflection.texture});
const fogCode=`
uniform sampler2D grit;
uniform vec4 lights[6];
uniform float clk;
vec3 fogCol(vec3 d){
 vec3 ray=normalize(d);
 float r=pow(max(0.,dot(ray,normalize(vec3(.32,.165,-1.)))),6.);
 float c=pow(max(0.,dot(ray,normalize(vec3(-.72,.31,-1.)))),4.);
 vec3 haze=mix(vec3(.11,.22,.305),vec3(.033,.055,.13),smoothstep(.06,.84,ray.y));
 return haze+vec3(.59,.21,.092)*r+vec3(.045,.19,.21)*c;
}
vec3 azFog(vec3 color,vec3 delta){
 float distanceTo=length(delta);
 return mix(color,fogCol(delta),1.-exp(-max(0.,distanceTo-3.)*.0125));
}
vec3 flashes(vec3 wp, vec3 n){
 vec3 fc=vec3(0.);
 for(int i=0;i<6;i++){
  vec3 l=lights[i].xyz-wp;
  fc+=vec3(1.,.39,.095)*lights[i].w*(.16+.84*max(0.,dot(n,normalize(l))))/(1.+dot(l,l)*.35);
 }
 return fc;
}
`;
const sky=mesh(new T.SphereGeometry(290,32,18),new T.ShaderMaterial({uniforms:common,side:T.BackSide,depthWrite:false,vertexShader:`varying vec3 d;void main(){d=position;gl_Position=projectionMatrix*viewMatrix*vec4(position+cameraPosition,1.);}`,fragmentShader:fogCode+`
varying vec3 d;
void main(){
 vec3 v=normalize(d);vec2 uv=v.xz/max(.05,v.y)*.16;
 float q=texture2D(grit,uv+vec2(clk*.0007,0)).b+.4*texture2D(grit,uv*1.92).b;
 gl_FragColor=vec4(fogCol(v)*(.8+.37*q)+.045*q,1.);
}`}));
sky.renderOrder=-100;sky.frustumCulled=false;
const surfaceVS=`
attribute vec3 tint;
attribute float kind;
varying vec3 col,wp,nn;
varying vec2 st;
varying float code;
void main(){
 vec4 w=modelMatrix*vec4(position,1.);wp=w.xyz;nn=normalize(mat3(modelMatrix)*normal);col=tint;code=kind;st=uv;
 gl_Position=projectionMatrix*viewMatrix*w;
}`;
const surfaceFS=fogCode+`
varying vec3 col,wp,nn;
varying vec2 st;
varying float code;
uniform sampler2D atlas;
uniform float flash;
uniform float hand;
void main(){
 vec3 n=normalize(nn),v=normalize(cameraPosition-wp);
 vec3 delta=wp-cameraPosition;
 float dist=length(delta);
 vec3 r=reflect(-v,n);
 float rim=pow(1.-clamp(dot(n,v),0.,1.),3.);
 vec3 c=col;
 if(code>1.5){
  bool screen=code<20.;
  float id=floor(code+.5)-2.;
  if(!screen)id=floor(code+.5)-20.+16.;
  vec2 p=screen?clamp(st,.003,.997):fract(st);
  vec2 a=(vec2(mod(id,4.),7.-floor(id/4.))+p*.987+.0065)/vec2(4.,8.);
  vec3 tex=texture2D(atlas,a).rgb;
  if(screen){c=c*tex*1.53+col*.045;}
  else{c=tex*col*1.27+fogCol(r)*(.125+.32*rim)+vec3(.01,.024,.04);}
 }else if(code<.5){
  vec2 u=wp.xy+vec2(.67,.84)*wp.z;
  vec3 g=texture2D(grit,u*(hand>.5?2.7:.13)).rgb;
  float m=texture2D(grit,u*(hand>.5?6.:.5)).r-.5;
  float k=clamp(.5+.5*n.y,0.,1.);
  float spec=pow(max(0.,dot(r,normalize(vec3(-.48,.76,-.55)))),28.);
  vec3 sun=normalize(vec3(.32,.25,-.94));
  vec3 bounce=vec3(.21,.33,.47)*(.36+.64*k)+vec3(.58,.22,.105)*max(0.,dot(n,sun))+vec3(.035,.37,.47)*max(0.,dot(n,vec3(-.95,.1,.12)));
  float lamps=.62+.38*cos(wp.z*.45);
  bounce+=lamps*(n.x>0.?vec3(.03,.27,.31):vec3(.34,.065,.074))*exp(-abs(wp.y)*.16);
  float shine=pow(max(0.,dot(r,sun)),18.);
  vec3 fc=hand>.5?vec3(flash*.56,flash*.26,flash*.08)+vec3(.13,.17,.19):flashes(wp,n);
  c=col*(bounce+fc)*(.72+.5*g.b+.29*m)+(.105+.45*rim)*fogCol(r)+vec3(.32,.52,.61)*spec+vec3(.97,.41,.18)*shine;
  c+=max(0.,r.y)*vec3(.055,.078,.11)+(.02+.065*rim)*g.g;
  if(hand>.5){
   vec3 steel=texture2D(grit,vec2(wp.x*11.+wp.y*2.1,wp.z*3.+wp.y*12.)).rgb;
   float bar=pow(abs(sin((wp.x+wp.z*.12)*675.+steel.r*.7)),10.);
   vec3 grit2=texture2D(grit,u*9.).rgb;
   c*=.9+grit2.b*.26;
   c+=smoothstep(.83,.94,grit2.g)*.21;
   c=c*(.378+steel.r*.19+g.b*.23+m*.24)+vec3(.09,.042,.01)*max(0.,r.x)+bar*.025;
   c+=max(0.,steel.b-.76)*.79;
   c+=pow(max(0.,dot(r,normalize(vec3(.9,.26,-.38)))),9.)*vec3(.62,.24,.051);
  }
  if(hand<.5)c*=mix(.43,1.,smoothstep(-.05,.84,wp.y));
 }else{c=col*(hand>.5?.72:1.2)* (1.+.07*sin(clk*7.+wp.x));}
 if(hand<.5)c=azFog(c,delta);
 gl_FragColor=vec4(c,1.);
}`;
function surface(hand=0){return new T.ShaderMaterial({uniforms:{...common,...uniforms({flash:0,hand})},vertexShader:surfaceVS,fragmentShader:surfaceFS,side:T.DoubleSide})}
const cityMat=surface(),handMat=surface(1);
const palette=[0x0e1823,0x182433,0x3e5060,0x9ea8b3,0xff8537,0x162e41,0xd4e4df,0xfe3216,0x939a99,0xc5eeff,0xff9a28,0xff1524,0x18eeff,0xffbd35,0x88aabb,0x44ffff];
// Merge fixed surfaces and Sculta sub-parts without a draw call per panel.
class Batch{
 constructor(){this.p=[];this.c=[];this.k=[];this.uv=[];this.ix=[]}
 quad(a,b,c,d,color,k=0,u=1,v=1){
  const start=this.p.length/3;this.p.push(...a,...b,...c,...d);let col=rgb(color);
  for(let j=0;j<4;j++){this.c.push(...col);this.k.push(k)}
  this.uv.push(0,0,u,0,u,v,0,v);this.ix.push(start,start+1,start+2,start,start+2,start+3)
 }
 box(x,y,z,w,h,d,color,k=0){
  let a=x-w/2,b=x+w/2,c=y-h/2,e=y+h/2,f=z-d/2,g=z+d/2;
  this.quad([a,c,g],[b,c,g],[b,e,g],[a,e,g],color,k);
  this.quad([b,c,f],[a,c,f],[a,e,f],[b,e,f],color,k);
  this.quad([a,c,f],[a,c,g],[a,e,g],[a,e,f],color,k);
  this.quad([b,c,g],[b,c,f],[b,e,f],[b,e,g],color,k);
  this.quad([a,e,g],[b,e,g],[b,e,f],[a,e,f],color,k);
  this.quad([a,c,f],[b,c,f],[b,c,g],[a,c,g],color,k)
 }
 model(name,x,y,z,a=0,s=1,paint=0xe7af42,beam=0x77faff){
  const {p,ix}=models[name],t=s*.001,cs=cos(a)*t,sn=sin(a)*t;
  for(const i of ix){
   let j=i*4,u=p[j],v=p[j+1],w=p[j+2],q=p[j+3];
   this.ix.push(this.p.length/3);this.p.push(x+cs*u+sn*w,y+v*t,z+cs*w-sn*u);this.uv.push(0,0);
   this.c.push(...rgb(q===4||q===14?paint:q===15?beam:palette[q]));this.k.push(q>8&&q!==14?1:0)
  }
 }
 build(){return geom({position:[this.p,3],tint:[this.c,3],kind:[this.k,1],uv:[this.uv,2]},new Uint32Array(this.ix))}
}
function model(name,paint,beam,mat=cityMat){
 let b=new Batch();b.model(name,0,0,0,0,1,paint,beam);return new T.Mesh(b.build(),mat)
}
const cyan=0x27edff,coral=0xff3928,rose=0xff397d,ivory=0xffedc5,amber=0xff8827;
const wrecks=[],blocks=[],cells=[],lanterns=[],burners=[],traffic=[],shadows=[],clouds=[];
function wall(x,z,w,d,y){blocks.push({x,z,w:w/2,d:d/2,y})}
function shadow(x,z,w,d){shadows.push([x,z,w,d])}
function lamp(x,y,z,r,c,gain=.42){lanterns.push([x,y,z,r,c,gain])}
function street(){let b=new Batch(),box=(...a)=>b.box(...a);
function tower(x,z,w,d,h,near=false){
 const neon=pick([cyan,coral,rose,0xffc677,0x668aff,cyan]),win=pick([0x617caa,0x7aa5ac,0xbb9075,0x5e7a9a,0x7590b3]);
 const a=x-w/2,r=x+w/2,f=z-d/2,g=z+d/2,y=near?6:0;
 let style=20+floor(ran(0,16)),hor=w/23,vert=(h-y)/24;
 b.quad([a,y,g],[r,y,g],[r,h,g],[a,h,g],win,style,hor,vert);
 b.quad([r,y,f],[a,y,f],[a,h,f],[r,h,f],win,style,hor,vert);
 b.quad([a,y,f],[a,y,g],[a,h,g],[a,h,f],win,style,d/23,vert);
 b.quad([r,y,g],[r,y,f],[r,h,f],[r,h,g],win,style,d/23,vert);
 let cap=ran(.4,2.8);
 box(x,h,z,w+.85,cap,d+.85,0x35414d);
 box(x,h+cap*.6,z,w+.7,.16,d+.7,neon,1);
 if(ran()>.32){
  let ah=ran(4,24);
  box(x,h+ah*.5,z,.36,ah,.36,0x333948);box(x,h+ah,z,.5,.6,.5,coral,1);lamp(x,h+ah,z,3,coral)
 }
 if(near||ran()<.48){
  for(let i of [-1,1]){
   let side=x+i*(w*.5+.07);
   box(side,(h+y)*.5,g-.36,.64,h-y,.8,0x273342);
   box(side,(h+y)*.5,f+.36,.64,h-y,.8,0x273342);
   if(ran()>.45)box(side+i*.35,(h+y)*.5,g-.34,.125,h-y,.2,neon,1);
  }
 }
 if(!near)return;
 for(let j=8;j<h;j+=ran(4,8)){
  box(x,j,z,w+.74,.36,d+.74,0x263343);
  if(ran()<.23)box(x,j+.21,z,w+.77,.085,d+.77,neon,1)
 }
}
for(let i=0;i<128;i++){
 let x=ran(-145,145),z=ran(-150,139);
 if(abs(x)<33&&abs(z+6)<66)continue;
 if(abs(x)<12&&abs(z)<105)continue;
 tower(x,z,ran(10,24),ran(11,23),ran(33,125))
}
for(let i of [-1,1]){
 tower(12*i,-91,18,16,i>0?96:69);
 tower(40*i,-61,18,15,78);
 tower(11*i,61,17,22,76);
}
for(let i of [-1,1]){
 for(let j=0;j<6;j++){
  let z=[-56,-40,-24,8,24,40][j],x=i*22,w=18,d=15.86,u=i*12.94,h=ran(24,74);
  tower(x,z,w,d,h,true);
  wall(x,z,18,16);
  box(x,3.2,z,18,6.4,15.92,0x2b3342);
  for(let side of [-1,1]){
   for(let l=0;l<6;l++)box(x-w*.41+l*2.9,3.2,z+side*8.04,.23,6.31,.26,0x485064);
  }
  box(u,3.6,z,1.65,.36,15.8,0x202537);
  box(u,6.13,z,2.25,.71,16.06,0x586475);
  box(u-i*1.14,5.94,z,.08,.087,16, i<0?cyan:coral,1);
  let tint=pick([cyan,rose,amber,ivory,coral]);
  for(let k=-2;k<=2;k++){
   let v=z+k*3.08;
   box(u-i*.2,1.72,v,.52,3.4,2.94,0x15232d);
   if((j+k)%3){
    box(u-i*.47,1.76,v,.061,2.64,2.68,0x397189);
    for(let l=0;l<5;l++)box(u-i*.52,.81+l*.45,v,.074,.08,2.8,0x222f3b);
    box(u-i*.55,3.01,v,.063,.095,2.52,tint,1)
   }else{
    for(let l=0;l<12;l++)box(u-i*.48,.52+l*.221,v,.092,.166,2.61,0x445565)
   }
   box(u-i*.77,3.37,v,.48,.05,1.8,tint,1);
   if(k%2===0){
    box(u-i*.41,3.02,v-1.5,1.1,6,.56,0x384854);box(u-i*1.01,1.74,v-1.5,.09,1.32,.15,tint,1);
    b.model('compressor',u-i*.6,7.8,v,-i*PI/2,.93);
   }
  }
  let id=(j+(i>0?7:0))%16;
  function billboard(x0,y,z0,width,height,idx,co){
   let a=z0-i*width*.5,f=z0+i*width*.5;
   box(x0,y,z0,.14,height+.18,width+.28,0x172736);
   x0-=i*.09;b.quad([x0,y-height/2,a],[x0,y-height/2,f],[x0,y+height/2,f],[x0,y+height/2,a],co,idx+2)
  }
  billboard(u-i*1.04,4.73,z,10.5,2.21,id,tint);
  lamp(u-i*1.4,4.73,z,8,tint,.27);
  if(j%2===0||i>0){
   billboard(u-i*.63,14.5,z,13.04,8.3,(id+4)%16,i>0?0xff5952:cyan);
   lamp(u-i*.9,14.1,z,14,i>0?0xff4c38:cyan,.25)
  }
  // Cantilevered lightboxes facing oncoming traffic
  const vz=z+5.49,x0=u-i*2.4;
  box(x0,8.6,vz,3.1,7.4,.56,0x0b1723);
  for(let k=0;k<3;k++){
   let y=5.27+k*2.34;
   b.quad([x0-1.46,y,vz+.29],[x0+1.46,y,vz+.29],[x0+1.46,y+2.09,vz+.29],[x0-1.46,y+2.09,vz+.29],k===1?tint:ivory,2+(id+k*3)%16);
  }
  box(x0+1.51,8.6,vz,.13,7.69,.62,tint,1);lamp(x0,8.6,vz+.5,6,tint,.31);
  box(i*11,.107,z,4.04,.21,15.98,0x78838c);
  for(let k=0;k<8;k++)box(i*9,.103,z-7.1+k*2,.15,.19,1.91,k%2?0x212a3a:0xd0cab3);
  for(let j of [-1,1]){
   let a=vz+j*1.75;
   box(i*9.7,.66,a,.16,1.15,.16,0x30394c);box(i*9.7,1.03,a,.178,.17,.178,ivory,1)
  }
 }
 for(let z=-44;z<=40;z+=16){
  let x=i*8.42;
  box(x,3.18,z,.128,6.36,.128,0x56616a);
  box(x-i*1.14,6.288,z,2.36,.15,.25,0x454951);
  box(x-i*1.94,6.18,z,1.64,.07,.233,0xceeeff,1);
  lamp(x-i*1.94,6.15,z,2.94,0x9aeaff,.66)
 }
 for(let z of [-25,10]){
  tower(39*i,z,15,17,42,true);box(39*i,3.2,z,15,6.4,17,0x374754)
 }
 for(let z of [-47,31]){
  b.model('barricade',i*3,0,z,0,1.72);b.model('barricade',i*7.6,0,z);
 }
 for(let x of [-37,37])b.model('barricade',x,0,-8+i*4,PI*.5,2.6);
}
for(let z of [-26,30]){
 for(let x of [-31,-8.6,8.6,31]){
  b.model('pier',x,0,z,0,.94);wall(x,z,1.94,2,8.6);shadow(x,z,4,3)
 }
 box(0,8.69,z,124,1.23,5.8,0x3c4b5e);
 for(let i of [-1,1]){
  box(0,9.44,z+i*2.87,124,.66,.21,0x131c2e);
  box(0,9.18,z+i*3,124,.105,.11,cyan,1);
  for(let x=-32;x<=32;x+=3.5)box(x,8.42,z+i*2.06,.53,1.08,2.03,0x253242);
 }
 box(0,7.58,z+3.16,9.3,2.22,.31,0x1d273a);
 b.quad([-4.44,6.6,z+3.33],[4.44,6.6,z+3.33],[4.44,8.56,z+3.33],[-4.44,8.56,z+3.33],cyan,9);
 for(let x of [-5.7,5.7]){box(x,7,z+3,.45,1.6,.5,0x142039);box(x,7.49,z+3.26,.31,.33,.11,coral,1);lamp(x,7.49,z+3.3,2.2,coral,.87)}
}
for(let i=0;i<11;i++){
 let x=ran(-90,90),y=ran(12,38),z=pick([-46,-68,-16,25,48]);
 let cab=model('transit',pick([0x537e9e,0x374766,0xab4230]));scene.add(cab);
 let side=i%2?1:-1;cab.rotation.y=side*PI/2;cab.position.set(x,y,z);traffic.push({cab,y,v:side*ran(7,17)})
}
for(let j=0;j<4;j++){
 let v=group(scene),train=new Batch();
 for(let i=0;i<4;i++){
  let x=i*10.7;train.box(x,1.62,0,10.52,2.9,3.45,0x616676);
  train.box(x,1.86,0,10.6,1.38,3.53,0x10192a);
  for(let k=0;k<7;k++)train.box(x-4.1+k*1.37,1.9,0,1.16,.86,3.57,0x78b0c5,1);
  train.box(x,.58,0,10.64,.148,3.55,coral,1)
 }
 mesh(train.build(),cityMat,v);v.position.set(j*60-110,9.46,j%2?30:-26);traffic.push({cab:v,v:18,y:9.46})
}
for(let [x,z,a,lit] of [[-5.1,3,-.64,1],[6,-5,.51,0],[-6,-16,1.12,0],[3,-31,2.7,1],[6.3,24,2.85,0],[-17,-10,1.83,1],[23,-7,1.2,0],[-3,26,.24,0]]){
 const car=model('transit',lit?0xa54923:pick([0x1e3857,0x8e96a5,0xf59823]));
 car.position.set(x,0,z);car.rotation.y=a;scene.add(car);
 wrecks.push({car,x,z,a,t:-1,burning:lit});
 for(let j of [-1.38,0,1.38]){wall(x+sin(a)*j,z+cos(a)*j,2.16,1.83);shadow(x+sin(a)*j,z+cos(a)*j,3.94,3)}
 if(lit){burners.push([x+sin(a)*1.33,1,z+cos(a)*1.33]);lamp(x,1.08,z,8,amber,.52)}
 lamp(x+sin(a)*2.54,.71,z+cos(a)*2.54,2.18,0xb9ffff,.65)
}
for(let [x,z,a] of [[5,4,.2],[-7,14,.41],[2,-19,-.4],[-12,-5,.39],[12,-13,-.34],[-5,-41,.1],[2,22,-.1],[5,22,.45],[-26,-6,.4]]){
 b.model('barricade',x,0,z,a);wall(x,z,2.68,1.12);shadow(x,z,4.12,1.95)
}
const cell=model('core');
for(let [x,z] of [[3.16,3],[-3.22,-5],[7.4,11],[-7.42,19],[-2,-21],[4.5,-16.52],[-6,-34],[-14,-9],[17,-5],[2,24],[7,-39],[29,-12],[-30,-5]]){
 let o=cell.clone();scene.add(o);o.position.set(x,0,z);cells.push(o)
}
for(let i=0;i<440;i++){
 let x=ran(-9,9),z=ran(-44,31);if(abs(x)<4&&ran()<.75)continue;
 box(x,.017,z,ran(.03,.19),ran(.012,.068),ran(.05,.38),pick([0x434958,0x807761,0x16192c,0x818591]))
}
// Additional facades down the cross streets and power lines across the boulevard.
for(const s of [-1,1]){
 for(const side of [-1,1]){
  const z=side<0?-15.91:-.09;
  for(let j=0;j<5;j++){
   const x=s*(15.28+4.03*j);
   let c=j%2===0?cyan:amber;
   box(x,3.4,z,3.95,6.77,.38,0x414653);
   box(x,2.4,z-side*.26,3.61,4.31,.27,0x1e283c);
   box(x,3.85,z-side*.51,3.84,.39,1.05,0x425364);
   box(x,3.62,z-side*.873,3.39,.054,.18,c,1);
   for(let k=0;k<8;k++)box(x,.35+k*.398,z-side*.401,3.28,.34,.053,0x434e63);
   box(x-1.81,3.21,z-side*.49,.2,6.37,.27,0x535967);
   box(x-1.81,2.8,z-side*.64,.09,3.5,.055,c,1);
   let front=-side;
   b.quad([x-front*1.84,4.15,z+front*.514],[x+front*1.84,4.15,z+front*.514],[x+front*1.84,6.25,z+front*.514],[x-front*1.84,6.25,z+front*.514],c,2+(j+(s>0?6:2))%16);
   b.model('compressor',x,7.34,z+front*.76,side>0?PI:0,.92);
   lamp(x,3.56,z+front*1.03,3.5,c,.35)
  }
 }
 let x=s*39;
 for(let j=0;j<3;j++){
  box(x,7+j*5,-8,1,4.82,15,0x112334);
  const a=-8+s*6.96,g=-8-s*6.96;
  b.quad([x-s*.6,5+j*5,g],[x-s*.6,5+j*5,a],[x-s*.6,9+j*5,a],[x-s*.6,9+j*5,g],j===1?ivory:coral,2+[11,10,7][j])
 }
 for(let j=-3;j<=3;j++)box(s*36,2,-8+j*2.12,.52,4,.104,0x636b74);
 for(let j=0;j<5;j++)box(s*36,.8+j*.66,-8,.31,.06,15.4,j%2?0x393939:coral,j%2?0:1)
}
for(let z of [-41,-13,4,19]){
 for(let j=0;j<4;j++){
  function point(l,dy){
   let k=l/18;return [-12.5+25*k,10.22+j*.4+dy-4*(1.85+.45*j)*k*(1-k)+.46*k,z+k*(2.46-j)]
  }
  for(let l=0;l<18;l++)b.quad(point(l,0),point(l+1,0),point(l+1,.039),point(l,.039),0x0a0e12)
 }
}

let base=mesh(b.build(),cityMat);base.frustumCulled=false;
}
street();
const roadMat=new T.ShaderMaterial({uniforms:common,vertexShader:`varying vec3 p;void main(){p=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);}`,
 fragmentShader:fogCode+`
uniform vec2 lens;uniform sampler2D mirrorTex;
varying vec3 p;
float line(float a,float w){return 1.-smoothstep(w,w+max(.008,fwidth(a)),abs(a));}
void main(){
 vec2 uv=gl_FragCoord.xy/lens;uv.y=1.-uv.y;
 vec2 a=p.xz;vec3 d=p-cameraPosition;float dist=length(d);
 vec3 n=texture2D(grit,a*.115).rgb-.5;
 vec3 f=texture2D(grit,a*1.26).rgb-.5;
 float pool=smoothstep(-.19,.24,n.b+.32*f.x);
 float gritVal=f.x*.27+f.b*.23+n.g*.11;
 vec2 wobble=(n.rg*.078+f.rg*.024)*vec2(.44,1.26)*(.28+.86*pool)*min(1.,10./dist);
 vec3 ref=texture2D(mirrorTex,uv+wobble).rgb;
 ref=ref*.58+.21*(texture2D(mirrorTex,uv+wobble*1.24+vec2(0.,.009)).rgb+texture2D(mirrorTex,uv+wobble*.76-vec2(0.,.009)).rgb);
 float x=abs(a.x),z=abs(a.y+8.);
 float stripes=line(x-8.41,.085)+line(x-8.18,.04)+line(x-4.,.064)*step(3.,mod(a.y,6.));
 float crosswalk=(line(z-10.,1.07)*step(.42,fract(a.x*.86))*step(x,8.1)+line(x-11.9,1.1)*step(.42,fract(a.y*.86))*step(z,7.5));
 vec3 mark=vec3(.55,.56,.54)*max(stripes*step(11.8,z),crosswalk)+vec3(.62,.39,.13)*line(x-.14,.06)*step(11.8,z);
 vec3 base=vec3(.069,.083,.105)+.21*gritVal+mark*(.43+.69*gritVal)*smoothstep(-.21,-.08,f.r);
 vec3 col=base*(.61+pool*.39)+ref*(.7-.34*pool)*smoothstep(.05,1.5,dist);
 col+=flashes(p,vec3(0.,1.,0.))*(.35+gritVal*.9);
 gl_FragColor=vec4(azFog(col,d),1.);
}`});
const ground=mesh(new T.PlaneGeometry(320,320),roadMat);ground.rotation.x=-PI/2;
const shadowMap=canvasTexture(64,64,(ctx)=>{let g=ctx.createRadialGradient(32,32,0,32,32,32);g.addColorStop(0,'#000e');g.addColorStop(.55,'#0009');g.addColorStop(1,'#0000');ctx.fillStyle=g;ctx.fillRect(0,0,64,64)});
const shadowMesh=new T.InstancedMesh(new T.PlaneGeometry(1,1).rotateX(-PI/2),new T.MeshBasicMaterial({transparent:true,map:shadowMap,depthWrite:false}),120);
shadowMesh.frustumCulled=false;scene.add(shadowMesh);
const shadowM=new M();
function shadowsNow(){
 let i=0;function add(x,z,w,h){shadowMesh.setMatrixAt(i++,shadowM.makeScale(w,1,h).setPosition(x,.012,z))}
 for(const s of shadows)add(...s);
 for(const c of cells)if(c.visible)add(c.position.x,c.position.z,1.85,1.85);
 for(const e of actors)if(e.root.visible)add(e.x,e.z,1.4,1.21);
 shadowMesh.count=i;shadowMesh.instanceMatrix.needsUpdate=true
}
function anatomy(){
 const {n,p,ix}=models.infected;
 const pos=[],data=[];
 for(let i=0;i<n;i++){
  let k=4*i,x=p[k]*.0001,y=p[k+1]*.0001,z=p[k+2]*.0001,u=abs(x),part=p[k+3],side=x>0?0:1;
  pos.push(x,y,z);
  let arm=3+side*3,leg=9+side*3,a=0,b=1,t=smooth(1.02,1.38,y);
  if(y<1.041&&u<.39){
   a=0;b=leg;t=smooth(1.041,.919,y);
   if(y<.782){a=leg;b=leg+1;t=smooth(.625,.472,y)}
   if(y<.24){a=leg+1;b=leg+2;t=smooth(.149,.053,y)}
  }else if(u>.153&&y>.978&&y<1.607&&u>.19+max(0,1.44-y)*.28-.038){
   a=1;b=arm;t=smooth(.157,.248,u+min(0,1.53-y)*.5);
   if(u>.282){a=arm;b=arm+1;t=smooth(.285,.479,u+(1.29-y)*.44)}
   if(u>.455&&z>.12){a=arm+1;b=arm+2;t=smooth(.15,.28,z)}
  }else if(y>1.445){
   a=1;b=2;t=smooth(1.538,1.645,y)
  }
  data.push(a,b,t,part)
 }
 return geom({position:[pos,3],skin:[data,4]},ix)
}
const human=anatomy();
function simplify(src,step){
 const p=src.attributes.position.array,d=src.attributes.skin.array,newPos=[],newData=[],map=[],idx=[],lookup=new Map();
 for(let i=0;i<p.length/3;i++){
  const j=3*i,k=4*i,scale=p[j+1]>1.61?step*.52:step;
  const key=[Math.round(p[j]/scale),Math.round(p[j+1]/scale),Math.round(p[j+2]/scale),d[k+3]].join('_');
  if(!lookup.has(key)){
   lookup.set(key,newPos.length/3);newPos.push(p[j],p[j+1],p[j+2]);newData.push(d[k],d[k+1],d[k+2],d[k+3])
  }
  map.push(lookup.get(key))
 }
 let ix=src.index.array;
 for(let j=0;j<ix.length;j+=3){
  let a=map[ix[j]],b=map[ix[j+1]],c=map[ix[j+2]];
  if(a!==b&&b!==c&&a!==c)idx.push(a,b,c)
 }
 return geom({position:[newPos,3],skin:[newData,4]},new Uint16Array(idx))
}
const medium=simplify(human,.018),far=simplify(human,.042),collar=model('collar');
const skinVS=`
attribute vec4 skin;
uniform mat4 bones[15];
varying vec3 bindPos,wp,nn;
varying float part;
void main(){
 mat4 bone=bones[int(skin.x)]*(1.-skin.z)+bones[int(skin.y)]*skin.z;
 mat4 obj=modelMatrix*bone;
 bindPos=position;part=skin.w;
 vec4 w=obj*vec4(position,1.);
 wp=w.xyz;nn=normalize(mat3(obj)*normal);
 gl_Position=projectionMatrix*viewMatrix*w;
}`;
const skinFS=fogCode+`
varying vec3 bindPos,wp,nn;
varying float part;
uniform vec3 shirt;
uniform float damage;
uniform float mutant;
void main(){
 vec3 u=bindPos;u.x=abs(u.x);
 vec2 aa=vec2(bindPos.x+bindPos.z*.53,u.y+u.z*.69);
 vec3 f=texture2D(grit,aa*2.).rgb;
 vec3 grain=texture2D(grit,aa*6.).rgb;
 float dirt=f.b*.65+grain.r*.28+grain.b*.19;
 vec3 n=normalize(nn+(grain-.5)*.34);
 vec3 v=normalize(cameraPosition-wp);
 float edge=pow(max(0.,1.-abs(dot(n,v))),2.2);
 float eye=length((u.xy-vec2(.033,1.751))*vec2(.9,1.37));
 float mouth=length((u.xy-vec2(0.,1.657))*vec2(.72,1.03));
 vec3 c=vec3(.70,.664,.568)*(.57+.72*f.b+grain.b*.15);
 float lum=0.;
 vec3 scuff=texture2D(grit,aa*12.+vec2(0.,.4)).rgb;
 if(part>.5&&part<1.5){
  float cut=step(1.042+f.g*.035,u.y);
  c=mix(vec3(.145,.179,.206),shirt,cut)*(.65+.62*grain.r);
  if(u.y>1.025&&u.y<1.087)c=vec3(.085,.092,.108);
  float seam=u.y+u.x*.12;
  if(abs(seam-1.378)<.014||abs(seam-1.343)<.006||abs(u.y-.231)<.012)c=vec3(.75,.68,.51);
  if(abs(u.x-.106)<.016&&u.y>1.09)c=vec3(.079,.092,.1);
  if(abs(u.x-.10)<.011&&u.y>1.09)c+=vec3(.05);
  c*=.83+.19*sin(100.*u.y+f.b*3.5+u.x*26.);
  if(u.x<.012&&u.y>1.08)c*=.23;
  c*=.69+.31*smoothstep(.25,.68,dirt);
 }else if(part>1.5&&part<3.5){
  c=vec3(1.,.19,.022);lum=.45;
 }else if(part>3.5){
  c=vec3(.9,.8,.63);lum=.34;
 }else{
  if(u.y<.154)c=vec3(.09,.093,.12);
  if(u.z>.08&&u.y>1.58){
   c*=.2+.8*smoothstep(.012,.044,eye+.005*f.r);
   c*=.13+.87*smoothstep(.016,.047,mouth);
   if(mouth<.042&&dirt<.66)c*=vec3(.45,.13,.11);
   if(eye<.005&&u.z>.145){lum=.92;c=vec3(1.,.31,.045);}
   if(u.y>1.728&&abs(u.x-.031)<.007&&u.y<1.761&&u.z>.15)c*=vec3(.63,.28,.24);
  }
  if(u.y>1.844-u.x*.21+.013*f.b||u.y>1.712&&u.z<-.021)c*=.19;
 }
 if(part<.5&&u.y>.3){
  float speck=f.b*.33+grain.b*.4+scuff.b*.27;
  vec2 wound=vec2((bindPos.x-.047)*2.4,u.y-1.727);
  float dark=smoothstep(.09,.17,length(wound)+.089*speck);
  c*=.52+.89*speck;
  if(u.y>1.612&&u.z>.058){
   c*=mix(vec3(.56,.14,.093),vec3(1.),dark);
   if(mouth<.024&&u.z>.137&&abs(u.y-1.655)>.009)c=mix(c,vec3(.91,.83,.61),step(.122,fract(u.x*119.))*.85);
   c+=.064*scuff.g;
  }
  if(abs(speck-.37)<.021)c*=vec3(.64,.42,.39);
 }
 if(dirt<.44&&part<1.5)c=mix(c,vec3(.22,.036,.029),(1.-smoothstep(.27,.44,dirt)));
 if(abs(f.b-.39)<.024&&part<.5)c*=vec3(.62,.29,.22);
 vec3 left=normalize(vec3(-.63,.63,.47)),right=normalize(vec3(.65,.25,-.75));
 vec3 light=vec3(.25,.29,.34)+vec3(.43,.64,.79)*max(0.,dot(n,left))+vec3(.99,.34,.085)*max(0.,dot(n,right));
 light+=flashes(wp,n);
 vec3 col=c*light+edge*vec3(.08,.19,.23)+pow(max(dot(reflect(-v,n),left),0.),18.)*vec3(.12,.19,.21);
 if(mutant>.5&&f.b>.78&&part<.5)col+=vec3(.92,.1,.021);
 col+=vec3(.83,.234,.045)*edge*max(0.,-n.x);col=mix(col,c*1.5,lum)+vec3(1.,.29,.11)*damage;
 float separation=1.-smoothstep(13.,35.,length(wp-cameraPosition));
 float upper=smoothstep(.82,1.56,u.y);
 vec3 softKey=vec3(.22,.30,.36)*max(0.,dot(n,left));
 col+=separation*(c*(vec3(.11,.14,.18)+softKey)*(.62+.38*upper)+vec3(.07,.13,.16)*edge*upper);
 col*=.32+.68*smoothstep(.03,.85,wp.y);
 gl_FragColor=vec4(azFog(col,wp-cameraPosition),1.);
}`;
const actors=[],identity=new M(),euler=new T.Euler(),toJoint=new M(),fromJoint=new M();
const fabrics=[0x435a63,0x78412b,0xb5bcaa,0x475463,0x315954,0x9e7629];
function actor(i){
 let bones=Array.from({length:15},()=>new M()),root=group(scene),material=new T.ShaderMaterial({vertexShader:skinVS,fragmentShader:skinFS,side:T.DoubleSide,uniforms:{...common,...uniforms({bones,shirt:rgb(fabrics[i%6]),damage:0,mutant:0})}});
 let skin=mesh(human,material,root);skin.frustumCulled=true;human.boundingSphere=medium.boundingSphere=far.boundingSphere=new T.Sphere(new V(0,.96,0),1.5);
 let neck=collar.clone();root.add(neck);neck.matrixAutoUpdate=false;
 root.visible=false;
 return {root,skin,material,bones,neck,life:0,x:0,z:0,id:i,phase:i,scale:1,hit:0,swipe:0,down:0,elite:false};
}
for(let i=0;i<12;i++)actors.push(actor(i));
function animate(e){
 const {root,bones,neck,material,phase:p,swipe,hit,down}=e;
 function bend(i,j,x,y,z,rx,ry,rz){
  const rot=toJoint.makeRotationFromEuler(euler.set(rx,ry,rz,'YXZ')).setPosition(x,y,z);
  bones[i].multiplyMatrices(j<0?identity:bones[j],rot).multiply(fromJoint.makeTranslation(-x,-y,-z));
 }
 let stride=sin(p),w=cos(p),fall=smooth(0,.51,down),bob=.034*w*w,attack=sin(PI*swipe);
 bend(0,-1,0,1,0,0,.123*stride,.036*w);
 bend(1,0,0,1.113,0,.221+.07*w+.21*attack-hit*.44,-.29*stride,.072*stride);
 bend(2,1,0,1.579,.017,-.19+sin(p*1.8)*.1,.14*stride+.08*sin(p*.64),.19*sin(p*.83+e.id)+.14+hit*.44);
 for(let h=0;h<2;h++){
  let s=h?-1:1,k=3+3*h,i=9+3*h,a=s*stride,t=s*w;
  let reach=.45+.23*sin(e.id+2*h)+.52*attack;
  bend(k,1,s*.2,1.493,.015,-.27-reach+.34*a+fall,s*(-.18+.16*t),s*(-.65+.15*t+.7*fall));
  bend(k+1,k,s*.378,1.293,.018,.30-.22*t-.21*attack,s*(-.37+.11*a),-.08*s);
  bend(k+2,k+1,s*.514,1.163,.211,.52+.3*t,-.26*s,.27*s);
  bend(i,0,s*.121,.99,-.008,-a*.497-.09+.14*fall,0,-s*.075);
  bend(i+1,i,s*.164,.548,.028,.13+.58*max(0,t)+.26*fall,0,0);
  bend(i+2,i+1,s*.202,.076,.009,-.13+.22*a,0,0)
 }
 neck.matrix.multiplyMatrices(bones[1],fromJoint.makeTranslation(0,1.554,.013));neck.matrixWorldNeedsUpdate=true;
 const dist=hypot(e.x-cam.position.x,e.z-cam.position.z);
 e.skin.geometry=dist<4.35?human:dist<12?medium:far;
 root.scale.setScalar(e.scale);root.position.set(e.x,(-.039+bob+.84*sin(fall*1.57)-.74*fall*fall)*e.scale,e.z);
 root.rotation.set(-1.53*fall,e.yaw,.21*fall,'YXZ');
 material.uniforms.damage.value=hit*.85;material.uniforms.mutant.value=e.elite?1:0;
}
// Two instanced passes for optical flares and the precomputed smoke volumes.
function sprites(add){
 let g=new T.InstancedBufferGeometry().copy(new T.PlaneGeometry(1,1));
 let center=new T.InstancedBufferAttribute(new Float32Array(1024*3),3),sizes=new T.InstancedBufferAttribute(new Float32Array(1024*4),4),color=new T.InstancedBufferAttribute(new Float32Array(1024*4),4);
 g.setAttribute('centerP',center);g.setAttribute('sizes',sizes);g.setAttribute('shade',color);
 let m=new T.ShaderMaterial({transparent:true,depthWrite:false,blending:add?T.AdditiveBlending:T.NormalBlending,uniforms:uniforms({volume}),vertexShader:`
 attribute vec3 centerP;
 attribute vec4 sizes,shade;
 varying vec4 vColor;
 varying vec2 p;
 varying float mode;
 void main(){
  vec4 mv=viewMatrix*vec4(centerP,1.);
  float c=cos(sizes.z),s=sin(sizes.z);
  mv.xy+=mat2(c,s,-s,c)*(position.xy*sizes.xy);
  gl_Position=projectionMatrix*mv;
  vColor=shade;vColor.a*=smoothstep(.04,.34,-mv.z);p=uv;mode=sizes.w;
 }`,fragmentShader:`
 uniform sampler2D volume;varying vec4 vColor;varying vec2 p;varying float mode;
 void main(){
  vec2 u=p-.5;float s=length(u)*2.;
  vec4 c=vColor;
  if(mode<-.5){
   float a=max(0.,1.-s);
   c.a*=a*a*(.44+.56*a)+1.36*exp(-14.*s);
  }else{
   vec3 v=texture2D(volume,(vec2(mod(mode,4.),floor(mode/4.))+p)/vec2(4.,2.)).rgb;
   float b=clamp(v.r*c.r+.04,0.,1.);
   vec3 hot=mix(vec3(.42,.04,.003),vec3(1.,.28,.018),smoothstep(.045,.46,b));
   hot=mix(hot,vec3(1.,.77,.345),smoothstep(.46,.94,b));
   vec3 soot=vec3(.039,.048,.065)+v.g*vec3(.16,.175,.19);
   c.rgb=mix(soot,hot,smoothstep(.09,.37,b));
   c.a*=smoothstep(.035,.8,v.b);
  }
  gl_FragColor=c;
 }`});
 let o=mesh(g,m);o.renderOrder=add?8:4;o.frustumCulled=false;
 return {o,begin(){g.instanceCount=0},put(x,y,z,w,h,a,kind,r,b,c,opacity){
   let i=g.instanceCount++;center.setXYZ(i,x,y,z);sizes.setXYZW(i,w,h,a,kind);color.setXYZW(i,r,b,c,opacity)
  },end(){center.needsUpdate=sizes.needsUpdate=color.needsUpdate=true}}
}
const flares=sprites(true),smoke=sprites(false);
function glow(x,y,z,r,c,a,ratio=1){
 let [red,green,blue]=rgb(c);flares.put(x,y,z,r,r*ratio,0,-1,red,green,blue,a)
}
let rainGeo=new T.BufferGeometry(),rainPts=[];
for(let i=0;i<1550;i++){
 let x=ran(-18,18),y=ran(0,19),z=ran(-18,18);rainPts.push(x,y,z,x+.063,y,z)
}
rainGeo.setAttribute('position',new T.Float32BufferAttribute(rainPts,3));
const rain=new T.LineSegments(rainGeo,new T.ShaderMaterial({transparent:true,depthWrite:false,uniforms:{...common,focus:{value:cam.position}},vertexShader:`
uniform vec3 focus;
uniform float clk;varying float opacity;
void main(){
 vec3 p=position.xyz;p.y=mod(p.y-15.*clk,19.)+float(gl_VertexID%2)*.48;
 p.xz=mod(p.xz-focus.xz+18.-vec2(clk*2.,0.),36.)-18.;
 opacity=.128*smoothstep(1.,6.,length(p.xz))*(1.-float(gl_VertexID%2));
 p.xz+=focus.xz;gl_Position=projectionMatrix*viewMatrix*vec4(p,1.);
}`,fragmentShader:`varying float opacity;void main(){gl_FragColor=vec4(.7,.8,1.,opacity);}`}));
rain.frustumCulled=false;scene.add(rain);
const scrap=new T.InstancedMesh(new T.BoxGeometry(),new T.MeshBasicMaterial(),460);
scrap.frustumCulled=false;scene.add(scrap);
// A single instanced pass for the rendered brass props.
const shellGeo=new T.CylinderGeometry(.010,.012,.052,10);
{
 const p=shellGeo.attributes.position,n=shellGeo.attributes.normal,colors=[];
 for(let i=0;i<p.count;i++){
  const strip=.60+.29*max(0,n.getX(i))+.18*max(0,n.getZ(i));
  const tone=p.getY(i)<-.018?0xffdc8d:0xc18949;
  colors.push(...rgb(tone).map(x=>x*strip));
 }
 shellGeo.setAttribute('color',new T.Float32BufferAttribute(colors,3));
}
const shells=new T.InstancedMesh(shellGeo,new T.MeshBasicMaterial({vertexColors:true}),52);
shells.count=0;
shells.frustumCulled=false;scene.add(shells);
let bits=[],blasts=[],trails=[],embers=[],hits=[],shellCount=0;
const pieceMatrix=new M(),pieceColor=new T.Color(),vec=new V();
function debris(x,y,z,num,hard){
 for(let i=0;i<num;i++){
  let angle=ran(0,TAU),v=ran(.5,hard?12:4),metal=hard&&i%5===0;
  bits.push({x,y,z,vx:sin(angle)*v,vy:ran(1,hard?11:4),vz:cos(angle)*v,life:ran(.29,metal?2.1:1.1),w:metal?ran(.07,.21):ran(.01,.033),metal,spin:ran(0,12)})
 }
 if(bits.length>325)bits.splice(0,bits.length-325)
}
function eject(pos,dir){
 bits.push({x:pos.x,y:pos.y,z:pos.z,vx:dir.x,vy:dir.y,vz:dir.z,w:.014,life:3.8,shell:true,spin:ran(0,9),spinRate:ran(19,32),bounces:0,rest:false})
}
function ignite(x,y,z,size){
 blasts.push({x,y,z,t:0,size});
 if(blasts.length>10)blasts.shift();
 debris(x,y,z,58,true)
}
function updateFX(dt){
 for(const w of wrecks)if(w.t>=0&&w.t<1.54){
  w.t+=dt;
  let bounce=abs(sin(min(PI*2,w.t*4.10)))*exp(-2.1*w.t);
  w.car.position.y=bounce*1.72;
  w.car.rotation.set(-.43*bounce,w.a+.13*min(1,w.t*2),.612*bounce,'YXZ')
 }
 for(let i=pending.length-1;i>=0;i--){
  let p=pending[i];p.t+=dt;
  if(p.t>=p.duration){
   pending.splice(i,1);
   if(p.cell?.visible)explode(p.cell);else detonate(p.to.x,max(.35,p.to.y),p.to.z,.93,p.power)
  }else{
   const k=p.t/p.duration;
   let a=p.from.clone().lerp(p.to,k);a.y+=4.9*p.duration*p.duration*k*(1-k);
   hits.push({x:a.x,y:a.y,z:a.z,r:.54,c:0xffb975,t:0,duration:.085});
   trails.push({pos:p.last||p.from,end:a,color:0xb5a596,w:.025,t:0,duration:.103});
   p.last=a;
  }
 }
 for(let i=bits.length-1;i>=0;i--){
  let b=bits[i];b.life-=dt;
  if(b.life<0){bits.splice(i,1);continue}
  if(b.rest)continue;
  b.vy-=13.3*dt;b.x+=b.vx*dt;b.y+=b.vy*dt;b.z+=b.vz*dt;
  if(b.y<b.w){
   if(b.shell){
    b.bounces++;
    if(b.vy<-1.55&&b.bounces<=2&&soundOn){
     const volume=.055/(1+.13*hypot(b.x-cam.position.x,b.z-cam.position.z));
     ring(2180+ran(0,750),.078,volume,.02,0);
    }
    if(b.bounces>=3||abs(b.vy)<.72){b.rest=true;b.vx=b.vy=0;b.vz=0}
    b.spinRate*=.63;
   }
   b.y=b.w;b.vy=abs(b.vy)*.4;b.vx*=.65;b.vz*=.65;
  }
  if(b.y>b.w)b.spin+=dt*(b.spinRate||14)
 }
 for(let list of [blasts,trails,hits])for(let i=list.length-1;i>=0;i--){
  let b=list[i];b.t+=dt;
  if(b.t>(b.duration||2.15))list.splice(i,1)
 }
}
function lighting(){
 flares.begin();smoke.begin();
 for(const [x,y,z,r,c,g] of lanterns){
  const d=hypot(cam.position.x-x,cam.position.z-z);
  if(d>98)continue;glow(x,y,z,r,c,g/(1+d*.013));
  if(g>.5)glow(x,y,z,r*1.4,c,g*.45,.046)
 }
 for(let i=0;i<stageLights.length;i++)stageLights[i].w=0;
 for(let k=0;k<burners.length;k++){
  const [x,y,z]=burners[k];let intensity=1.06+.18*sin(clock*11+k*7)+.09*cos(clock*28);
  if(k<3)stageLights[k].set(x,y+.96,z,intensity*2.4);
  glow(x,y+1,z,9,0xff5a19,.49*intensity);
  for(let j=0;j<13;j++){
   let t=(clock*(j>6?.34:1.11)+j*.347)%1,d=j>6?2.6*t+1.91:1.72-t*.37;
   let a=j*7.784+clock*.39,sx=x+sin(j*6.95)*.72+.59*t,sy=y+.22+t*(j>6?5:2.35),sz=z+cos(j*3.97)*.66;
   smoke.put(sx,sy,sz,d,d*(j>6?1.3:1.55),.32*sin(a),j%8,j>6?.026:1.38-.98*t,0,0,(j>6?.34:.98)*smooth(1,.57,t)*smooth(0,.121,t))
  }
  for(let j=0;j<12;j++){let t=(clock*.43+j*.112)%1;glow(x+t*sin(j*3.14+clock)*1.83,y+4*t,z+sin(j)*1.06,.089,0xff9c3f,1-t,2)}
 }
 for(let i=0;i<6;i++){
  let t=(clock*.25+i*.178)%1;
  smoke.put(i%2?-8:8,.38+t*.9,i%3*13-13,4.7*t+.61,1.2+t,t*.43,i,0,0,0,.27*sin(t*PI))
 }
 for(const [k,b] of [...blasts].reverse().entries()){
  let {x,y,z,t,size:r}=b;
  if(k<2)stageLights[k+3].set(x,y+1,z,5*exp(-3.8*t));
  glow(x,y+.5,z,14*r,0xff6c1d,1.18*exp(-4*t));
  glow(x,y+.38,z,19*r,0xffcb81,exp(-7*t),.05);
  for(let j=0;j<14;j++){
   const rise=1-exp(-t*(5+j%3)),a=j*2.4,d=(1.78+j%3*.57)*r*(rise+.38*t);
   smoke.put(x+cos(a)*rise*r*1.67,y+t*(.95+j%4*.67)+rise*.63,z+sin(a)*rise*r*1.67,d,d,.24*t*sin(j)+j,j%8,max(0,1.37-1.83*t+j%3*.066),0,0,smooth(2.15,.66,t))
  }
 }
 for(const b of hits)glow(b.x,b.y,b.z,b.r,b.c,1-b.t/b.duration)
 if(kick>.06)stageLights[5].set(cam.position.x+sin(player.yaw),cam.position.y-.19,cam.position.z-cos(player.yaw),kick*2.5);
 let count=0; shellCount=0;
 for(const b of bits){
  const {x,y,z,w,spin:s}=b;
  let m=pieceMatrix.makeRotationFromEuler(euler.set(s,s*.6,s*.44)).setPosition(x,y,z);
  if(b.shell){
   if(shellCount<52){if(b.rest)m.makeRotationFromEuler(euler.set(0,s,PI/2)).setPosition(x,y,z);shells.setMatrixAt(shellCount++,m)}
  }else{
   if(!b.metal){
    m.lookAt(vec.set(x,y,z),new V(x+b.vx,y+b.vy,z+b.vz),cam.up);
    glow(x,y,z,w*7,0xff7320,min(.89,b.life*1.68))
   }
   m.scale(vec.set(w,w*.55,b.metal?w*1.6:w*min(10,hypot(b.vx,b.vy,b.vz)*.74)));
   scrap.setMatrixAt(count,m);scrap.setColorAt(count++,pieceColor.setHex(b.metal?0x3d3232:b.life>.2?0xffb437:0xf85412))
  }
 }
 for(let b of trails){
  const f=b.t/b.duration,m=pieceMatrix.lookAt(b.pos,b.end,cam.up),p=vec.lerpVectors(b.pos,b.end,.21+f*.74);
  m.setPosition(p);m.scale(vec.set(b.w,b.w,b.pos.distanceTo(b.end)*min(.42,2*(1-f))));
  scrap.setMatrixAt(count,m);scrap.setColorAt(count++,pieceColor.setHex(b.color))
 }
 scrap.count=count;groupUpdate(scrap);shells.count=shellCount;groupUpdate(shells);
 function groupUpdate(o){o.instanceMatrix.needsUpdate=true;if(o.instanceColor)o.instanceColor.needsUpdate=true}
 flares.end();smoke.end();
}
let audio,master,noiseSource;
function initAudio(){
 if(!soundOn)return;
 try{
  if(audio){audio.resume();master.gain.value=.73;return}
  audio=new (window.AudioContext||window.webkitAudioContext)();
  let limit=audio.createDynamicsCompressor();limit.connect(audio.destination);
  master=audio.createGain();master.gain.value=.73;master.connect(limit);
  noiseSource=audio.createBuffer(1,audio.sampleRate*2,audio.sampleRate);
  const buf=noiseSource.getChannelData(0);for(let j=0;j<buf.length;j++)buf[j]=Math.random()*2-1;
  const rain=audio.createBufferSource();rain.buffer=noiseSource;rain.loop=true;
  let f=audio.createBiquadFilter();f.type='lowpass';f.frequency.value=1230;
  let gain=audio.createGain();gain.gain.value=.044;rain.connect(f);f.connect(gain);gain.connect(master);rain.start()
 }catch{soundOn=0}
}
function ring(freq,duration,amount,delay=0,end=0,wave='sine'){
 if(!soundOn||!audio)return;
 let g=audio.createGain(),now=audio.currentTime+delay,osc;
 if(wave==='noise'){
  osc=audio.createBufferSource();osc.buffer=noiseSource;
  let f=audio.createBiquadFilter();f.type='lowpass';f.frequency.setValueAtTime(freq,now);f.frequency.exponentialRampToValueAtTime(end||freq,now+duration);osc.connect(f);f.connect(g)
 }else{
  osc=audio.createOscillator();osc.type=wave;osc.frequency.setValueAtTime(freq,now);osc.frequency.exponentialRampToValueAtTime(end||freq,now+duration);osc.connect(g)
 }
 g.gain.setValueAtTime(.0001,now);g.gain.exponentialRampToValueAtTime(amount,now+.006);g.gain.exponentialRampToValueAtTime(.0001,now+duration);
 g.connect(master);osc.start(now);osc.stop(now+duration+.01)
}
function boom(power=1){
 ring(2600,1.35,.86*power,0,90,'noise');ring(139,.87,.81*power,0,22);
 ring(470,.98,.61*power,.121,64,'noise');ring(71,1,.29*power,.09,29,'triangle')
}
function bark(index){
 ring(6800,.175,.62,0,180,'noise');ring(228,index===0?.24:.46,.53,0,37);
 ring(1120,index===0?.265:.55,.26,.055,140,'noise');
 ring(index===2?449:932,.069,.12,0,151,'triangle');
 if(index>0)ring(1460,.5,.31,.061,93,'noise')
}
function growl(v){
 ring(118,.79,v,0,34,'sawtooth');ring(106,.71,v*.86,0,28,'triangle');ring(566,1.04,v,.05,89,'noise')
}
// State and mobile-first survival loop
const devices=[
 {name:'VIPER',max:36,delay:.102,load:1.29,damage:27,pellets:1,spread:.006,c:0xe8cda3},
 {name:'EMBER',max:9,delay:.61,load:1.59,damage:29,pellets:7,spread:.083,c:0xffc288},
 {name:'HELIX',max:5,delay:.89,load:2.44,damage:152,pellets:1,spread:.003,c:0xefb975}
];
// Non-functional first-person art. Restyle the Sculta meshes, preserving their rig.
const viewPalettes=[
 [0x232529,0x303237,0x45474a,0x545755,0x333739,0x27292c],
 [0x292622,0x3c3830,0x514a3f,0x575751,0x62554a,0x362d25],
 [0x212521,0x313831,0x3d4437,0x566151,0x414f3c,0x2c332e]
];
function viewModel(d,i){
 const {p,ix}=models[d.name.toLowerCase()],b=new Batch(),pal=viewPalettes[i], used=ix.length;
 for(let j=0;j<used;j++){
  const v=ix[j]*4,x=p[v]*.001,y=p[v+1]*.001,z=p[v+2]*.001,k=p[v+3];
  const fore=smooth(-.10,-.49,z);
  const narrow=[.57,.44,.73][i];
  b.ix.push(j);b.p.push(x*mix(.80,narrow,fore),y*mix(.84,.63,fore),z);
  b.c.push(...rgb(k===14?pal[4]:k===15?pal[5]:pal[k%4]));
  b.k.push(0);b.uv.push(0,0);
 }
 // Small matte silhouettes read differently while keeping the same bounds.
 if(i===0)b.box(0,.103,-.125,.046,.031,.181,pal[2]);
 if(i===1)b.box(0,.075,-.337,.083,.029,.143,pal[4]);
 if(i===2)b.box(0,.139,-.057,.097,.052,.133,pal[2]);
 return new T.Mesh(b.build(),handMat);
}
const weaponRig=group(hands),projectors=devices.map((d,i)=>{
 const pivot=group(weaponRig);
 const m=viewModel(d,i);pivot.add(m);
 const prop=new Batch(), tint=viewPalettes[i][2];
 prop.box(0,-.044,0,.064,.076,.090,tint);
 prop.box(0,-.082,.012,.075,.015,.104,viewPalettes[i][5]);
 for(let j=-1;j<=1;j++)prop.box(j*.020,-.045,.047,.006,.054,.006,viewPalettes[i][1]);
 pivot.reloadProp=mesh(prop.build(),handMat,pivot);
 pivot.visible=false;return pivot;
});
const reloadHand=(()=>{
 const b=new Batch();
 b.box(0,0,.044,.096,.050,.116,0x2f3734);
 b.box(.014,.014,-.015,.088,.046,.070,0x4b5047);
 for(let i=0;i<4;i++)b.box(-.019+i*.019,.030,-.031,.014,.017,.054,0x585b50);
 const h=mesh(b.build(),handMat,weaponRig);h.visible=false;return h;
})();
function reloadPose(progress){
 const p=sat(progress);
 const tilt=smooth(0,.21,p)*(1-smooth(.78,1,p));
 const oldOut=smooth(.08,.42,p),newIn=smooth(.51,.88,p);
 const offset=p<.47?oldOut:1-newIn;
 return {tilt,offset,prop:p<.40||p>.53,hand:p>.45&&p<.97};
}
const haloTex=canvasTexture(96,96,ctx=>{
 let g=ctx.createRadialGradient(48,48,0,48,48,47);
 g.addColorStop(0,'#fffffd');g.addColorStop(.16,'#fff7b8e2');g.addColorStop(.4,'#ffa23e83');g.addColorStop(1,'#ff4f0000');
 ctx.fillStyle=g;ctx.fillRect(0,0,96,96)
});
const flashSprite=new T.Sprite(new T.SpriteMaterial({map:haloTex,transparent:true,depthWrite:false,blending:T.AdditiveBlending}));weaponRig.add(flashSprite);
const player={x:0,z:14,yaw:0,pitch:-.076,hp:100};
let queued=0,index=0,reloading=0,switchTime=0,cooldown=0,kick=0,trauma=0,injured=0,hitTime=0,hitKill=false,zoom=0,aiming=false,trigger=false,step=0,walk=0,dashTime=0,dashCd=0,axisX=0,axisY=0,mobs=0,phase=0,score=0,roundWait=0,showUntil=0,gnarlTimer=0,shots=0,roundSize=0,stamina=0,shootId=-1,stickId=-1,keys=new Set();
const origin=new V(),dir=new V(),v1=new V(),v2=new V(),v3=new V(),tmp=new V(),worldUp=new V(0,1,0);
let pending=[],currText={};
function notice(msg,time=1.7){
 $('notice').textContent=msg;showUntil=gameTime+time
}
function resetEffects(){
 pending.length=blasts.length=bits.length=trails.length=hits.length=0;
 kick=trauma=injured=hitTime=walk=step=zoom=0;aiming=false;showUntil=-1;
}
function resetActors(){
 for(let w of wrecks){w.t=-1;w.car.position.y=0;w.car.rotation.set(0,w.a,0,'YXZ')}
 burners.length=3;
 for(let e of actors){e.root.visible=false;e.life=e.hit=e.swipe=e.down=0;e.strike=false;e.elite=false;e.scale=1}
 for(let c of cells)c.visible=true;
}
function titleScene(){
 state='home';resetEffects();resetActors();clearInput();
 $('hud').hidden=$('overlay').hidden=true;$('home').hidden=false;$('record').textContent='KỶ LỤC  '+String(record).padStart(2,'0');
 for(let [i,x,z,yaw,t] of [[1,.83,12.21,-.68,1.34],[0,-1.52,3,.19,2.3],[3,1.82,1.55,-.14,5.1],[2,.45,-1,.15,1.4]]){
  let e=actors[i];Object.assign(e,{x,z,yaw,phase:t});e.root.visible=true;animate(e)
 }
 cam.fov=62;cam.updateProjectionMatrix();
}
function reset(){
 initAudio();resetActors();resetEffects();clearInput();
 state='live';$('home').hidden=$('overlay').hidden=true;$('hud').hidden=false;
 Object.assign(player,{x:0,z:14,yaw:0,pitch:-.073,hp:100});
 for(let d of devices)d.ammo=d.max;
 gameTime=score=phase=roundWait=dashCd=dashTime=cooldown=shots=0;
 gnarlTimer=2;pending=[];cam.fov=65;cam.updateProjectionMatrix();select(0);switchTime=0;cooldown=0;
 spawnWave();updateHUD();moveCam(0);
}
function select(i){
 index=(i+devices.length)%devices.length;switchTime=.27;reloading=0;cooldown=max(cooldown,.21);aiming=false;
 projectors.forEach((m,j)=>m.visible=j===index);$('model').textContent=devices[index].name;
 ring(1180,.14,.08,0,240,'noise');ring(1470,.12,.07,.095,380,'noise')
}
function reload(){
 let d=devices[index];if(reloading>0||d.ammo===d.max||switchTime>0)return;
 reloading=d.load;aiming=false;ring(2050,.23,.125,0,460,'noise');ring(2460,.24,.18,d.load-.32,510,'noise')
}
function dash(){
 if(dashCd>0)return;
 dashTime=.187;dashCd=2.62;ring(1530,.38,.26,0,122,'noise')
}
function pass(x,z,r,cell=true){
 if(!((abs(x)<8.96-r&&z>-45+r&&z<29.66-r)||(abs(x)<34.79-r&&abs(z+8)<7.82-r)))return false;
 for(const b of blocks)if(abs(x-b.x)<r+b.w&&abs(z-b.z)<r+b.d)return false;
 if(cell)for(const c of cells)if(c.visible&&abs(x-c.position.x)<.442+r&&abs(z-c.position.z)<.442+r)return false;
 return true
}
function move(ent,x,z,r){
 let changed=false;
 if(pass(ent.x+x,ent.z,r)){ent.x+=x;changed=true}
 if(pass(ent.x,ent.z+z,r)){ent.z+=z;changed=true}
 return changed
}
// Recompute a shared distance field around obstacles when the target changes cell.
const W=144,H=154,grid=new Int16Array(W*H),nav=new Int16Array(W*H),work=new Int16Array(W*H);
let navGoal=-1;
function cellId(x,z){return Math.round((z+46)*2)*W+Math.round((x+36)*2)}
function walkMap(){
 for(let i=0;i<W*H;i++)grid[i]=pass(i%W/2-36,floor(i/W)/2-46,.31)?-1:-2;
 navGoal=-1
}
const cardinals=[1,-1,W,-W],dirs=[1,-1,W,-W,W+1,W-1,-W+1,-W-1];
function flood(){
 let target=cellId(player.x,player.z);
 if(navGoal===target)return;
 nav.set(grid);navGoal=target;let n=1;work[0]=target;nav[target]=0;
 for(let i=0;i<n;i++){
  let c=work[i];
  for(let j of cardinals)if(nav[c+j]===-1){nav[c+j]=nav[c]+1;work[n++]=c+j}
 }
}
function place(e,i){
 const rotate=i*.36*(i%2?-1:1);
 for(let j=0;j<130;j++){
  let angle=player.yaw+rotate+j*2.4,d=j===0?8+i*1.38:ran(7.3,20);
  let x=player.x+sin(angle)*d,z=player.z-cos(angle)*d;
  if(phase===1&&j===0&&i<5){x=[-.23,2.34,-2.8,1.21,-1.67][i];z=[5.5,1.11,1.65,-2,-5][i]}
  if(!pass(x,z,.47)||nav[cellId(x,z)]<0||actors.some(a=>a!==e&&a.life>0&&hypot(x-a.x,z-a.z)<1.24))continue;
  e.x=x;e.z=z;return true
 }
 for(let j=0;j<nav.length;j++)if(nav[j]>16&&nav[j]<38){e.x=j%W/2-36;e.z=floor(j/W)/2-46;return true}
 return false
}
function spawnWave(){
 phase++;walkMap();flood();
 roundSize=[0,6,8,10,12][phase];mobs=roundSize;
 for(let i=0;i<roundSize;i++){
  let e=actors[i],elite=phase===4&&i===0,runner=i%3===1&&phase>1;
  Object.assign(e,{fx:0,fz:0,life:elite?845:runner?54:58+phase*9,scale:elite?1.45:ran(.94,1.065),elite,runner,speed:elite?1.31:runner?2.68:ran(1.03,1.38)+phase*.12,hit:0,swipe:0,down:0,phase:ran(0,6),attack:0,stuck:0});
  if(!place(e,i)){e.life=0;mobs--;continue}
  e.strike=false;e.yaw=atan2(player.x-e.x,player.z-e.z);e.root.visible=true;animate(e)
 }
 if(phase>1){player.hp=min(100,player.hp+30);for(let d of devices)d.ammo=d.max;reloading=0}
 notice(phase===1?'Giữ nút bắn, kéo để ngắm  •  Chạm tên vũ khí để đổi':phase===4?'Đợt cuối  /  Hạ Kẻ đột biến':'Đợt '+phase+'  /  Đã tiếp tế',2.6);
 ring(139,.55,.16,0,83,'triangle');ring(210,.6,.14,.24,70,'triangle')
}
function hurt(e,amount){
 if(e.life<=0)return;
 e.life-=amount;e.hit=1;hitTime=.145;hitKill=e.life<=0;
 if(hitKill){
  score++;mobs--;e.down=.001;
  ring(1150,.1,.09,.01,480);ring(1600,.14,.055,.065,900);
  if(!mobs)roundWait=phase===4?1.18:3.65
 }
}
function explode(cell){
 if(!cell.visible)return;
 cell.visible=false;walkMap();detonate(cell.position.x,1.01,cell.position.z,1.33,247);
}
function detonate(x,y,z,r,power){
 ignite(x,y,z,r);boom(.86);trauma=max(trauma,1.08);
 for(const w of wrecks)if(w.t<0&&hypot(w.x-x,w.z-z,y-1)<r*4.2){
  w.t=0;
  if(!w.burning)burners.push([w.x,1,w.z]);
  ignite(w.x,1.31,w.z,1.04);
 }
 for(const e of actors){
  if(e.life<=0)continue;
  const d=hypot(e.x-x,e.z-z);
  if(d>0&&d<r*5){e.fx=(e.x-x)*4/d;e.fz=(e.z-z)*4/d}
 }
 for(const e of actors)if(e.life>0){
  let d=hypot(x-e.x,z-e.z,1-y);if(d<r*5.2)hurt(e,power*(1-.74*sat(d/(5.2*r))))
 }
 for(const c of cells)if(c.visible&&hypot(x-c.position.x,z-c.position.z,y-1)<r*4.15)explode(c)
}
function shot(forced=false){
 const d=devices[index];if(state!=='live'||cooldown>0||reloading>0||switchTime>0){if(forced)queued=.34;return}queued=0;
 if(!d.ammo){reload();return}
 d.ammo--;shots++;cooldown=d.delay;kick=1;trauma=max(trauma,index===0?.25:.53);bark(index);
 cam.updateMatrixWorld();weaponRig.updateMatrixWorld();
 let point=weaponRig.localToWorld(new V(0,.01,-[.59,.68,.77][index])).applyMatrix4(cam.matrixWorld);
 let v=new V(1.63+ran(-.23,.33),1.46+ran(0,.84),ran(-.55,.55)).applyQuaternion(cam.quaternion);
 let start=weaponRig.localToWorld(new V(.083,-.016,-.18)).applyMatrix4(cam.matrixWorld);eject(start,v);
 origin.copy(cam.position);
 let hasHit=false;
 for(let pellet=0;pellet<d.pellets;pellet++){
  let spread=d.spread*(aiming?.54:1);
  dir.set(ran(-spread,spread),ran(-spread,spread),-1).normalize().applyQuaternion(cam.quaternion);
  let dist=dir.y<-.001?min(70,-origin.y/dir.y):70,victim=null,head=false;
  // Stop traces against concrete and vehicles in the combat area.
  for(const block of blocks){
   const a=(block.x-block.w-origin.x)/(dir.x||1e-6),b=(block.x+block.w-origin.x)/(dir.x||1e-6);
   const c=(block.z-block.d-origin.z)/(dir.z||1e-6),f=(block.z+block.d-origin.z)/(dir.z||1e-6);
   let entry=max(min(a,b),min(c,f));
   if(entry>0&&entry<dist&&entry<=min(max(a,b),max(c,f))&&origin.y+dir.y*entry<(block.y??(block.w>4?72:1.33)))dist=entry
  }
  function check(x,y,z,r,object,high){
   v1.set(x,y,z).sub(origin);let depth=v1.dot(dir);
   if(depth<0||depth>=dist)return;
   let radius=r+min(.42,depth*(aiming?.013:.032));
   if(v1.addScaledVector(dir,-depth).lengthSq()>radius*radius)return;
   dist=depth;victim=object;head=high
  }
  for(const e of actors)if(e.life>0){
   let s=e.scale;
   check(e.x,1.28*s,e.z,.405*s,e,false);check(e.x,.67*s,e.z,.34*s,e,false);
   check(e.x+sin(e.yaw)*.16,1.687*s,e.z+cos(e.yaw)*.16,.227*s,e,true)
  }
  for(const c of cells)if(c.visible)check(c.position.x,.806,c.position.z,.681,c,false);
  const end=dir.clone().multiplyScalar(dist).add(origin);
  if(index===2){
   const duration=min(.94,dist/32);
   pending.push({t:0,from:point,to:end,cell:victim?.isMesh?victim:null,duration,power:d.damage});
   continue
  }
  if(!victim)end.y=max(.03,end.y-.00048*dist*dist);
  if(victim?.isMesh){explode(victim);hasHit=true}

  else if(victim){hurt(victim,d.damage*(head?2.2:1));hasHit=true}
  if(dist<51){
   debris(end.x,end.y,end.z,pellet?2:7,false);
   hits.push({x:end.x,y:end.y,z:end.z,r:1.41,c:0xffad55,t:0,duration:.106})
  }
  trails.push({pos:point,end,color:pellet?0xffd198:d.c,w:index===2?.064:.015,t:0,duration:.074})
 }
 if(hasHit)ring(416,.071,.07,0,183,'triangle');
 if(d.ammo===0)reload()
}
function advanceActors(dt){
 flood();let closest=99,target=null;
 gnarlTimer-=dt;
 for(let e of actors){
  if(!e.root.visible)continue;
  if(abs(e.fx)+abs(e.fz)>.01){move(e,e.fx*dt,e.fz*dt,.26);e.fx*=exp(-dt*4.6);e.fz*=exp(-dt*4.6)}
  e.hit=max(0,e.hit-dt*6);e.swipe=max(0,e.swipe-dt*1.96);
  if(e.life<=0){
   e.down+=dt;if(e.down>2.7)e.root.visible=false;
   else{if(e.down>2)e.scale=max(.0001,e.scale*exp(-6*dt));animate(e)}
   continue;
  }
  let dx=player.x-e.x,dz=player.z-e.z,d=max(.001,hypot(dx,dz));
  if(d<closest){closest=d;target=e}
  e.attack-=dt;
  if(d>.94*e.scale){
   let ux=dx/d,uz=dz/d,t=e.speed*dt*(1-e.hit*.56);
   const id=cellId(e.x,e.z);
   let direct=true;
   for(let l=.43;l<min(6,d);l+=.58)if(!pass(e.x+ux*l,e.z+uz*l,.305)){direct=false;break}
   if((!direct||d>6)&&nav[id]>1){
    let best=Infinity;
    for(const j of dirs){
     if(nav[id+j]<0)continue;
     let x=(id+j)%W/2-36-e.x,z=floor((id+j)/W)/2-46-e.z,k=hypot(x,z);
     let p=nav[id+j]+k*.9-.1*(x*dx+z*dz)/d;
     if(k>.01&&p<best){best=p;ux=x/k;uz=z/k}
    }
   }
   for(const o of actors)if(e!==o&&o.life>0){
    let sx=e.x-o.x,sz=e.z-o.z,r=hypot(sx,sz);
    if(r<.74&&r>.01){ux+=sx/r*(.74-r)*2.42;uz+=sz/r*(.74-r)*2.42}
   }
   let ox=e.x,oz=e.z;
   move(e,ux*t,uz*t,.278);
   if(hypot(e.x-ox,e.z-oz)<t*.12)e.stuck+=dt;else e.stuck=0;
   if(e.stuck>4.4||d>44){if(place(e,e.id))e.stuck=0}
   let dest=atan2(ux,uz)-e.yaw;e.yaw+=atan2(sin(dest),cos(dest))*min(1,dt*8);
   e.phase+=dt*(3.2+e.speed*2.03)
  }else{
   e.yaw=atan2(dx,dz);e.phase+=dt*2.35;
   if(e.attack<=0){e.swipe=1;e.attack=e.runner?1.26:1.57;e.strike=true}
   if(e.strike&&e.swipe<.62){
    e.strike=false;
    if(injured<.01&&dashTime<=0){
     player.hp=max(0,player.hp-(e.elite?24:e.runner?9:13));injured=.65;trauma=1;
     ring(173,.34,.54,0,44,'triangle');growl(.054);
     if(player.hp<=0){complete(false);return}
    }
   }
  }
  animate(e);
 }
 if(closest<5.4&&gnarlTimer<0){growl(.044);gnarlTimer=ran(2.43,4.04)}
 if(target){
  let a=atan2(target.x-player.x,player.z-target.z)-player.yaw;
  $('threat').hidden=abs(atan2(sin(a),cos(a)))<.65;
  $('threat').style.transform='rotate('+a+'rad)'
 }else $('threat').hidden=true;
}

function moveCam(dt){
 const p=player;
 let shake=trauma*trauma;
 cam.position.set(p.x,1.598+walk*.047*abs(sin(step))+.004*sin(clock*2.4)-.16*sat(dashTime*8),p.z);
 cam.rotation.set(p.pitch+kick*(.031+.017*index)+shake*.019*sin(clock*143),-p.yaw+shake*.018*sin(clock*117),shake*.019*cos(clock*77)-walk*axisX*.024,'YXZ');
 let fov=65-zoom*21+dashTime*47;
 if(abs(cam.fov-fov)>.015){cam.fov=fov;cam.updateProjectionMatrix()}
 eye.fov=63-zoom*6;eye.updateProjectionMatrix();
 const loading=reloading>0,pose=reloadPose(loading?1-reloading/devices[index].load:0);
 const drop=sin(PI*switchTime/.27),tilt=loading?pose.tilt:0;
 const aim=smooth(0,1,zoom);
 const wx=mix(.237,0,aim),wy=mix(-.232,-.174,aim);
 weaponRig.position.set(wx+.017*walk*sin(step)+.048*tilt,wy+.009*walk*cos(step*2)-.19*drop-.067*tilt+sin(clock*2.6)*.003,-.553+.116*aim+kick*.064);
 weaponRig.rotation.set(.084-.086*aim+kick*(.061+index*.04)-drop*.39-.14*tilt,.147*(1-aim)+drop*.45+.28*tilt,-.042*(1-aim)+drop*.81+.51*tilt,'YXZ');
 const part=projectors[index].reloadProp, fall=loading?pose.offset:0;
 part.visible=!loading||pose.prop;part.position.set(.057*fall,-.082-.235*fall,-.068+.042*fall);part.rotation.z=.38*fall;
 reloadHand.visible=loading&&pose.hand;
 if(reloadHand.visible){reloadHand.position.set(-.081-.026*fall,-.177-.235*fall,-.053+.042*fall);reloadHand.rotation.z=-.24+.51*fall;}
 flashSprite.position.set(0,0,-[.61,.69,.78][index]);flashSprite.visible=kick>.19;
 flashSprite.scale.setScalar(kick*(index?.86:.54));flashSprite.material.opacity=kick;
 handMat.uniforms.flash.value=kick;
}
function textIf(id,s){if(currText[id]!==s){currText[id]=s;$(id).textContent=s}}
function updateHUD(){
 textIf('hp',player.hp);$('life').style.width=player.hp+'%';$('life').style.background=player.hp<36?'#ff5324':'';
 textIf('count',score+' HẠ');
 const d=devices[index];
 const label=reloading>0?'NẠP '+reloading.toFixed(1):d.ammo+' <small>/ '+d.max+'</small>';
 if(currText.ammo!==label){currText.ammo=label;$('ammo').innerHTML=label}
 const boss=actors[0],m=roundWait>0?(phase===4?'HOÀN TẤT':'TIẾP TẾ TRONG '+Math.ceil(roundWait)+'s'):'ĐỢT '+phase+' / 4 &nbsp; <span>◆</span> &nbsp; '+mobs+' MỤC TIÊU'+(boss.elite&&boss.life>0?' &nbsp; <span>'+Math.ceil(100*boss.life/845)+'%</span>':'');
 if(m!==currText.m){$('mission').innerHTML=m;currText.m=m}
 $('hit').style.opacity=sat(hitTime*14);$('hit').style.color=hitKill?'#ff613c':'white';
 $('hurt').style.opacity=min(.85,injured*1.56)+(player.hp<25?.14:0);
 $('notice').style.opacity=sat((showUntil-gameTime)*4);
 $('dash').style.opacity=dashCd>0?.3:1;
 $('aim').style.background=aiming?'#fd5c26ac':'';
 $('scope').style.setProperty('--aim',zoom.toFixed(2));
 $('scope').style.transform='translate(-50%,-50%) scale('+(1+kick*.72-zoom*.26)+')'
}
function simulate(dt){
 let p=player;
 gameTime+=dt;cooldown-=dt;injured=max(0,injured-dt);hitTime-=dt;dashCd-=dt;
 switchTime=max(0,switchTime-dt);kick*=exp(-dt*19);trauma*=exp(-dt*5);
 if(reloading>0){
  reloading=max(0,reloading-dt);
  if(!reloading)devices[index].ammo=devices[index].max
 }
 if(roundWait>0){
  roundWait-=dt;
  if(roundWait<=0){if(phase===4){complete(true);return}spawnWave()}
 }
 zoom=mix(zoom,aiming?1:0,1-exp(-dt*19));
 let x=axisX+(keys.has('KeyD')?1:0)-(keys.has('KeyA')?1:0),z=axisY+(keys.has('KeyW')?1:0)-(keys.has('KeyS')?1:0);
 if(dashTime>0&&abs(x)+abs(z)<.07)z=1;
 let mag=hypot(x,z),speed=(dashTime>0?13.6:aiming?2.18:4.2)*dt/max(1,mag),a=p.yaw;
 dashTime=max(0,dashTime-dt);
 walk=mix(walk,min(mag,1),sat(dt*10));step+=walk*dt*9;
 let mx=(x*cos(a)+z*sin(a))*speed,mz=(x*sin(a)-z*cos(a))*speed;
 move(p,mx/2,mz/2,.32);move(p,mx/2,mz/2,.32);
 for(const e of actors)if(e.life>0){
  const x=p.x-e.x,z=p.z-e.z,d=hypot(x,z);
  if(d>.002&&d<.69&&dashTime<=0)move(p,x/d*(.69-d),z/d*(.69-d),.32)
 }
 if(keys.has('ArrowLeft'))p.yaw-=2.16*dt;if(keys.has('ArrowRight'))p.yaw+=2.16*dt;
 moveCam(dt);
 if(trigger||keys.has('Space')||queued>0)shot();queued-=dt;
 advanceActors(dt);updateHUD()
}
// Quarter-resolution glare, then a film curve at native output resolution.
const filmTarget=new T.WebGLRenderTarget(4,4),blurA=new T.WebGLRenderTarget(4,4,{depthBuffer:false}),blurB=blurA.clone(),flatCamera=new T.OrthographicCamera(-1,1,1,-1,0,1);
function fullscreen(fragmentShader,params){
 const b=new T.Mesh(new T.PlaneGeometry(2,2),new T.ShaderMaterial({
  uniforms:uniforms(params),depthTest:false,depthWrite:false,
  vertexShader:`varying vec2 at;void main(){at=uv;gl_Position=vec4(position.xy,0.,1.);}`,
  fragmentShader:`varying vec2 at;uniform sampler2D frame;uniform vec2 stepUV;`+fragmentShader
 }));b.frustumCulled=false;return b
}
const bright=fullscreen(`
 vec3 light(vec2 p){
  vec3 c=texture2D(frame,p).rgb;
  return c*smoothstep(.5,1.,max(c.r,max(c.g,c.b)))*c;
 }
 void main(){
  vec2 v=stepUV;
  gl_FragColor=vec4((light(at+v)+light(at-v)+light(at+vec2(v.x,-v.y))+light(at+vec2(-v.x,v.y)))*.25,1.);
 }`,{frame:filmTarget.texture,stepUV:new T.Vector2()});
const blur=fullscreen(`
 void main(){
  vec3 s=.18*texture2D(frame,at).rgb;
  for(int i=1;i<=4;i++){
   vec2 d=stepUV*float(i)*1.8;
   s+=(.19-.035*float(i))*(texture2D(frame,at+d).rgb+texture2D(frame,at-d).rgb);
  }
  gl_FragColor=vec4(s,1.);
 }`,{frame:blurA.texture,stepUV:new T.Vector2()});
const grade=fullscreen(`
 uniform sampler2D halo;
 void main(){
  vec3 bloom=texture2D(halo,at).rgb;
  vec3 c=texture2D(frame,at).rgb;
  vec3 e=texture2D(frame,at+vec2(stepUV.x,0.)).rgb;
  vec3 w=texture2D(frame,at-vec2(stepUV.x,0.)).rgb;
  vec3 n=texture2D(frame,at+vec2(0.,stepUV.y)).rgb;
  vec3 s=texture2D(frame,at-vec2(0.,stepUV.y)).rgb;
  vec3 luma=vec3(.299,.587,.114);
  float center=dot(c,luma), east=dot(e,luma), west=dot(w,luma), north=dot(n,luma), south=dot(s,luma);
  float hi=max(center,max(max(east,west),max(north,south)));
  float lo=min(center,min(min(east,west),min(north,south)));
  float edge=smoothstep(max(.025,hi*.11),max(.10,hi*.28),hi-lo);
  float axis=smoothstep(.34,.66,(abs(2.*center-east-west)+.0001)/(abs(2.*center-east-west)+abs(2.*center-north-south)+.0002));
  vec3 across=mix((n+s)*.5,(e+w)*.5,axis);
  c=mix(c,across,edge*.27);
  c+=(1.-edge)*.14*(c-(e+w+n+s)*.25);
  c=mix(vec3(dot(c,vec3(.2126,.7152,.0722))),c,1.075);
  c=clamp((c-.19)*1.146+.166,0.,1.);
  c+=vec3(.011,.021,.033)*(1.-smoothstep(.0,.26,c.r));
  c+=bloom*.57;
  c+=.013*(fract(52.982*fract(.06711056*gl_FragCoord.x+.00583715*gl_FragCoord.y))-.5);
  gl_FragColor=vec4(c,1.);
 }`,{frame:filmTarget.texture,halo:blurA.texture,stepUV:new T.Vector2()});
function beginFilm(){
 const {width:w,height:h}=renderer.domElement;
 if(filmTarget.width!==w||filmTarget.height!==h||filmTarget.samples!==(level?min(renderer.capabilities.maxSamples,4):0)){
  filmTarget.samples=level?min(renderer.capabilities.maxSamples,4):0;
  filmTarget.setSize(w,h);blurA.setSize(Math.ceil(w/4),Math.ceil(h/4));blurB.setSize(blurA.width,blurA.height);
  grade.material.uniforms.stepUV.value.set(1/w,1/h);bright.material.uniforms.stepUV.value.set(1.16/w,1.16/h)
 }
 renderer.setRenderTarget(filmTarget)
}
function endFilm(){
 const u=blur.material.uniforms;
 renderer.setRenderTarget(blurA);renderer.render(bright,flatCamera);
 renderer.setRenderTarget(blurB);u.frame.value=blurA.texture;u.stepUV.value.set(1/blurA.width,0);renderer.render(blur,flatCamera);
 renderer.setRenderTarget(blurA);u.frame.value=blurB.texture;u.stepUV.value.set(0,.72/blurA.height);renderer.render(blur,flatCamera);
 renderer.setRenderTarget(null);renderer.render(grade,flatCamera)
}
function draw(){
 for(const t of traffic){if(state!=='paused')t.cab.position.y=t.y+(t.y>11?.21*sin(clock*1.46+t.v):0)}
 common.clk.value=clock;
 common.lens.value.set(renderer.domElement.width,renderer.domElement.height);
 shadowsNow();lighting();
 // Preserve full-resolution geometry; amortize the secondary scene pass.
 const stride=perfTier>=3?4:perfTier>=1||level===0?3:2;
 if(!reflectionFresh||frameNo%stride===0||state==='paused'||state==='end'){
  mirror.copy(cam,false);mirror.position.y=-cam.position.y;mirror.rotation.set(-cam.rotation.x,cam.rotation.y,-cam.rotation.z,'YXZ');
  ground.visible=shadowMesh.visible=false;renderer.setRenderTarget(reflection);renderer.clear();renderer.render(scene,mirror);
  ground.visible=shadowMesh.visible=true;renderer.setRenderTarget(null);reflectionFresh=true
 }
 beginFilm();renderer.clear();renderer.render(scene,cam);
 if(state==='live'||state==='paused'){renderer.clearDepth();renderer.render(hands,eye)}
 endFilm();frameNo++
}
function icon(id,d){
 $(id).innerHTML='<svg viewBox="0 0 24 24"><path d="'+d+'"/></svg>'
}
icon('settings','M12 2l2.2 3 3.7-.2.8 3.6L22 11l-2.3 3.1.1 3.6-3.6.9L13 22l-3.2-2.8-3.7.2-.8-3.6L2 13l2.3-3.1-.1-3.6 3.6-.9z M15.4 12a3.4 3.4 0 1 1-6.8 0 3.4 3.4 0 1 1 6.8 0');
icon('pause','M8 5v14M10 5v14M15 5v14M17 5v14');
icon('aim','M20 12a8 8 0 1 1-16 0 8 8 0 1 1 16 0 M12 1v6M12 17v6M1 12h6M17 12h6M12 12v.2');
icon('fire','M5 9V5h4m6 0h4v4m0 6v4h-4m-6 0H5v-4m11-3a4 4 0 1 1-8 0 4 4 0 1 1 8 0M12 12v.1');
icon('dash','M3 12h5M5 6h5M2 18h8M11 7l5 5-5 5m5-10 5 5-5 5');
icon('switch','M3 8h17l-4-4m5 12H4l4 4');
icon('reload','M4 11a8 8 0 0 1 14-4l2 3m0-6v6h-6M20 14a8 8 0 0 1-14 3l-2-3m0 6v-6h6');
function prefs(){
 icon('audio','M3 9h4l5-5v16l-5-5H3z '+(soundOn?'M15 8q4 4 0 8m3-11q7 7 0 14':'M16 9l6 6m0-6-6 6'));
 $('quality').lastElementChild.textContent=['Mượt','Cân bằng','Siêu nét'][level];
 $('sense').lastElementChild.textContent=['Chậm','Vừa','Nhanh'][sensitivity];
 $('sound').lastElementChild.textContent=soundOn?'Bật':'Tắt'
}
function mute(){
 soundOn=1-soundOn;if(soundOn)initAudio();if(master)master.gain.value=soundOn?.73:0;save('a',soundOn);prefs()
}
$('audio').onclick=$('sound').onclick=mute;
$('quality').onclick=()=>{level=(level+1)%3;save('q',level);perfTier=perfGood=0;perfElapsed=perfFrames=0;size();prefs();draw()};
$('sense').onclick=()=>{sensitivity=(sensitivity+1)%3;save('s',sensitivity);prefs()};
let lookId=-1,touchLook=null,lastX,lastY,stickOriginX,stickOriginY;
function beginTouchLook(x,y,ms){return {x,y,ms,speed:0,armed:false,px:0,py:0}}
function stepTouchLook(s,x,y,ms,isAiming){
 let dx=x-s.x,dy=y-s.y,elapsed=ms-s.ms;
 s.x=x;s.y=y;s.ms=ms;
 if(!s.armed){
  s.px+=dx;s.py+=dy;
  const distance=hypot(s.px,s.py);
  if(distance<=2.5)return null;
  s.armed=true;
  const scale=(distance-2.5)/distance;
  dx=s.px*scale;dy=s.py*scale;
 }
 const pixels=hypot(dx,dy);
 if(pixels===0)return null;
 const dt=max(4,min(55,elapsed||16.7));
 const instantaneous=min(2.6,pixels/dt);
 s.speed=elapsed>75||s.speed===0?instantaneous:mix(s.speed,instantaneous,1-exp(-dt/24));
 const gain=isAiming?mix(.71,1.00,smooth(.14,1.12,s.speed)):mix(.76,1.50,smooth(.13,1.22,s.speed));
 return [dx*gain,dy*gain];
}
function clearInput(){
 keys.clear();queued=0;trigger=false;lookId=shootId=stickId=-1;touchLook=null;axisX=axisY=0;$('nub').style.transform='';
 if(document.pointerLockElement)document.exitPointerLock()
}
function showPanel(title,desc,settings,label,run,quit=true){
 clearInput();$('overlay').hidden=false;$('hud').hidden=$('home').hidden=true;
 $('title').textContent=title;$('detail').textContent=desc;$('opts').hidden=!settings;
 if(settings&&availableBuild)updateStatus.textContent=state==='paused'?'Tải bản mới sẽ thoát trận hiện tại.':'Có bản mới, chưa tự tải lại.';$('go').textContent=label;$('go').onclick=run;
 $('quit').hidden=!quit;$('quit').onclick=titleScene
}
function pause(){
 if(state!=='live')return;state='paused';
 showPanel('Tạm dừng','',true,'TIẾP TỤC',()=>{state='live';$('overlay').hidden=true;$('hud').hidden=false;lastTime=performance.now();initAudio()})
}
function complete(won){
 state='end';if(score>record){record=score;save('r',record)}
 showPanel(won?'Đã giải cứu khu 07':'Nhiệm vụ thất bại','Đợt '+phase+'/4  •  Đã hạ '+score+' zombie trong '+Math.floor(gameTime)+' giây. Kỷ lục '+record+'.',false,'CHƠI LẠI',reset);
 ring(won?365:180,.86,.26,0,won?650:42,'triangle')
}
const buildValue=$('buildValue'),updateButton=$('updateButton'),updateStatus=$('updateStatus');
let availableBuild=null,checkingBuild=false;
buildValue.textContent=BUILD_VERSION;
updateButton.onclick=async()=>{
 if(checkingBuild)return;
 if(availableBuild){location.replace(updateHref(location.href,availableBuild,Date.now()));return}
 checkingBuild=true;updateButton.disabled=true;updateStatus.textContent='Đang kiểm tra…';
 const signal=new AbortController();
 const deadline=setTimeout(()=>signal.abort(),6500);
 try{
  const url=new URL('./version.json',location.href);
  url.searchParams.set('check',String(Date.now()));
  const response=await fetch(url,{cache:'no-store',mode:'same-origin',signal:signal.signal});
  if(!response.ok)throw Error('manifest');
  const body=await response.json(), comparison=compareBuild(body?.version,BUILD_VERSION);
  if(comparison===null)throw Error('version');
  if(comparison>0){
   availableBuild=body.version;
   updateButton.textContent='Tải bản '+availableBuild;
   updateStatus.textContent=state==='paused'?'Tải bản mới sẽ thoát trận hiện tại.':'Có bản mới, chưa tự tải lại.';
  }else if(comparison===0){updateStatus.textContent='Máy chủ báo đây là bản mới nhất.'}
  else{updateStatus.textContent='Máy chủ chưa đồng bộ. Thử lại sau.'}
 }catch{
  updateStatus.textContent='Chưa kiểm tra được. Thử lại sau.';
 }finally{
  clearTimeout(deadline);checkingBuild=false;updateButton.disabled=false;
 }
};
$('play').onclick=reset;$('pause').onclick=pause;
$('settings').onclick=()=>showPanel('Cài đặt','',true,'XONG',titleScene,false);
$('help').onclick=()=>showPanel('Giữ khu 07','Sống sót qua 4 đợt. Kéo cần trái để đi, vuốt bên phải để nhìn. Vuốt nhẹ để căn ngắm, vuốt nhanh để quay. Giữ và kéo nút bắn để vừa ngắm vừa bắn. Chạm tên vũ khí để đổi. Phá lõi đỏ để gây nổ. Mỗi đợt mới hồi 30 máu.',false,'VÀO TRẬN',reset);
function turn(dx,dy){
 let k=[.0033,.0054,.0074][sensitivity]*(aiming?.58:1)*Math.min(1.16,480/height);
 player.yaw+=dx*k;player.pitch=max(-1.32,min(1.12,player.pitch-dy*k*.81))
}
function capture(id,cb){
 $(id).addEventListener('pointerdown',ev=>{
  if(state!=='live')return;
  ev.preventDefault();try{ev.currentTarget.setPointerCapture(ev.pointerId)}catch{}cb(ev)
 })
}
function startLook(ev){if(lookId<0){
 lookId=ev.pointerId;lastX=ev.clientX;lastY=ev.clientY;
 touchLook=ev.pointerType==='touch'?beginTouchLook(lastX,lastY,ev.timeStamp):null;
}}
function fire(ev){
 if(shootId>=0)return;shootId=ev.pointerId;trigger=true;startLook(ev);shot(true)
}
function steer(ev){
 let dx=ev.clientX-stickOriginX,dy=ev.clientY-stickOriginY,r=$('stick').offsetWidth*.372,n=max(hypot(dx,dy),r);
 axisX=dx/n;axisY=-dy/n;
 $('nub').style.transform='translate('+axisX*r+'px,'+(-axisY*r)+'px)'
}
function startStick(ev,fixed){
 if(stickId>=0)return;stickId=ev.pointerId;const r=$('stick').getBoundingClientRect();
 stickOriginX=fixed?r.left+r.width/2:ev.clientX;stickOriginY=fixed?r.top+r.height/2:ev.clientY;steer(ev)
}
capture('stick',e=>startStick(e,true));capture('fire',fire);capture('weapon',()=>select(index+1));capture('reload',reload);capture('dash',dash);capture('aim',()=>aiming=!aiming);
capture('touch',ev=>{
 if(ev.pointerType==='mouse'){
  if(ev.button===2){aiming=!aiming;return}
  if(!document.pointerLockElement&&$('touch').requestPointerLock){try{$('touch').requestPointerLock()?.catch(()=>{})}catch{}}
  fire(ev)
 }else if(ev.clientX<width*.38)startStick(ev,false);else startLook(ev)
});
window.addEventListener('pointermove',e=>{
 if(state!=='live')return;
 if(document.pointerLockElement){turn(e.movementX*.45,e.movementY*.45);return}
 if(e.pointerId===lookId){
  if(touchLook){
   const samples=typeof e.getCoalescedEvents==='function'?e.getCoalescedEvents():null;
   for(const p of samples?.length?samples:[e]){
    const delta=stepTouchLook(touchLook,p.clientX,p.clientY,p.timeStamp,aiming);
    if(delta)turn(delta[0],delta[1]);
   }
  }else{turn(e.clientX-lastX,e.clientY-lastY);lastX=e.clientX;lastY=e.clientY}
 }
 if(e.pointerId===stickId)steer(e)
});
function release(ev){
 if(ev.pointerId===lookId){lookId=-1;touchLook=null;}
 if(ev.pointerId===stickId){stickId=-1;axisX=axisY=0;$('nub').style.transform=''}
 if(ev.pointerId===shootId){trigger=false;shootId=-1}
}
for(let evt of ['pointerup','pointercancel','lostpointercapture'])window.addEventListener(evt,release);
window.addEventListener('keydown',e=>{
 if(e.code==='Escape'){if(state==='live')pause();else if(state==='paused')$('go').click();return}
 if(state!=='live'||e.repeat)return;
 e.preventDefault();keys.add(e.code);if(e.code==='KeyR')reload();if(e.code==='KeyQ')select(index+1);if(e.code==='ShiftLeft')dash();
 if(['Digit1','Digit2','Digit3'].includes(e.code))select(+e.code[5]-1)
});
window.addEventListener('keyup',e=>keys.delete(e.code));
window.addEventListener('blur',pause);
window.addEventListener('contextmenu',e=>e.preventDefault());
document.addEventListener('visibilitychange',()=>{if(document.hidden){pause();audio?.suspend()}else if(soundOn)audio?.resume()});
let resizer=0;
function resize(){clearTimeout(resizer);resizer=setTimeout(()=>{if(innerHeight>innerWidth)pause();size();draw()},160)}
window.addEventListener('resize',resize);window.visualViewport?.addEventListener('resize',resize);
$('game').addEventListener('webglcontextlost',ev=>{ev.preventDefault();pause();window.failure('WebGL 2')});
let perfElapsed=0,perfFrames=0,beat=0;
$('perf').hidden=!SHOW_FPS;
function loop(now){
 let elapsed=(now-lastTime)/1000;lastTime=now;
 if(state==='paused'||state==='end'||document.hidden||innerWidth<innerHeight){perfElapsed=perfFrames=perfGood=0;requestAnimationFrame(loop);return}
 let dt=min(.054,max(0,elapsed));clock+=dt;
 if(state==='live'){
  if(dt>.027){simulate(dt/2);if(state==='live')simulate(dt/2)}else simulate(dt);
  updateFX(dt);
  if(elapsed>.001){perfElapsed+=min(.35,elapsed);perfFrames++}
  if(perfElapsed>=1.75&&perfFrames>0){
   const fps=perfFrames/perfElapsed;
   const [next,good]=nextTier(perfTier,fps,perfGood);
   perfGood=good;if(next!==perfTier){perfTier=next;size()}
   if(SHOW_FPS)$('perf').textContent=Math.round(fps)+' FPS · '+Math.round(100*PERF_SCALES[perfTier])+'%';
   perfElapsed=perfFrames=0;
  }
  beat-=dt;
  if(beat<=0){ring(player.hp<34?70:55,.52,.072,0,34);ring(56,.29,.044,.195,31);beat=player.hp<34?.67:1.52}
 }else{
  cam.position.set(.047*sin(clock*.37),1.305+.019*sin(clock*.63),13.42+.055*sin(clock*.45));
  cam.rotation.set(.074,-.03+.014*sin(clock*.39),-.016,'YXZ');
  for(const e of actors)if(e.root.visible){e.phase=e.id===1?1.68+.59*sin(clock*.9):e.phase+dt*.66;animate(e)}
 }
 for(let t of traffic){t.cab.position.x+=t.v*dt;if(t.cab.position.x>106)t.cab.position.x=-128;if(t.cab.position.x<-129)t.cab.position.x=105}
 draw();requestAnimationFrame(loop)
}
$('progress').style.width='96%';prefs();titleScene();loop(performance.now());requestAnimationFrame(()=>requestAnimationFrame(()=>{$('boot').hidden=true}));
}
start().catch(window.failure)
