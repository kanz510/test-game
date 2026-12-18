var ed=Object.defineProperty;var id=(s,t,e)=>t in s?ed(s,t,{enumerable:!0,configurable:!0,writable:!0,value:e}):s[t]=e;var _=(s,t,e)=>id(s,typeof t!="symbol"?t+"":t,e);(function(){const t=document.createElement("link").relList;if(t&&t.supports&&t.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))i(n);new MutationObserver(n=>{for(const a of n)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&i(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const a={};return n.integrity&&(a.integrity=n.integrity),n.referrerPolicy&&(a.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?a.credentials="include":n.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function i(n){if(n.ep)return;n.ep=!0;const a=e(n);fetch(n.href,a)}})();/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const pl="175",is={ROTATE:0,DOLLY:1,PAN:2},Kn={ROTATE:0,PAN:1,DOLLY_PAN:2,DOLLY_ROTATE:3},nd=0,Zl=1,sd=2,Gh=1,ml=2,Fi=3,Hi=0,Ve=1,Ce=2,Bi=0,ns=1,gi=2,Jl=3,Ql=4,ad=5,_n=100,rd=101,od=102,ld=103,cd=104,hd=200,ud=201,dd=202,fd=203,yo=204,Mo=205,pd=206,md=207,gd=208,vd=209,_d=210,bd=211,xd=212,yd=213,Md=214,So=0,wo=1,To=2,os=3,Eo=4,Ao=5,Ro=6,Co=7,Vh=0,Sd=1,wd=2,nn=0,Wh=1,Xh=2,$h=3,mr=4,qh=5,Yh=6,jh=7,tc="attached",Td="detached",Kh=300,ls=301,cs=302,Po=303,Lo=304,gr=306,sn=1e3,ai=1001,ar=1002,Le=1003,Zh=1004,Ns=1005,ze=1006,qa=1007,mi=1008,zi=1009,Jh=1010,Qh=1011,Vs=1012,gl=1013,Mn=1014,ri=1015,Mi=1016,vl=1017,_l=1018,Ws=1020,tu=35902,eu=1021,iu=1022,Ge=1023,nu=1024,su=1025,hs=1026,Xs=1027,bl=1028,xl=1029,au=1030,yl=1031,Ml=1033,Ya=33776,ja=33777,Ka=33778,Za=33779,Do=35840,Io=35841,Fo=35842,ko=35843,No=36196,Uo=37492,Bo=37496,Oo=37808,Ho=37809,zo=37810,Go=37811,Vo=37812,Wo=37813,Xo=37814,$o=37815,qo=37816,Yo=37817,jo=37818,Ko=37819,Zo=37820,Jo=37821,Ja=36492,Qo=36494,tl=36495,ru=36283,el=36284,il=36285,nl=36286,Ed=2200,Ad=2201,Rd=2202,$s=2300,qs=2301,wr=2302,Zn=2400,Jn=2401,rr=2402,Sl=2500,Cd=2501,Pd=0,ou=1,sl=2,Ld=3200,Dd=3201,lu=0,Id=1,Qi="",Me="srgb",We="srgb-linear",or="linear",ie="srgb",En=7680,ec=519,Fd=512,kd=513,Nd=514,cu=515,Ud=516,Bd=517,Od=518,Hd=519,al=35044,lr=35048,ic="300 es",Ui=2e3,cr=2001;class rn{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[t]===void 0&&(i[t]=[]),i[t].indexOf(e)===-1&&i[t].push(e)}hasEventListener(t,e){const i=this._listeners;return i===void 0?!1:i[t]!==void 0&&i[t].indexOf(e)!==-1}removeEventListener(t,e){const i=this._listeners;if(i===void 0)return;const n=i[t];if(n!==void 0){const a=n.indexOf(e);a!==-1&&n.splice(a,1)}}dispatchEvent(t){const e=this._listeners;if(e===void 0)return;const i=e[t.type];if(i!==void 0){t.target=this;const n=i.slice(0);for(let a=0,r=n.length;a<r;a++)n[a].call(this,t);t.target=null}}}const Fe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let nc=1234567;const Hs=Math.PI/180,us=180/Math.PI;function vi(){const s=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(Fe[s&255]+Fe[s>>8&255]+Fe[s>>16&255]+Fe[s>>24&255]+"-"+Fe[t&255]+Fe[t>>8&255]+"-"+Fe[t>>16&15|64]+Fe[t>>24&255]+"-"+Fe[e&63|128]+Fe[e>>8&255]+"-"+Fe[e>>16&255]+Fe[e>>24&255]+Fe[i&255]+Fe[i>>8&255]+Fe[i>>16&255]+Fe[i>>24&255]).toLowerCase()}function Nt(s,t,e){return Math.max(t,Math.min(e,s))}function wl(s,t){return(s%t+t)%t}function zd(s,t,e,i,n){return i+(s-t)*(n-i)/(e-t)}function Gd(s,t,e){return s!==t?(e-s)/(t-s):0}function zs(s,t,e){return(1-e)*s+e*t}function Vd(s,t,e,i){return zs(s,t,1-Math.exp(-e*i))}function Wd(s,t=1){return t-Math.abs(wl(s,t*2)-t)}function Xd(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*(3-2*s))}function $d(s,t,e){return s<=t?0:s>=e?1:(s=(s-t)/(e-t),s*s*s*(s*(s*6-15)+10))}function qd(s,t){return s+Math.floor(Math.random()*(t-s+1))}function Yd(s,t){return s+Math.random()*(t-s)}function jd(s){return s*(.5-Math.random())}function Kd(s){s!==void 0&&(nc=s);let t=nc+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Zd(s){return s*Hs}function Jd(s){return s*us}function Qd(s){return(s&s-1)===0&&s!==0}function tf(s){return Math.pow(2,Math.ceil(Math.log(s)/Math.LN2))}function ef(s){return Math.pow(2,Math.floor(Math.log(s)/Math.LN2))}function nf(s,t,e,i,n){const a=Math.cos,r=Math.sin,o=a(e/2),l=r(e/2),c=a((t+i)/2),h=r((t+i)/2),u=a((t-i)/2),d=r((t-i)/2),f=a((i-t)/2),g=r((i-t)/2);switch(n){case"XYX":s.set(o*h,l*u,l*d,o*c);break;case"YZY":s.set(l*d,o*h,l*u,o*c);break;case"ZXZ":s.set(l*u,l*d,o*h,o*c);break;case"XZX":s.set(o*h,l*g,l*f,o*c);break;case"YXY":s.set(l*f,o*h,l*g,o*c);break;case"ZYZ":s.set(l*g,l*f,o*h,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+n)}}function pi(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return s/4294967295;case Uint16Array:return s/65535;case Uint8Array:return s/255;case Int32Array:return Math.max(s/2147483647,-1);case Int16Array:return Math.max(s/32767,-1);case Int8Array:return Math.max(s/127,-1);default:throw new Error("Invalid component type.")}}function ne(s,t){switch(t.constructor){case Float32Array:return s;case Uint32Array:return Math.round(s*4294967295);case Uint16Array:return Math.round(s*65535);case Uint8Array:return Math.round(s*255);case Int32Array:return Math.round(s*2147483647);case Int16Array:return Math.round(s*32767);case Int8Array:return Math.round(s*127);default:throw new Error("Invalid component type.")}}const fi={DEG2RAD:Hs,RAD2DEG:us,generateUUID:vi,clamp:Nt,euclideanModulo:wl,mapLinear:zd,inverseLerp:Gd,lerp:zs,damp:Vd,pingpong:Wd,smoothstep:Xd,smootherstep:$d,randInt:qd,randFloat:Yd,randFloatSpread:jd,seededRandom:Kd,degToRad:Zd,radToDeg:Jd,isPowerOfTwo:Qd,ceilPowerOfTwo:tf,floorPowerOfTwo:ef,setQuaternionFromProperEuler:nf,normalize:ne,denormalize:pi};class nt{constructor(t=0,e=0){nt.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){const e=this.x,i=this.y,n=t.elements;return this.x=n[0]*e+n[3]*i+n[6],this.y=n[1]*e+n[4]*i+n[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Nt(this.x,t.x,e.x),this.y=Nt(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Nt(this.x,t,e),this.y=Nt(this.y,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Nt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y;return e*e+i*i}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){const i=Math.cos(e),n=Math.sin(e),a=this.x-t.x,r=this.y-t.y;return this.x=a*i-r*n+t.x,this.y=a*n+r*i+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class It{constructor(t,e,i,n,a,r,o,l,c){It.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,c)}set(t,e,i,n,a,r,o,l,c){const h=this.elements;return h[0]=t,h[1]=n,h[2]=o,h[3]=e,h[4]=a,h[5]=l,h[6]=i,h[7]=r,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],this}extractBasis(t,e,i){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(t){const e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[3],l=i[6],c=i[1],h=i[4],u=i[7],d=i[2],f=i[5],g=i[8],v=n[0],m=n[3],p=n[6],b=n[1],y=n[4],x=n[7],C=n[2],E=n[5],A=n[8];return a[0]=r*v+o*b+l*C,a[3]=r*m+o*y+l*E,a[6]=r*p+o*x+l*A,a[1]=c*v+h*b+u*C,a[4]=c*m+h*y+u*E,a[7]=c*p+h*x+u*A,a[2]=d*v+f*b+g*C,a[5]=d*m+f*y+g*E,a[8]=d*p+f*x+g*A,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*r*h-e*o*c-i*a*h+i*o*l+n*a*c-n*r*l}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*r-o*c,d=o*l-h*a,f=c*a-r*l,g=e*u+i*d+n*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);const v=1/g;return t[0]=u*v,t[1]=(n*c-h*i)*v,t[2]=(o*i-n*r)*v,t[3]=d*v,t[4]=(h*e-n*l)*v,t[5]=(n*a-o*e)*v,t[6]=f*v,t[7]=(i*l-c*e)*v,t[8]=(r*e-i*a)*v,this}transpose(){let t;const e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){const e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,i,n,a,r,o){const l=Math.cos(a),c=Math.sin(a);return this.set(i*l,i*c,-i*(l*r+c*o)+r+t,-n*c,n*l,-n*(-c*r+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Tr.makeScale(t,e)),this}rotate(t){return this.premultiply(Tr.makeRotation(-t)),this}translate(t,e){return this.premultiply(Tr.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,i,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<9;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<9;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t}clone(){return new this.constructor().fromArray(this.elements)}}const Tr=new It;function hu(s){for(let t=s.length-1;t>=0;--t)if(s[t]>=65535)return!0;return!1}function Ys(s){return document.createElementNS("http://www.w3.org/1999/xhtml",s)}function sf(){const s=Ys("canvas");return s.style.display="block",s}const sc={};function Qa(s){s in sc||(sc[s]=!0,console.warn(s))}function af(s,t,e){return new Promise(function(i,n){function a(){switch(s.clientWaitSync(t,s.SYNC_FLUSH_COMMANDS_BIT,0)){case s.WAIT_FAILED:n();break;case s.TIMEOUT_EXPIRED:setTimeout(a,e);break;default:i()}}setTimeout(a,e)})}function rf(s){const t=s.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function of(s){const t=s.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}const ac=new It().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),rc=new It().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function lf(){const s={enabled:!0,workingColorSpace:We,spaces:{},convert:function(n,a,r){return this.enabled===!1||a===r||!a||!r||(this.spaces[a].transfer===ie&&(n.r=Oi(n.r),n.g=Oi(n.g),n.b=Oi(n.b)),this.spaces[a].primaries!==this.spaces[r].primaries&&(n.applyMatrix3(this.spaces[a].toXYZ),n.applyMatrix3(this.spaces[r].fromXYZ)),this.spaces[r].transfer===ie&&(n.r=ss(n.r),n.g=ss(n.g),n.b=ss(n.b))),n},fromWorkingColorSpace:function(n,a){return this.convert(n,this.workingColorSpace,a)},toWorkingColorSpace:function(n,a){return this.convert(n,a,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===Qi?or:this.spaces[n].transfer},getLuminanceCoefficients:function(n,a=this.workingColorSpace){return n.fromArray(this.spaces[a].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,a,r){return n.copy(this.spaces[a].toXYZ).multiply(this.spaces[r].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],i=[.3127,.329];return s.define({[We]:{primaries:t,whitePoint:i,transfer:or,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:Me},outputColorSpaceConfig:{drawingBufferColorSpace:Me}},[Me]:{primaries:t,whitePoint:i,transfer:ie,toXYZ:ac,fromXYZ:rc,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:Me}}}),s}const Ht=lf();function Oi(s){return s<.04045?s*.0773993808:Math.pow(s*.9478672986+.0521327014,2.4)}function ss(s){return s<.0031308?s*12.92:1.055*Math.pow(s,.41666)-.055}let An;class cf{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let i;if(t instanceof HTMLCanvasElement)i=t;else{An===void 0&&(An=Ys("canvas")),An.width=t.width,An.height=t.height;const n=An.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),i=An}return i.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){const e=Ys("canvas");e.width=t.width,e.height=t.height;const i=e.getContext("2d");i.drawImage(t,0,0,t.width,t.height);const n=i.getImageData(0,0,t.width,t.height),a=n.data;for(let r=0;r<a.length;r++)a[r]=Oi(a[r]/255)*255;return i.putImageData(n,0,0),e}else if(t.data){const e=t.data.slice(0);for(let i=0;i<e.length;i++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[i]=Math.floor(Oi(e[i]/255)*255):e[i]=Oi(e[i]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}}let hf=0;class Tl{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:hf++}),this.uuid=vi(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];const i={uuid:this.uuid,url:""},n=this.data;if(n!==null){let a;if(Array.isArray(n)){a=[];for(let r=0,o=n.length;r<o;r++)n[r].isDataTexture?a.push(Er(n[r].image)):a.push(Er(n[r]))}else a=Er(n);i.url=a}return e||(t.images[this.uuid]=i),i}}function Er(s){return typeof HTMLImageElement<"u"&&s instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&s instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&s instanceof ImageBitmap?cf.getDataURL(s):s.data?{data:Array.from(s.data),width:s.width,height:s.height,type:s.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let uf=0;class Ae extends rn{constructor(t=Ae.DEFAULT_IMAGE,e=Ae.DEFAULT_MAPPING,i=ai,n=ai,a=ze,r=mi,o=Ge,l=zi,c=Ae.DEFAULT_ANISOTROPY,h=Qi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:uf++}),this.uuid=vi(),this.name="",this.source=new Tl(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=i,this.wrapT=n,this.magFilter=a,this.minFilter=r,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new nt(0,0),this.repeat=new nt(1,1),this.center=new nt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new It,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){const e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),e||(t.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Kh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case sn:t.x=t.x-Math.floor(t.x);break;case ai:t.x=t.x<0?0:1;break;case ar:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case sn:t.y=t.y-Math.floor(t.y);break;case ai:t.y=t.y<0?0:1;break;case ar:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}}Ae.DEFAULT_IMAGE=null;Ae.DEFAULT_MAPPING=Kh;Ae.DEFAULT_ANISOTROPY=1;class Kt{constructor(t=0,e=0,i=0,n=1){Kt.prototype.isVector4=!0,this.x=t,this.y=e,this.z=i,this.w=n}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,i,n){return this.x=t,this.y=e,this.z=i,this.w=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=this.w,r=t.elements;return this.x=r[0]*e+r[4]*i+r[8]*n+r[12]*a,this.y=r[1]*e+r[5]*i+r[9]*n+r[13]*a,this.z=r[2]*e+r[6]*i+r[10]*n+r[14]*a,this.w=r[3]*e+r[7]*i+r[11]*n+r[15]*a,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);const e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,i,n,a;const l=t.elements,c=l[0],h=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;const y=(c+1)/2,x=(f+1)/2,C=(p+1)/2,E=(h+d)/4,A=(u+v)/4,L=(g+m)/4;return y>x&&y>C?y<.01?(i=0,n=.707106781,a=.707106781):(i=Math.sqrt(y),n=E/i,a=A/i):x>C?x<.01?(i=.707106781,n=0,a=.707106781):(n=Math.sqrt(x),i=E/n,a=L/n):C<.01?(i=.707106781,n=.707106781,a=0):(a=Math.sqrt(C),i=A/a,n=L/a),this.set(i,n,a,e),this}let b=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-h)*(d-h));return Math.abs(b)<.001&&(b=1),this.x=(m-g)/b,this.y=(u-v)/b,this.z=(d-h)/b,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Nt(this.x,t.x,e.x),this.y=Nt(this.y,t.y,e.y),this.z=Nt(this.z,t.z,e.z),this.w=Nt(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Nt(this.x,t,e),this.y=Nt(this.y,t,e),this.z=Nt(this.z,t,e),this.w=Nt(this.w,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this.w=t.w+(e.w-t.w)*i,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class df extends rn{constructor(t=1,e=1,i={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Kt(0,0,t,e),this.scissorTest=!1,this.viewport=new Kt(0,0,t,e);const n={width:t,height:e,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:ze,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const a=new Ae(n,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);a.flipY=!1,a.generateMipmaps=i.generateMipmaps,a.internalFormat=i.internalFormat,this.textures=[];const r=i.count;for(let o=0;o<r;o++)this.textures[o]=a.clone(),this.textures[o].isRenderTargetTexture=!0,this.textures[o].renderTarget=this;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this._depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,i=1){if(this.width!==t||this.height!==e||this.depth!==i){this.width=t,this.height=e,this.depth=i;for(let n=0,a=this.textures.length;n<a;n++)this.textures[n].image.width=t,this.textures[n].image.height=e,this.textures[n].image.depth=i;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,i=t.textures.length;e<i;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;const n=Object.assign({},t.textures[e].image);this.textures[e].source=new Tl(n)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class Je extends df{constructor(t=1,e=1,i={}){super(t,e,i),this.isWebGLRenderTarget=!0}}class uu extends Ae{constructor(t=null,e=1,i=1,n=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Le,this.minFilter=Le,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}}class ff extends Ae{constructor(t=null,e=1,i=1,n=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:i,depth:n},this.magFilter=Le,this.minFilter=Le,this.wrapR=ai,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class De{constructor(t=0,e=0,i=0,n=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=i,this._w=n}static slerpFlat(t,e,i,n,a,r,o){let l=i[n+0],c=i[n+1],h=i[n+2],u=i[n+3];const d=a[r+0],f=a[r+1],g=a[r+2],v=a[r+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||c!==f||h!==g){let m=1-o;const p=l*d+c*f+h*g+u*v,b=p>=0?1:-1,y=1-p*p;if(y>Number.EPSILON){const C=Math.sqrt(y),E=Math.atan2(C,p*b);m=Math.sin(m*E)/C,o=Math.sin(o*E)/C}const x=o*b;if(l=l*m+d*x,c=c*m+f*x,h=h*m+g*x,u=u*m+v*x,m===1-o){const C=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=C,c*=C,h*=C,u*=C}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,i,n,a,r){const o=i[n],l=i[n+1],c=i[n+2],h=i[n+3],u=a[r],d=a[r+1],f=a[r+2],g=a[r+3];return t[e]=o*g+h*u+l*f-c*d,t[e+1]=l*g+h*d+c*u-o*f,t[e+2]=c*g+h*f+o*d-l*u,t[e+3]=h*g-o*u-l*d-c*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,i,n){return this._x=t,this._y=e,this._z=i,this._w=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){const i=t._x,n=t._y,a=t._z,r=t._order,o=Math.cos,l=Math.sin,c=o(i/2),h=o(n/2),u=o(a/2),d=l(i/2),f=l(n/2),g=l(a/2);switch(r){case"XYZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"YXZ":this._x=d*h*u+c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"ZXY":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u-d*f*g;break;case"ZYX":this._x=d*h*u-c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u+d*f*g;break;case"YZX":this._x=d*h*u+c*f*g,this._y=c*f*u+d*h*g,this._z=c*h*g-d*f*u,this._w=c*h*u-d*f*g;break;case"XZY":this._x=d*h*u-c*f*g,this._y=c*f*u-d*h*g,this._z=c*h*g+d*f*u,this._w=c*h*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+r)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){const i=e/2,n=Math.sin(i);return this._x=t.x*n,this._y=t.y*n,this._z=t.z*n,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(t){const e=t.elements,i=e[0],n=e[4],a=e[8],r=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],d=i+o+u;if(d>0){const f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(h-l)*f,this._y=(a-c)*f,this._z=(r-n)*f}else if(i>o&&i>u){const f=2*Math.sqrt(1+i-o-u);this._w=(h-l)/f,this._x=.25*f,this._y=(n+r)/f,this._z=(a+c)/f}else if(o>u){const f=2*Math.sqrt(1+o-i-u);this._w=(a-c)/f,this._x=(n+r)/f,this._y=.25*f,this._z=(l+h)/f}else{const f=2*Math.sqrt(1+u-i-o);this._w=(r-n)/f,this._x=(a+c)/f,this._y=(l+h)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let i=t.dot(e)+1;return i<Number.EPSILON?(i=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=i):(this._x=0,this._y=-t.z,this._z=t.y,this._w=i)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=i),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Nt(this.dot(t),-1,1)))}rotateTowards(t,e){const i=this.angleTo(t);if(i===0)return this;const n=Math.min(1,e/i);return this.slerp(t,n),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){const i=t._x,n=t._y,a=t._z,r=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=i*h+r*o+n*c-a*l,this._y=n*h+r*l+a*o-i*c,this._z=a*h+r*c+i*l-n*o,this._w=r*h-i*o-n*l-a*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);const i=this._x,n=this._y,a=this._z,r=this._w;let o=r*t._w+i*t._x+n*t._y+a*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=r,this._x=i,this._y=n,this._z=a,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-e;return this._w=f*r+e*this._w,this._x=f*i+e*this._x,this._y=f*n+e*this._y,this._z=f*a+e*this._z,this.normalize(),this}const c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,d=Math.sin(e*h)/c;return this._w=r*u+this._w*d,this._x=i*u+this._x*d,this._y=n*u+this._y*d,this._z=a*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,i){return this.copy(t).slerp(e,i)}random(){const t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),i=Math.random(),n=Math.sqrt(1-i),a=Math.sqrt(i);return this.set(n*Math.sin(t),n*Math.cos(t),a*Math.sin(e),a*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class R{constructor(t=0,e=0,i=0){R.prototype.isVector3=!0,this.x=t,this.y=e,this.z=i}set(t,e,i){return i===void 0&&(i=this.z),this.x=t,this.y=e,this.z=i,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(oc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(oc.setFromAxisAngle(t,e))}applyMatrix3(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[3]*i+a[6]*n,this.y=a[1]*e+a[4]*i+a[7]*n,this.z=a[2]*e+a[5]*i+a[8]*n,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){const e=this.x,i=this.y,n=this.z,a=t.elements,r=1/(a[3]*e+a[7]*i+a[11]*n+a[15]);return this.x=(a[0]*e+a[4]*i+a[8]*n+a[12])*r,this.y=(a[1]*e+a[5]*i+a[9]*n+a[13])*r,this.z=(a[2]*e+a[6]*i+a[10]*n+a[14])*r,this}applyQuaternion(t){const e=this.x,i=this.y,n=this.z,a=t.x,r=t.y,o=t.z,l=t.w,c=2*(r*n-o*i),h=2*(o*e-a*n),u=2*(a*i-r*e);return this.x=e+l*c+r*u-o*h,this.y=i+l*h+o*c-a*u,this.z=n+l*u+a*h-r*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){const e=this.x,i=this.y,n=this.z,a=t.elements;return this.x=a[0]*e+a[4]*i+a[8]*n,this.y=a[1]*e+a[5]*i+a[9]*n,this.z=a[2]*e+a[6]*i+a[10]*n,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Nt(this.x,t.x,e.x),this.y=Nt(this.y,t.y,e.y),this.z=Nt(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Nt(this.x,t,e),this.y=Nt(this.y,t,e),this.z=Nt(this.z,t,e),this}clampLength(t,e){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Nt(i,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,i){return this.x=t.x+(e.x-t.x)*i,this.y=t.y+(e.y-t.y)*i,this.z=t.z+(e.z-t.z)*i,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){const i=t.x,n=t.y,a=t.z,r=e.x,o=e.y,l=e.z;return this.x=n*l-a*o,this.y=a*r-i*l,this.z=i*o-n*r,this}projectOnVector(t){const e=t.lengthSq();if(e===0)return this.set(0,0,0);const i=t.dot(this)/e;return this.copy(t).multiplyScalar(i)}projectOnPlane(t){return Ar.copy(this).projectOnVector(t),this.sub(Ar)}reflect(t){return this.sub(Ar.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){const e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;const i=this.dot(t)/e;return Math.acos(Nt(i,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){const e=this.x-t.x,i=this.y-t.y,n=this.z-t.z;return e*e+i*i+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,i){const n=Math.sin(e)*t;return this.x=n*Math.sin(i),this.y=Math.cos(e)*t,this.z=n*Math.cos(i),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,i){return this.x=t*Math.sin(e),this.y=i,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){const e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){const e=this.setFromMatrixColumn(t,0).length(),i=this.setFromMatrixColumn(t,1).length(),n=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=i,this.z=n,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const t=Math.random()*Math.PI*2,e=Math.random()*2-1,i=Math.sqrt(1-e*e);return this.x=i*Math.cos(t),this.y=e,this.z=i*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const Ar=new R,oc=new De;class qe{constructor(t=new R(1/0,1/0,1/0),e=new R(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e+=3)this.expandByPoint(hi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,i=t.count;e<i;e++)this.expandByPoint(hi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,i=t.length;e<i;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){const i=hi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(i),this.max.copy(t).add(i),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);const i=t.geometry;if(i!==void 0){const a=i.getAttribute("position");if(e===!0&&a!==void 0&&t.isInstancedMesh!==!0)for(let r=0,o=a.count;r<o;r++)t.isMesh===!0?t.getVertexPosition(r,hi):hi.fromBufferAttribute(a,r),hi.applyMatrix4(t.matrixWorld),this.expandByPoint(hi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),sa.copy(t.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),sa.copy(i.boundingBox)),sa.applyMatrix4(t.matrixWorld),this.union(sa)}const n=t.children;for(let a=0,r=n.length;a<r;a++)this.expandByObject(n[a],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,hi),hi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,i;return t.normal.x>0?(e=t.normal.x*this.min.x,i=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,i=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,i+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,i+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,i+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,i+=t.normal.z*this.min.z),e<=-t.constant&&i>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ys),aa.subVectors(this.max,ys),Rn.subVectors(t.a,ys),Cn.subVectors(t.b,ys),Pn.subVectors(t.c,ys),Gi.subVectors(Cn,Rn),Vi.subVectors(Pn,Cn),cn.subVectors(Rn,Pn);let e=[0,-Gi.z,Gi.y,0,-Vi.z,Vi.y,0,-cn.z,cn.y,Gi.z,0,-Gi.x,Vi.z,0,-Vi.x,cn.z,0,-cn.x,-Gi.y,Gi.x,0,-Vi.y,Vi.x,0,-cn.y,cn.x,0];return!Rr(e,Rn,Cn,Pn,aa)||(e=[1,0,0,0,1,0,0,0,1],!Rr(e,Rn,Cn,Pn,aa))?!1:(ra.crossVectors(Gi,Vi),e=[ra.x,ra.y,ra.z],Rr(e,Rn,Cn,Pn,aa))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,hi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(hi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ai[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ai[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ai[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ai[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ai[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ai[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ai[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ai[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ai),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}}const Ai=[new R,new R,new R,new R,new R,new R,new R,new R],hi=new R,sa=new qe,Rn=new R,Cn=new R,Pn=new R,Gi=new R,Vi=new R,cn=new R,ys=new R,aa=new R,ra=new R,hn=new R;function Rr(s,t,e,i,n){for(let a=0,r=s.length-3;a<=r;a+=3){hn.fromArray(s,a);const o=n.x*Math.abs(hn.x)+n.y*Math.abs(hn.y)+n.z*Math.abs(hn.z),l=t.dot(hn),c=e.dot(hn),h=i.dot(hn);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}const pf=new qe,Ms=new R,Cr=new R;class wi{constructor(t=new R,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){const i=this.center;e!==void 0?i.copy(e):pf.setFromPoints(t).getCenter(i);let n=0;for(let a=0,r=t.length;a<r;a++)n=Math.max(n,i.distanceToSquared(t[a]));return this.radius=Math.sqrt(n),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){const e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){const i=this.center.distanceToSquared(t);return e.copy(t),i>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ms.subVectors(t,this.center);const e=Ms.lengthSq();if(e>this.radius*this.radius){const i=Math.sqrt(e),n=(i-this.radius)*.5;this.center.addScaledVector(Ms,n/i),this.radius+=n}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Cr.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ms.copy(t.center).add(Cr)),this.expandByPoint(Ms.copy(t.center).sub(Cr))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Ri=new R,Pr=new R,oa=new R,Wi=new R,Lr=new R,la=new R,Dr=new R;class Zs{constructor(t=new R,e=new R(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Ri)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);const i=e.dot(this.direction);return i<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){const e=Ri.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Ri.copy(this.origin).addScaledVector(this.direction,e),Ri.distanceToSquared(t))}distanceSqToSegment(t,e,i,n){Pr.copy(t).add(e).multiplyScalar(.5),oa.copy(e).sub(t).normalize(),Wi.copy(this.origin).sub(Pr);const a=t.distanceTo(e)*.5,r=-this.direction.dot(oa),o=Wi.dot(this.direction),l=-Wi.dot(oa),c=Wi.lengthSq(),h=Math.abs(1-r*r);let u,d,f,g;if(h>0)if(u=r*l-o,d=r*o-l,g=a*h,u>=0)if(d>=-g)if(d<=g){const v=1/h;u*=v,d*=v,f=u*(u+r*d+2*o)+d*(r*u+d+2*l)+c}else d=a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d=-a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;else d<=-g?(u=Math.max(0,-(-r*a+o)),d=u>0?-a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c):d<=g?(u=0,d=Math.min(Math.max(-a,-l),a),f=d*(d+2*l)+c):(u=Math.max(0,-(r*a+o)),d=u>0?a:Math.min(Math.max(-a,-l),a),f=-u*u+d*(d+2*l)+c);else d=r>0?-a:a,u=Math.max(0,-(r*d+o)),f=-u*u+d*(d+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,u),n&&n.copy(Pr).addScaledVector(oa,d),f}intersectSphere(t,e){Ri.subVectors(t.center,this.origin);const i=Ri.dot(this.direction),n=Ri.dot(Ri)-i*i,a=t.radius*t.radius;if(n>a)return null;const r=Math.sqrt(a-n),o=i-r,l=i+r;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){const e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(t.normal)+t.constant)/e;return i>=0?i:null}intersectPlane(t,e){const i=this.distanceToPlane(t);return i===null?null:this.at(i,e)}intersectsPlane(t){const e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let i,n,a,r,o,l;const c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(i=(t.min.x-d.x)*c,n=(t.max.x-d.x)*c):(i=(t.max.x-d.x)*c,n=(t.min.x-d.x)*c),h>=0?(a=(t.min.y-d.y)*h,r=(t.max.y-d.y)*h):(a=(t.max.y-d.y)*h,r=(t.min.y-d.y)*h),i>r||a>n||((a>i||isNaN(i))&&(i=a),(r<n||isNaN(n))&&(n=r),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),i>l||o>n)||((o>i||i!==i)&&(i=o),(l<n||n!==n)&&(n=l),n<0)?null:this.at(i>=0?i:n,e)}intersectsBox(t){return this.intersectBox(t,Ri)!==null}intersectTriangle(t,e,i,n,a){Lr.subVectors(e,t),la.subVectors(i,t),Dr.crossVectors(Lr,la);let r=this.direction.dot(Dr),o;if(r>0){if(n)return null;o=1}else if(r<0)o=-1,r=-r;else return null;Wi.subVectors(this.origin,t);const l=o*this.direction.dot(la.crossVectors(Wi,la));if(l<0)return null;const c=o*this.direction.dot(Lr.cross(Wi));if(c<0||l+c>r)return null;const h=-o*Wi.dot(Dr);return h<0?null:this.at(h/r,a)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class Lt{constructor(t,e,i,n,a,r,o,l,c,h,u,d,f,g,v,m){Lt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,i,n,a,r,o,l,c,h,u,d,f,g,v,m)}set(t,e,i,n,a,r,o,l,c,h,u,d,f,g,v,m){const p=this.elements;return p[0]=t,p[4]=e,p[8]=i,p[12]=n,p[1]=a,p[5]=r,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new Lt().fromArray(this.elements)}copy(t){const e=this.elements,i=t.elements;return e[0]=i[0],e[1]=i[1],e[2]=i[2],e[3]=i[3],e[4]=i[4],e[5]=i[5],e[6]=i[6],e[7]=i[7],e[8]=i[8],e[9]=i[9],e[10]=i[10],e[11]=i[11],e[12]=i[12],e[13]=i[13],e[14]=i[14],e[15]=i[15],this}copyPosition(t){const e=this.elements,i=t.elements;return e[12]=i[12],e[13]=i[13],e[14]=i[14],this}setFromMatrix3(t){const e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,i){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(t,e,i){return this.set(t.x,e.x,i.x,0,t.y,e.y,i.y,0,t.z,e.z,i.z,0,0,0,0,1),this}extractRotation(t){const e=this.elements,i=t.elements,n=1/Ln.setFromMatrixColumn(t,0).length(),a=1/Ln.setFromMatrixColumn(t,1).length(),r=1/Ln.setFromMatrixColumn(t,2).length();return e[0]=i[0]*n,e[1]=i[1]*n,e[2]=i[2]*n,e[3]=0,e[4]=i[4]*a,e[5]=i[5]*a,e[6]=i[6]*a,e[7]=0,e[8]=i[8]*r,e[9]=i[9]*r,e[10]=i[10]*r,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){const e=this.elements,i=t.x,n=t.y,a=t.z,r=Math.cos(i),o=Math.sin(i),l=Math.cos(n),c=Math.sin(n),h=Math.cos(a),u=Math.sin(a);if(t.order==="XYZ"){const d=r*h,f=r*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=f+g*c,e[5]=d-v*c,e[9]=-o*l,e[2]=v-d*c,e[6]=g+f*c,e[10]=r*l}else if(t.order==="YXZ"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=r*c,e[1]=r*u,e[5]=r*h,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=r*l}else if(t.order==="ZXY"){const d=l*h,f=l*u,g=c*h,v=c*u;e[0]=d-v*o,e[4]=-r*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=r*h,e[9]=v-d*o,e[2]=-r*c,e[6]=o,e[10]=r*l}else if(t.order==="ZYX"){const d=r*h,f=r*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-f,e[8]=d*c+v,e[1]=l*u,e[5]=v*c+d,e[9]=f*c-g,e[2]=-c,e[6]=o*l,e[10]=r*l}else if(t.order==="YZX"){const d=r*l,f=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=r*h,e[9]=-o*h,e[2]=-c*h,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){const d=r*l,f=r*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=d*u+v,e[5]=r*h,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*h,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(mf,t,gf)}lookAt(t,e,i){const n=this.elements;return je.subVectors(t,e),je.lengthSq()===0&&(je.z=1),je.normalize(),Xi.crossVectors(i,je),Xi.lengthSq()===0&&(Math.abs(i.z)===1?je.x+=1e-4:je.z+=1e-4,je.normalize(),Xi.crossVectors(i,je)),Xi.normalize(),ca.crossVectors(je,Xi),n[0]=Xi.x,n[4]=ca.x,n[8]=je.x,n[1]=Xi.y,n[5]=ca.y,n[9]=je.y,n[2]=Xi.z,n[6]=ca.z,n[10]=je.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){const i=t.elements,n=e.elements,a=this.elements,r=i[0],o=i[4],l=i[8],c=i[12],h=i[1],u=i[5],d=i[9],f=i[13],g=i[2],v=i[6],m=i[10],p=i[14],b=i[3],y=i[7],x=i[11],C=i[15],E=n[0],A=n[4],L=n[8],w=n[12],M=n[1],D=n[5],B=n[9],k=n[13],G=n[2],V=n[6],X=n[10],j=n[14],W=n[3],at=n[7],ft=n[11],yt=n[15];return a[0]=r*E+o*M+l*G+c*W,a[4]=r*A+o*D+l*V+c*at,a[8]=r*L+o*B+l*X+c*ft,a[12]=r*w+o*k+l*j+c*yt,a[1]=h*E+u*M+d*G+f*W,a[5]=h*A+u*D+d*V+f*at,a[9]=h*L+u*B+d*X+f*ft,a[13]=h*w+u*k+d*j+f*yt,a[2]=g*E+v*M+m*G+p*W,a[6]=g*A+v*D+m*V+p*at,a[10]=g*L+v*B+m*X+p*ft,a[14]=g*w+v*k+m*j+p*yt,a[3]=b*E+y*M+x*G+C*W,a[7]=b*A+y*D+x*V+C*at,a[11]=b*L+y*B+x*X+C*ft,a[15]=b*w+y*k+x*j+C*yt,this}multiplyScalar(t){const e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){const t=this.elements,e=t[0],i=t[4],n=t[8],a=t[12],r=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+a*l*u-n*c*u-a*o*d+i*c*d+n*o*f-i*l*f)+v*(+e*l*f-e*c*d+a*r*d-n*r*f+n*c*h-a*l*h)+m*(+e*c*u-e*o*f-a*r*u+i*r*f+a*o*h-i*c*h)+p*(-n*o*h-e*l*u+e*o*d+n*r*u-i*r*d+i*l*h)}transpose(){const t=this.elements;let e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,i){const n=this.elements;return t.isVector3?(n[12]=t.x,n[13]=t.y,n[14]=t.z):(n[12]=t,n[13]=e,n[14]=i),this}invert(){const t=this.elements,e=t[0],i=t[1],n=t[2],a=t[3],r=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],b=u*m*c-v*d*c+v*l*f-o*m*f-u*l*p+o*d*p,y=g*d*c-h*m*c-g*l*f+r*m*f+h*l*p-r*d*p,x=h*v*c-g*u*c+g*o*f-r*v*f-h*o*p+r*u*p,C=g*u*l-h*v*l-g*o*d+r*v*d+h*o*m-r*u*m,E=e*b+i*y+n*x+a*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/E;return t[0]=b*A,t[1]=(v*d*a-u*m*a-v*n*f+i*m*f+u*n*p-i*d*p)*A,t[2]=(o*m*a-v*l*a+v*n*c-i*m*c-o*n*p+i*l*p)*A,t[3]=(u*l*a-o*d*a-u*n*c+i*d*c+o*n*f-i*l*f)*A,t[4]=y*A,t[5]=(h*m*a-g*d*a+g*n*f-e*m*f-h*n*p+e*d*p)*A,t[6]=(g*l*a-r*m*a-g*n*c+e*m*c+r*n*p-e*l*p)*A,t[7]=(r*d*a-h*l*a+h*n*c-e*d*c-r*n*f+e*l*f)*A,t[8]=x*A,t[9]=(g*u*a-h*v*a-g*i*f+e*v*f+h*i*p-e*u*p)*A,t[10]=(r*v*a-g*o*a+g*i*c-e*v*c-r*i*p+e*o*p)*A,t[11]=(h*o*a-r*u*a-h*i*c+e*u*c+r*i*f-e*o*f)*A,t[12]=C*A,t[13]=(h*v*n-g*u*n+g*i*d-e*v*d-h*i*m+e*u*m)*A,t[14]=(g*o*n-r*v*n-g*i*l+e*v*l+r*i*m-e*o*m)*A,t[15]=(r*u*n-h*o*n+h*i*l-e*u*l-r*i*d+e*o*d)*A,this}scale(t){const e=this.elements,i=t.x,n=t.y,a=t.z;return e[0]*=i,e[4]*=n,e[8]*=a,e[1]*=i,e[5]*=n,e[9]*=a,e[2]*=i,e[6]*=n,e[10]*=a,e[3]*=i,e[7]*=n,e[11]*=a,this}getMaxScaleOnAxis(){const t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],i=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],n=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,i,n))}makeTranslation(t,e,i){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,i,0,0,0,1),this}makeRotationX(t){const e=Math.cos(t),i=Math.sin(t);return this.set(1,0,0,0,0,e,-i,0,0,i,e,0,0,0,0,1),this}makeRotationY(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,0,i,0,0,1,0,0,-i,0,e,0,0,0,0,1),this}makeRotationZ(t){const e=Math.cos(t),i=Math.sin(t);return this.set(e,-i,0,0,i,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){const i=Math.cos(e),n=Math.sin(e),a=1-i,r=t.x,o=t.y,l=t.z,c=a*r,h=a*o;return this.set(c*r+i,c*o-n*l,c*l+n*o,0,c*o+n*l,h*o+i,h*l-n*r,0,c*l-n*o,h*l+n*r,a*l*l+i,0,0,0,0,1),this}makeScale(t,e,i){return this.set(t,0,0,0,0,e,0,0,0,0,i,0,0,0,0,1),this}makeShear(t,e,i,n,a,r){return this.set(1,i,a,0,t,1,r,0,e,n,1,0,0,0,0,1),this}compose(t,e,i){const n=this.elements,a=e._x,r=e._y,o=e._z,l=e._w,c=a+a,h=r+r,u=o+o,d=a*c,f=a*h,g=a*u,v=r*h,m=r*u,p=o*u,b=l*c,y=l*h,x=l*u,C=i.x,E=i.y,A=i.z;return n[0]=(1-(v+p))*C,n[1]=(f+x)*C,n[2]=(g-y)*C,n[3]=0,n[4]=(f-x)*E,n[5]=(1-(d+p))*E,n[6]=(m+b)*E,n[7]=0,n[8]=(g+y)*A,n[9]=(m-b)*A,n[10]=(1-(d+v))*A,n[11]=0,n[12]=t.x,n[13]=t.y,n[14]=t.z,n[15]=1,this}decompose(t,e,i){const n=this.elements;let a=Ln.set(n[0],n[1],n[2]).length();const r=Ln.set(n[4],n[5],n[6]).length(),o=Ln.set(n[8],n[9],n[10]).length();this.determinant()<0&&(a=-a),t.x=n[12],t.y=n[13],t.z=n[14],ui.copy(this);const c=1/a,h=1/r,u=1/o;return ui.elements[0]*=c,ui.elements[1]*=c,ui.elements[2]*=c,ui.elements[4]*=h,ui.elements[5]*=h,ui.elements[6]*=h,ui.elements[8]*=u,ui.elements[9]*=u,ui.elements[10]*=u,e.setFromRotationMatrix(ui),i.x=a,i.y=r,i.z=o,this}makePerspective(t,e,i,n,a,r,o=Ui){const l=this.elements,c=2*a/(e-t),h=2*a/(i-n),u=(e+t)/(e-t),d=(i+n)/(i-n);let f,g;if(o===Ui)f=-(r+a)/(r-a),g=-2*r*a/(r-a);else if(o===cr)f=-r/(r-a),g=-r*a/(r-a);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,i,n,a,r,o=Ui){const l=this.elements,c=1/(e-t),h=1/(i-n),u=1/(r-a),d=(e+t)*c,f=(i+n)*h;let g,v;if(o===Ui)g=(r+a)*u,v=-2*u;else if(o===cr)g=a*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){const e=this.elements,i=t.elements;for(let n=0;n<16;n++)if(e[n]!==i[n])return!1;return!0}fromArray(t,e=0){for(let i=0;i<16;i++)this.elements[i]=t[i+e];return this}toArray(t=[],e=0){const i=this.elements;return t[e]=i[0],t[e+1]=i[1],t[e+2]=i[2],t[e+3]=i[3],t[e+4]=i[4],t[e+5]=i[5],t[e+6]=i[6],t[e+7]=i[7],t[e+8]=i[8],t[e+9]=i[9],t[e+10]=i[10],t[e+11]=i[11],t[e+12]=i[12],t[e+13]=i[13],t[e+14]=i[14],t[e+15]=i[15],t}}const Ln=new R,ui=new Lt,mf=new R(0,0,0),gf=new R(1,1,1),Xi=new R,ca=new R,je=new R,lc=new Lt,cc=new De;class Si{constructor(t=0,e=0,i=0,n=Si.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=i,this._order=n}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,i,n=this._order){return this._x=t,this._y=e,this._z=i,this._order=n,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,i=!0){const n=t.elements,a=n[0],r=n[4],o=n[8],l=n[1],c=n[5],h=n[9],u=n[2],d=n[6],f=n[10];switch(e){case"XYZ":this._y=Math.asin(Nt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,f),this._z=Math.atan2(-r,a)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Nt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,a),this._z=0);break;case"ZXY":this._x=Math.asin(Nt(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-r,c)):(this._y=0,this._z=Math.atan2(l,a));break;case"ZYX":this._y=Math.asin(-Nt(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,a)):(this._x=0,this._z=Math.atan2(-r,c));break;case"YZX":this._z=Math.asin(Nt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,a)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-Nt(r,-1,1)),Math.abs(r)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,a)):(this._x=Math.atan2(-h,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,i===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,i){return lc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(lc,e,i)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return cc.setFromEuler(this),this.setFromQuaternion(cc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}Si.DEFAULT_ORDER="XYZ";class du{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}}let vf=0;const hc=new R,Dn=new De,Ci=new Lt,ha=new R,Ss=new R,_f=new R,bf=new De,uc=new R(1,0,0),dc=new R(0,1,0),fc=new R(0,0,1),pc={type:"added"},xf={type:"removed"},In={type:"childadded",child:null},Ir={type:"childremoved",child:null};class oe extends rn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:vf++}),this.uuid=vi(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=oe.DEFAULT_UP.clone();const t=new R,e=new Si,i=new De,n=new R(1,1,1);function a(){i.setFromEuler(e,!1)}function r(){e.setFromQuaternion(i,void 0,!1)}e._onChange(a),i._onChange(r),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:n},modelViewMatrix:{value:new Lt},normalMatrix:{value:new It}}),this.matrix=new Lt,this.matrixWorld=new Lt,this.matrixAutoUpdate=oe.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new du,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Dn.setFromAxisAngle(t,e),this.quaternion.multiply(Dn),this}rotateOnWorldAxis(t,e){return Dn.setFromAxisAngle(t,e),this.quaternion.premultiply(Dn),this}rotateX(t){return this.rotateOnAxis(uc,t)}rotateY(t){return this.rotateOnAxis(dc,t)}rotateZ(t){return this.rotateOnAxis(fc,t)}translateOnAxis(t,e){return hc.copy(t).applyQuaternion(this.quaternion),this.position.add(hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(uc,t)}translateY(t){return this.translateOnAxis(dc,t)}translateZ(t){return this.translateOnAxis(fc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Ci.copy(this.matrixWorld).invert())}lookAt(t,e,i){t.isVector3?ha.copy(t):ha.set(t,e,i);const n=this.parent;this.updateWorldMatrix(!0,!1),Ss.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Ci.lookAt(Ss,ha,this.up):Ci.lookAt(ha,Ss,this.up),this.quaternion.setFromRotationMatrix(Ci),n&&(Ci.extractRotation(n.matrixWorld),Dn.setFromRotationMatrix(Ci),this.quaternion.premultiply(Dn.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(pc),In.child=t,this.dispatchEvent(In),In.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(xf),Ir.child=t,this.dispatchEvent(Ir),Ir.child=null),this}removeFromParent(){const t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Ci.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Ci.multiply(t.parent.matrixWorld)),t.applyMatrix4(Ci),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(pc),In.child=t,this.dispatchEvent(In),In.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let i=0,n=this.children.length;i<n;i++){const r=this.children[i].getObjectByProperty(t,e);if(r!==void 0)return r}}getObjectsByProperty(t,e,i=[]){this[t]===e&&i.push(this);const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].getObjectsByProperty(t,e,i);return i}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,t,_f),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Ss,bf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);const e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].traverseVisible(t)}traverseAncestors(t){const e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);const e=this.children;for(let i=0,n=e.length;i<n;i++)e[i].updateMatrixWorld(t)}updateWorldMatrix(t,e){const i=this.parent;if(t===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){const n=this.children;for(let a=0,r=n.length;a<r;a++)n[a].updateWorldMatrix(!1,!0)}}toJSON(t){const e=t===void 0||typeof t=="string",i={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const n={};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.castShadow===!0&&(n.castShadow=!0),this.receiveShadow===!0&&(n.receiveShadow=!0),this.visible===!1&&(n.visible=!1),this.frustumCulled===!1&&(n.frustumCulled=!1),this.renderOrder!==0&&(n.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(n.userData=this.userData),n.layers=this.layers.mask,n.matrix=this.matrix.toArray(),n.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(n.matrixAutoUpdate=!1),this.isInstancedMesh&&(n.type="InstancedMesh",n.count=this.count,n.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(n.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(n.type="BatchedMesh",n.perObjectFrustumCulled=this.perObjectFrustumCulled,n.sortObjects=this.sortObjects,n.drawRanges=this._drawRanges,n.reservedRanges=this._reservedRanges,n.visibility=this._visibility,n.active=this._active,n.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),n.maxInstanceCount=this._maxInstanceCount,n.maxVertexCount=this._maxVertexCount,n.maxIndexCount=this._maxIndexCount,n.geometryInitialized=this._geometryInitialized,n.geometryCount=this._geometryCount,n.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(n.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(n.boundingSphere={center:n.boundingSphere.center.toArray(),radius:n.boundingSphere.radius}),this.boundingBox!==null&&(n.boundingBox={min:n.boundingBox.min.toArray(),max:n.boundingBox.max.toArray()}));function a(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?n.background=this.background.toJSON():this.background.isTexture&&(n.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(n.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){n.geometry=a(t.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){const u=l[c];a(t.shapes,u)}else a(t.shapes,l)}}if(this.isSkinnedMesh&&(n.bindMode=this.bindMode,n.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(a(t.skeletons,this.skeleton),n.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(a(t.materials,this.material[l]));n.material=o}else n.material=a(t.materials,this.material);if(this.children.length>0){n.children=[];for(let o=0;o<this.children.length;o++)n.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){n.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];n.animations.push(a(t.animations,l))}}if(e){const o=r(t.geometries),l=r(t.materials),c=r(t.textures),h=r(t.images),u=r(t.shapes),d=r(t.skeletons),f=r(t.animations),g=r(t.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),h.length>0&&(i.images=h),u.length>0&&(i.shapes=u),d.length>0&&(i.skeletons=d),f.length>0&&(i.animations=f),g.length>0&&(i.nodes=g)}return i.object=n,i;function r(o){const l=[];for(const c in o){const h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let i=0;i<t.children.length;i++){const n=t.children[i];this.add(n.clone())}return this}}oe.DEFAULT_UP=new R(0,1,0);oe.DEFAULT_MATRIX_AUTO_UPDATE=!0;oe.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const di=new R,Pi=new R,Fr=new R,Li=new R,Fn=new R,kn=new R,mc=new R,kr=new R,Nr=new R,Ur=new R,Br=new Kt,Or=new Kt,Hr=new Kt;class si{constructor(t=new R,e=new R,i=new R){this.a=t,this.b=e,this.c=i}static getNormal(t,e,i,n){n.subVectors(i,e),di.subVectors(t,e),n.cross(di);const a=n.lengthSq();return a>0?n.multiplyScalar(1/Math.sqrt(a)):n.set(0,0,0)}static getBarycoord(t,e,i,n,a){di.subVectors(n,e),Pi.subVectors(i,e),Fr.subVectors(t,e);const r=di.dot(di),o=di.dot(Pi),l=di.dot(Fr),c=Pi.dot(Pi),h=Pi.dot(Fr),u=r*c-o*o;if(u===0)return a.set(0,0,0),null;const d=1/u,f=(c*l-o*h)*d,g=(r*h-o*l)*d;return a.set(1-f-g,g,f)}static containsPoint(t,e,i,n){return this.getBarycoord(t,e,i,n,Li)===null?!1:Li.x>=0&&Li.y>=0&&Li.x+Li.y<=1}static getInterpolation(t,e,i,n,a,r,o,l){return this.getBarycoord(t,e,i,n,Li)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(a,Li.x),l.addScaledVector(r,Li.y),l.addScaledVector(o,Li.z),l)}static getInterpolatedAttribute(t,e,i,n,a,r){return Br.setScalar(0),Or.setScalar(0),Hr.setScalar(0),Br.fromBufferAttribute(t,e),Or.fromBufferAttribute(t,i),Hr.fromBufferAttribute(t,n),r.setScalar(0),r.addScaledVector(Br,a.x),r.addScaledVector(Or,a.y),r.addScaledVector(Hr,a.z),r}static isFrontFacing(t,e,i,n){return di.subVectors(i,e),Pi.subVectors(t,e),di.cross(Pi).dot(n)<0}set(t,e,i){return this.a.copy(t),this.b.copy(e),this.c.copy(i),this}setFromPointsAndIndices(t,e,i,n){return this.a.copy(t[e]),this.b.copy(t[i]),this.c.copy(t[n]),this}setFromAttributeAndIndices(t,e,i,n){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,i),this.c.fromBufferAttribute(t,n),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return di.subVectors(this.c,this.b),Pi.subVectors(this.a,this.b),di.cross(Pi).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return si.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return si.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,i,n,a){return si.getInterpolation(t,this.a,this.b,this.c,e,i,n,a)}containsPoint(t){return si.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return si.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){const i=this.a,n=this.b,a=this.c;let r,o;Fn.subVectors(n,i),kn.subVectors(a,i),kr.subVectors(t,i);const l=Fn.dot(kr),c=kn.dot(kr);if(l<=0&&c<=0)return e.copy(i);Nr.subVectors(t,n);const h=Fn.dot(Nr),u=kn.dot(Nr);if(h>=0&&u<=h)return e.copy(n);const d=l*u-h*c;if(d<=0&&l>=0&&h<=0)return r=l/(l-h),e.copy(i).addScaledVector(Fn,r);Ur.subVectors(t,a);const f=Fn.dot(Ur),g=kn.dot(Ur);if(g>=0&&f<=g)return e.copy(a);const v=f*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(i).addScaledVector(kn,o);const m=h*g-f*u;if(m<=0&&u-h>=0&&f-g>=0)return mc.subVectors(a,n),o=(u-h)/(u-h+(f-g)),e.copy(n).addScaledVector(mc,o);const p=1/(m+v+d);return r=v*p,o=d*p,e.copy(i).addScaledVector(Fn,r).addScaledVector(kn,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}}const fu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},$i={h:0,s:0,l:0},ua={h:0,s:0,l:0};function zr(s,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?s+(t-s)*6*e:e<1/2?t:e<2/3?s+(t-s)*6*(2/3-e):s}class et{constructor(t,e,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,i)}set(t,e,i){if(e===void 0&&i===void 0){const n=t;n&&n.isColor?this.copy(n):typeof n=="number"?this.setHex(n):typeof n=="string"&&this.setStyle(n)}else this.setRGB(t,e,i);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=Me){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ht.toWorkingColorSpace(this,e),this}setRGB(t,e,i,n=Ht.workingColorSpace){return this.r=t,this.g=e,this.b=i,Ht.toWorkingColorSpace(this,n),this}setHSL(t,e,i,n=Ht.workingColorSpace){if(t=wl(t,1),e=Nt(e,0,1),i=Nt(i,0,1),e===0)this.r=this.g=this.b=i;else{const a=i<=.5?i*(1+e):i+e-i*e,r=2*i-a;this.r=zr(r,a,t+1/3),this.g=zr(r,a,t),this.b=zr(r,a,t-1/3)}return Ht.toWorkingColorSpace(this,n),this}setStyle(t,e=Me){function i(a){a!==void 0&&parseFloat(a)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let n;if(n=/^(\w+)\(([^\)]*)\)/.exec(t)){let a;const r=n[1],o=n[2];switch(r){case"rgb":case"rgba":if(a=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(255,parseInt(a[1],10))/255,Math.min(255,parseInt(a[2],10))/255,Math.min(255,parseInt(a[3],10))/255,e);if(a=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setRGB(Math.min(100,parseInt(a[1],10))/100,Math.min(100,parseInt(a[2],10))/100,Math.min(100,parseInt(a[3],10))/100,e);break;case"hsl":case"hsla":if(a=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(a[4]),this.setHSL(parseFloat(a[1])/360,parseFloat(a[2])/100,parseFloat(a[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(n=/^\#([A-Fa-f\d]+)$/.exec(t)){const a=n[1],r=a.length;if(r===3)return this.setRGB(parseInt(a.charAt(0),16)/15,parseInt(a.charAt(1),16)/15,parseInt(a.charAt(2),16)/15,e);if(r===6)return this.setHex(parseInt(a,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=Me){const i=fu[t.toLowerCase()];return i!==void 0?this.setHex(i,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Oi(t.r),this.g=Oi(t.g),this.b=Oi(t.b),this}copyLinearToSRGB(t){return this.r=ss(t.r),this.g=ss(t.g),this.b=ss(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=Me){return Ht.fromWorkingColorSpace(ke.copy(this),t),Math.round(Nt(ke.r*255,0,255))*65536+Math.round(Nt(ke.g*255,0,255))*256+Math.round(Nt(ke.b*255,0,255))}getHexString(t=Me){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ht.workingColorSpace){Ht.fromWorkingColorSpace(ke.copy(this),e);const i=ke.r,n=ke.g,a=ke.b,r=Math.max(i,n,a),o=Math.min(i,n,a);let l,c;const h=(o+r)/2;if(o===r)l=0,c=0;else{const u=r-o;switch(c=h<=.5?u/(r+o):u/(2-r-o),r){case i:l=(n-a)/u+(n<a?6:0);break;case n:l=(a-i)/u+2;break;case a:l=(i-n)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=Ht.workingColorSpace){return Ht.fromWorkingColorSpace(ke.copy(this),e),t.r=ke.r,t.g=ke.g,t.b=ke.b,t}getStyle(t=Me){Ht.fromWorkingColorSpace(ke.copy(this),t);const e=ke.r,i=ke.g,n=ke.b;return t!==Me?`color(${t} ${e.toFixed(3)} ${i.toFixed(3)} ${n.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(i*255)},${Math.round(n*255)})`}offsetHSL(t,e,i){return this.getHSL($i),this.setHSL($i.h+t,$i.s+e,$i.l+i)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,i){return this.r=t.r+(e.r-t.r)*i,this.g=t.g+(e.g-t.g)*i,this.b=t.b+(e.b-t.b)*i,this}lerpHSL(t,e){this.getHSL($i),t.getHSL(ua);const i=zs($i.h,ua.h,e),n=zs($i.s,ua.s,e),a=zs($i.l,ua.l,e);return this.setHSL(i,n,a),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){const e=this.r,i=this.g,n=this.b,a=t.elements;return this.r=a[0]*e+a[3]*i+a[6]*n,this.g=a[1]*e+a[4]*i+a[7]*n,this.b=a[2]*e+a[5]*i+a[8]*n,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const ke=new et;et.NAMES=fu;let yf=0;class oi extends rn{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:yf++}),this.uuid=vi(),this.name="",this.type="Material",this.blending=ns,this.side=Hi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=yo,this.blendDst=Mo,this.blendEquation=_n,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new et(0,0,0),this.blendAlpha=0,this.depthFunc=os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=ec,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=En,this.stencilZFail=En,this.stencilZPass=En,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(const e in t){const i=t[e];if(i===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}const n=this[e];if(n===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}n&&n.isColor?n.set(i):n&&n.isVector3&&i&&i.isVector3?n.copy(i):this[e]=i}}toJSON(t){const e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(t).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(t).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(t).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(t).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(t).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(i.blending=this.blending),this.side!==Hi&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==yo&&(i.blendSrc=this.blendSrc),this.blendDst!==Mo&&(i.blendDst=this.blendDst),this.blendEquation!==_n&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==os&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==ec&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==En&&(i.stencilFail=this.stencilFail),this.stencilZFail!==En&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==En&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function n(a){const r=[];for(const o in a){const l=a[o];delete l.metadata,r.push(l)}return r}if(e){const a=n(t.textures),r=n(t.images);a.length>0&&(i.textures=a),r.length>0&&(i.images=r)}return i}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;const e=t.clippingPlanes;let i=null;if(e!==null){const n=e.length;i=new Array(n);for(let a=0;a!==n;++a)i[a]=e[a].clone()}return this.clippingPlanes=i,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class Ue extends oi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new et(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.combine=Vh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}}const xe=new R,da=new nt;let Mf=0;class Se{constructor(t,e,i=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Mf++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=i,this.usage=al,this.updateRanges=[],this.gpuType=ri,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,i){t*=this.itemSize,i*=e.itemSize;for(let n=0,a=this.itemSize;n<a;n++)this.array[t+n]=e.array[i+n];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,i=this.count;e<i;e++)da.fromBufferAttribute(this,e),da.applyMatrix3(t),this.setXY(e,da.x,da.y);else if(this.itemSize===3)for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix3(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyMatrix4(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyMatrix4(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.applyNormalMatrix(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)xe.fromBufferAttribute(this,e),xe.transformDirection(t),this.setXYZ(e,xe.x,xe.y,xe.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let i=this.array[t*this.itemSize+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.array[t*this.itemSize+e]=i,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=pi(e,this.array)),e}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=pi(e,this.array)),e}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=pi(e,this.array)),e}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=pi(e,this.array)),e}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,i){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.array[t+0]=e,this.array[t+1]=i,this}setXYZ(t,e,i,n){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),n=ne(n,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t*=this.itemSize,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),n=ne(n,this.array),a=ne(a,this.array)),this.array[t+0]=e,this.array[t+1]=i,this.array[t+2]=n,this.array[t+3]=a,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==al&&(t.usage=this.usage),t}}class pu extends Se{constructor(t,e,i){super(new Uint16Array(t),e,i)}}class mu extends Se{constructor(t,e,i){super(new Uint32Array(t),e,i)}}class zt extends Se{constructor(t,e,i){super(new Float32Array(t),e,i)}}let Sf=0;const ii=new Lt,Gr=new oe,Nn=new R,Ke=new qe,ws=new qe,Ee=new R;class fe extends rn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Sf++}),this.uuid=vi(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(hu(t)?mu:pu)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,i=0){this.groups.push({start:t,count:e,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){const e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const a=new It().getNormalMatrix(t);i.applyNormalMatrix(a),i.needsUpdate=!0}const n=this.attributes.tangent;return n!==void 0&&(n.transformDirection(t),n.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return ii.makeRotationFromQuaternion(t),this.applyMatrix4(ii),this}rotateX(t){return ii.makeRotationX(t),this.applyMatrix4(ii),this}rotateY(t){return ii.makeRotationY(t),this.applyMatrix4(ii),this}rotateZ(t){return ii.makeRotationZ(t),this.applyMatrix4(ii),this}translate(t,e,i){return ii.makeTranslation(t,e,i),this.applyMatrix4(ii),this}scale(t,e,i){return ii.makeScale(t,e,i),this.applyMatrix4(ii),this}lookAt(t){return Gr.lookAt(t),Gr.updateMatrix(),this.applyMatrix4(Gr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Nn).negate(),this.translate(Nn.x,Nn.y,Nn.z),this}setFromPoints(t){const e=this.getAttribute("position");if(e===void 0){const i=[];for(let n=0,a=t.length;n<a;n++){const r=t[n];i.push(r.x,r.y,r.z||0)}this.setAttribute("position",new zt(i,3))}else{const i=Math.min(t.length,e.count);for(let n=0;n<i;n++){const a=t[n];e.setXYZ(n,a.x,a.y,a.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qe);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new R(-1/0,-1/0,-1/0),new R(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let i=0,n=e.length;i<n;i++){const a=e[i];Ke.setFromBufferAttribute(a),this.morphTargetsRelative?(Ee.addVectors(this.boundingBox.min,Ke.min),this.boundingBox.expandByPoint(Ee),Ee.addVectors(this.boundingBox.max,Ke.max),this.boundingBox.expandByPoint(Ee)):(this.boundingBox.expandByPoint(Ke.min),this.boundingBox.expandByPoint(Ke.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new wi);const t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new R,1/0);return}if(t){const i=this.boundingSphere.center;if(Ke.setFromBufferAttribute(t),e)for(let a=0,r=e.length;a<r;a++){const o=e[a];ws.setFromBufferAttribute(o),this.morphTargetsRelative?(Ee.addVectors(Ke.min,ws.min),Ke.expandByPoint(Ee),Ee.addVectors(Ke.max,ws.max),Ke.expandByPoint(Ee)):(Ke.expandByPoint(ws.min),Ke.expandByPoint(ws.max))}Ke.getCenter(i);let n=0;for(let a=0,r=t.count;a<r;a++)Ee.fromBufferAttribute(t,a),n=Math.max(n,i.distanceToSquared(Ee));if(e)for(let a=0,r=e.length;a<r;a++){const o=e[a],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ee.fromBufferAttribute(o,c),l&&(Nn.fromBufferAttribute(t,c),Ee.add(Nn)),n=Math.max(n,i.distanceToSquared(Ee))}this.boundingSphere.radius=Math.sqrt(n),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=e.position,n=e.normal,a=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Se(new Float32Array(4*i.count),4));const r=this.getAttribute("tangent"),o=[],l=[];for(let L=0;L<i.count;L++)o[L]=new R,l[L]=new R;const c=new R,h=new R,u=new R,d=new nt,f=new nt,g=new nt,v=new R,m=new R;function p(L,w,M){c.fromBufferAttribute(i,L),h.fromBufferAttribute(i,w),u.fromBufferAttribute(i,M),d.fromBufferAttribute(a,L),f.fromBufferAttribute(a,w),g.fromBufferAttribute(a,M),h.sub(c),u.sub(c),f.sub(d),g.sub(d);const D=1/(f.x*g.y-g.x*f.y);isFinite(D)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(D),m.copy(u).multiplyScalar(f.x).addScaledVector(h,-g.x).multiplyScalar(D),o[L].add(v),o[w].add(v),o[M].add(v),l[L].add(m),l[w].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let L=0,w=b.length;L<w;++L){const M=b[L],D=M.start,B=M.count;for(let k=D,G=D+B;k<G;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}const y=new R,x=new R,C=new R,E=new R;function A(L){C.fromBufferAttribute(n,L),E.copy(C);const w=o[L];y.copy(w),y.sub(C.multiplyScalar(C.dot(w))).normalize(),x.crossVectors(E,w);const D=x.dot(l[L])<0?-1:1;r.setXYZW(L,y.x,y.y,y.z,D)}for(let L=0,w=b.length;L<w;++L){const M=b[L],D=M.start,B=M.count;for(let k=D,G=D+B;k<G;k+=3)A(t.getX(k+0)),A(t.getX(k+1)),A(t.getX(k+2))}}computeVertexNormals(){const t=this.index,e=this.getAttribute("position");if(e!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Se(new Float32Array(e.count*3),3),this.setAttribute("normal",i);else for(let d=0,f=i.count;d<f;d++)i.setXYZ(d,0,0,0);const n=new R,a=new R,r=new R,o=new R,l=new R,c=new R,h=new R,u=new R;if(t)for(let d=0,f=t.count;d<f;d+=3){const g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);n.fromBufferAttribute(e,g),a.fromBufferAttribute(e,v),r.fromBufferAttribute(e,m),h.subVectors(r,a),u.subVectors(n,a),h.cross(u),o.fromBufferAttribute(i,g),l.fromBufferAttribute(i,v),c.fromBufferAttribute(i,m),o.add(h),l.add(h),c.add(h),i.setXYZ(g,o.x,o.y,o.z),i.setXYZ(v,l.x,l.y,l.z),i.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,f=e.count;d<f;d+=3)n.fromBufferAttribute(e,d+0),a.fromBufferAttribute(e,d+1),r.fromBufferAttribute(e,d+2),h.subVectors(r,a),u.subVectors(n,a),h.cross(u),i.setXYZ(d+0,h.x,h.y,h.z),i.setXYZ(d+1,h.x,h.y,h.z),i.setXYZ(d+2,h.x,h.y,h.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const t=this.attributes.normal;for(let e=0,i=t.count;e<i;e++)Ee.fromBufferAttribute(t,e),Ee.normalize(),t.setXYZ(e,Ee.x,Ee.y,Ee.z)}toNonIndexed(){function t(o,l){const c=o.array,h=o.itemSize,u=o.normalized,d=new c.constructor(l.length*h);let f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*h;for(let p=0;p<h;p++)d[g++]=c[f++]}return new Se(d,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const e=new fe,i=this.index.array,n=this.attributes;for(const o in n){const l=n[o],c=t(l,i);e.setAttribute(o,c)}const a=this.morphAttributes;for(const o in a){const l=[],c=a[o];for(let h=0,u=c.length;h<u;h++){const d=c[h],f=t(d,i);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;const r=this.groups;for(let o=0,l=r.length;o<l;o++){const c=r[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){const t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};const e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});const i=this.attributes;for(const l in i){const c=i[l];t.data.attributes[l]=c.toJSON(t.data)}const n={};let a=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],h=[];for(let u=0,d=c.length;u<d;u++){const f=c[u];h.push(f.toJSON(t.data))}h.length>0&&(n[l]=h,a=!0)}a&&(t.data.morphAttributes=n,t.data.morphTargetsRelative=this.morphTargetsRelative);const r=this.groups;r.length>0&&(t.data.groups=JSON.parse(JSON.stringify(r)));const o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const e={};this.name=t.name;const i=t.index;i!==null&&this.setIndex(i.clone());const n=t.attributes;for(const c in n){const h=n[c];this.setAttribute(c,h.clone(e))}const a=t.morphAttributes;for(const c in a){const h=[],u=a[c];for(let d=0,f=u.length;d<f;d++)h.push(u[d].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;const r=t.groups;for(let c=0,h=r.length;c<h;c++){const u=r[c];this.addGroup(u.start,u.count,u.materialIndex)}const o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const gc=new Lt,un=new Zs,fa=new wi,vc=new R,pa=new R,ma=new R,ga=new R,Vr=new R,va=new R,_c=new R,_a=new R;class ae extends oe{constructor(t=new fe,e=new Ue){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}getVertexPosition(t,e){const i=this.geometry,n=i.attributes.position,a=i.morphAttributes.position,r=i.morphTargetsRelative;e.fromBufferAttribute(n,t);const o=this.morphTargetInfluences;if(a&&o){va.set(0,0,0);for(let l=0,c=a.length;l<c;l++){const h=o[l],u=a[l];h!==0&&(Vr.fromBufferAttribute(u,t),r?va.addScaledVector(Vr,h):va.addScaledVector(Vr.sub(e),h))}e.add(va)}return e}raycast(t,e){const i=this.geometry,n=this.material,a=this.matrixWorld;n!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),fa.copy(i.boundingSphere),fa.applyMatrix4(a),un.copy(t.ray).recast(t.near),!(fa.containsPoint(un.origin)===!1&&(un.intersectSphere(fa,vc)===null||un.origin.distanceToSquared(vc)>(t.far-t.near)**2))&&(gc.copy(a).invert(),un.copy(t.ray).applyMatrix4(gc),!(i.boundingBox!==null&&un.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(t,e,un)))}_computeIntersections(t,e,i){let n;const a=this.geometry,r=this.material,o=a.index,l=a.attributes.position,c=a.attributes.uv,h=a.attributes.uv1,u=a.attributes.normal,d=a.groups,f=a.drawRange;if(o!==null)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,C=y;x<C;x+=3){const E=o.getX(x),A=o.getX(x+1),L=o.getX(x+2);n=ba(this,p,t,i,c,h,u,E,A,L),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=o.getX(m),y=o.getX(m+1),x=o.getX(m+2);n=ba(this,r,t,i,c,h,u,b,y,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}else if(l!==void 0)if(Array.isArray(r))for(let g=0,v=d.length;g<v;g++){const m=d[g],p=r[m.materialIndex],b=Math.max(m.start,f.start),y=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let x=b,C=y;x<C;x+=3){const E=x,A=x+1,L=x+2;n=ba(this,p,t,i,c,h,u,E,A,L),n&&(n.faceIndex=Math.floor(x/3),n.face.materialIndex=m.materialIndex,e.push(n))}}else{const g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){const b=m,y=m+1,x=m+2;n=ba(this,r,t,i,c,h,u,b,y,x),n&&(n.faceIndex=Math.floor(m/3),e.push(n))}}}}function wf(s,t,e,i,n,a,r,o){let l;if(t.side===Ve?l=i.intersectTriangle(r,a,n,!0,o):l=i.intersectTriangle(n,a,r,t.side===Hi,o),l===null)return null;_a.copy(o),_a.applyMatrix4(s.matrixWorld);const c=e.ray.origin.distanceTo(_a);return c<e.near||c>e.far?null:{distance:c,point:_a.clone(),object:s}}function ba(s,t,e,i,n,a,r,o,l,c){s.getVertexPosition(o,pa),s.getVertexPosition(l,ma),s.getVertexPosition(c,ga);const h=wf(s,t,e,i,pa,ma,ga,_c);if(h){const u=new R;si.getBarycoord(_c,pa,ma,ga,u),n&&(h.uv=si.getInterpolatedAttribute(n,o,l,c,u,new nt)),a&&(h.uv1=si.getInterpolatedAttribute(a,o,l,c,u,new nt)),r&&(h.normal=si.getInterpolatedAttribute(r,o,l,c,u,new R),h.normal.dot(i.direction)>0&&h.normal.multiplyScalar(-1));const d={a:o,b:l,c,normal:new R,materialIndex:0};si.getNormal(pa,ma,ga,d.normal),h.face=d,h.barycoord=u}return h}class Js extends fe{constructor(t=1,e=1,i=1,n=1,a=1,r=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:i,widthSegments:n,heightSegments:a,depthSegments:r};const o=this;n=Math.floor(n),a=Math.floor(a),r=Math.floor(r);const l=[],c=[],h=[],u=[];let d=0,f=0;g("z","y","x",-1,-1,i,e,t,r,a,0),g("z","y","x",1,-1,i,e,-t,r,a,1),g("x","z","y",1,1,t,i,e,n,r,2),g("x","z","y",1,-1,t,i,-e,n,r,3),g("x","y","z",1,-1,t,e,i,n,a,4),g("x","y","z",-1,-1,t,e,-i,n,a,5),this.setIndex(l),this.setAttribute("position",new zt(c,3)),this.setAttribute("normal",new zt(h,3)),this.setAttribute("uv",new zt(u,2));function g(v,m,p,b,y,x,C,E,A,L,w){const M=x/A,D=C/L,B=x/2,k=C/2,G=E/2,V=A+1,X=L+1;let j=0,W=0;const at=new R;for(let ft=0;ft<X;ft++){const yt=ft*D-k;for(let Ut=0;Ut<V;Ut++){const re=Ut*M-B;at[v]=re*b,at[m]=yt*y,at[p]=G,c.push(at.x,at.y,at.z),at[v]=0,at[m]=0,at[p]=E>0?1:-1,h.push(at.x,at.y,at.z),u.push(Ut/A),u.push(1-ft/L),j+=1}}for(let ft=0;ft<L;ft++)for(let yt=0;yt<A;yt++){const Ut=d+yt+V*ft,re=d+yt+V*(ft+1),Y=d+(yt+1)+V*(ft+1),it=d+(yt+1)+V*ft;l.push(Ut,re,it),l.push(re,Y,it),W+=6}o.addGroup(f,W,w),f+=W,d+=j}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Js(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}}function ds(s){const t={};for(const e in s){t[e]={};for(const i in s[e]){const n=s[e][i];n&&(n.isColor||n.isMatrix3||n.isMatrix4||n.isVector2||n.isVector3||n.isVector4||n.isTexture||n.isQuaternion)?n.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][i]=null):t[e][i]=n.clone():Array.isArray(n)?t[e][i]=n.slice():t[e][i]=n}}return t}function He(s){const t={};for(let e=0;e<s.length;e++){const i=ds(s[e]);for(const n in i)t[n]=i[n]}return t}function Tf(s){const t=[];for(let e=0;e<s.length;e++)t.push(s[e].clone());return t}function gu(s){const t=s.getRenderTarget();return t===null?s.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ht.workingColorSpace}const js={clone:ds,merge:He};var Ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Af=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class _e extends oi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=Ef,this.fragmentShader=Af,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=ds(t.uniforms),this.uniformsGroups=Tf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){const e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(const n in this.uniforms){const r=this.uniforms[n].value;r&&r.isTexture?e.uniforms[n]={type:"t",value:r.toJSON(t).uuid}:r&&r.isColor?e.uniforms[n]={type:"c",value:r.getHex()}:r&&r.isVector2?e.uniforms[n]={type:"v2",value:r.toArray()}:r&&r.isVector3?e.uniforms[n]={type:"v3",value:r.toArray()}:r&&r.isVector4?e.uniforms[n]={type:"v4",value:r.toArray()}:r&&r.isMatrix3?e.uniforms[n]={type:"m3",value:r.toArray()}:r&&r.isMatrix4?e.uniforms[n]={type:"m4",value:r.toArray()}:e.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;const i={};for(const n in this.extensions)this.extensions[n]===!0&&(i[n]=!0);return Object.keys(i).length>0&&(e.extensions=i),e}}class vu extends oe{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Lt,this.projectionMatrix=new Lt,this.projectionMatrixInverse=new Lt,this.coordinateSystem=Ui}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const qi=new R,bc=new nt,xc=new nt;class Ne extends vu{constructor(t=50,e=1,i=.1,n=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=i,this.far=n,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){const e=.5*this.getFilmHeight()/t;this.fov=us*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){const t=Math.tan(Hs*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return us*2*Math.atan(Math.tan(Hs*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,i){qi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(qi.x,qi.y).multiplyScalar(-t/qi.z),qi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(qi.x,qi.y).multiplyScalar(-t/qi.z)}getViewSize(t,e){return this.getViewBounds(t,bc,xc),e.subVectors(xc,bc)}setViewOffset(t,e,i,n,a,r){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=this.near;let e=t*Math.tan(Hs*.5*this.fov)/this.zoom,i=2*e,n=this.aspect*i,a=-.5*n;const r=this.view;if(this.view!==null&&this.view.enabled){const l=r.fullWidth,c=r.fullHeight;a+=r.offsetX*n/l,e-=r.offsetY*i/c,n*=r.width/l,i*=r.height/c}const o=this.filmOffset;o!==0&&(a+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(a,a+n,e,e-i,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}}const Un=-90,Bn=1;class Rf extends oe{constructor(t,e,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const n=new Ne(Un,Bn,t,e);n.layers=this.layers,this.add(n);const a=new Ne(Un,Bn,t,e);a.layers=this.layers,this.add(a);const r=new Ne(Un,Bn,t,e);r.layers=this.layers,this.add(r);const o=new Ne(Un,Bn,t,e);o.layers=this.layers,this.add(o);const l=new Ne(Un,Bn,t,e);l.layers=this.layers,this.add(l);const c=new Ne(Un,Bn,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const t=this.coordinateSystem,e=this.children.concat(),[i,n,a,r,o,l]=e;for(const c of e)this.remove(c);if(t===Ui)i.up.set(0,1,0),i.lookAt(1,0,0),n.up.set(0,1,0),n.lookAt(-1,0,0),a.up.set(0,0,-1),a.lookAt(0,1,0),r.up.set(0,0,1),r.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===cr)i.up.set(0,-1,0),i.lookAt(-1,0,0),n.up.set(0,-1,0),n.lookAt(1,0,0),a.up.set(0,0,1),a.lookAt(0,1,0),r.up.set(0,0,-1),r.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(const c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:n}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());const[a,r,o,l,c,h]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;const v=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,t.setRenderTarget(i,0,n),t.render(e,a),t.setRenderTarget(i,1,n),t.render(e,r),t.setRenderTarget(i,2,n),t.render(e,o),t.setRenderTarget(i,3,n),t.render(e,l),t.setRenderTarget(i,4,n),t.render(e,c),i.texture.generateMipmaps=v,t.setRenderTarget(i,5,n),t.render(e,h),t.setRenderTarget(u,d,f),t.xr.enabled=g,i.texture.needsPMREMUpdate=!0}}class _u extends Ae{constructor(t=[],e=ls,i,n,a,r,o,l,c,h){super(t,e,i,n,a,r,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}}class Cf extends Je{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;const i={width:t,height:t,depth:1},n=[i,i,i,i,i,i];this.texture=new _u(n,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:ze}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},n=new Js(5,5,5),a=new _e({name:"CubemapFromEquirect",uniforms:ds(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:Ve,blending:Bi});a.uniforms.tEquirect.value=e;const r=new ae(n,a),o=e.minFilter;return e.minFilter===mi&&(e.minFilter=ze),new Rf(1,10,this).update(t,r),e.minFilter=o,r.geometry.dispose(),r.material.dispose(),this}clear(t,e=!0,i=!0,n=!0){const a=t.getRenderTarget();for(let r=0;r<6;r++)t.setRenderTarget(this,r),t.clear(e,i,n);t.setRenderTarget(a)}}class Pe extends oe{constructor(){super(),this.isGroup=!0,this.type="Group"}}const Pf={type:"move"};class Wr{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pe,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pe,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new R,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new R),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pe,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new R,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new R),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){const e=this._hand;if(e)for(const i of t.hand.values())this._getHandJoint(e,i)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,i){let n=null,a=null,r=null;const o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){r=!0;for(const v of t.hand.values()){const m=e.getJointPose(v,i),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}const h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],d=h.position.distanceTo(u.position),f=.02,g=.005;c.inputState.pinching&&d>f+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&d<=f-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(a=e.getPose(t.gripSpace,i),a!==null&&(l.matrix.fromArray(a.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,a.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(a.linearVelocity)):l.hasLinearVelocity=!1,a.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(a.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(n=e.getPose(t.targetRaySpace,i),n===null&&a!==null&&(n=a),n!==null&&(o.matrix.fromArray(n.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,n.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(n.linearVelocity)):o.hasLinearVelocity=!1,n.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(n.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Pf)))}return o!==null&&(o.visible=n!==null),l!==null&&(l.visible=a!==null),c!==null&&(c.visible=r!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){const i=new Pe;i.matrixAutoUpdate=!1,i.visible=!1,t.joints[e.jointName]=i,t.add(i)}return t.joints[e.jointName]}}class as{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new et(t),this.density=e}clone(){return new as(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}}class bu extends oe{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Si,this.environmentIntensity=1,this.environmentRotation=new Si,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){const e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}}class xu{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=al,this.updateRanges=[],this.version=0,this.uuid=vi()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,i){t*=this.stride,i*=e.stride;for(let n=0,a=this.stride;n<a;n++)this.array[t+n]=e.array[i+n];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);const e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),i=new this.constructor(e,this.stride);return i.setUsage(this.usage),i}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=vi()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}}const Oe=new R;class Ks{constructor(t,e,i,n=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=i,this.normalized=n}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,i=this.data.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyMatrix4(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}applyNormalMatrix(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.applyNormalMatrix(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}transformDirection(t){for(let e=0,i=this.count;e<i;e++)Oe.fromBufferAttribute(this,e),Oe.transformDirection(t),this.setXYZ(e,Oe.x,Oe.y,Oe.z);return this}getComponent(t,e){let i=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(i=pi(i,this.array)),i}setComponent(t,e,i){return this.normalized&&(i=ne(i,this.array)),this.data.array[t*this.data.stride+this.offset+e]=i,this}setX(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=ne(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=pi(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=pi(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=pi(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=pi(e,this.array)),e}setXY(t,e,i){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this}setXYZ(t,e,i,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),n=ne(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this}setXYZW(t,e,i,n,a){return t=t*this.data.stride+this.offset,this.normalized&&(e=ne(e,this.array),i=ne(i,this.array),n=ne(n,this.array),a=ne(a,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=i,this.data.array[t+2]=n,this.data.array[t+3]=a,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return new Se(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new Ks(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");const e=[];for(let i=0;i<this.count;i++){const n=i*this.data.stride+this.offset;for(let a=0;a<this.itemSize;a++)e.push(this.data.array[n+a])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}}class yu extends oi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}let On;const Ts=new R,Hn=new R,zn=new R,Gn=new nt,Es=new nt,Mu=new Lt,xa=new R,As=new R,ya=new R,yc=new nt,Xr=new nt,Mc=new nt;class Lf extends oe{constructor(t=new yu){if(super(),this.isSprite=!0,this.type="Sprite",On===void 0){On=new fe;const e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),i=new xu(e,5);On.setIndex([0,1,2,0,2,3]),On.setAttribute("position",new Ks(i,3,0,!1)),On.setAttribute("uv",new Ks(i,2,3,!1))}this.geometry=On,this.material=t,this.center=new nt(.5,.5)}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Hn.setFromMatrixScale(this.matrixWorld),Mu.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),zn.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Hn.multiplyScalar(-zn.z);const i=this.material.rotation;let n,a;i!==0&&(a=Math.cos(i),n=Math.sin(i));const r=this.center;Ma(xa.set(-.5,-.5,0),zn,r,Hn,n,a),Ma(As.set(.5,-.5,0),zn,r,Hn,n,a),Ma(ya.set(.5,.5,0),zn,r,Hn,n,a),yc.set(0,0),Xr.set(1,0),Mc.set(1,1);let o=t.ray.intersectTriangle(xa,As,ya,!1,Ts);if(o===null&&(Ma(As.set(-.5,.5,0),zn,r,Hn,n,a),Xr.set(0,1),o=t.ray.intersectTriangle(xa,ya,As,!1,Ts),o===null))return;const l=t.ray.origin.distanceTo(Ts);l<t.near||l>t.far||e.push({distance:l,point:Ts.clone(),uv:si.getInterpolation(Ts,xa,As,ya,yc,Xr,Mc,new nt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}}function Ma(s,t,e,i,n,a){Gn.subVectors(s,e).addScalar(.5).multiply(i),n!==void 0?(Es.x=a*Gn.x-n*Gn.y,Es.y=n*Gn.x+a*Gn.y):Es.copy(Gn),s.copy(t),s.x+=Es.x,s.y+=Es.y,s.applyMatrix4(Mu)}const Sc=new R,wc=new Kt,Tc=new Kt,Df=new R,Ec=new Lt,Sa=new R,$r=new wi,Ac=new Lt,qr=new Zs;class If extends ae{constructor(t,e){super(t,e),this.isSkinnedMesh=!0,this.type="SkinnedMesh",this.bindMode=tc,this.bindMatrix=new Lt,this.bindMatrixInverse=new Lt,this.boundingBox=null,this.boundingSphere=null}computeBoundingBox(){const t=this.geometry;this.boundingBox===null&&(this.boundingBox=new qe),this.boundingBox.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Sa),this.boundingBox.expandByPoint(Sa)}computeBoundingSphere(){const t=this.geometry;this.boundingSphere===null&&(this.boundingSphere=new wi),this.boundingSphere.makeEmpty();const e=t.getAttribute("position");for(let i=0;i<e.count;i++)this.getVertexPosition(i,Sa),this.boundingSphere.expandByPoint(Sa)}copy(t,e){return super.copy(t,e),this.bindMode=t.bindMode,this.bindMatrix.copy(t.bindMatrix),this.bindMatrixInverse.copy(t.bindMatrixInverse),this.skeleton=t.skeleton,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}raycast(t,e){const i=this.material,n=this.matrixWorld;i!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$r.copy(this.boundingSphere),$r.applyMatrix4(n),t.ray.intersectsSphere($r)!==!1&&(Ac.copy(n).invert(),qr.copy(t.ray).applyMatrix4(Ac),!(this.boundingBox!==null&&qr.intersectsBox(this.boundingBox)===!1)&&this._computeIntersections(t,e,qr)))}getVertexPosition(t,e){return super.getVertexPosition(t,e),this.applyBoneTransform(t,e),e}bind(t,e){this.skeleton=t,e===void 0&&(this.updateMatrixWorld(!0),this.skeleton.calculateInverses(),e=this.matrixWorld),this.bindMatrix.copy(e),this.bindMatrixInverse.copy(e).invert()}pose(){this.skeleton.pose()}normalizeSkinWeights(){const t=new Kt,e=this.geometry.attributes.skinWeight;for(let i=0,n=e.count;i<n;i++){t.fromBufferAttribute(e,i);const a=1/t.manhattanLength();a!==1/0?t.multiplyScalar(a):t.set(1,0,0,0),e.setXYZW(i,t.x,t.y,t.z,t.w)}}updateMatrixWorld(t){super.updateMatrixWorld(t),this.bindMode===tc?this.bindMatrixInverse.copy(this.matrixWorld).invert():this.bindMode===Td?this.bindMatrixInverse.copy(this.bindMatrix).invert():console.warn("THREE.SkinnedMesh: Unrecognized bindMode: "+this.bindMode)}applyBoneTransform(t,e){const i=this.skeleton,n=this.geometry;wc.fromBufferAttribute(n.attributes.skinIndex,t),Tc.fromBufferAttribute(n.attributes.skinWeight,t),Sc.copy(e).applyMatrix4(this.bindMatrix),e.set(0,0,0);for(let a=0;a<4;a++){const r=Tc.getComponent(a);if(r!==0){const o=wc.getComponent(a);Ec.multiplyMatrices(i.bones[o].matrixWorld,i.boneInverses[o]),e.addScaledVector(Df.copy(Sc).applyMatrix4(Ec),r)}}return e.applyMatrix4(this.bindMatrixInverse)}}class Su extends oe{constructor(){super(),this.isBone=!0,this.type="Bone"}}class Qs extends Ae{constructor(t=null,e=1,i=1,n,a,r,o,l,c=Le,h=Le,u,d){super(null,r,o,l,c,h,n,a,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}const Rc=new Lt,Ff=new Lt;class El{constructor(t=[],e=[]){this.uuid=vi(),this.bones=t.slice(0),this.boneInverses=e,this.boneMatrices=null,this.boneTexture=null,this.init()}init(){const t=this.bones,e=this.boneInverses;if(this.boneMatrices=new Float32Array(t.length*16),e.length===0)this.calculateInverses();else if(t.length!==e.length){console.warn("THREE.Skeleton: Number of inverse bone matrices does not match amount of bones."),this.boneInverses=[];for(let i=0,n=this.bones.length;i<n;i++)this.boneInverses.push(new Lt)}}calculateInverses(){this.boneInverses.length=0;for(let t=0,e=this.bones.length;t<e;t++){const i=new Lt;this.bones[t]&&i.copy(this.bones[t].matrixWorld).invert(),this.boneInverses.push(i)}}pose(){for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&i.matrixWorld.copy(this.boneInverses[t]).invert()}for(let t=0,e=this.bones.length;t<e;t++){const i=this.bones[t];i&&(i.parent&&i.parent.isBone?(i.matrix.copy(i.parent.matrixWorld).invert(),i.matrix.multiply(i.matrixWorld)):i.matrix.copy(i.matrixWorld),i.matrix.decompose(i.position,i.quaternion,i.scale))}}update(){const t=this.bones,e=this.boneInverses,i=this.boneMatrices,n=this.boneTexture;for(let a=0,r=t.length;a<r;a++){const o=t[a]?t[a].matrixWorld:Ff;Rc.multiplyMatrices(o,e[a]),Rc.toArray(i,a*16)}n!==null&&(n.needsUpdate=!0)}clone(){return new El(this.bones,this.boneInverses)}computeBoneTexture(){let t=Math.sqrt(this.bones.length*4);t=Math.ceil(t/4)*4,t=Math.max(t,4);const e=new Float32Array(t*t*4);e.set(this.boneMatrices);const i=new Qs(e,t,t,Ge,ri);return i.needsUpdate=!0,this.boneMatrices=e,this.boneTexture=i,this}getBoneByName(t){for(let e=0,i=this.bones.length;e<i;e++){const n=this.bones[e];if(n.name===t)return n}}dispose(){this.boneTexture!==null&&(this.boneTexture.dispose(),this.boneTexture=null)}fromJSON(t,e){this.uuid=t.uuid;for(let i=0,n=t.bones.length;i<n;i++){const a=t.bones[i];let r=e[a];r===void 0&&(console.warn("THREE.Skeleton: No bone found with UUID:",a),r=new Su),this.bones.push(r),this.boneInverses.push(new Lt().fromArray(t.boneInverses[i]))}return this.init(),this}toJSON(){const t={metadata:{version:4.6,type:"Skeleton",generator:"Skeleton.toJSON"},bones:[],boneInverses:[]};t.uuid=this.uuid;const e=this.bones,i=this.boneInverses;for(let n=0,a=e.length;n<a;n++){const r=e[n];t.bones.push(r.uuid);const o=i[n];t.boneInverses.push(o.toArray())}return t}}class rl extends Se{constructor(t,e,i,n=1){super(t,e,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=n}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){const t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}}const Vn=new Lt,Cc=new Lt,wa=[],Pc=new qe,kf=new Lt,Rs=new ae,Cs=new wi;class hr extends ae{constructor(t,e,i){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new rl(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let n=0;n<i;n++)this.setMatrixAt(n,kf)}computeBoundingBox(){const t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new qe),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vn),Pc.copy(t.boundingBox).applyMatrix4(Vn),this.boundingBox.union(Pc)}computeBoundingSphere(){const t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new wi),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<e;i++)this.getMatrixAt(i,Vn),Cs.copy(t.boundingSphere).applyMatrix4(Vn),this.boundingSphere.union(Cs)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){const i=e.morphTargetInfluences,n=this.morphTexture.source.data.data,a=i.length+1,r=t*a+1;for(let o=0;o<i.length;o++)i[o]=n[r+o]}raycast(t,e){const i=this.matrixWorld,n=this.count;if(Rs.geometry=this.geometry,Rs.material=this.material,Rs.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Cs.copy(this.boundingSphere),Cs.applyMatrix4(i),t.ray.intersectsSphere(Cs)!==!1))for(let a=0;a<n;a++){this.getMatrixAt(a,Vn),Cc.multiplyMatrices(i,Vn),Rs.matrixWorld=Cc,Rs.raycast(t,wa);for(let r=0,o=wa.length;r<o;r++){const l=wa[r];l.instanceId=a,l.object=this,e.push(l)}wa.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new rl(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){const i=e.morphTargetInfluences,n=i.length+1;this.morphTexture===null&&(this.morphTexture=new Qs(new Float32Array(n*this.count),n,this.count,bl,ri));const a=this.morphTexture.source.data.data;let r=0;for(let c=0;c<i.length;c++)r+=i[c];const o=this.geometry.morphTargetsRelative?1:1-r,l=n*t;a[l]=o,a.set(i,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}}const Yr=new R,Nf=new R,Uf=new It;class Ji{constructor(t=new R(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,i,n){return this.normal.set(t,e,i),this.constant=n,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,i){const n=Yr.subVectors(i,e).cross(Nf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(n,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){const t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){const i=t.delta(Yr),n=this.normal.dot(i);if(n===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;const a=-(t.start.dot(this.normal)+this.constant)/n;return a<0||a>1?null:e.copy(t.start).addScaledVector(i,a)}intersectsLine(t){const e=this.distanceToPoint(t.start),i=this.distanceToPoint(t.end);return e<0&&i>0||i<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){const i=e||Uf.getNormalMatrix(t),n=this.coplanarPoint(Yr).applyMatrix4(t),a=this.normal.applyMatrix3(i).normalize();return this.constant=-n.dot(a),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}}const dn=new wi,Ta=new R;class Al{constructor(t=new Ji,e=new Ji,i=new Ji,n=new Ji,a=new Ji,r=new Ji){this.planes=[t,e,i,n,a,r]}set(t,e,i,n,a,r){const o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(i),o[3].copy(n),o[4].copy(a),o[5].copy(r),this}copy(t){const e=this.planes;for(let i=0;i<6;i++)e[i].copy(t.planes[i]);return this}setFromProjectionMatrix(t,e=Ui){const i=this.planes,n=t.elements,a=n[0],r=n[1],o=n[2],l=n[3],c=n[4],h=n[5],u=n[6],d=n[7],f=n[8],g=n[9],v=n[10],m=n[11],p=n[12],b=n[13],y=n[14],x=n[15];if(i[0].setComponents(l-a,d-c,m-f,x-p).normalize(),i[1].setComponents(l+a,d+c,m+f,x+p).normalize(),i[2].setComponents(l+r,d+h,m+g,x+b).normalize(),i[3].setComponents(l-r,d-h,m-g,x-b).normalize(),i[4].setComponents(l-o,d-u,m-v,x-y).normalize(),e===Ui)i[5].setComponents(l+o,d+u,m+v,x+y).normalize();else if(e===cr)i[5].setComponents(o,u,v,y).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),dn.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{const e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),dn.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(dn)}intersectsSprite(t){return dn.center.set(0,0,0),dn.radius=.7071067811865476,dn.applyMatrix4(t.matrixWorld),this.intersectsSphere(dn)}intersectsSphere(t){const e=this.planes,i=t.center,n=-t.radius;for(let a=0;a<6;a++)if(e[a].distanceToPoint(i)<n)return!1;return!0}intersectsBox(t){const e=this.planes;for(let i=0;i<6;i++){const n=e[i];if(Ta.x=n.normal.x>0?t.max.x:t.min.x,Ta.y=n.normal.y>0?t.max.y:t.min.y,Ta.z=n.normal.z>0?t.max.z:t.min.z,n.distanceToPoint(Ta)<0)return!1}return!0}containsPoint(t){const e=this.planes;for(let i=0;i<6;i++)if(e[i].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}class vr extends oi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new et(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}}const ur=new R,dr=new R,Lc=new Lt,Ps=new Zs,Ea=new wi,jr=new R,Dc=new R;class Rl extends oe{constructor(t=new fe,e=new vr){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[0];for(let n=1,a=e.count;n<a;n++)ur.fromBufferAttribute(e,n-1),dr.fromBufferAttribute(e,n),i[n]=i[n-1],i[n]+=ur.distanceTo(dr);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Line.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ea.copy(i.boundingSphere),Ea.applyMatrix4(n),Ea.radius+=a,t.ray.intersectsSphere(Ea)===!1)return;Lc.copy(n).invert(),Ps.copy(t.ray).applyMatrix4(Lc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=this.isLineSegments?2:1,h=i.index,d=i.attributes.position;if(h!==null){const f=Math.max(0,r.start),g=Math.min(h.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=c){const p=h.getX(v),b=h.getX(v+1),y=Aa(this,t,Ps,l,p,b,v);y&&e.push(y)}if(this.isLineLoop){const v=h.getX(g-1),m=h.getX(f),p=Aa(this,t,Ps,l,v,m,g-1);p&&e.push(p)}}else{const f=Math.max(0,r.start),g=Math.min(d.count,r.start+r.count);for(let v=f,m=g-1;v<m;v+=c){const p=Aa(this,t,Ps,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){const v=Aa(this,t,Ps,l,g-1,f,g-1);v&&e.push(v)}}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Aa(s,t,e,i,n,a,r){const o=s.geometry.attributes.position;if(ur.fromBufferAttribute(o,n),dr.fromBufferAttribute(o,a),e.distanceSqToSegment(ur,dr,jr,Dc)>i)return;jr.applyMatrix4(s.matrixWorld);const c=t.ray.origin.distanceTo(jr);if(!(c<t.near||c>t.far))return{distance:c,point:Dc.clone().applyMatrix4(s.matrixWorld),index:r,face:null,faceIndex:null,barycoord:null,object:s}}const Ic=new R,Fc=new R;class Cl extends Rl{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){const t=this.geometry;if(t.index===null){const e=t.attributes.position,i=[];for(let n=0,a=e.count;n<a;n+=2)Ic.fromBufferAttribute(e,n),Fc.fromBufferAttribute(e,n+1),i[n]=n===0?0:i[n-1],i[n+1]=i[n]+Ic.distanceTo(Fc);t.setAttribute("lineDistance",new zt(i,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}}class Bf extends Rl{constructor(t,e){super(t,e),this.isLineLoop=!0,this.type="LineLoop"}}class wu extends oi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new et(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}}const kc=new Lt,ol=new Zs,Ra=new wi,Ca=new R;class Of extends oe{constructor(t=new fe,e=new wu){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){const i=this.geometry,n=this.matrixWorld,a=t.params.Points.threshold,r=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ra.copy(i.boundingSphere),Ra.applyMatrix4(n),Ra.radius+=a,t.ray.intersectsSphere(Ra)===!1)return;kc.copy(n).invert(),ol.copy(t.ray).applyMatrix4(kc);const o=a/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,u=i.attributes.position;if(c!==null){const d=Math.max(0,r.start),f=Math.min(c.count,r.start+r.count);for(let g=d,v=f;g<v;g++){const m=c.getX(g);Ca.fromBufferAttribute(u,m),Nc(Ca,m,l,n,t,e,this)}}else{const d=Math.max(0,r.start),f=Math.min(u.count,r.start+r.count);for(let g=d,v=f;g<v;g++)Ca.fromBufferAttribute(u,g),Nc(Ca,g,l,n,t,e,this)}}updateMorphTargets(){const e=this.geometry.morphAttributes,i=Object.keys(e);if(i.length>0){const n=e[i[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let a=0,r=n.length;a<r;a++){const o=n[a].name||String(a);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=a}}}}}function Nc(s,t,e,i,n,a,r){const o=ol.distanceSqToPoint(s);if(o<e){const l=new R;ol.closestPointToPoint(s,l),l.applyMatrix4(i);const c=n.ray.origin.distanceTo(l);if(c<n.near||c>n.far)return;a.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:r})}}class Pl extends Ae{constructor(t,e,i=Mn,n,a,r,o=Le,l=Le,c,h=hs){if(h!==hs&&h!==Xs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");super(null,n,a,r,o,l,h,i,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Tl(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){const e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}}class Ll extends fe{constructor(t=1,e=32,i=0,n=Math.PI*2){super(),this.type="CircleGeometry",this.parameters={radius:t,segments:e,thetaStart:i,thetaLength:n},e=Math.max(3,e);const a=[],r=[],o=[],l=[],c=new R,h=new nt;r.push(0,0,0),o.push(0,0,1),l.push(.5,.5);for(let u=0,d=3;u<=e;u++,d+=3){const f=i+u/e*n;c.x=t*Math.cos(f),c.y=t*Math.sin(f),r.push(c.x,c.y,c.z),o.push(0,0,1),h.x=(r[d]/t+1)/2,h.y=(r[d+1]/t+1)/2,l.push(h.x,h.y)}for(let u=1;u<=e;u++)a.push(u,u+1,0);this.setIndex(a),this.setAttribute("position",new zt(r,3)),this.setAttribute("normal",new zt(o,3)),this.setAttribute("uv",new zt(l,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Ll(t.radius,t.segments,t.thetaStart,t.thetaLength)}}class Dl extends fe{constructor(t=1,e=1,i=1,n=32,a=1,r=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:i,radialSegments:n,heightSegments:a,openEnded:r,thetaStart:o,thetaLength:l};const c=this;n=Math.floor(n),a=Math.floor(a);const h=[],u=[],d=[],f=[];let g=0;const v=[],m=i/2;let p=0;b(),r===!1&&(t>0&&y(!0),e>0&&y(!1)),this.setIndex(h),this.setAttribute("position",new zt(u,3)),this.setAttribute("normal",new zt(d,3)),this.setAttribute("uv",new zt(f,2));function b(){const x=new R,C=new R;let E=0;const A=(e-t)/i;for(let L=0;L<=a;L++){const w=[],M=L/a,D=M*(e-t)+t;for(let B=0;B<=n;B++){const k=B/n,G=k*l+o,V=Math.sin(G),X=Math.cos(G);C.x=D*V,C.y=-M*i+m,C.z=D*X,u.push(C.x,C.y,C.z),x.set(V,A,X).normalize(),d.push(x.x,x.y,x.z),f.push(k,1-M),w.push(g++)}v.push(w)}for(let L=0;L<n;L++)for(let w=0;w<a;w++){const M=v[w][L],D=v[w+1][L],B=v[w+1][L+1],k=v[w][L+1];(t>0||w!==0)&&(h.push(M,D,k),E+=3),(e>0||w!==a-1)&&(h.push(D,B,k),E+=3)}c.addGroup(p,E,0),p+=E}function y(x){const C=g,E=new nt,A=new R;let L=0;const w=x===!0?t:e,M=x===!0?1:-1;for(let B=1;B<=n;B++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;const D=g;for(let B=0;B<=n;B++){const G=B/n*l+o,V=Math.cos(G),X=Math.sin(G);A.x=w*X,A.y=m*M,A.z=w*V,u.push(A.x,A.y,A.z),d.push(0,M,0),E.x=V*.5+.5,E.y=X*.5*M+.5,f.push(E.x,E.y),g++}for(let B=0;B<n;B++){const k=C+B,G=D+B;x===!0?h.push(G,G+1,k):h.push(G+1,G,k),L+=3}c.addGroup(p,L,x===!0?1:2),p+=L}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Dl(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}}class Il extends fe{constructor(t=[],e=[],i=1,n=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:i,detail:n};const a=[],r=[];o(n),c(i),h(),this.setAttribute("position",new zt(a,3)),this.setAttribute("normal",new zt(a.slice(),3)),this.setAttribute("uv",new zt(r,2)),n===0?this.computeVertexNormals():this.normalizeNormals();function o(b){const y=new R,x=new R,C=new R;for(let E=0;E<e.length;E+=3)f(e[E+0],y),f(e[E+1],x),f(e[E+2],C),l(y,x,C,b)}function l(b,y,x,C){const E=C+1,A=[];for(let L=0;L<=E;L++){A[L]=[];const w=b.clone().lerp(x,L/E),M=y.clone().lerp(x,L/E),D=E-L;for(let B=0;B<=D;B++)B===0&&L===E?A[L][B]=w:A[L][B]=w.clone().lerp(M,B/D)}for(let L=0;L<E;L++)for(let w=0;w<2*(E-L)-1;w++){const M=Math.floor(w/2);w%2===0?(d(A[L][M+1]),d(A[L+1][M]),d(A[L][M])):(d(A[L][M+1]),d(A[L+1][M+1]),d(A[L+1][M]))}}function c(b){const y=new R;for(let x=0;x<a.length;x+=3)y.x=a[x+0],y.y=a[x+1],y.z=a[x+2],y.normalize().multiplyScalar(b),a[x+0]=y.x,a[x+1]=y.y,a[x+2]=y.z}function h(){const b=new R;for(let y=0;y<a.length;y+=3){b.x=a[y+0],b.y=a[y+1],b.z=a[y+2];const x=m(b)/2/Math.PI+.5,C=p(b)/Math.PI+.5;r.push(x,1-C)}g(),u()}function u(){for(let b=0;b<r.length;b+=6){const y=r[b+0],x=r[b+2],C=r[b+4],E=Math.max(y,x,C),A=Math.min(y,x,C);E>.9&&A<.1&&(y<.2&&(r[b+0]+=1),x<.2&&(r[b+2]+=1),C<.2&&(r[b+4]+=1))}}function d(b){a.push(b.x,b.y,b.z)}function f(b,y){const x=b*3;y.x=t[x+0],y.y=t[x+1],y.z=t[x+2]}function g(){const b=new R,y=new R,x=new R,C=new R,E=new nt,A=new nt,L=new nt;for(let w=0,M=0;w<a.length;w+=9,M+=6){b.set(a[w+0],a[w+1],a[w+2]),y.set(a[w+3],a[w+4],a[w+5]),x.set(a[w+6],a[w+7],a[w+8]),E.set(r[M+0],r[M+1]),A.set(r[M+2],r[M+3]),L.set(r[M+4],r[M+5]),C.copy(b).add(y).add(x).divideScalar(3);const D=m(C);v(E,M+0,b,D),v(A,M+2,y,D),v(L,M+4,x,D)}}function v(b,y,x,C){C<0&&b.x===1&&(r[y]=b.x-1),x.x===0&&x.z===0&&(r[y]=C/2/Math.PI+.5)}function m(b){return Math.atan2(b.z,-b.x)}function p(b){return Math.atan2(-b.y,Math.sqrt(b.x*b.x+b.z*b.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new Il(t.vertices,t.indices,t.radius,t.details)}}class Fl extends Il{constructor(t=1,e=0){const i=[1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],n=[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2];super(i,n,t,e),this.type="OctahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new Fl(t.radius,t.detail)}}class an extends fe{constructor(t=1,e=1,i=1,n=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:i,heightSegments:n};const a=t/2,r=e/2,o=Math.floor(i),l=Math.floor(n),c=o+1,h=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<h;p++){const b=p*d-r;for(let y=0;y<c;y++){const x=y*u-a;g.push(x,-b,0),v.push(0,0,1),m.push(y/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<o;b++){const y=b+c*p,x=b+c*(p+1),C=b+1+c*(p+1),E=b+1+c*p;f.push(y,x,E),f.push(x,C,E)}this.setIndex(f),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new an(t.width,t.height,t.widthSegments,t.heightSegments)}}class kl extends fe{constructor(t=.5,e=1,i=32,n=1,a=0,r=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:i,phiSegments:n,thetaStart:a,thetaLength:r},i=Math.max(3,i),n=Math.max(1,n);const o=[],l=[],c=[],h=[];let u=t;const d=(e-t)/n,f=new R,g=new nt;for(let v=0;v<=n;v++){for(let m=0;m<=i;m++){const p=a+m/i*r;f.x=u*Math.cos(p),f.y=u*Math.sin(p),l.push(f.x,f.y,f.z),c.push(0,0,1),g.x=(f.x/e+1)/2,g.y=(f.y/e+1)/2,h.push(g.x,g.y)}u+=d}for(let v=0;v<n;v++){const m=v*(i+1);for(let p=0;p<i;p++){const b=p+m,y=b,x=b+i+1,C=b+i+2,E=b+1;o.push(y,x,E),o.push(x,C,E)}}this.setIndex(o),this.setAttribute("position",new zt(l,3)),this.setAttribute("normal",new zt(c,3)),this.setAttribute("uv",new zt(h,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new kl(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}}class ta extends fe{constructor(t=1,e=32,i=16,n=0,a=Math.PI*2,r=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:i,phiStart:n,phiLength:a,thetaStart:r,thetaLength:o},e=Math.max(3,Math.floor(e)),i=Math.max(2,Math.floor(i));const l=Math.min(r+o,Math.PI);let c=0;const h=[],u=new R,d=new R,f=[],g=[],v=[],m=[];for(let p=0;p<=i;p++){const b=[],y=p/i;let x=0;p===0&&r===0?x=.5/e:p===i&&l===Math.PI&&(x=-.5/e);for(let C=0;C<=e;C++){const E=C/e;u.x=-t*Math.cos(n+E*a)*Math.sin(r+y*o),u.y=t*Math.cos(r+y*o),u.z=t*Math.sin(n+E*a)*Math.sin(r+y*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(E+x,1-y),b.push(c++)}h.push(b)}for(let p=0;p<i;p++)for(let b=0;b<e;b++){const y=h[p][b+1],x=h[p][b],C=h[p+1][b],E=h[p+1][b+1];(p!==0||r>0)&&f.push(y,x,E),(p!==i-1||l<Math.PI)&&f.push(x,C,E)}this.setIndex(f),this.setAttribute("position",new zt(g,3)),this.setAttribute("normal",new zt(v,3)),this.setAttribute("uv",new zt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new ta(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}}class Hf extends oi{constructor(t){super(),this.isShadowMaterial=!0,this.type="ShadowMaterial",this.color=new et(0),this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.fog=t.fog,this}}class zf extends _e{constructor(t){super(t),this.isRawShaderMaterial=!0,this.type="RawShaderMaterial"}}class Nl extends oi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new et(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new et(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=lu,this.normalScale=new nt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Si,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}}class Ti extends Nl{constructor(t){super(),this.isMeshPhysicalMaterial=!0,this.defines={STANDARD:"",PHYSICAL:""},this.type="MeshPhysicalMaterial",this.anisotropyRotation=0,this.anisotropyMap=null,this.clearcoatMap=null,this.clearcoatRoughness=0,this.clearcoatRoughnessMap=null,this.clearcoatNormalScale=new nt(1,1),this.clearcoatNormalMap=null,this.ior=1.5,Object.defineProperty(this,"reflectivity",{get:function(){return Nt(2.5*(this.ior-1)/(this.ior+1),0,1)},set:function(e){this.ior=(1+.4*e)/(1-.4*e)}}),this.iridescenceMap=null,this.iridescenceIOR=1.3,this.iridescenceThicknessRange=[100,400],this.iridescenceThicknessMap=null,this.sheenColor=new et(0),this.sheenColorMap=null,this.sheenRoughness=1,this.sheenRoughnessMap=null,this.transmissionMap=null,this.thickness=0,this.thicknessMap=null,this.attenuationDistance=1/0,this.attenuationColor=new et(1,1,1),this.specularIntensity=1,this.specularIntensityMap=null,this.specularColor=new et(1,1,1),this.specularColorMap=null,this._anisotropy=0,this._clearcoat=0,this._dispersion=0,this._iridescence=0,this._sheen=0,this._transmission=0,this.setValues(t)}get anisotropy(){return this._anisotropy}set anisotropy(t){this._anisotropy>0!=t>0&&this.version++,this._anisotropy=t}get clearcoat(){return this._clearcoat}set clearcoat(t){this._clearcoat>0!=t>0&&this.version++,this._clearcoat=t}get iridescence(){return this._iridescence}set iridescence(t){this._iridescence>0!=t>0&&this.version++,this._iridescence=t}get dispersion(){return this._dispersion}set dispersion(t){this._dispersion>0!=t>0&&this.version++,this._dispersion=t}get sheen(){return this._sheen}set sheen(t){this._sheen>0!=t>0&&this.version++,this._sheen=t}get transmission(){return this._transmission}set transmission(t){this._transmission>0!=t>0&&this.version++,this._transmission=t}copy(t){return super.copy(t),this.defines={STANDARD:"",PHYSICAL:""},this.anisotropy=t.anisotropy,this.anisotropyRotation=t.anisotropyRotation,this.anisotropyMap=t.anisotropyMap,this.clearcoat=t.clearcoat,this.clearcoatMap=t.clearcoatMap,this.clearcoatRoughness=t.clearcoatRoughness,this.clearcoatRoughnessMap=t.clearcoatRoughnessMap,this.clearcoatNormalMap=t.clearcoatNormalMap,this.clearcoatNormalScale.copy(t.clearcoatNormalScale),this.dispersion=t.dispersion,this.ior=t.ior,this.iridescence=t.iridescence,this.iridescenceMap=t.iridescenceMap,this.iridescenceIOR=t.iridescenceIOR,this.iridescenceThicknessRange=[...t.iridescenceThicknessRange],this.iridescenceThicknessMap=t.iridescenceThicknessMap,this.sheen=t.sheen,this.sheenColor.copy(t.sheenColor),this.sheenColorMap=t.sheenColorMap,this.sheenRoughness=t.sheenRoughness,this.sheenRoughnessMap=t.sheenRoughnessMap,this.transmission=t.transmission,this.transmissionMap=t.transmissionMap,this.thickness=t.thickness,this.thicknessMap=t.thicknessMap,this.attenuationDistance=t.attenuationDistance,this.attenuationColor.copy(t.attenuationColor),this.specularIntensity=t.specularIntensity,this.specularIntensityMap=t.specularIntensityMap,this.specularColor.copy(t.specularColor),this.specularColorMap=t.specularColorMap,this}}class Gf extends oi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ld,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}}class Vf extends oi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}}function Pa(s,t){return!s||s.constructor===t?s:typeof t.BYTES_PER_ELEMENT=="number"?new t(s):Array.prototype.slice.call(s)}function Wf(s){return ArrayBuffer.isView(s)&&!(s instanceof DataView)}function Xf(s){function t(n,a){return s[n]-s[a]}const e=s.length,i=new Array(e);for(let n=0;n!==e;++n)i[n]=n;return i.sort(t),i}function Uc(s,t,e){const i=s.length,n=new s.constructor(i);for(let a=0,r=0;r!==i;++a){const o=e[a]*t;for(let l=0;l!==t;++l)n[r++]=s[o+l]}return n}function Tu(s,t,e,i){let n=1,a=s[0];for(;a!==void 0&&a[i]===void 0;)a=s[n++];if(a===void 0)return;let r=a[i];if(r!==void 0)if(Array.isArray(r))do r=a[i],r!==void 0&&(t.push(a.time),e.push(...r)),a=s[n++];while(a!==void 0);else if(r.toArray!==void 0)do r=a[i],r!==void 0&&(t.push(a.time),r.toArray(e,e.length)),a=s[n++];while(a!==void 0);else do r=a[i],r!==void 0&&(t.push(a.time),e.push(r)),a=s[n++];while(a!==void 0)}class ea{constructor(t,e,i,n){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=n!==void 0?n:new e.constructor(i),this.sampleValues=e,this.valueSize=i,this.settings=null,this.DefaultSettings_={}}evaluate(t){const e=this.parameterPositions;let i=this._cachedIndex,n=e[i],a=e[i-1];t:{e:{let r;i:{n:if(!(t<n)){for(let o=i+2;;){if(n===void 0){if(t<a)break n;return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}if(i===o)break;if(a=n,n=e[++i],t<n)break e}r=e.length;break i}if(!(t>=a)){const o=e[1];t<o&&(i=2,a=o);for(let l=i-2;;){if(a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(i===l)break;if(n=a,a=e[--i-1],t>=a)break e}r=i,i=0;break i}break t}for(;i<r;){const o=i+r>>>1;t<e[o]?r=o:i=o+1}if(n=e[i],a=e[i-1],a===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===void 0)return i=e.length,this._cachedIndex=i,this.copySampleValue_(i-1)}this._cachedIndex=i,this.intervalChanged_(i,a,n)}return this.interpolate_(i,a,t,n)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=t*n;for(let r=0;r!==n;++r)e[r]=i[a+r];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}}class $f extends ea{constructor(t,e,i,n){super(t,e,i,n),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Zn,endingEnd:Zn}}intervalChanged_(t,e,i){const n=this.parameterPositions;let a=t-2,r=t+1,o=n[a],l=n[r];if(o===void 0)switch(this.getSettings_().endingStart){case Jn:a=t,o=2*e-i;break;case rr:a=n.length-2,o=e+n[a]-n[a+1];break;default:a=t,o=i}if(l===void 0)switch(this.getSettings_().endingEnd){case Jn:r=t,l=2*i-e;break;case rr:r=1,l=i+n[1]-n[0];break;default:r=t-1,l=e}const c=(i-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-i),this._offsetPrev=a*h,this._offsetNext=r*h}interpolate_(t,e,i,n){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(i-e)/(n-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,b=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,y=(-1-f)*m+(1.5+f)*v+.5*g,x=f*m-f*v;for(let C=0;C!==o;++C)a[C]=p*r[h+C]+b*r[c+C]+y*r[l+C]+x*r[u+C];return a}}class Eu extends ea{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(i-e)/(n-e),u=1-h;for(let d=0;d!==o;++d)a[d]=r[c+d]*u+r[l+d]*h;return a}}class qf extends ea{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t){return this.copySampleValue_(t-1)}}class _i{constructor(t,e,i,n){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Pa(e,this.TimeBufferType),this.values=Pa(i,this.ValueBufferType),this.setInterpolation(n||this.DefaultInterpolation)}static toJSON(t){const e=t.constructor;let i;if(e.toJSON!==this.toJSON)i=e.toJSON(t);else{i={name:t.name,times:Pa(t.times,Array),values:Pa(t.values,Array)};const n=t.getInterpolation();n!==t.DefaultInterpolation&&(i.interpolation=n)}return i.type=t.ValueTypeName,i}InterpolantFactoryMethodDiscrete(t){return new qf(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Eu(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new $f(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case $s:e=this.InterpolantFactoryMethodDiscrete;break;case qs:e=this.InterpolantFactoryMethodLinear;break;case wr:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){const i="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(i);return console.warn("THREE.KeyframeTrack:",i),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return $s;case this.InterpolantFactoryMethodLinear:return qs;case this.InterpolantFactoryMethodSmooth:return wr}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){const e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]+=t}return this}scale(t){if(t!==1){const e=this.times;for(let i=0,n=e.length;i!==n;++i)e[i]*=t}return this}trim(t,e){const i=this.times,n=i.length;let a=0,r=n-1;for(;a!==n&&i[a]<t;)++a;for(;r!==-1&&i[r]>e;)--r;if(++r,a!==0||r!==n){a>=r&&(r=Math.max(r,1),a=r-1);const o=this.getValueSize();this.times=i.slice(a,r),this.values=this.values.slice(a*o,r*o)}return this}validate(){let t=!0;const e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);const i=this.times,n=this.values,a=i.length;a===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let r=null;for(let o=0;o!==a;o++){const l=i[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(r!==null&&r>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,r),t=!1;break}r=l}if(n!==void 0&&Wf(n))for(let o=0,l=n.length;o!==l;++o){const c=n[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){const t=this.times.slice(),e=this.values.slice(),i=this.getValueSize(),n=this.getInterpolation()===wr,a=t.length-1;let r=1;for(let o=1;o<a;++o){let l=!1;const c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(n)l=!0;else{const u=o*i,d=u-i,f=u+i;for(let g=0;g!==i;++g){const v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==r){t[r]=t[o];const u=o*i,d=r*i;for(let f=0;f!==i;++f)e[d+f]=e[u+f]}++r}}if(a>0){t[r]=t[a];for(let o=a*i,l=r*i,c=0;c!==i;++c)e[l+c]=e[o+c];++r}return r!==t.length?(this.times=t.slice(0,r),this.values=e.slice(0,r*i)):(this.times=t,this.values=e),this}clone(){const t=this.times.slice(),e=this.values.slice(),i=this.constructor,n=new i(this.name,t,e);return n.createInterpolant=this.createInterpolant,n}}_i.prototype.ValueTypeName="";_i.prototype.TimeBufferType=Float32Array;_i.prototype.ValueBufferType=Float32Array;_i.prototype.DefaultInterpolation=qs;class ms extends _i{constructor(t,e,i){super(t,e,i)}}ms.prototype.ValueTypeName="bool";ms.prototype.ValueBufferType=Array;ms.prototype.DefaultInterpolation=$s;ms.prototype.InterpolantFactoryMethodLinear=void 0;ms.prototype.InterpolantFactoryMethodSmooth=void 0;class Au extends _i{constructor(t,e,i,n){super(t,e,i,n)}}Au.prototype.ValueTypeName="color";class fs extends _i{constructor(t,e,i,n){super(t,e,i,n)}}fs.prototype.ValueTypeName="number";class Yf extends ea{constructor(t,e,i,n){super(t,e,i,n)}interpolate_(t,e,i,n){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=(i-e)/(n-e);let c=t*o;for(let h=c+o;c!==h;c+=4)De.slerpFlat(a,0,r,c-o,r,c,l);return a}}class Sn extends _i{constructor(t,e,i,n){super(t,e,i,n)}InterpolantFactoryMethodLinear(t){return new Yf(this.times,this.values,this.getValueSize(),t)}}Sn.prototype.ValueTypeName="quaternion";Sn.prototype.InterpolantFactoryMethodSmooth=void 0;class gs extends _i{constructor(t,e,i){super(t,e,i)}}gs.prototype.ValueTypeName="string";gs.prototype.ValueBufferType=Array;gs.prototype.DefaultInterpolation=$s;gs.prototype.InterpolantFactoryMethodLinear=void 0;gs.prototype.InterpolantFactoryMethodSmooth=void 0;class wn extends _i{constructor(t,e,i,n){super(t,e,i,n)}}wn.prototype.ValueTypeName="vector";class fr{constructor(t="",e=-1,i=[],n=Sl){this.name=t,this.tracks=i,this.duration=e,this.blendMode=n,this.uuid=vi(),this.duration<0&&this.resetDuration()}static parse(t){const e=[],i=t.tracks,n=1/(t.fps||1);for(let r=0,o=i.length;r!==o;++r)e.push(Kf(i[r]).scale(n));const a=new this(t.name,t.duration,e,t.blendMode);return a.uuid=t.uuid,a}static toJSON(t){const e=[],i=t.tracks,n={name:t.name,duration:t.duration,tracks:e,uuid:t.uuid,blendMode:t.blendMode};for(let a=0,r=i.length;a!==r;++a)e.push(_i.toJSON(i[a]));return n}static CreateFromMorphTargetSequence(t,e,i,n){const a=e.length,r=[];for(let o=0;o<a;o++){let l=[],c=[];l.push((o+a-1)%a,o,(o+1)%a),c.push(0,1,0);const h=Xf(l);l=Uc(l,1,h),c=Uc(c,1,h),!n&&l[0]===0&&(l.push(a),c.push(c[0])),r.push(new fs(".morphTargetInfluences["+e[o].name+"]",l,c).scale(1/i))}return new this(t,-1,r)}static findByName(t,e){let i=t;if(!Array.isArray(t)){const n=t;i=n.geometry&&n.geometry.animations||n.animations}for(let n=0;n<i.length;n++)if(i[n].name===e)return i[n];return null}static CreateClipsFromMorphTargetSequences(t,e,i){const n={},a=/^([\w-]*?)([\d]+)$/;for(let o=0,l=t.length;o<l;o++){const c=t[o],h=c.name.match(a);if(h&&h.length>1){const u=h[1];let d=n[u];d||(n[u]=d=[]),d.push(c)}}const r=[];for(const o in n)r.push(this.CreateFromMorphTargetSequence(o,n[o],e,i));return r}static parseAnimation(t,e){if(console.warn("THREE.AnimationClip: parseAnimation() is deprecated and will be removed with r185"),!t)return console.error("THREE.AnimationClip: No animation in JSONLoader data."),null;const i=function(u,d,f,g,v){if(f.length!==0){const m=[],p=[];Tu(f,m,p,g),m.length!==0&&v.push(new u(d,m,p))}},n=[],a=t.name||"default",r=t.fps||30,o=t.blendMode;let l=t.length||-1;const c=t.hierarchy||[];for(let u=0;u<c.length;u++){const d=c[u].keys;if(!(!d||d.length===0))if(d[0].morphTargets){const f={};let g;for(g=0;g<d.length;g++)if(d[g].morphTargets)for(let v=0;v<d[g].morphTargets.length;v++)f[d[g].morphTargets[v]]=-1;for(const v in f){const m=[],p=[];for(let b=0;b!==d[g].morphTargets.length;++b){const y=d[g];m.push(y.time),p.push(y.morphTarget===v?1:0)}n.push(new fs(".morphTargetInfluence["+v+"]",m,p))}l=f.length*r}else{const f=".bones["+e[u].name+"]";i(wn,f+".position",d,"pos",n),i(Sn,f+".quaternion",d,"rot",n),i(wn,f+".scale",d,"scl",n)}}return n.length===0?null:new this(a,l,n,o)}resetDuration(){const t=this.tracks;let e=0;for(let i=0,n=t.length;i!==n;++i){const a=this.tracks[i];e=Math.max(e,a.times[a.times.length-1])}return this.duration=e,this}trim(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].trim(0,this.duration);return this}validate(){let t=!0;for(let e=0;e<this.tracks.length;e++)t=t&&this.tracks[e].validate();return t}optimize(){for(let t=0;t<this.tracks.length;t++)this.tracks[t].optimize();return this}clone(){const t=[];for(let e=0;e<this.tracks.length;e++)t.push(this.tracks[e].clone());return new this.constructor(this.name,this.duration,t,this.blendMode)}toJSON(){return this.constructor.toJSON(this)}}function jf(s){switch(s.toLowerCase()){case"scalar":case"double":case"float":case"number":case"integer":return fs;case"vector":case"vector2":case"vector3":case"vector4":return wn;case"color":return Au;case"quaternion":return Sn;case"bool":case"boolean":return ms;case"string":return gs}throw new Error("THREE.KeyframeTrack: Unsupported typeName: "+s)}function Kf(s){if(s.type===void 0)throw new Error("THREE.KeyframeTrack: track type undefined, can not parse");const t=jf(s.type);if(s.times===void 0){const e=[],i=[];Tu(s.keys,e,i,"value"),s.times=e,s.values=i}return t.parse!==void 0?t.parse(s):new t(s.name,s.times,s.values,s.interpolation)}const tn={enabled:!1,files:{},add:function(s,t){this.enabled!==!1&&(this.files[s]=t)},get:function(s){if(this.enabled!==!1)return this.files[s]},remove:function(s){delete this.files[s]},clear:function(){this.files={}}};class Zf{constructor(t,e,i){const n=this;let a=!1,r=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=i,this.itemStart=function(h){o++,a===!1&&n.onStart!==void 0&&n.onStart(h,r,o),a=!0},this.itemEnd=function(h){r++,n.onProgress!==void 0&&n.onProgress(h,r,o),r===o&&(a=!1,n.onLoad!==void 0&&n.onLoad())},this.itemError=function(h){n.onError!==void 0&&n.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){const u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,d=c.length;u<d;u+=2){const f=c[u],g=c[u+1];if(f.global&&(f.lastIndex=0),f.test(h))return g}return null}}}const Jf=new Zf;class vs{constructor(t){this.manager=t!==void 0?t:Jf,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){const i=this;return new Promise(function(n,a){i.load(t,n,e,a)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}}vs.DEFAULT_MATERIAL_NAME="__DEFAULT";const Di={};class Qf extends Error{constructor(t,e){super(t),this.response=e}}class Ru extends vs{constructor(t){super(t),this.mimeType="",this.responseType=""}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=tn.get(t);if(a!==void 0)return this.manager.itemStart(t),setTimeout(()=>{e&&e(a),this.manager.itemEnd(t)},0),a;if(Di[t]!==void 0){Di[t].push({onLoad:e,onProgress:i,onError:n});return}Di[t]=[],Di[t].push({onLoad:e,onProgress:i,onError:n});const r=new Request(t,{headers:new Headers(this.requestHeader),credentials:this.withCredentials?"include":"same-origin"}),o=this.mimeType,l=this.responseType;fetch(r).then(c=>{if(c.status===200||c.status===0){if(c.status===0&&console.warn("THREE.FileLoader: HTTP Status 0 received."),typeof ReadableStream>"u"||c.body===void 0||c.body.getReader===void 0)return c;const h=Di[t],u=c.body.getReader(),d=c.headers.get("X-File-Size")||c.headers.get("Content-Length"),f=d?parseInt(d):0,g=f!==0;let v=0;const m=new ReadableStream({start(p){b();function b(){u.read().then(({done:y,value:x})=>{if(y)p.close();else{v+=x.byteLength;const C=new ProgressEvent("progress",{lengthComputable:g,loaded:v,total:f});for(let E=0,A=h.length;E<A;E++){const L=h[E];L.onProgress&&L.onProgress(C)}p.enqueue(x),b()}},y=>{p.error(y)})}}});return new Response(m)}else throw new Qf(`fetch for "${c.url}" responded with ${c.status}: ${c.statusText}`,c)}).then(c=>{switch(l){case"arraybuffer":return c.arrayBuffer();case"blob":return c.blob();case"document":return c.text().then(h=>new DOMParser().parseFromString(h,o));case"json":return c.json();default:if(o==="")return c.text();{const u=/charset="?([^;"\s]*)"?/i.exec(o),d=u&&u[1]?u[1].toLowerCase():void 0,f=new TextDecoder(d);return c.arrayBuffer().then(g=>f.decode(g))}}}).then(c=>{tn.add(t,c);const h=Di[t];delete Di[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onLoad&&f.onLoad(c)}}).catch(c=>{const h=Di[t];if(h===void 0)throw this.manager.itemError(t),c;delete Di[t];for(let u=0,d=h.length;u<d;u++){const f=h[u];f.onError&&f.onError(c)}this.manager.itemError(t)}).finally(()=>{this.manager.itemEnd(t)}),this.manager.itemStart(t)}setResponseType(t){return this.responseType=t,this}setMimeType(t){return this.mimeType=t,this}}class tp extends vs{constructor(t){super(t)}load(t,e,i,n){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=tn.get(t);if(r!==void 0)return a.manager.itemStart(t),setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r;const o=Ys("img");function l(){h(),tn.add(t,this),e&&e(this),a.manager.itemEnd(t)}function c(u){h(),n&&n(u),a.manager.itemError(t),a.manager.itemEnd(t)}function h(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),a.manager.itemStart(t),o.src=t,o}}class ep extends vs{constructor(t){super(t)}load(t,e,i,n){const a=new Ae,r=new tp(this.manager);return r.setCrossOrigin(this.crossOrigin),r.setPath(this.path),r.load(t,function(o){a.image=o,a.needsUpdate=!0,e!==void 0&&e(a)},i,n),a}}class _r extends oe{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new et(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){const e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}}class Cu extends _r{constructor(t,e,i){super(t,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.groundColor=new et(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}}const Kr=new Lt,Bc=new R,Oc=new R;class Ul{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new nt(512,512),this.map=null,this.mapPass=null,this.matrix=new Lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Al,this._frameExtents=new nt(1,1),this._viewportCount=1,this._viewports=[new Kt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){const e=this.camera,i=this.matrix;Bc.setFromMatrixPosition(t.matrixWorld),e.position.copy(Bc),Oc.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Oc),e.updateMatrixWorld(),Kr.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kr),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(Kr)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}}class ip extends Ul{constructor(){super(new Ne(50,1,.5,500)),this.isSpotLightShadow=!0,this.focus=1}updateMatrices(t){const e=this.camera,i=us*2*t.angle*this.focus,n=this.mapSize.width/this.mapSize.height,a=t.distance||e.far;(i!==e.fov||n!==e.aspect||a!==e.far)&&(e.fov=i,e.aspect=n,e.far=a,e.updateProjectionMatrix()),super.updateMatrices(t)}copy(t){return super.copy(t),this.focus=t.focus,this}}class np extends _r{constructor(t,e,i=0,n=Math.PI/3,a=0,r=2){super(t,e),this.isSpotLight=!0,this.type="SpotLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.target=new oe,this.distance=i,this.angle=n,this.penumbra=a,this.decay=r,this.map=null,this.shadow=new ip}get power(){return this.intensity*Math.PI}set power(t){this.intensity=t/Math.PI}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.angle=t.angle,this.penumbra=t.penumbra,this.decay=t.decay,this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}const Hc=new Lt,Ls=new R,Zr=new R;class sp extends Ul{constructor(){super(new Ne(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new nt(4,2),this._viewportCount=6,this._viewports=[new Kt(2,1,1,1),new Kt(0,1,1,1),new Kt(3,1,1,1),new Kt(1,1,1,1),new Kt(3,0,1,1),new Kt(1,0,1,1)],this._cubeDirections=[new R(1,0,0),new R(-1,0,0),new R(0,0,1),new R(0,0,-1),new R(0,1,0),new R(0,-1,0)],this._cubeUps=[new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,1,0),new R(0,0,1),new R(0,0,-1)]}updateMatrices(t,e=0){const i=this.camera,n=this.matrix,a=t.distance||i.far;a!==i.far&&(i.far=a,i.updateProjectionMatrix()),Ls.setFromMatrixPosition(t.matrixWorld),i.position.copy(Ls),Zr.copy(i.position),Zr.add(this._cubeDirections[e]),i.up.copy(this._cubeUps[e]),i.lookAt(Zr),i.updateMatrixWorld(),n.makeTranslation(-Ls.x,-Ls.y,-Ls.z),Hc.multiplyMatrices(i.projectionMatrix,i.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Hc)}}class ll extends _r{constructor(t,e,i=0,n=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=i,this.decay=n,this.shadow=new sp}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}}class br extends vu{constructor(t=-1,e=1,i=1,n=-1,a=.1,r=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=i,this.bottom=n,this.near=a,this.far=r,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,i,n,a,r){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=i,this.view.offsetY=n,this.view.width=a,this.view.height=r,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,n=(this.top+this.bottom)/2;let a=i-t,r=i+t,o=n+e,l=n-e;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;a+=c*this.view.offsetX,r=a+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(a,r,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){const e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}}class ap extends Ul{constructor(){super(new br(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class yn extends _r{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(oe.DEFAULT_UP),this.updateMatrix(),this.target=new oe,this.shadow=new ap}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}}class Gs{static extractUrlBase(t){const e=t.lastIndexOf("/");return e===-1?"./":t.slice(0,e+1)}static resolveURL(t,e){return typeof t!="string"||t===""?"":(/^https?:\/\//i.test(e)&&/^\//.test(t)&&(e=e.replace(/(^https?:\/\/[^\/]+).*/i,"$1")),/^(https?:)?\/\//i.test(t)||/^data:.*,.*$/i.test(t)||/^blob:.*$/i.test(t)?t:e+t)}}class rp extends vs{constructor(t){super(t),this.isImageBitmapLoader=!0,typeof createImageBitmap>"u"&&console.warn("THREE.ImageBitmapLoader: createImageBitmap() not supported."),typeof fetch>"u"&&console.warn("THREE.ImageBitmapLoader: fetch() not supported."),this.options={premultiplyAlpha:"none"}}setOptions(t){return this.options=t,this}load(t,e,i,n){t===void 0&&(t=""),this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);const a=this,r=tn.get(t);if(r!==void 0){if(a.manager.itemStart(t),r.then){r.then(c=>{e&&e(c),a.manager.itemEnd(t)}).catch(c=>{n&&n(c)});return}return setTimeout(function(){e&&e(r),a.manager.itemEnd(t)},0),r}const o={};o.credentials=this.crossOrigin==="anonymous"?"same-origin":"include",o.headers=this.requestHeader;const l=fetch(t,o).then(function(c){return c.blob()}).then(function(c){return createImageBitmap(c,Object.assign(a.options,{colorSpaceConversion:"none"}))}).then(function(c){return tn.add(t,c),e&&e(c),a.manager.itemEnd(t),c}).catch(function(c){n&&n(c),tn.remove(t),a.manager.itemError(t),a.manager.itemEnd(t)});tn.add(t,l),a.manager.itemStart(t)}}class op extends Ne{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t,this.index=0}}class lp{constructor(t=!0){this.autoStart=t,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=zc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let t=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const e=zc();t=(e-this.oldTime)/1e3,this.oldTime=e,this.elapsedTime+=t}return t}}function zc(){return performance.now()}class cp{constructor(t,e,i){this.binding=t,this.valueSize=i;let n,a,r;switch(e){case"quaternion":n=this._slerp,a=this._slerpAdditive,r=this._setAdditiveIdentityQuaternion,this.buffer=new Float64Array(i*6),this._workIndex=5;break;case"string":case"bool":n=this._select,a=this._select,r=this._setAdditiveIdentityOther,this.buffer=new Array(i*5);break;default:n=this._lerp,a=this._lerpAdditive,r=this._setAdditiveIdentityNumeric,this.buffer=new Float64Array(i*5)}this._mixBufferRegion=n,this._mixBufferRegionAdditive=a,this._setIdentity=r,this._origIndex=3,this._addIndex=4,this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,this.useCount=0,this.referenceCount=0}accumulate(t,e){const i=this.buffer,n=this.valueSize,a=t*n+n;let r=this.cumulativeWeight;if(r===0){for(let o=0;o!==n;++o)i[a+o]=i[o];r=e}else{r+=e;const o=e/r;this._mixBufferRegion(i,a,0,o,n)}this.cumulativeWeight=r}accumulateAdditive(t){const e=this.buffer,i=this.valueSize,n=i*this._addIndex;this.cumulativeWeightAdditive===0&&this._setIdentity(),this._mixBufferRegionAdditive(e,n,0,t,i),this.cumulativeWeightAdditive+=t}apply(t){const e=this.valueSize,i=this.buffer,n=t*e+e,a=this.cumulativeWeight,r=this.cumulativeWeightAdditive,o=this.binding;if(this.cumulativeWeight=0,this.cumulativeWeightAdditive=0,a<1){const l=e*this._origIndex;this._mixBufferRegion(i,n,l,1-a,e)}r>0&&this._mixBufferRegionAdditive(i,n,this._addIndex*e,1,e);for(let l=e,c=e+e;l!==c;++l)if(i[l]!==i[l+e]){o.setValue(i,n);break}}saveOriginalState(){const t=this.binding,e=this.buffer,i=this.valueSize,n=i*this._origIndex;t.getValue(e,n);for(let a=i,r=n;a!==r;++a)e[a]=e[n+a%i];this._setIdentity(),this.cumulativeWeight=0,this.cumulativeWeightAdditive=0}restoreOriginalState(){const t=this.valueSize*3;this.binding.setValue(this.buffer,t)}_setAdditiveIdentityNumeric(){const t=this._addIndex*this.valueSize,e=t+this.valueSize;for(let i=t;i<e;i++)this.buffer[i]=0}_setAdditiveIdentityQuaternion(){this._setAdditiveIdentityNumeric(),this.buffer[this._addIndex*this.valueSize+3]=1}_setAdditiveIdentityOther(){const t=this._origIndex*this.valueSize,e=this._addIndex*this.valueSize;for(let i=0;i<this.valueSize;i++)this.buffer[e+i]=this.buffer[t+i]}_select(t,e,i,n,a){if(n>=.5)for(let r=0;r!==a;++r)t[e+r]=t[i+r]}_slerp(t,e,i,n){De.slerpFlat(t,e,t,e,t,i,n)}_slerpAdditive(t,e,i,n,a){const r=this._workIndex*a;De.multiplyQuaternionsFlat(t,r,t,e,t,i),De.slerpFlat(t,e,t,e,t,r,n)}_lerp(t,e,i,n,a){const r=1-n;for(let o=0;o!==a;++o){const l=e+o;t[l]=t[l]*r+t[i+o]*n}}_lerpAdditive(t,e,i,n,a){for(let r=0;r!==a;++r){const o=e+r;t[o]=t[o]+t[i+r]*n}}}const Bl="\\[\\]\\.:\\/",hp=new RegExp("["+Bl+"]","g"),Ol="[^"+Bl+"]",up="[^"+Bl.replace("\\.","")+"]",dp=/((?:WC+[\/:])*)/.source.replace("WC",Ol),fp=/(WCOD+)?/.source.replace("WCOD",up),pp=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Ol),mp=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Ol),gp=new RegExp("^"+dp+fp+pp+mp+"$"),vp=["material","materials","bones","map"];class _p{constructor(t,e,i){const n=i||Qt.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,n)}getValue(t,e){this.bind();const i=this._targetGroup.nCachedObjects_,n=this._bindings[i];n!==void 0&&n.getValue(t,e)}setValue(t,e){const i=this._bindings;for(let n=this._targetGroup.nCachedObjects_,a=i.length;n!==a;++n)i[n].setValue(t,e)}bind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].bind()}unbind(){const t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,i=t.length;e!==i;++e)t[e].unbind()}}class Qt{constructor(t,e,i){this.path=e,this.parsedPath=i||Qt.parseTrackName(e),this.node=Qt.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,i){return t&&t.isAnimationObjectGroup?new Qt.Composite(t,e,i):new Qt(t,e,i)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(hp,"")}static parseTrackName(t){const e=gp.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);const i={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},n=i.nodeName&&i.nodeName.lastIndexOf(".");if(n!==void 0&&n!==-1){const a=i.nodeName.substring(n+1);vp.indexOf(a)!==-1&&(i.nodeName=i.nodeName.substring(0,n),i.objectName=a)}if(i.propertyName===null||i.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return i}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){const i=t.skeleton.getBoneByName(e);if(i!==void 0)return i}if(t.children){const i=function(a){for(let r=0;r<a.length;r++){const o=a[r];if(o.name===e||o.uuid===e)return o;const l=i(o.children);if(l)return l}return null},n=i(t.children);if(n)return n}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){const i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)t[e++]=i[n]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){const i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[e++]}_setValue_array_setNeedsUpdate(t,e){const i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){const i=this.resolvedProperty;for(let n=0,a=i.length;n!==a;++n)i[n]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node;const e=this.parsedPath,i=e.objectName,n=e.propertyName;let a=e.propertyIndex;if(t||(t=Qt.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(i){let c=e.objectIndex;switch(i){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[i]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[i]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}const r=t[n];if(r===void 0){const c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+n+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?o=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(a!==void 0){if(n==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}l=this.BindingType.ArrayElement,this.resolvedProperty=r,this.propertyIndex=a}else r.fromArray!==void 0&&r.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=r):Array.isArray(r)?(l=this.BindingType.EntireArray,this.resolvedProperty=r):this.propertyName=n;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}}Qt.Composite=_p;Qt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Qt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Qt.prototype.GetterByBindingType=[Qt.prototype._getValue_direct,Qt.prototype._getValue_array,Qt.prototype._getValue_arrayElement,Qt.prototype._getValue_toArray];Qt.prototype.SetterByBindingTypeAndVersioning=[[Qt.prototype._setValue_direct,Qt.prototype._setValue_direct_setNeedsUpdate,Qt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_array,Qt.prototype._setValue_array_setNeedsUpdate,Qt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_arrayElement,Qt.prototype._setValue_arrayElement_setNeedsUpdate,Qt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Qt.prototype._setValue_fromArray,Qt.prototype._setValue_fromArray_setNeedsUpdate,Qt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];class bp{constructor(t,e,i=null,n=e.blendMode){this._mixer=t,this._clip=e,this._localRoot=i,this.blendMode=n;const a=e.tracks,r=a.length,o=new Array(r),l={endingStart:Zn,endingEnd:Zn};for(let c=0;c!==r;++c){const h=a[c].createInterpolant(null);o[c]=h,h.settings=l}this._interpolantSettings=l,this._interpolants=o,this._propertyBindings=new Array(r),this._cacheIndex=null,this._byClipCacheIndex=null,this._timeScaleInterpolant=null,this._weightInterpolant=null,this.loop=Ad,this._loopCount=-1,this._startTime=null,this.time=0,this.timeScale=1,this._effectiveTimeScale=1,this.weight=1,this._effectiveWeight=1,this.repetitions=1/0,this.paused=!1,this.enabled=!0,this.clampWhenFinished=!1,this.zeroSlopeAtStart=!0,this.zeroSlopeAtEnd=!0}play(){return this._mixer._activateAction(this),this}stop(){return this._mixer._deactivateAction(this),this.reset()}reset(){return this.paused=!1,this.enabled=!0,this.time=0,this._loopCount=-1,this._startTime=null,this.stopFading().stopWarping()}isRunning(){return this.enabled&&!this.paused&&this.timeScale!==0&&this._startTime===null&&this._mixer._isActiveAction(this)}isScheduled(){return this._mixer._isActiveAction(this)}startAt(t){return this._startTime=t,this}setLoop(t,e){return this.loop=t,this.repetitions=e,this}setEffectiveWeight(t){return this.weight=t,this._effectiveWeight=this.enabled?t:0,this.stopFading()}getEffectiveWeight(){return this._effectiveWeight}fadeIn(t){return this._scheduleFading(t,0,1)}fadeOut(t){return this._scheduleFading(t,1,0)}crossFadeFrom(t,e,i=!1){if(t.fadeOut(e),this.fadeIn(e),i===!0){const n=this._clip.duration,a=t._clip.duration,r=a/n,o=n/a;t.warp(1,r,e),this.warp(o,1,e)}return this}crossFadeTo(t,e,i=!1){return t.crossFadeFrom(this,e,i)}stopFading(){const t=this._weightInterpolant;return t!==null&&(this._weightInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}setEffectiveTimeScale(t){return this.timeScale=t,this._effectiveTimeScale=this.paused?0:t,this.stopWarping()}getEffectiveTimeScale(){return this._effectiveTimeScale}setDuration(t){return this.timeScale=this._clip.duration/t,this.stopWarping()}syncWith(t){return this.time=t.time,this.timeScale=t.timeScale,this.stopWarping()}halt(t){return this.warp(this._effectiveTimeScale,0,t)}warp(t,e,i){const n=this._mixer,a=n.time,r=this.timeScale;let o=this._timeScaleInterpolant;o===null&&(o=n._lendControlInterpolant(),this._timeScaleInterpolant=o);const l=o.parameterPositions,c=o.sampleValues;return l[0]=a,l[1]=a+i,c[0]=t/r,c[1]=e/r,this}stopWarping(){const t=this._timeScaleInterpolant;return t!==null&&(this._timeScaleInterpolant=null,this._mixer._takeBackControlInterpolant(t)),this}getMixer(){return this._mixer}getClip(){return this._clip}getRoot(){return this._localRoot||this._mixer._root}_update(t,e,i,n){if(!this.enabled){this._updateWeight(t);return}const a=this._startTime;if(a!==null){const l=(t-a)*i;l<0||i===0?e=0:(this._startTime=null,e=i*l)}e*=this._updateTimeScale(t);const r=this._updateTime(e),o=this._updateWeight(t);if(o>0){const l=this._interpolants,c=this._propertyBindings;switch(this.blendMode){case Cd:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulateAdditive(o);break;case Sl:default:for(let h=0,u=l.length;h!==u;++h)l[h].evaluate(r),c[h].accumulate(n,o)}}}_updateWeight(t){let e=0;if(this.enabled){e=this.weight;const i=this._weightInterpolant;if(i!==null){const n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(this.stopFading(),n===0&&(this.enabled=!1))}}return this._effectiveWeight=e,e}_updateTimeScale(t){let e=0;if(!this.paused){e=this.timeScale;const i=this._timeScaleInterpolant;if(i!==null){const n=i.evaluate(t)[0];e*=n,t>i.parameterPositions[1]&&(this.stopWarping(),e===0?this.paused=!0:this.timeScale=e)}}return this._effectiveTimeScale=e,e}_updateTime(t){const e=this._clip.duration,i=this.loop;let n=this.time+t,a=this._loopCount;const r=i===Rd;if(t===0)return a===-1?n:r&&(a&1)===1?e-n:n;if(i===Ed){a===-1&&(this._loopCount=0,this._setEndings(!0,!0,!1));t:{if(n>=e)n=e;else if(n<0)n=0;else{this.time=n;break t}this.clampWhenFinished?this.paused=!0:this.enabled=!1,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t<0?-1:1})}}else{if(a===-1&&(t>=0?(a=0,this._setEndings(!0,this.repetitions===0,r)):this._setEndings(this.repetitions===0,!0,r)),n>=e||n<0){const o=Math.floor(n/e);n-=e*o,a+=Math.abs(o);const l=this.repetitions-a;if(l<=0)this.clampWhenFinished?this.paused=!0:this.enabled=!1,n=t>0?e:0,this.time=n,this._mixer.dispatchEvent({type:"finished",action:this,direction:t>0?1:-1});else{if(l===1){const c=t<0;this._setEndings(c,!c,r)}else this._setEndings(!1,!1,r);this._loopCount=a,this.time=n,this._mixer.dispatchEvent({type:"loop",action:this,loopDelta:o})}}else this.time=n;if(r&&(a&1)===1)return e-n}return n}_setEndings(t,e,i){const n=this._interpolantSettings;i?(n.endingStart=Jn,n.endingEnd=Jn):(t?n.endingStart=this.zeroSlopeAtStart?Jn:Zn:n.endingStart=rr,e?n.endingEnd=this.zeroSlopeAtEnd?Jn:Zn:n.endingEnd=rr)}_scheduleFading(t,e,i){const n=this._mixer,a=n.time;let r=this._weightInterpolant;r===null&&(r=n._lendControlInterpolant(),this._weightInterpolant=r);const o=r.parameterPositions,l=r.sampleValues;return o[0]=a,l[0]=e,o[1]=a+t,l[1]=i,this}}const xp=new Float32Array(1);class yp extends rn{constructor(t){super(),this._root=t,this._initMemoryManager(),this._accuIndex=0,this.time=0,this.timeScale=1}_bindAction(t,e){const i=t._localRoot||this._root,n=t._clip.tracks,a=n.length,r=t._propertyBindings,o=t._interpolants,l=i.uuid,c=this._bindingsByRootAndName;let h=c[l];h===void 0&&(h={},c[l]=h);for(let u=0;u!==a;++u){const d=n[u],f=d.name;let g=h[f];if(g!==void 0)++g.referenceCount,r[u]=g;else{if(g=r[u],g!==void 0){g._cacheIndex===null&&(++g.referenceCount,this._addInactiveBinding(g,l,f));continue}const v=e&&e._propertyBindings[u].binding.parsedPath;g=new cp(Qt.create(i,f,v),d.ValueTypeName,d.getValueSize()),++g.referenceCount,this._addInactiveBinding(g,l,f),r[u]=g}o[u].resultBuffer=g.buffer}}_activateAction(t){if(!this._isActiveAction(t)){if(t._cacheIndex===null){const i=(t._localRoot||this._root).uuid,n=t._clip.uuid,a=this._actionsByClip[n];this._bindAction(t,a&&a.knownActions[0]),this._addInactiveAction(t,n,i)}const e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){const a=e[i];a.useCount++===0&&(this._lendBinding(a),a.saveOriginalState())}this._lendAction(t)}}_deactivateAction(t){if(this._isActiveAction(t)){const e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){const a=e[i];--a.useCount===0&&(a.restoreOriginalState(),this._takeBackBinding(a))}this._takeBackAction(t)}}_initMemoryManager(){this._actions=[],this._nActiveActions=0,this._actionsByClip={},this._bindings=[],this._nActiveBindings=0,this._bindingsByRootAndName={},this._controlInterpolants=[],this._nActiveControlInterpolants=0;const t=this;this.stats={actions:{get total(){return t._actions.length},get inUse(){return t._nActiveActions}},bindings:{get total(){return t._bindings.length},get inUse(){return t._nActiveBindings}},controlInterpolants:{get total(){return t._controlInterpolants.length},get inUse(){return t._nActiveControlInterpolants}}}}_isActiveAction(t){const e=t._cacheIndex;return e!==null&&e<this._nActiveActions}_addInactiveAction(t,e,i){const n=this._actions,a=this._actionsByClip;let r=a[e];if(r===void 0)r={knownActions:[t],actionByRoot:{}},t._byClipCacheIndex=0,a[e]=r;else{const o=r.knownActions;t._byClipCacheIndex=o.length,o.push(t)}t._cacheIndex=n.length,n.push(t),r.actionByRoot[i]=t}_removeInactiveAction(t){const e=this._actions,i=e[e.length-1],n=t._cacheIndex;i._cacheIndex=n,e[n]=i,e.pop(),t._cacheIndex=null;const a=t._clip.uuid,r=this._actionsByClip,o=r[a],l=o.knownActions,c=l[l.length-1],h=t._byClipCacheIndex;c._byClipCacheIndex=h,l[h]=c,l.pop(),t._byClipCacheIndex=null;const u=o.actionByRoot,d=(t._localRoot||this._root).uuid;delete u[d],l.length===0&&delete r[a],this._removeInactiveBindingsForAction(t)}_removeInactiveBindingsForAction(t){const e=t._propertyBindings;for(let i=0,n=e.length;i!==n;++i){const a=e[i];--a.referenceCount===0&&this._removeInactiveBinding(a)}}_lendAction(t){const e=this._actions,i=t._cacheIndex,n=this._nActiveActions++,a=e[n];t._cacheIndex=n,e[n]=t,a._cacheIndex=i,e[i]=a}_takeBackAction(t){const e=this._actions,i=t._cacheIndex,n=--this._nActiveActions,a=e[n];t._cacheIndex=n,e[n]=t,a._cacheIndex=i,e[i]=a}_addInactiveBinding(t,e,i){const n=this._bindingsByRootAndName,a=this._bindings;let r=n[e];r===void 0&&(r={},n[e]=r),r[i]=t,t._cacheIndex=a.length,a.push(t)}_removeInactiveBinding(t){const e=this._bindings,i=t.binding,n=i.rootNode.uuid,a=i.path,r=this._bindingsByRootAndName,o=r[n],l=e[e.length-1],c=t._cacheIndex;l._cacheIndex=c,e[c]=l,e.pop(),delete o[a],Object.keys(o).length===0&&delete r[n]}_lendBinding(t){const e=this._bindings,i=t._cacheIndex,n=this._nActiveBindings++,a=e[n];t._cacheIndex=n,e[n]=t,a._cacheIndex=i,e[i]=a}_takeBackBinding(t){const e=this._bindings,i=t._cacheIndex,n=--this._nActiveBindings,a=e[n];t._cacheIndex=n,e[n]=t,a._cacheIndex=i,e[i]=a}_lendControlInterpolant(){const t=this._controlInterpolants,e=this._nActiveControlInterpolants++;let i=t[e];return i===void 0&&(i=new Eu(new Float32Array(2),new Float32Array(2),1,xp),i.__cacheIndex=e,t[e]=i),i}_takeBackControlInterpolant(t){const e=this._controlInterpolants,i=t.__cacheIndex,n=--this._nActiveControlInterpolants,a=e[n];t.__cacheIndex=n,e[n]=t,a.__cacheIndex=i,e[i]=a}clipAction(t,e,i){const n=e||this._root,a=n.uuid;let r=typeof t=="string"?fr.findByName(n,t):t;const o=r!==null?r.uuid:t,l=this._actionsByClip[o];let c=null;if(i===void 0&&(r!==null?i=r.blendMode:i=Sl),l!==void 0){const u=l.actionByRoot[a];if(u!==void 0&&u.blendMode===i)return u;c=l.knownActions[0],r===null&&(r=c._clip)}if(r===null)return null;const h=new bp(this,r,e,i);return this._bindAction(h,c),this._addInactiveAction(h,o,a),h}existingAction(t,e){const i=e||this._root,n=i.uuid,a=typeof t=="string"?fr.findByName(i,t):t,r=a?a.uuid:t,o=this._actionsByClip[r];return o!==void 0&&o.actionByRoot[n]||null}stopAllAction(){const t=this._actions,e=this._nActiveActions;for(let i=e-1;i>=0;--i)t[i].stop();return this}update(t){t*=this.timeScale;const e=this._actions,i=this._nActiveActions,n=this.time+=t,a=Math.sign(t),r=this._accuIndex^=1;for(let c=0;c!==i;++c)e[c]._update(n,t,a,r);const o=this._bindings,l=this._nActiveBindings;for(let c=0;c!==l;++c)o[c].apply(r);return this}setTime(t){this.time=0;for(let e=0;e<this._actions.length;e++)this._actions[e].time=0;return this.update(t)}getRoot(){return this._root}uncacheClip(t){const e=this._actions,i=t.uuid,n=this._actionsByClip,a=n[i];if(a!==void 0){const r=a.knownActions;for(let o=0,l=r.length;o!==l;++o){const c=r[o];this._deactivateAction(c);const h=c._cacheIndex,u=e[e.length-1];c._cacheIndex=null,c._byClipCacheIndex=null,u._cacheIndex=h,e[h]=u,e.pop(),this._removeInactiveBindingsForAction(c)}delete n[i]}}uncacheRoot(t){const e=t.uuid,i=this._actionsByClip;for(const r in i){const o=i[r].actionByRoot,l=o[e];l!==void 0&&(this._deactivateAction(l),this._removeInactiveAction(l))}const n=this._bindingsByRootAndName,a=n[e];if(a!==void 0)for(const r in a){const o=a[r];o.restoreOriginalState(),this._removeInactiveBinding(o)}}uncacheAction(t,e){const i=this.existingAction(t,e);i!==null&&(this._deactivateAction(i),this._removeInactiveAction(i))}}class Gc{constructor(t=1,e=0,i=0){this.radius=t,this.phi=e,this.theta=i}set(t,e,i){return this.radius=t,this.phi=e,this.theta=i,this}copy(t){return this.radius=t.radius,this.phi=t.phi,this.theta=t.theta,this}makeSafe(){return this.phi=Nt(this.phi,1e-6,Math.PI-1e-6),this}setFromVector3(t){return this.setFromCartesianCoords(t.x,t.y,t.z)}setFromCartesianCoords(t,e,i){return this.radius=Math.sqrt(t*t+e*e+i*i),this.radius===0?(this.theta=0,this.phi=0):(this.theta=Math.atan2(t,i),this.phi=Math.acos(Nt(e/this.radius,-1,1))),this}clone(){return new this.constructor().copy(this)}}const Yi=new R,La=new Lt,Jr=new Lt;class Mp extends Cl{constructor(t){const e=Pu(t),i=new fe,n=[],a=[],r=new et(0,0,1),o=new et(0,1,0);for(let c=0;c<e.length;c++){const h=e[c];h.parent&&h.parent.isBone&&(n.push(0,0,0),n.push(0,0,0),a.push(r.r,r.g,r.b),a.push(o.r,o.g,o.b))}i.setAttribute("position",new zt(n,3)),i.setAttribute("color",new zt(a,3));const l=new vr({vertexColors:!0,depthTest:!1,depthWrite:!1,toneMapped:!1,transparent:!0});super(i,l),this.isSkeletonHelper=!0,this.type="SkeletonHelper",this.root=t,this.bones=e,this.matrix=t.matrixWorld,this.matrixAutoUpdate=!1}updateMatrixWorld(t){const e=this.bones,i=this.geometry,n=i.getAttribute("position");Jr.copy(this.root.matrixWorld).invert();for(let a=0,r=0;a<e.length;a++){const o=e[a];o.parent&&o.parent.isBone&&(La.multiplyMatrices(Jr,o.matrixWorld),Yi.setFromMatrixPosition(La),n.setXYZ(r,Yi.x,Yi.y,Yi.z),La.multiplyMatrices(Jr,o.parent.matrixWorld),Yi.setFromMatrixPosition(La),n.setXYZ(r+1,Yi.x,Yi.y,Yi.z),r+=2)}i.getAttribute("position").needsUpdate=!0,super.updateMatrixWorld(t)}dispose(){this.geometry.dispose(),this.material.dispose()}}function Pu(s){const t=[];s.isBone===!0&&t.push(s);for(let e=0;e<s.children.length;e++)t.push(...Pu(s.children[e]));return t}class Sp extends Cl{constructor(t=10,e=10,i=4473924,n=8947848){i=new et(i),n=new et(n);const a=e/2,r=t/e,o=t/2,l=[],c=[];for(let d=0,f=0,g=-o;d<=e;d++,g+=r){l.push(-o,0,g,o,0,g),l.push(g,0,-o,g,0,o);const v=d===a?i:n;v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3,v.toArray(c,f),f+=3}const h=new fe;h.setAttribute("position",new zt(l,3)),h.setAttribute("color",new zt(c,3));const u=new vr({vertexColors:!0,toneMapped:!1});super(h,u),this.type="GridHelper"}dispose(){this.geometry.dispose(),this.material.dispose()}}class wp extends rn{constructor(t,e=null){super(),this.object=t,this.domElement=e,this.enabled=!0,this.state=-1,this.keys={},this.mouseButtons={LEFT:null,MIDDLE:null,RIGHT:null},this.touches={ONE:null,TWO:null}}connect(t){if(t===void 0){console.warn("THREE.Controls: connect() now requires an element.");return}this.domElement!==null&&this.disconnect(),this.domElement=t}disconnect(){}dispose(){}update(){}}function Vc(s,t,e,i){const n=Tp(i);switch(e){case eu:return s*t;case nu:return s*t;case su:return s*t*2;case bl:return s*t/n.components*n.byteLength;case xl:return s*t/n.components*n.byteLength;case au:return s*t*2/n.components*n.byteLength;case yl:return s*t*2/n.components*n.byteLength;case iu:return s*t*3/n.components*n.byteLength;case Ge:return s*t*4/n.components*n.byteLength;case Ml:return s*t*4/n.components*n.byteLength;case Ya:case ja:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Ka:case Za:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Io:case ko:return Math.max(s,16)*Math.max(t,8)/4;case Do:case Fo:return Math.max(s,8)*Math.max(t,8)/2;case No:case Uo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*8;case Bo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((s+3)/4)*Math.floor((t+3)/4)*16;case Ho:return Math.floor((s+4)/5)*Math.floor((t+3)/4)*16;case zo:return Math.floor((s+4)/5)*Math.floor((t+4)/5)*16;case Go:return Math.floor((s+5)/6)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((s+5)/6)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((s+7)/8)*Math.floor((t+4)/5)*16;case Xo:return Math.floor((s+7)/8)*Math.floor((t+5)/6)*16;case $o:return Math.floor((s+7)/8)*Math.floor((t+7)/8)*16;case qo:return Math.floor((s+9)/10)*Math.floor((t+4)/5)*16;case Yo:return Math.floor((s+9)/10)*Math.floor((t+5)/6)*16;case jo:return Math.floor((s+9)/10)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((s+9)/10)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((s+11)/12)*Math.floor((t+9)/10)*16;case Jo:return Math.floor((s+11)/12)*Math.floor((t+11)/12)*16;case Ja:case Qo:case tl:return Math.ceil(s/4)*Math.ceil(t/4)*16;case ru:case el:return Math.ceil(s/4)*Math.ceil(t/4)*8;case il:case nl:return Math.ceil(s/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Tp(s){switch(s){case zi:case Jh:return{byteLength:1,components:1};case Vs:case Qh:case Mi:return{byteLength:2,components:1};case vl:case _l:return{byteLength:2,components:4};case Mn:case gl:case ri:return{byteLength:4,components:1};case tu:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${s}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:pl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=pl);/**
 * @license
 * Copyright 2010-2025 Three.js Authors
 * SPDX-License-Identifier: MIT
 */function Lu(){let s=null,t=!1,e=null,i=null;function n(a,r){e(a,r),i=s.requestAnimationFrame(n)}return{start:function(){t!==!0&&e!==null&&(i=s.requestAnimationFrame(n),t=!0)},stop:function(){s.cancelAnimationFrame(i),t=!1},setAnimationLoop:function(a){e=a},setContext:function(a){s=a}}}function Ep(s){const t=new WeakMap;function e(o,l){const c=o.array,h=o.usage,u=c.byteLength,d=s.createBuffer();s.bindBuffer(l,d),s.bufferData(l,c,h),o.onUploadCallback();let f;if(c instanceof Float32Array)f=s.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=s.HALF_FLOAT:f=s.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=s.SHORT;else if(c instanceof Uint32Array)f=s.UNSIGNED_INT;else if(c instanceof Int32Array)f=s.INT;else if(c instanceof Int8Array)f=s.BYTE;else if(c instanceof Uint8Array)f=s.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=s.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function i(o,l,c){const h=l.array,u=l.updateRanges;if(s.bindBuffer(c,o),u.length===0)s.bufferSubData(c,0,h);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){const g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){const v=u[f];s.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function n(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function a(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=t.get(o);l&&(s.deleteBuffer(l.buffer),t.delete(o))}function r(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:n,remove:a,update:r}}var Ap=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Rp=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,Cp=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Pp=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Lp=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Dp=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ip=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,Fp=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,kp=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,Np=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Up=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Bp=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Op=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Hp=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,zp=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,Gp=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,Vp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Wp=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Xp=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$p=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,qp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Yp=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,jp=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Kp=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Zp=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Jp=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,Qp=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,tm=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,em=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,im=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,nm="gl_FragColor = linearToOutputTexel( gl_FragColor );",sm=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,am=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,rm=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,om=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,lm=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,cm=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,hm=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,um=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,dm=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fm=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,pm=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,mm=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,gm=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,vm=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,_m=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,bm=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,xm=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ym=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Mm=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Sm=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wm=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,Tm=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,Em=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,Am=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,Rm=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Cm=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Pm=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Lm=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Dm=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Im=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Fm=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,km=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,Nm=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Um=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Bm=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Om=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hm=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,zm=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gm=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,Vm=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Wm=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Xm=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,$m=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qm=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Ym=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jm=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Km=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Zm=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Jm=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Qm=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,tg=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,eg=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,ig=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ng=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,sg=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ag=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,rg=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,og=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,lg=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,cg=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,hg=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,ug=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,dg=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,fg=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,pg=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,mg=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,gg=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,vg=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,_g=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,bg=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,xg=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,yg=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,Mg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,Sg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,wg=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,Tg=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const Eg=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ag=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cg=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pg=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Lg=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Dg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,Ig=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,Fg=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,kg=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,Ng=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ug=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bg=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,Og=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Hg=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,zg=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Gg=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Vg=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Wg=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Xg=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,$g=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,qg=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Yg=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,jg=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Kg=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Zg=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Jg=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Qg=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,t0=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,e0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,i0=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,n0=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,s0=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,a0=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,kt={alphahash_fragment:Ap,alphahash_pars_fragment:Rp,alphamap_fragment:Cp,alphamap_pars_fragment:Pp,alphatest_fragment:Lp,alphatest_pars_fragment:Dp,aomap_fragment:Ip,aomap_pars_fragment:Fp,batching_pars_vertex:kp,batching_vertex:Np,begin_vertex:Up,beginnormal_vertex:Bp,bsdfs:Op,iridescence_fragment:Hp,bumpmap_pars_fragment:zp,clipping_planes_fragment:Gp,clipping_planes_pars_fragment:Vp,clipping_planes_pars_vertex:Wp,clipping_planes_vertex:Xp,color_fragment:$p,color_pars_fragment:qp,color_pars_vertex:Yp,color_vertex:jp,common:Kp,cube_uv_reflection_fragment:Zp,defaultnormal_vertex:Jp,displacementmap_pars_vertex:Qp,displacementmap_vertex:tm,emissivemap_fragment:em,emissivemap_pars_fragment:im,colorspace_fragment:nm,colorspace_pars_fragment:sm,envmap_fragment:am,envmap_common_pars_fragment:rm,envmap_pars_fragment:om,envmap_pars_vertex:lm,envmap_physical_pars_fragment:bm,envmap_vertex:cm,fog_vertex:hm,fog_pars_vertex:um,fog_fragment:dm,fog_pars_fragment:fm,gradientmap_pars_fragment:pm,lightmap_pars_fragment:mm,lights_lambert_fragment:gm,lights_lambert_pars_fragment:vm,lights_pars_begin:_m,lights_toon_fragment:xm,lights_toon_pars_fragment:ym,lights_phong_fragment:Mm,lights_phong_pars_fragment:Sm,lights_physical_fragment:wm,lights_physical_pars_fragment:Tm,lights_fragment_begin:Em,lights_fragment_maps:Am,lights_fragment_end:Rm,logdepthbuf_fragment:Cm,logdepthbuf_pars_fragment:Pm,logdepthbuf_pars_vertex:Lm,logdepthbuf_vertex:Dm,map_fragment:Im,map_pars_fragment:Fm,map_particle_fragment:km,map_particle_pars_fragment:Nm,metalnessmap_fragment:Um,metalnessmap_pars_fragment:Bm,morphinstance_vertex:Om,morphcolor_vertex:Hm,morphnormal_vertex:zm,morphtarget_pars_vertex:Gm,morphtarget_vertex:Vm,normal_fragment_begin:Wm,normal_fragment_maps:Xm,normal_pars_fragment:$m,normal_pars_vertex:qm,normal_vertex:Ym,normalmap_pars_fragment:jm,clearcoat_normal_fragment_begin:Km,clearcoat_normal_fragment_maps:Zm,clearcoat_pars_fragment:Jm,iridescence_pars_fragment:Qm,opaque_fragment:tg,packing:eg,premultiplied_alpha_fragment:ig,project_vertex:ng,dithering_fragment:sg,dithering_pars_fragment:ag,roughnessmap_fragment:rg,roughnessmap_pars_fragment:og,shadowmap_pars_fragment:lg,shadowmap_pars_vertex:cg,shadowmap_vertex:hg,shadowmask_pars_fragment:ug,skinbase_vertex:dg,skinning_pars_vertex:fg,skinning_vertex:pg,skinnormal_vertex:mg,specularmap_fragment:gg,specularmap_pars_fragment:vg,tonemapping_fragment:_g,tonemapping_pars_fragment:bg,transmission_fragment:xg,transmission_pars_fragment:yg,uv_pars_fragment:Mg,uv_pars_vertex:Sg,uv_vertex:wg,worldpos_vertex:Tg,background_vert:Eg,background_frag:Ag,backgroundCube_vert:Rg,backgroundCube_frag:Cg,cube_vert:Pg,cube_frag:Lg,depth_vert:Dg,depth_frag:Ig,distanceRGBA_vert:Fg,distanceRGBA_frag:kg,equirect_vert:Ng,equirect_frag:Ug,linedashed_vert:Bg,linedashed_frag:Og,meshbasic_vert:Hg,meshbasic_frag:zg,meshlambert_vert:Gg,meshlambert_frag:Vg,meshmatcap_vert:Wg,meshmatcap_frag:Xg,meshnormal_vert:$g,meshnormal_frag:qg,meshphong_vert:Yg,meshphong_frag:jg,meshphysical_vert:Kg,meshphysical_frag:Zg,meshtoon_vert:Jg,meshtoon_frag:Qg,points_vert:t0,points_frag:e0,shadow_vert:i0,shadow_frag:n0,sprite_vert:s0,sprite_frag:a0},st={common:{diffuse:{value:new et(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new It}},envmap:{envMap:{value:null},envMapRotation:{value:new It},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new It}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new It}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new It},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new It},normalScale:{value:new nt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new It},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new It}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new It}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new It}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new et(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new et(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0},uvTransform:{value:new It}},sprite:{diffuse:{value:new et(16777215)},opacity:{value:1},center:{value:new nt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new It},alphaMap:{value:null},alphaMapTransform:{value:new It},alphaTest:{value:0}}},bi={basic:{uniforms:He([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.fog]),vertexShader:kt.meshbasic_vert,fragmentShader:kt.meshbasic_frag},lambert:{uniforms:He([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new et(0)}}]),vertexShader:kt.meshlambert_vert,fragmentShader:kt.meshlambert_frag},phong:{uniforms:He([st.common,st.specularmap,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.fog,st.lights,{emissive:{value:new et(0)},specular:{value:new et(1118481)},shininess:{value:30}}]),vertexShader:kt.meshphong_vert,fragmentShader:kt.meshphong_frag},standard:{uniforms:He([st.common,st.envmap,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.roughnessmap,st.metalnessmap,st.fog,st.lights,{emissive:{value:new et(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag},toon:{uniforms:He([st.common,st.aomap,st.lightmap,st.emissivemap,st.bumpmap,st.normalmap,st.displacementmap,st.gradientmap,st.fog,st.lights,{emissive:{value:new et(0)}}]),vertexShader:kt.meshtoon_vert,fragmentShader:kt.meshtoon_frag},matcap:{uniforms:He([st.common,st.bumpmap,st.normalmap,st.displacementmap,st.fog,{matcap:{value:null}}]),vertexShader:kt.meshmatcap_vert,fragmentShader:kt.meshmatcap_frag},points:{uniforms:He([st.points,st.fog]),vertexShader:kt.points_vert,fragmentShader:kt.points_frag},dashed:{uniforms:He([st.common,st.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:kt.linedashed_vert,fragmentShader:kt.linedashed_frag},depth:{uniforms:He([st.common,st.displacementmap]),vertexShader:kt.depth_vert,fragmentShader:kt.depth_frag},normal:{uniforms:He([st.common,st.bumpmap,st.normalmap,st.displacementmap,{opacity:{value:1}}]),vertexShader:kt.meshnormal_vert,fragmentShader:kt.meshnormal_frag},sprite:{uniforms:He([st.sprite,st.fog]),vertexShader:kt.sprite_vert,fragmentShader:kt.sprite_frag},background:{uniforms:{uvTransform:{value:new It},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:kt.background_vert,fragmentShader:kt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new It}},vertexShader:kt.backgroundCube_vert,fragmentShader:kt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:kt.cube_vert,fragmentShader:kt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:kt.equirect_vert,fragmentShader:kt.equirect_frag},distanceRGBA:{uniforms:He([st.common,st.displacementmap,{referencePosition:{value:new R},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:kt.distanceRGBA_vert,fragmentShader:kt.distanceRGBA_frag},shadow:{uniforms:He([st.lights,st.fog,{color:{value:new et(0)},opacity:{value:1}}]),vertexShader:kt.shadow_vert,fragmentShader:kt.shadow_frag}};bi.physical={uniforms:He([bi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new It},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new It},clearcoatNormalScale:{value:new nt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new It},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new It},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new It},sheen:{value:0},sheenColor:{value:new et(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new It},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new It},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new It},transmissionSamplerSize:{value:new nt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new It},attenuationDistance:{value:0},attenuationColor:{value:new et(0)},specularColor:{value:new et(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new It},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new It},anisotropyVector:{value:new nt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new It}}]),vertexShader:kt.meshphysical_vert,fragmentShader:kt.meshphysical_frag};const Da={r:0,b:0,g:0},fn=new Si,r0=new Lt;function o0(s,t,e,i,n,a,r){const o=new et(0);let l=a===!0?0:1,c,h,u=null,d=0,f=null;function g(y){let x=y.isScene===!0?y.background:null;return x&&x.isTexture&&(x=(y.backgroundBlurriness>0?e:t).get(x)),x}function v(y){let x=!1;const C=g(y);C===null?p(o,l):C&&C.isColor&&(p(C,1),x=!0);const E=s.xr.getEnvironmentBlendMode();E==="additive"?i.buffers.color.setClear(0,0,0,1,r):E==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,r),(s.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),s.clear(s.autoClearColor,s.autoClearDepth,s.autoClearStencil))}function m(y,x){const C=g(x);C&&(C.isCubeTexture||C.mapping===gr)?(h===void 0&&(h=new ae(new Js(1,1,1),new _e({name:"BackgroundCubeMaterial",uniforms:ds(bi.backgroundCube.uniforms),vertexShader:bi.backgroundCube.vertexShader,fragmentShader:bi.backgroundCube.fragmentShader,side:Ve,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(E,A,L){this.matrixWorld.copyPosition(L.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),n.update(h)),fn.copy(x.backgroundRotation),fn.x*=-1,fn.y*=-1,fn.z*=-1,C.isCubeTexture&&C.isRenderTargetTexture===!1&&(fn.y*=-1,fn.z*=-1),h.material.uniforms.envMap.value=C,h.material.uniforms.flipEnvMap.value=C.isCubeTexture&&C.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(r0.makeRotationFromEuler(fn)),h.material.toneMapped=Ht.getTransfer(C.colorSpace)!==ie,(u!==C||d!==C.version||f!==s.toneMapping)&&(h.material.needsUpdate=!0,u=C,d=C.version,f=s.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):C&&C.isTexture&&(c===void 0&&(c=new ae(new an(2,2),new _e({name:"BackgroundMaterial",uniforms:ds(bi.background.uniforms),vertexShader:bi.background.vertexShader,fragmentShader:bi.background.fragmentShader,side:Hi,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),n.update(c)),c.material.uniforms.t2D.value=C,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Ht.getTransfer(C.colorSpace)!==ie,C.matrixAutoUpdate===!0&&C.updateMatrix(),c.material.uniforms.uvTransform.value.copy(C.matrix),(u!==C||d!==C.version||f!==s.toneMapping)&&(c.material.needsUpdate=!0,u=C,d=C.version,f=s.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function p(y,x){y.getRGB(Da,gu(s)),i.buffers.color.setClear(Da.r,Da.g,Da.b,x,r)}function b(){h!==void 0&&(h.geometry.dispose(),h.material.dispose(),h=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return o},setClearColor:function(y,x=1){o.set(y),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,p(o,l)},render:v,addToRenderList:m,dispose:b}}function l0(s,t){const e=s.getParameter(s.MAX_VERTEX_ATTRIBS),i={},n=d(null);let a=n,r=!1;function o(M,D,B,k,G){let V=!1;const X=u(k,B,D);a!==X&&(a=X,c(a.object)),V=f(M,k,B,G),V&&g(M,k,B,G),G!==null&&t.update(G,s.ELEMENT_ARRAY_BUFFER),(V||r)&&(r=!1,x(M,D,B,k),G!==null&&s.bindBuffer(s.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return s.createVertexArray()}function c(M){return s.bindVertexArray(M)}function h(M){return s.deleteVertexArray(M)}function u(M,D,B){const k=B.wireframe===!0;let G=i[M.id];G===void 0&&(G={},i[M.id]=G);let V=G[D.id];V===void 0&&(V={},G[D.id]=V);let X=V[k];return X===void 0&&(X=d(l()),V[k]=X),X}function d(M){const D=[],B=[],k=[];for(let G=0;G<e;G++)D[G]=0,B[G]=0,k[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:B,attributeDivisors:k,object:M,attributes:{},index:null}}function f(M,D,B,k){const G=a.attributes,V=D.attributes;let X=0;const j=B.getAttributes();for(const W in j)if(j[W].location>=0){const ft=G[W];let yt=V[W];if(yt===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(yt=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(yt=M.instanceColor)),ft===void 0||ft.attribute!==yt||yt&&ft.data!==yt.data)return!0;X++}return a.attributesNum!==X||a.index!==k}function g(M,D,B,k){const G={},V=D.attributes;let X=0;const j=B.getAttributes();for(const W in j)if(j[W].location>=0){let ft=V[W];ft===void 0&&(W==="instanceMatrix"&&M.instanceMatrix&&(ft=M.instanceMatrix),W==="instanceColor"&&M.instanceColor&&(ft=M.instanceColor));const yt={};yt.attribute=ft,ft&&ft.data&&(yt.data=ft.data),G[W]=yt,X++}a.attributes=G,a.attributesNum=X,a.index=k}function v(){const M=a.newAttributes;for(let D=0,B=M.length;D<B;D++)M[D]=0}function m(M){p(M,0)}function p(M,D){const B=a.newAttributes,k=a.enabledAttributes,G=a.attributeDivisors;B[M]=1,k[M]===0&&(s.enableVertexAttribArray(M),k[M]=1),G[M]!==D&&(s.vertexAttribDivisor(M,D),G[M]=D)}function b(){const M=a.newAttributes,D=a.enabledAttributes;for(let B=0,k=D.length;B<k;B++)D[B]!==M[B]&&(s.disableVertexAttribArray(B),D[B]=0)}function y(M,D,B,k,G,V,X){X===!0?s.vertexAttribIPointer(M,D,B,G,V):s.vertexAttribPointer(M,D,B,k,G,V)}function x(M,D,B,k){v();const G=k.attributes,V=B.getAttributes(),X=D.defaultAttributeValues;for(const j in V){const W=V[j];if(W.location>=0){let at=G[j];if(at===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),at!==void 0){const ft=at.normalized,yt=at.itemSize,Ut=t.get(at);if(Ut===void 0)continue;const re=Ut.buffer,Y=Ut.type,it=Ut.bytesPerElement,_t=Y===s.INT||Y===s.UNSIGNED_INT||at.gpuType===gl;if(at.isInterleavedBufferAttribute){const ot=at.data,Tt=ot.stride,jt=at.offset;if(ot.isInstancedInterleavedBuffer){for(let At=0;At<W.locationSize;At++)p(W.location+At,ot.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=ot.meshPerAttribute*ot.count)}else for(let At=0;At<W.locationSize;At++)m(W.location+At);s.bindBuffer(s.ARRAY_BUFFER,re);for(let At=0;At<W.locationSize;At++)y(W.location+At,yt/W.locationSize,Y,ft,Tt*it,(jt+yt/W.locationSize*At)*it,_t)}else{if(at.isInstancedBufferAttribute){for(let ot=0;ot<W.locationSize;ot++)p(W.location+ot,at.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=at.meshPerAttribute*at.count)}else for(let ot=0;ot<W.locationSize;ot++)m(W.location+ot);s.bindBuffer(s.ARRAY_BUFFER,re);for(let ot=0;ot<W.locationSize;ot++)y(W.location+ot,yt/W.locationSize,Y,ft,yt*it,yt/W.locationSize*ot*it,_t)}}else if(X!==void 0){const ft=X[j];if(ft!==void 0)switch(ft.length){case 2:s.vertexAttrib2fv(W.location,ft);break;case 3:s.vertexAttrib3fv(W.location,ft);break;case 4:s.vertexAttrib4fv(W.location,ft);break;default:s.vertexAttrib1fv(W.location,ft)}}}}b()}function C(){L();for(const M in i){const D=i[M];for(const B in D){const k=D[B];for(const G in k)h(k[G].object),delete k[G];delete D[B]}delete i[M]}}function E(M){if(i[M.id]===void 0)return;const D=i[M.id];for(const B in D){const k=D[B];for(const G in k)h(k[G].object),delete k[G];delete D[B]}delete i[M.id]}function A(M){for(const D in i){const B=i[D];if(B[M.id]===void 0)continue;const k=B[M.id];for(const G in k)h(k[G].object),delete k[G];delete B[M.id]}}function L(){w(),r=!0,a!==n&&(a=n,c(a.object))}function w(){n.geometry=null,n.program=null,n.wireframe=!1}return{setup:o,reset:L,resetDefaultState:w,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:b}}function c0(s,t,e){let i;function n(c){i=c}function a(c,h){s.drawArrays(i,c,h),e.update(h,i,1)}function r(c,h,u){u!==0&&(s.drawArraysInstanced(i,c,h,u),e.update(h,i,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,h,0,u);let f=0;for(let g=0;g<u;g++)f+=h[g];e.update(f,i,1)}function l(c,h,u,d){if(u===0)return;const f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<c.length;g++)r(c[g],h[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,h,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*d[v];e.update(g,i,1)}}this.setMode=n,this.render=a,this.renderInstances=r,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function h0(s,t,e,i){let n;function a(){if(n!==void 0)return n;if(t.has("EXT_texture_filter_anisotropic")===!0){const A=t.get("EXT_texture_filter_anisotropic");n=s.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else n=0;return n}function r(A){return!(A!==Ge&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const L=A===Mi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==zi&&i.convert(A)!==s.getParameter(s.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==ri&&!L)}function l(A){if(A==="highp"){if(s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.HIGH_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&s.getShaderPrecisionFormat(s.VERTEX_SHADER,s.MEDIUM_FLOAT).precision>0&&s.getShaderPrecisionFormat(s.FRAGMENT_SHADER,s.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp";const h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);const u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=s.getParameter(s.MAX_TEXTURE_IMAGE_UNITS),g=s.getParameter(s.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=s.getParameter(s.MAX_TEXTURE_SIZE),m=s.getParameter(s.MAX_CUBE_MAP_TEXTURE_SIZE),p=s.getParameter(s.MAX_VERTEX_ATTRIBS),b=s.getParameter(s.MAX_VERTEX_UNIFORM_VECTORS),y=s.getParameter(s.MAX_VARYING_VECTORS),x=s.getParameter(s.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=s.getParameter(s.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:l,textureFormatReadable:r,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:b,maxVaryings:y,maxFragmentUniforms:x,vertexTextures:C,maxSamples:E}}function u0(s){const t=this;let e=null,i=0,n=!1,a=!1;const r=new Ji,o=new It,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){const f=u.length!==0||d||i!==0||n;return n=d,i=u.length,f},this.beginShadows=function(){a=!0,h(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(u,d){e=h(u,d,0)},this.setState=function(u,d,f){const g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=s.get(u);if(!n||g===null||g.length===0||a&&!m)a?h(null):c();else{const b=a?0:i,y=b*4;let x=p.clippingState||null;l.value=x,x=h(g,d,y,f);for(let C=0;C!==y;++C)x[C]=e[C];p.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=i>0),t.numPlanes=i,t.numIntersection=0}function h(u,d,f,g){const v=u!==null?u.length:0;let m=null;if(v!==0){if(m=l.value,g!==!0||m===null){const p=f+v*4,b=d.matrixWorldInverse;o.getNormalMatrix(b),(m===null||m.length<p)&&(m=new Float32Array(p));for(let y=0,x=f;y!==v;++y,x+=4)r.copy(u[y]).applyMatrix4(b,o),r.normal.toArray(m,x),m[x+3]=r.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function d0(s){let t=new WeakMap;function e(r,o){return o===Po?r.mapping=ls:o===Lo&&(r.mapping=cs),r}function i(r){if(r&&r.isTexture){const o=r.mapping;if(o===Po||o===Lo)if(t.has(r)){const l=t.get(r).texture;return e(l,r.mapping)}else{const l=r.image;if(l&&l.height>0){const c=new Cf(l.height);return c.fromEquirectangularTexture(s,r),t.set(r,c),r.addEventListener("dispose",n),e(c.texture,r.mapping)}else return null}}return r}function n(r){const o=r.target;o.removeEventListener("dispose",n);const l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function a(){t=new WeakMap}return{get:i,dispose:a}}const Qn=4,Wc=[.125,.215,.35,.446,.526,.582],bn=20,Qr=new br,Xc=new et;let to=null,eo=0,io=0,no=!1;const vn=(1+Math.sqrt(5))/2,Wn=1/vn,$c=[new R(-vn,Wn,0),new R(vn,Wn,0),new R(-Wn,0,vn),new R(Wn,0,vn),new R(0,vn,-Wn),new R(0,vn,Wn),new R(-1,1,-1),new R(1,1,-1),new R(-1,1,1),new R(1,1,1)],f0=new R;class qc{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,i=.1,n=100,a={}){const{size:r=256,position:o=f0}=a;to=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(r);const l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,i,n,l,o),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=jc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(to,eo,io),this._renderer.xr.enabled=no,t.scissorTest=!1,Ia(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ls||t.mapping===cs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),to=this._renderer.getRenderTarget(),eo=this._renderer.getActiveCubeFace(),io=this._renderer.getActiveMipmapLevel(),no=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=e||this._allocateTargets();return this._textureToCubeUV(t,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,i={magFilter:ze,minFilter:ze,generateMipmaps:!1,type:Mi,format:Ge,colorSpace:We,depthBuffer:!1},n=Yc(t,e,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yc(t,e,i);const{_lodMax:a}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=p0(a)),this._blurMaterial=m0(a,t,e)}return n}_compileMaterial(t){const e=new ae(this._lodPlanes[0],t);this._renderer.compile(e,Qr)}_sceneToCubeUV(t,e,i,n,a){const l=new Ne(90,1,e,i),c=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,f=u.toneMapping;u.getClearColor(Xc),u.toneMapping=nn,u.autoClear=!1;const g=new Ue({name:"PMREM.Background",side:Ve,depthWrite:!1,depthTest:!1}),v=new ae(new Js,g);let m=!1;const p=t.background;p?p.isColor&&(g.color.copy(p),t.background=null,m=!0):(g.color.copy(Xc),m=!0);for(let b=0;b<6;b++){const y=b%3;y===0?(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x+h[b],a.y,a.z)):y===1?(l.up.set(0,0,c[b]),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y+h[b],a.z)):(l.up.set(0,c[b],0),l.position.set(a.x,a.y,a.z),l.lookAt(a.x,a.y,a.z+h[b]));const x=this._cubeSize;Ia(n,y*x,b>2?x:0,x,x),u.setRenderTarget(n),m&&u.render(v,l),u.render(t,l)}v.geometry.dispose(),v.material.dispose(),u.toneMapping=f,u.autoClear=d,t.background=p}_textureToCubeUV(t,e){const i=this._renderer,n=t.mapping===ls||t.mapping===cs;n?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=jc());const a=n?this._cubemapMaterial:this._equirectMaterial,r=new ae(this._lodPlanes[0],a),o=a.uniforms;o.envMap.value=t;const l=this._cubeSize;Ia(e,0,0,3*l,2*l),i.setRenderTarget(e),i.render(r,Qr)}_applyPMREM(t){const e=this._renderer,i=e.autoClear;e.autoClear=!1;const n=this._lodPlanes.length;for(let a=1;a<n;a++){const r=Math.sqrt(this._sigmas[a]*this._sigmas[a]-this._sigmas[a-1]*this._sigmas[a-1]),o=$c[(n-a-1)%$c.length];this._blur(t,a-1,a,r,o)}e.autoClear=i}_blur(t,e,i,n,a){const r=this._pingPongRenderTarget;this._halfBlur(t,r,e,i,n,"latitudinal",a),this._halfBlur(r,t,i,i,n,"longitudinal",a)}_halfBlur(t,e,i,n,a,r,o){const l=this._renderer,c=this._blurMaterial;r!=="latitudinal"&&r!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const h=3,u=new ae(this._lodPlanes[n],c),d=c.uniforms,f=this._sizeLods[i]-1,g=isFinite(a)?Math.PI/(2*f):2*Math.PI/(2*bn-1),v=a/g,m=isFinite(a)?1+Math.floor(h*v):bn;m>bn&&console.warn(`sigmaRadians, ${a}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${bn}`);const p=[];let b=0;for(let A=0;A<bn;++A){const L=A/v,w=Math.exp(-L*L/2);p.push(w),A===0?b+=w:A<m&&(b+=2*w)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=r==="latitudinal",o&&(d.poleAxis.value=o);const{_lodMax:y}=this;d.dTheta.value=g,d.mipInt.value=y-i;const x=this._sizeLods[n],C=3*x*(n>y-Qn?n-y+Qn:0),E=4*(this._cubeSize-x);Ia(e,C,E,3*x,2*x),l.setRenderTarget(e),l.render(u,Qr)}}function p0(s){const t=[],e=[],i=[];let n=s;const a=s-Qn+1+Wc.length;for(let r=0;r<a;r++){const o=Math.pow(2,n);e.push(o);let l=1/o;r>s-Qn?l=Wc[r-s+Qn-1]:r===0&&(l=0),i.push(l);const c=1/(o-2),h=-c,u=1+c,d=[h,h,u,h,u,u,h,h,u,u,h,u],f=6,g=6,v=3,m=2,p=1,b=new Float32Array(v*g*f),y=new Float32Array(m*g*f),x=new Float32Array(p*g*f);for(let E=0;E<f;E++){const A=E%3*2/3-1,L=E>2?0:-1,w=[A,L,0,A+2/3,L,0,A+2/3,L+1,0,A,L,0,A+2/3,L+1,0,A,L+1,0];b.set(w,v*g*E),y.set(d,m*g*E);const M=[E,E,E,E,E,E];x.set(M,p*g*E)}const C=new fe;C.setAttribute("position",new Se(b,v)),C.setAttribute("uv",new Se(y,m)),C.setAttribute("faceIndex",new Se(x,p)),t.push(C),n>Qn&&n--}return{lodPlanes:t,sizeLods:e,sigmas:i}}function Yc(s,t,e){const i=new Je(s,t,e);return i.texture.mapping=gr,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function Ia(s,t,e,i,n){s.viewport.set(t,e,i,n),s.scissor.set(t,e,i,n)}function m0(s,t,e){const i=new Float32Array(bn),n=new R(0,1,0);return new _e({name:"SphericalGaussianBlur",defines:{n:bn,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${s}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:n}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function jc(){return new _e({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Kc(){return new _e({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Hl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Bi,depthTest:!1,depthWrite:!1})}function Hl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function g0(s){let t=new WeakMap,e=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===Po||l===Lo,h=l===ls||l===cs;if(c||h){let u=t.get(o);const d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new qc(s)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{const f=o.image;return c&&f&&f.height>0||h&&f&&n(f)?(e===null&&(e=new qc(s)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",a),u.texture):null}}}return o}function n(o){let l=0;const c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function a(o){const l=o.target;l.removeEventListener("dispose",a);const c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function r(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:i,dispose:r}}function v0(s){const t={};function e(i){if(t[i]!==void 0)return t[i];let n;switch(i){case"WEBGL_depth_texture":n=s.getExtension("WEBGL_depth_texture")||s.getExtension("MOZ_WEBGL_depth_texture")||s.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":n=s.getExtension("EXT_texture_filter_anisotropic")||s.getExtension("MOZ_EXT_texture_filter_anisotropic")||s.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":n=s.getExtension("WEBGL_compressed_texture_s3tc")||s.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":n=s.getExtension("WEBGL_compressed_texture_pvrtc")||s.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:n=s.getExtension(i)}return t[i]=n,n}return{has:function(i){return e(i)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(i){const n=e(i);return n===null&&Qa("THREE.WebGLRenderer: "+i+" extension not supported."),n}}}function _0(s,t,e,i){const n={},a=new WeakMap;function r(u){const d=u.target;d.index!==null&&t.remove(d.index);for(const g in d.attributes)t.remove(d.attributes[g]);d.removeEventListener("dispose",r),delete n[d.id];const f=a.get(d);f&&(t.remove(f),a.delete(d)),i.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return n[d.id]===!0||(d.addEventListener("dispose",r),n[d.id]=!0,e.memory.geometries++),d}function l(u){const d=u.attributes;for(const f in d)t.update(d[f],s.ARRAY_BUFFER)}function c(u){const d=[],f=u.index,g=u.attributes.position;let v=0;if(f!==null){const b=f.array;v=f.version;for(let y=0,x=b.length;y<x;y+=3){const C=b[y+0],E=b[y+1],A=b[y+2];d.push(C,E,E,A,A,C)}}else if(g!==void 0){const b=g.array;v=g.version;for(let y=0,x=b.length/3-1;y<x;y+=3){const C=y+0,E=y+1,A=y+2;d.push(C,E,E,A,A,C)}}else return;const m=new(hu(d)?mu:pu)(d,1);m.version=v;const p=a.get(u);p&&t.remove(p),a.set(u,m)}function h(u){const d=a.get(u);if(d){const f=u.index;f!==null&&d.version<f.version&&c(u)}else c(u);return a.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function b0(s,t,e){let i;function n(d){i=d}let a,r;function o(d){a=d.type,r=d.bytesPerElement}function l(d,f){s.drawElements(i,f,a,d*r),e.update(f,i,1)}function c(d,f,g){g!==0&&(s.drawElementsInstanced(i,f,a,d*r,g),e.update(f,i,g))}function h(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,a,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,i,1)}function u(d,f,g,v){if(g===0)return;const m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)c(d[p]/r,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(i,f,0,a,d,0,v,0,g);let p=0;for(let b=0;b<g;b++)p+=f[b]*v[b];e.update(p,i,1)}}this.setMode=n,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function x0(s){const t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function i(a,r,o){switch(e.calls++,r){case s.TRIANGLES:e.triangles+=o*(a/3);break;case s.LINES:e.lines+=o*(a/2);break;case s.LINE_STRIP:e.lines+=o*(a-1);break;case s.LINE_LOOP:e.lines+=o*a;break;case s.POINTS:e.points+=o*a;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",r);break}}function n(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:n,update:i}}function y0(s,t,e){const i=new WeakMap,n=new Kt;function a(r,o,l){const c=r.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0;let d=i.get(o);if(d===void 0||d.count!==u){let M=function(){L.dispose(),i.delete(o),o.removeEventListener("dispose",M)};var f=M;d!==void 0&&d.texture.dispose();const g=o.morphAttributes.position!==void 0,v=o.morphAttributes.normal!==void 0,m=o.morphAttributes.color!==void 0,p=o.morphAttributes.position||[],b=o.morphAttributes.normal||[],y=o.morphAttributes.color||[];let x=0;g===!0&&(x=1),v===!0&&(x=2),m===!0&&(x=3);let C=o.attributes.position.count*x,E=1;C>t.maxTextureSize&&(E=Math.ceil(C/t.maxTextureSize),C=t.maxTextureSize);const A=new Float32Array(C*E*4*u),L=new uu(A,C,E,u);L.type=ri,L.needsUpdate=!0;const w=x*4;for(let D=0;D<u;D++){const B=p[D],k=b[D],G=y[D],V=C*E*4*D;for(let X=0;X<B.count;X++){const j=X*w;g===!0&&(n.fromBufferAttribute(B,X),A[V+j+0]=n.x,A[V+j+1]=n.y,A[V+j+2]=n.z,A[V+j+3]=0),v===!0&&(n.fromBufferAttribute(k,X),A[V+j+4]=n.x,A[V+j+5]=n.y,A[V+j+6]=n.z,A[V+j+7]=0),m===!0&&(n.fromBufferAttribute(G,X),A[V+j+8]=n.x,A[V+j+9]=n.y,A[V+j+10]=n.z,A[V+j+11]=G.itemSize===4?n.w:1)}}d={count:u,texture:L,size:new nt(C,E)},i.set(o,d),o.addEventListener("dispose",M)}if(r.isInstancedMesh===!0&&r.morphTexture!==null)l.getUniforms().setValue(s,"morphTexture",r.morphTexture,e);else{let g=0;for(let m=0;m<c.length;m++)g+=c[m];const v=o.morphTargetsRelative?1:1-g;l.getUniforms().setValue(s,"morphTargetBaseInfluence",v),l.getUniforms().setValue(s,"morphTargetInfluences",c)}l.getUniforms().setValue(s,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(s,"morphTargetsTextureSize",d.size)}return{update:a}}function M0(s,t,e,i){let n=new WeakMap;function a(l){const c=i.render.frame,h=l.geometry,u=t.get(l,h);if(n.get(u)!==c&&(t.update(u),n.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),n.get(l)!==c&&(e.update(l.instanceMatrix,s.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,s.ARRAY_BUFFER),n.set(l,c))),l.isSkinnedMesh){const d=l.skeleton;n.get(d)!==c&&(d.update(),n.set(d,c))}return u}function r(){n=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:a,dispose:r}}const Du=new Ae,Zc=new Pl(1,1),Iu=new uu,Fu=new ff,ku=new _u,Jc=[],Qc=[],th=new Float32Array(16),eh=new Float32Array(9),ih=new Float32Array(4);function _s(s,t,e){const i=s[0];if(i<=0||i>0)return s;const n=t*e;let a=Jc[n];if(a===void 0&&(a=new Float32Array(n),Jc[n]=a),t!==0){i.toArray(a,0);for(let r=1,o=0;r!==t;++r)o+=e,s[r].toArray(a,o)}return a}function we(s,t){if(s.length!==t.length)return!1;for(let e=0,i=s.length;e<i;e++)if(s[e]!==t[e])return!1;return!0}function Te(s,t){for(let e=0,i=t.length;e<i;e++)s[e]=t[e]}function xr(s,t){let e=Qc[t];e===void 0&&(e=new Int32Array(t),Qc[t]=e);for(let i=0;i!==t;++i)e[i]=s.allocateTextureUnit();return e}function S0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1f(this.addr,t),e[0]=t)}function w0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2fv(this.addr,t),Te(e,t)}}function T0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(s.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(we(e,t))return;s.uniform3fv(this.addr,t),Te(e,t)}}function E0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4fv(this.addr,t),Te(e,t)}}function A0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;s.uniformMatrix2fv(this.addr,!1,t),Te(e,t)}else{if(we(e,i))return;ih.set(i),s.uniformMatrix2fv(this.addr,!1,ih),Te(e,i)}}function R0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;s.uniformMatrix3fv(this.addr,!1,t),Te(e,t)}else{if(we(e,i))return;eh.set(i),s.uniformMatrix3fv(this.addr,!1,eh),Te(e,i)}}function C0(s,t){const e=this.cache,i=t.elements;if(i===void 0){if(we(e,t))return;s.uniformMatrix4fv(this.addr,!1,t),Te(e,t)}else{if(we(e,i))return;th.set(i),s.uniformMatrix4fv(this.addr,!1,th),Te(e,i)}}function P0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1i(this.addr,t),e[0]=t)}function L0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2iv(this.addr,t),Te(e,t)}}function D0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3iv(this.addr,t),Te(e,t)}}function I0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4iv(this.addr,t),Te(e,t)}}function F0(s,t){const e=this.cache;e[0]!==t&&(s.uniform1ui(this.addr,t),e[0]=t)}function k0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(s.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(we(e,t))return;s.uniform2uiv(this.addr,t),Te(e,t)}}function N0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(s.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(we(e,t))return;s.uniform3uiv(this.addr,t),Te(e,t)}}function U0(s,t){const e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(s.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(we(e,t))return;s.uniform4uiv(this.addr,t),Te(e,t)}}function B0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n);let a;this.type===s.SAMPLER_2D_SHADOW?(Zc.compareFunction=cu,a=Zc):a=Du,e.setTexture2D(t||a,n)}function O0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture3D(t||Fu,n)}function H0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTextureCube(t||ku,n)}function z0(s,t,e){const i=this.cache,n=e.allocateTextureUnit();i[0]!==n&&(s.uniform1i(this.addr,n),i[0]=n),e.setTexture2DArray(t||Iu,n)}function G0(s){switch(s){case 5126:return S0;case 35664:return w0;case 35665:return T0;case 35666:return E0;case 35674:return A0;case 35675:return R0;case 35676:return C0;case 5124:case 35670:return P0;case 35667:case 35671:return L0;case 35668:case 35672:return D0;case 35669:case 35673:return I0;case 5125:return F0;case 36294:return k0;case 36295:return N0;case 36296:return U0;case 35678:case 36198:case 36298:case 36306:case 35682:return B0;case 35679:case 36299:case 36307:return O0;case 35680:case 36300:case 36308:case 36293:return H0;case 36289:case 36303:case 36311:case 36292:return z0}}function V0(s,t){s.uniform1fv(this.addr,t)}function W0(s,t){const e=_s(t,this.size,2);s.uniform2fv(this.addr,e)}function X0(s,t){const e=_s(t,this.size,3);s.uniform3fv(this.addr,e)}function $0(s,t){const e=_s(t,this.size,4);s.uniform4fv(this.addr,e)}function q0(s,t){const e=_s(t,this.size,4);s.uniformMatrix2fv(this.addr,!1,e)}function Y0(s,t){const e=_s(t,this.size,9);s.uniformMatrix3fv(this.addr,!1,e)}function j0(s,t){const e=_s(t,this.size,16);s.uniformMatrix4fv(this.addr,!1,e)}function K0(s,t){s.uniform1iv(this.addr,t)}function Z0(s,t){s.uniform2iv(this.addr,t)}function J0(s,t){s.uniform3iv(this.addr,t)}function Q0(s,t){s.uniform4iv(this.addr,t)}function tv(s,t){s.uniform1uiv(this.addr,t)}function ev(s,t){s.uniform2uiv(this.addr,t)}function iv(s,t){s.uniform3uiv(this.addr,t)}function nv(s,t){s.uniform4uiv(this.addr,t)}function sv(s,t,e){const i=this.cache,n=t.length,a=xr(e,n);we(i,a)||(s.uniform1iv(this.addr,a),Te(i,a));for(let r=0;r!==n;++r)e.setTexture2D(t[r]||Du,a[r])}function av(s,t,e){const i=this.cache,n=t.length,a=xr(e,n);we(i,a)||(s.uniform1iv(this.addr,a),Te(i,a));for(let r=0;r!==n;++r)e.setTexture3D(t[r]||Fu,a[r])}function rv(s,t,e){const i=this.cache,n=t.length,a=xr(e,n);we(i,a)||(s.uniform1iv(this.addr,a),Te(i,a));for(let r=0;r!==n;++r)e.setTextureCube(t[r]||ku,a[r])}function ov(s,t,e){const i=this.cache,n=t.length,a=xr(e,n);we(i,a)||(s.uniform1iv(this.addr,a),Te(i,a));for(let r=0;r!==n;++r)e.setTexture2DArray(t[r]||Iu,a[r])}function lv(s){switch(s){case 5126:return V0;case 35664:return W0;case 35665:return X0;case 35666:return $0;case 35674:return q0;case 35675:return Y0;case 35676:return j0;case 5124:case 35670:return K0;case 35667:case 35671:return Z0;case 35668:case 35672:return J0;case 35669:case 35673:return Q0;case 5125:return tv;case 36294:return ev;case 36295:return iv;case 36296:return nv;case 35678:case 36198:case 36298:case 36306:case 35682:return sv;case 35679:case 36299:case 36307:return av;case 35680:case 36300:case 36308:case 36293:return rv;case 36289:case 36303:case 36311:case 36292:return ov}}class cv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.setValue=G0(e.type)}}class hv{constructor(t,e,i){this.id=t,this.addr=i,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=lv(e.type)}}class uv{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,i){const n=this.seq;for(let a=0,r=n.length;a!==r;++a){const o=n[a];o.setValue(t,e[o.id],i)}}}const so=/(\w+)(\])?(\[|\.)?/g;function nh(s,t){s.seq.push(t),s.map[t.id]=t}function dv(s,t,e){const i=s.name,n=i.length;for(so.lastIndex=0;;){const a=so.exec(i),r=so.lastIndex;let o=a[1];const l=a[2]==="]",c=a[3];if(l&&(o=o|0),c===void 0||c==="["&&r+2===n){nh(e,c===void 0?new cv(o,s,t):new hv(o,s,t));break}else{let u=e.map[o];u===void 0&&(u=new uv(o),nh(e,u)),e=u}}}class tr{constructor(t,e){this.seq=[],this.map={};const i=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let n=0;n<i;++n){const a=t.getActiveUniform(e,n),r=t.getUniformLocation(e,a.name);dv(a,r,this)}}setValue(t,e,i,n){const a=this.map[e];a!==void 0&&a.setValue(t,i,n)}setOptional(t,e,i){const n=e[i];n!==void 0&&this.setValue(t,i,n)}static upload(t,e,i,n){for(let a=0,r=e.length;a!==r;++a){const o=e[a],l=i[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,n)}}static seqWithValue(t,e){const i=[];for(let n=0,a=t.length;n!==a;++n){const r=t[n];r.id in e&&i.push(r)}return i}}function sh(s,t,e){const i=s.createShader(t);return s.shaderSource(i,e),s.compileShader(i),i}const fv=37297;let pv=0;function mv(s,t){const e=s.split(`
`),i=[],n=Math.max(t-6,0),a=Math.min(t+6,e.length);for(let r=n;r<a;r++){const o=r+1;i.push(`${o===t?">":" "} ${o}: ${e[r]}`)}return i.join(`
`)}const ah=new It;function gv(s){Ht._getMatrix(ah,Ht.workingColorSpace,s);const t=`mat3( ${ah.elements.map(e=>e.toFixed(4))} )`;switch(Ht.getTransfer(s)){case or:return[t,"LinearTransferOETF"];case ie:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",s),[t,"LinearTransferOETF"]}}function rh(s,t,e){const i=s.getShaderParameter(t,s.COMPILE_STATUS),n=s.getShaderInfoLog(t).trim();if(i&&n==="")return"";const a=/ERROR: 0:(\d+)/.exec(n);if(a){const r=parseInt(a[1]);return e.toUpperCase()+`

`+n+`

`+mv(s.getShaderSource(t),r)}else return n}function vv(s,t){const e=gv(t);return[`vec4 ${s}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function _v(s,t){let e;switch(t){case Wh:e="Linear";break;case Xh:e="Reinhard";break;case $h:e="Cineon";break;case mr:e="ACESFilmic";break;case Yh:e="AgX";break;case jh:e="Neutral";break;case qh:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+s+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}const Fa=new R;function bv(){Ht.getLuminanceCoefficients(Fa);const s=Fa.x.toFixed(4),t=Fa.y.toFixed(4),e=Fa.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${s}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function xv(s){return[s.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",s.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Us).join(`
`)}function yv(s){const t=[];for(const e in s){const i=s[e];i!==!1&&t.push("#define "+e+" "+i)}return t.join(`
`)}function Mv(s,t){const e={},i=s.getProgramParameter(t,s.ACTIVE_ATTRIBUTES);for(let n=0;n<i;n++){const a=s.getActiveAttrib(t,n),r=a.name;let o=1;a.type===s.FLOAT_MAT2&&(o=2),a.type===s.FLOAT_MAT3&&(o=3),a.type===s.FLOAT_MAT4&&(o=4),e[r]={type:a.type,location:s.getAttribLocation(t,r),locationSize:o}}return e}function Us(s){return s!==""}function oh(s,t){const e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return s.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function lh(s,t){return s.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}const Sv=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(s){return s.replace(Sv,Tv)}const wv=new Map;function Tv(s,t){let e=kt[t];if(e===void 0){const i=wv.get(t);if(i!==void 0)e=kt[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,i);else throw new Error("Can not resolve #include <"+t+">")}return cl(e)}const Ev=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ch(s){return s.replace(Ev,Av)}function Av(s,t,e,i){let n="";for(let a=parseInt(t);a<parseInt(e);a++)n+=i.replace(/\[\s*i\s*\]/g,"[ "+a+" ]").replace(/UNROLLED_LOOP_INDEX/g,a);return n}function hh(s){let t=`precision ${s.precision} float;
	precision ${s.precision} int;
	precision ${s.precision} sampler2D;
	precision ${s.precision} samplerCube;
	precision ${s.precision} sampler3D;
	precision ${s.precision} sampler2DArray;
	precision ${s.precision} sampler2DShadow;
	precision ${s.precision} samplerCubeShadow;
	precision ${s.precision} sampler2DArrayShadow;
	precision ${s.precision} isampler2D;
	precision ${s.precision} isampler3D;
	precision ${s.precision} isamplerCube;
	precision ${s.precision} isampler2DArray;
	precision ${s.precision} usampler2D;
	precision ${s.precision} usampler3D;
	precision ${s.precision} usamplerCube;
	precision ${s.precision} usampler2DArray;
	`;return s.precision==="highp"?t+=`
#define HIGH_PRECISION`:s.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:s.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function Rv(s){let t="SHADOWMAP_TYPE_BASIC";return s.shadowMapType===Gh?t="SHADOWMAP_TYPE_PCF":s.shadowMapType===ml?t="SHADOWMAP_TYPE_PCF_SOFT":s.shadowMapType===Fi&&(t="SHADOWMAP_TYPE_VSM"),t}function Cv(s){let t="ENVMAP_TYPE_CUBE";if(s.envMap)switch(s.envMapMode){case ls:case cs:t="ENVMAP_TYPE_CUBE";break;case gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Pv(s){let t="ENVMAP_MODE_REFLECTION";if(s.envMap)switch(s.envMapMode){case cs:t="ENVMAP_MODE_REFRACTION";break}return t}function Lv(s){let t="ENVMAP_BLENDING_NONE";if(s.envMap)switch(s.combine){case Vh:t="ENVMAP_BLENDING_MULTIPLY";break;case Sd:t="ENVMAP_BLENDING_MIX";break;case wd:t="ENVMAP_BLENDING_ADD";break}return t}function Dv(s){const t=s.envMapCubeUVHeight;if(t===null)return null;const e=Math.log2(t)-2,i=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:i,maxMip:e}}function Iv(s,t,e,i){const n=s.getContext(),a=e.defines;let r=e.vertexShader,o=e.fragmentShader;const l=Rv(e),c=Cv(e),h=Pv(e),u=Lv(e),d=Dv(e),f=xv(e),g=yv(a),v=n.createProgram();let m,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Us).join(`
`),p.length>0&&(p+=`
`)):(m=[hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Us).join(`
`),p=[hh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==nn?"#define TONE_MAPPING":"",e.toneMapping!==nn?kt.tonemapping_pars_fragment:"",e.toneMapping!==nn?_v("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",kt.colorspace_pars_fragment,vv("linearToOutputTexel",e.outputColorSpace),bv(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Us).join(`
`)),r=cl(r),r=oh(r,e),r=lh(r,e),o=cl(o),o=oh(o,e),o=lh(o,e),r=ch(r),o=ch(o),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===ic?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===ic?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const y=b+m+r,x=b+p+o,C=sh(n,n.VERTEX_SHADER,y),E=sh(n,n.FRAGMENT_SHADER,x);n.attachShader(v,C),n.attachShader(v,E),e.index0AttributeName!==void 0?n.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&n.bindAttribLocation(v,0,"position"),n.linkProgram(v);function A(D){if(s.debug.checkShaderErrors){const B=n.getProgramInfoLog(v).trim(),k=n.getShaderInfoLog(C).trim(),G=n.getShaderInfoLog(E).trim();let V=!0,X=!0;if(n.getProgramParameter(v,n.LINK_STATUS)===!1)if(V=!1,typeof s.debug.onShaderError=="function")s.debug.onShaderError(n,v,C,E);else{const j=rh(n,C,"vertex"),W=rh(n,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+n.getError()+" - VALIDATE_STATUS "+n.getProgramParameter(v,n.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+B+`
`+j+`
`+W)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(k===""||G==="")&&(X=!1);X&&(D.diagnostics={runnable:V,programLog:B,vertexShader:{log:k,prefix:m},fragmentShader:{log:G,prefix:p}})}n.deleteShader(C),n.deleteShader(E),L=new tr(n,v),w=Mv(n,v)}let L;this.getUniforms=function(){return L===void 0&&A(this),L};let w;this.getAttributes=function(){return w===void 0&&A(this),w};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=n.getProgramParameter(v,fv)),M},this.destroy=function(){i.releaseStatesOfProgram(this),n.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=pv++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=C,this.fragmentShader=E,this}let Fv=0;class kv{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){const e=t.vertexShader,i=t.fragmentShader,n=this._getShaderStage(e),a=this._getShaderStage(i),r=this._getShaderCacheForMaterial(t);return r.has(n)===!1&&(r.add(n),n.usedTimes++),r.has(a)===!1&&(r.add(a),a.usedTimes++),this}remove(t){const e=this.materialCache.get(t);for(const i of e)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){const e=this.materialCache;let i=e.get(t);return i===void 0&&(i=new Set,e.set(t,i)),i}_getShaderStage(t){const e=this.shaderCache;let i=e.get(t);return i===void 0&&(i=new Nv(t),e.set(t,i)),i}}class Nv{constructor(t){this.id=Fv++,this.code=t,this.usedTimes=0}}function Uv(s,t,e,i,n,a,r){const o=new du,l=new kv,c=new Set,h=[],u=n.logarithmicDepthBuffer,d=n.vertexTextures;let f=n.precision;const g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(w){return c.add(w),w===0?"uv":`uv${w}`}function m(w,M,D,B,k){const G=B.fog,V=k.geometry,X=w.isMeshStandardMaterial?B.environment:null,j=(w.isMeshStandardMaterial?e:t).get(w.envMap||X),W=j&&j.mapping===gr?j.image.height:null,at=g[w.type];w.precision!==null&&(f=n.getMaxPrecision(w.precision),f!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",f,"instead."));const ft=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,yt=ft!==void 0?ft.length:0;let Ut=0;V.morphAttributes.position!==void 0&&(Ut=1),V.morphAttributes.normal!==void 0&&(Ut=2),V.morphAttributes.color!==void 0&&(Ut=3);let re,Y,it,_t;if(at){const te=bi[at];re=te.vertexShader,Y=te.fragmentShader}else re=w.vertexShader,Y=w.fragmentShader,l.update(w),it=l.getVertexShaderID(w),_t=l.getFragmentShaderID(w);const ot=s.getRenderTarget(),Tt=s.state.buffers.depth.getReversed(),jt=k.isInstancedMesh===!0,At=k.isBatchedMesh===!0,ve=!!w.map,de=!!w.matcap,Gt=!!j,I=!!w.aoMap,Qe=!!w.lightMap,Xt=!!w.bumpMap,Vt=!!w.normalMap,Mt=!!w.displacementMap,ce=!!w.emissiveMap,xt=!!w.metalnessMap,P=!!w.roughnessMap,S=w.anisotropy>0,O=w.clearcoat>0,K=w.dispersion>0,J=w.iridescence>0,q=w.sheen>0,bt=w.transmission>0,lt=S&&!!w.anisotropyMap,pt=O&&!!w.clearcoatMap,$t=O&&!!w.clearcoatNormalMap,tt=O&&!!w.clearcoatRoughnessMap,mt=J&&!!w.iridescenceMap,Et=J&&!!w.iridescenceThicknessMap,Ct=q&&!!w.sheenColorMap,gt=q&&!!w.sheenRoughnessMap,Wt=!!w.specularMap,Ft=!!w.specularColorMap,le=!!w.specularIntensityMap,F=bt&&!!w.transmissionMap,ct=bt&&!!w.thicknessMap,$=!!w.gradientMap,Z=!!w.alphaMap,ut=w.alphaTest>0,ht=!!w.alphaHash,Dt=!!w.extensions;let pe=nn;w.toneMapped&&(ot===null||ot.isXRRenderTarget===!0)&&(pe=s.toneMapping);const Ie={shaderID:at,shaderType:w.type,shaderName:w.name,vertexShader:re,fragmentShader:Y,defines:w.defines,customVertexShaderID:it,customFragmentShaderID:_t,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:f,batching:At,batchingColor:At&&k._colorsTexture!==null,instancing:jt,instancingColor:jt&&k.instanceColor!==null,instancingMorph:jt&&k.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:ot===null?s.outputColorSpace:ot.isXRRenderTarget===!0?ot.texture.colorSpace:We,alphaToCoverage:!!w.alphaToCoverage,map:ve,matcap:de,envMap:Gt,envMapMode:Gt&&j.mapping,envMapCubeUVHeight:W,aoMap:I,lightMap:Qe,bumpMap:Xt,normalMap:Vt,displacementMap:d&&Mt,emissiveMap:ce,normalMapObjectSpace:Vt&&w.normalMapType===Id,normalMapTangentSpace:Vt&&w.normalMapType===lu,metalnessMap:xt,roughnessMap:P,anisotropy:S,anisotropyMap:lt,clearcoat:O,clearcoatMap:pt,clearcoatNormalMap:$t,clearcoatRoughnessMap:tt,dispersion:K,iridescence:J,iridescenceMap:mt,iridescenceThicknessMap:Et,sheen:q,sheenColorMap:Ct,sheenRoughnessMap:gt,specularMap:Wt,specularColorMap:Ft,specularIntensityMap:le,transmission:bt,transmissionMap:F,thicknessMap:ct,gradientMap:$,opaque:w.transparent===!1&&w.blending===ns&&w.alphaToCoverage===!1,alphaMap:Z,alphaTest:ut,alphaHash:ht,combine:w.combine,mapUv:ve&&v(w.map.channel),aoMapUv:I&&v(w.aoMap.channel),lightMapUv:Qe&&v(w.lightMap.channel),bumpMapUv:Xt&&v(w.bumpMap.channel),normalMapUv:Vt&&v(w.normalMap.channel),displacementMapUv:Mt&&v(w.displacementMap.channel),emissiveMapUv:ce&&v(w.emissiveMap.channel),metalnessMapUv:xt&&v(w.metalnessMap.channel),roughnessMapUv:P&&v(w.roughnessMap.channel),anisotropyMapUv:lt&&v(w.anisotropyMap.channel),clearcoatMapUv:pt&&v(w.clearcoatMap.channel),clearcoatNormalMapUv:$t&&v(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:tt&&v(w.clearcoatRoughnessMap.channel),iridescenceMapUv:mt&&v(w.iridescenceMap.channel),iridescenceThicknessMapUv:Et&&v(w.iridescenceThicknessMap.channel),sheenColorMapUv:Ct&&v(w.sheenColorMap.channel),sheenRoughnessMapUv:gt&&v(w.sheenRoughnessMap.channel),specularMapUv:Wt&&v(w.specularMap.channel),specularColorMapUv:Ft&&v(w.specularColorMap.channel),specularIntensityMapUv:le&&v(w.specularIntensityMap.channel),transmissionMapUv:F&&v(w.transmissionMap.channel),thicknessMapUv:ct&&v(w.thicknessMap.channel),alphaMapUv:Z&&v(w.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(Vt||S),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!V.attributes.uv&&(ve||Z),fog:!!G,useFog:w.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:w.flatShading===!0,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:Tt,skinning:k.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:yt,morphTextureStride:Ut,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:r.numPlanes,numClipIntersection:r.numIntersection,dithering:w.dithering,shadowMapEnabled:s.shadowMap.enabled&&D.length>0,shadowMapType:s.shadowMap.type,toneMapping:pe,decodeVideoTexture:ve&&w.map.isVideoTexture===!0&&Ht.getTransfer(w.map.colorSpace)===ie,decodeVideoTextureEmissive:ce&&w.emissiveMap.isVideoTexture===!0&&Ht.getTransfer(w.emissiveMap.colorSpace)===ie,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===Ce,flipSided:w.side===Ve,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:Dt&&w.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Dt&&w.extensions.multiDraw===!0||At)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return Ie.vertexUv1s=c.has(1),Ie.vertexUv2s=c.has(2),Ie.vertexUv3s=c.has(3),c.clear(),Ie}function p(w){const M=[];if(w.shaderID?M.push(w.shaderID):(M.push(w.customVertexShaderID),M.push(w.customFragmentShaderID)),w.defines!==void 0)for(const D in w.defines)M.push(D),M.push(w.defines[D]);return w.isRawShaderMaterial===!1&&(b(M,w),y(M,w),M.push(s.outputColorSpace)),M.push(w.customProgramCacheKey),M.join()}function b(w,M){w.push(M.precision),w.push(M.outputColorSpace),w.push(M.envMapMode),w.push(M.envMapCubeUVHeight),w.push(M.mapUv),w.push(M.alphaMapUv),w.push(M.lightMapUv),w.push(M.aoMapUv),w.push(M.bumpMapUv),w.push(M.normalMapUv),w.push(M.displacementMapUv),w.push(M.emissiveMapUv),w.push(M.metalnessMapUv),w.push(M.roughnessMapUv),w.push(M.anisotropyMapUv),w.push(M.clearcoatMapUv),w.push(M.clearcoatNormalMapUv),w.push(M.clearcoatRoughnessMapUv),w.push(M.iridescenceMapUv),w.push(M.iridescenceThicknessMapUv),w.push(M.sheenColorMapUv),w.push(M.sheenRoughnessMapUv),w.push(M.specularMapUv),w.push(M.specularColorMapUv),w.push(M.specularIntensityMapUv),w.push(M.transmissionMapUv),w.push(M.thicknessMapUv),w.push(M.combine),w.push(M.fogExp2),w.push(M.sizeAttenuation),w.push(M.morphTargetsCount),w.push(M.morphAttributeCount),w.push(M.numDirLights),w.push(M.numPointLights),w.push(M.numSpotLights),w.push(M.numSpotLightMaps),w.push(M.numHemiLights),w.push(M.numRectAreaLights),w.push(M.numDirLightShadows),w.push(M.numPointLightShadows),w.push(M.numSpotLightShadows),w.push(M.numSpotLightShadowsWithMaps),w.push(M.numLightProbes),w.push(M.shadowMapType),w.push(M.toneMapping),w.push(M.numClippingPlanes),w.push(M.numClipIntersection),w.push(M.depthPacking)}function y(w,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),w.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),w.push(o.mask)}function x(w){const M=g[w.type];let D;if(M){const B=bi[M];D=js.clone(B.uniforms)}else D=w.uniforms;return D}function C(w,M){let D;for(let B=0,k=h.length;B<k;B++){const G=h[B];if(G.cacheKey===M){D=G,++D.usedTimes;break}}return D===void 0&&(D=new Iv(s,M,w,a),h.push(D)),D}function E(w){if(--w.usedTimes===0){const M=h.indexOf(w);h[M]=h[h.length-1],h.pop(),w.destroy()}}function A(w){l.remove(w)}function L(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:x,acquireProgram:C,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:L}}function Bv(){let s=new WeakMap;function t(r){return s.has(r)}function e(r){let o=s.get(r);return o===void 0&&(o={},s.set(r,o)),o}function i(r){s.delete(r)}function n(r,o,l){s.get(r)[o]=l}function a(){s=new WeakMap}return{has:t,get:e,remove:i,update:n,dispose:a}}function Ov(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.material.id!==t.material.id?s.material.id-t.material.id:s.z!==t.z?s.z-t.z:s.id-t.id}function uh(s,t){return s.groupOrder!==t.groupOrder?s.groupOrder-t.groupOrder:s.renderOrder!==t.renderOrder?s.renderOrder-t.renderOrder:s.z!==t.z?t.z-s.z:s.id-t.id}function dh(){const s=[];let t=0;const e=[],i=[],n=[];function a(){t=0,e.length=0,i.length=0,n.length=0}function r(u,d,f,g,v,m){let p=s[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},s[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?i.push(p):f.transparent===!0?n.push(p):e.push(p)}function l(u,d,f,g,v,m){const p=r(u,d,f,g,v,m);f.transmission>0?i.unshift(p):f.transparent===!0?n.unshift(p):e.unshift(p)}function c(u,d){e.length>1&&e.sort(u||Ov),i.length>1&&i.sort(d||uh),n.length>1&&n.sort(d||uh)}function h(){for(let u=t,d=s.length;u<d;u++){const f=s[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:i,transparent:n,init:a,push:o,unshift:l,finish:h,sort:c}}function Hv(){let s=new WeakMap;function t(i,n){const a=s.get(i);let r;return a===void 0?(r=new dh,s.set(i,[r])):n>=a.length?(r=new dh,a.push(r)):r=a[n],r}function e(){s=new WeakMap}return{get:t,dispose:e}}function zv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new R,color:new et};break;case"SpotLight":e={position:new R,direction:new R,color:new et,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new R,color:new et,distance:0,decay:0};break;case"HemisphereLight":e={direction:new R,skyColor:new et,groundColor:new et};break;case"RectAreaLight":e={color:new et,position:new R,halfWidth:new R,halfHeight:new R};break}return s[t.id]=e,e}}}function Gv(){const s={};return{get:function(t){if(s[t.id]!==void 0)return s[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new nt,shadowCameraNear:1,shadowCameraFar:1e3};break}return s[t.id]=e,e}}}let Vv=0;function Wv(s,t){return(t.castShadow?2:0)-(s.castShadow?2:0)+(t.map?1:0)-(s.map?1:0)}function Xv(s){const t=new zv,e=Gv(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new R);const n=new R,a=new Lt,r=new Lt;function o(c){let h=0,u=0,d=0;for(let w=0;w<9;w++)i.probe[w].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,b=0,y=0,x=0,C=0,E=0,A=0;c.sort(Wv);for(let w=0,M=c.length;w<M;w++){const D=c[w],B=D.color,k=D.intensity,G=D.distance,V=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)h+=B.r*k,u+=B.g*k,d+=B.b*k;else if(D.isLightProbe){for(let X=0;X<9;X++)i.probe[X].addScaledVector(D.sh.coefficients[X],k);A++}else if(D.isDirectionalLight){const X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const j=D.shadow,W=e.get(D);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.directionalShadow[f]=W,i.directionalShadowMap[f]=V,i.directionalShadowMatrix[f]=D.shadow.matrix,b++}i.directional[f]=X,f++}else if(D.isSpotLight){const X=t.get(D);X.position.setFromMatrixPosition(D.matrixWorld),X.color.copy(B).multiplyScalar(k),X.distance=G,X.coneCos=Math.cos(D.angle),X.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),X.decay=D.decay,i.spot[v]=X;const j=D.shadow;if(D.map&&(i.spotLightMap[C]=D.map,C++,j.updateMatrices(D),D.castShadow&&E++),i.spotLightMatrix[v]=j.matrix,D.castShadow){const W=e.get(D);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,i.spotShadow[v]=W,i.spotShadowMap[v]=V,x++}v++}else if(D.isRectAreaLight){const X=t.get(D);X.color.copy(B).multiplyScalar(k),X.halfWidth.set(D.width*.5,0,0),X.halfHeight.set(0,D.height*.5,0),i.rectArea[m]=X,m++}else if(D.isPointLight){const X=t.get(D);if(X.color.copy(D.color).multiplyScalar(D.intensity),X.distance=D.distance,X.decay=D.decay,D.castShadow){const j=D.shadow,W=e.get(D);W.shadowIntensity=j.intensity,W.shadowBias=j.bias,W.shadowNormalBias=j.normalBias,W.shadowRadius=j.radius,W.shadowMapSize=j.mapSize,W.shadowCameraNear=j.camera.near,W.shadowCameraFar=j.camera.far,i.pointShadow[g]=W,i.pointShadowMap[g]=V,i.pointShadowMatrix[g]=D.shadow.matrix,y++}i.point[g]=X,g++}else if(D.isHemisphereLight){const X=t.get(D);X.skyColor.copy(D.color).multiplyScalar(k),X.groundColor.copy(D.groundColor).multiplyScalar(k),i.hemi[p]=X,p++}}m>0&&(s.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=st.LTC_FLOAT_1,i.rectAreaLTC2=st.LTC_FLOAT_2):(i.rectAreaLTC1=st.LTC_HALF_1,i.rectAreaLTC2=st.LTC_HALF_2)),i.ambient[0]=h,i.ambient[1]=u,i.ambient[2]=d;const L=i.hash;(L.directionalLength!==f||L.pointLength!==g||L.spotLength!==v||L.rectAreaLength!==m||L.hemiLength!==p||L.numDirectionalShadows!==b||L.numPointShadows!==y||L.numSpotShadows!==x||L.numSpotMaps!==C||L.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=v,i.rectArea.length=m,i.point.length=g,i.hemi.length=p,i.directionalShadow.length=b,i.directionalShadowMap.length=b,i.pointShadow.length=y,i.pointShadowMap.length=y,i.spotShadow.length=x,i.spotShadowMap.length=x,i.directionalShadowMatrix.length=b,i.pointShadowMatrix.length=y,i.spotLightMatrix.length=x+C-E,i.spotLightMap.length=C,i.numSpotLightShadowsWithMaps=E,i.numLightProbes=A,L.directionalLength=f,L.pointLength=g,L.spotLength=v,L.rectAreaLength=m,L.hemiLength=p,L.numDirectionalShadows=b,L.numPointShadows=y,L.numSpotShadows=x,L.numSpotMaps=C,L.numLightProbes=A,i.version=Vv++)}function l(c,h){let u=0,d=0,f=0,g=0,v=0;const m=h.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){const y=c[p];if(y.isDirectionalLight){const x=i.directional[u];x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),u++}else if(y.isSpotLight){const x=i.spot[f];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(y.matrixWorld),n.setFromMatrixPosition(y.target.matrixWorld),x.direction.sub(n),x.direction.transformDirection(m),f++}else if(y.isRectAreaLight){const x=i.rectArea[g];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),r.identity(),a.copy(y.matrixWorld),a.premultiply(m),r.extractRotation(a),x.halfWidth.set(y.width*.5,0,0),x.halfHeight.set(0,y.height*.5,0),x.halfWidth.applyMatrix4(r),x.halfHeight.applyMatrix4(r),g++}else if(y.isPointLight){const x=i.point[d];x.position.setFromMatrixPosition(y.matrixWorld),x.position.applyMatrix4(m),d++}else if(y.isHemisphereLight){const x=i.hemi[v];x.direction.setFromMatrixPosition(y.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:i}}function fh(s){const t=new Xv(s),e=[],i=[];function n(h){c.camera=h,e.length=0,i.length=0}function a(h){e.push(h)}function r(h){i.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}const c={lightsArray:e,shadowsArray:i,camera:null,lights:t,transmissionRenderTarget:{}};return{init:n,state:c,setupLights:o,setupLightsView:l,pushLight:a,pushShadow:r}}function $v(s){let t=new WeakMap;function e(n,a=0){const r=t.get(n);let o;return r===void 0?(o=new fh(s),t.set(n,[o])):a>=r.length?(o=new fh(s),r.push(o)):o=r[a],o}function i(){t=new WeakMap}return{get:e,dispose:i}}const qv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Yv=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function jv(s,t,e){let i=new Al;const n=new nt,a=new nt,r=new Kt,o=new Gf({depthPacking:Dd}),l=new Vf,c={},h=e.maxTextureSize,u={[Hi]:Ve,[Ve]:Hi,[Ce]:Ce},d=new _e({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new nt},radius:{value:4}},vertexShader:qv,fragmentShader:Yv}),f=d.clone();f.defines.HORIZONTAL_PASS=1;const g=new fe;g.setAttribute("position",new Se(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const v=new ae(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Gh;let p=this.type;this.render=function(E,A,L){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;const w=s.getRenderTarget(),M=s.getActiveCubeFace(),D=s.getActiveMipmapLevel(),B=s.state;B.setBlending(Bi),B.buffers.color.setClear(1,1,1,1),B.buffers.depth.setTest(!0),B.setScissorTest(!1);const k=p!==Fi&&this.type===Fi,G=p===Fi&&this.type!==Fi;for(let V=0,X=E.length;V<X;V++){const j=E[V],W=j.shadow;if(W===void 0){console.warn("THREE.WebGLShadowMap:",j,"has no shadow.");continue}if(W.autoUpdate===!1&&W.needsUpdate===!1)continue;n.copy(W.mapSize);const at=W.getFrameExtents();if(n.multiply(at),a.copy(W.mapSize),(n.x>h||n.y>h)&&(n.x>h&&(a.x=Math.floor(h/at.x),n.x=a.x*at.x,W.mapSize.x=a.x),n.y>h&&(a.y=Math.floor(h/at.y),n.y=a.y*at.y,W.mapSize.y=a.y)),W.map===null||k===!0||G===!0){const yt=this.type!==Fi?{minFilter:Le,magFilter:Le}:{};W.map!==null&&W.map.dispose(),W.map=new Je(n.x,n.y,yt),W.map.texture.name=j.name+".shadowMap",W.camera.updateProjectionMatrix()}s.setRenderTarget(W.map),s.clear();const ft=W.getViewportCount();for(let yt=0;yt<ft;yt++){const Ut=W.getViewport(yt);r.set(a.x*Ut.x,a.y*Ut.y,a.x*Ut.z,a.y*Ut.w),B.viewport(r),W.updateMatrices(j,yt),i=W.getFrustum(),x(A,L,W.camera,j,this.type)}W.isPointLightShadow!==!0&&this.type===Fi&&b(W,L),W.needsUpdate=!1}p=this.type,m.needsUpdate=!1,s.setRenderTarget(w,M,D)};function b(E,A){const L=t.update(v);d.defines.VSM_SAMPLES!==E.blurSamples&&(d.defines.VSM_SAMPLES=E.blurSamples,f.defines.VSM_SAMPLES=E.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Je(n.x,n.y)),d.uniforms.shadow_pass.value=E.map.texture,d.uniforms.resolution.value=E.mapSize,d.uniforms.radius.value=E.radius,s.setRenderTarget(E.mapPass),s.clear(),s.renderBufferDirect(A,null,L,d,v,null),f.uniforms.shadow_pass.value=E.mapPass.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,s.setRenderTarget(E.map),s.clear(),s.renderBufferDirect(A,null,L,f,v,null)}function y(E,A,L,w){let M=null;const D=L.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(D!==void 0)M=D;else if(M=L.isPointLight===!0?l:o,s.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const B=M.uuid,k=A.uuid;let G=c[B];G===void 0&&(G={},c[B]=G);let V=G[k];V===void 0&&(V=M.clone(),G[k]=V,A.addEventListener("dispose",C)),M=V}if(M.visible=A.visible,M.wireframe=A.wireframe,w===Fi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:u[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,L.isPointLight===!0&&M.isMeshDistanceMaterial===!0){const B=s.properties.get(M);B.light=L}return M}function x(E,A,L,w,M){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&M===Fi)&&(!E.frustumCulled||i.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(L.matrixWorldInverse,E.matrixWorld);const k=t.update(E),G=E.material;if(Array.isArray(G)){const V=k.groups;for(let X=0,j=V.length;X<j;X++){const W=V[X],at=G[W.materialIndex];if(at&&at.visible){const ft=y(E,at,w,M);E.onBeforeShadow(s,E,A,L,k,ft,W),s.renderBufferDirect(L,null,k,ft,E,W),E.onAfterShadow(s,E,A,L,k,ft,W)}}}else if(G.visible){const V=y(E,G,w,M);E.onBeforeShadow(s,E,A,L,k,V,null),s.renderBufferDirect(L,null,k,V,E,null),E.onAfterShadow(s,E,A,L,k,V,null)}}const B=E.children;for(let k=0,G=B.length;k<G;k++)x(B[k],A,L,w,M)}function C(E){E.target.removeEventListener("dispose",C);for(const L in c){const w=c[L],M=E.target.uuid;M in w&&(w[M].dispose(),delete w[M])}}}const Kv={[So]:wo,[To]:Ro,[Eo]:Co,[os]:Ao,[wo]:So,[Ro]:To,[Co]:Eo,[Ao]:os};function Zv(s,t){function e(){let F=!1;const ct=new Kt;let $=null;const Z=new Kt(0,0,0,0);return{setMask:function(ut){$!==ut&&!F&&(s.colorMask(ut,ut,ut,ut),$=ut)},setLocked:function(ut){F=ut},setClear:function(ut,ht,Dt,pe,Ie){Ie===!0&&(ut*=pe,ht*=pe,Dt*=pe),ct.set(ut,ht,Dt,pe),Z.equals(ct)===!1&&(s.clearColor(ut,ht,Dt,pe),Z.copy(ct))},reset:function(){F=!1,$=null,Z.set(-1,0,0,0)}}}function i(){let F=!1,ct=!1,$=null,Z=null,ut=null;return{setReversed:function(ht){if(ct!==ht){const Dt=t.get("EXT_clip_control");ht?Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.ZERO_TO_ONE_EXT):Dt.clipControlEXT(Dt.LOWER_LEFT_EXT,Dt.NEGATIVE_ONE_TO_ONE_EXT),ct=ht;const pe=ut;ut=null,this.setClear(pe)}},getReversed:function(){return ct},setTest:function(ht){ht?ot(s.DEPTH_TEST):Tt(s.DEPTH_TEST)},setMask:function(ht){$!==ht&&!F&&(s.depthMask(ht),$=ht)},setFunc:function(ht){if(ct&&(ht=Kv[ht]),Z!==ht){switch(ht){case So:s.depthFunc(s.NEVER);break;case wo:s.depthFunc(s.ALWAYS);break;case To:s.depthFunc(s.LESS);break;case os:s.depthFunc(s.LEQUAL);break;case Eo:s.depthFunc(s.EQUAL);break;case Ao:s.depthFunc(s.GEQUAL);break;case Ro:s.depthFunc(s.GREATER);break;case Co:s.depthFunc(s.NOTEQUAL);break;default:s.depthFunc(s.LEQUAL)}Z=ht}},setLocked:function(ht){F=ht},setClear:function(ht){ut!==ht&&(ct&&(ht=1-ht),s.clearDepth(ht),ut=ht)},reset:function(){F=!1,$=null,Z=null,ut=null,ct=!1}}}function n(){let F=!1,ct=null,$=null,Z=null,ut=null,ht=null,Dt=null,pe=null,Ie=null;return{setTest:function(te){F||(te?ot(s.STENCIL_TEST):Tt(s.STENCIL_TEST))},setMask:function(te){ct!==te&&!F&&(s.stencilMask(te),ct=te)},setFunc:function(te,li,Ei){($!==te||Z!==li||ut!==Ei)&&(s.stencilFunc(te,li,Ei),$=te,Z=li,ut=Ei)},setOp:function(te,li,Ei){(ht!==te||Dt!==li||pe!==Ei)&&(s.stencilOp(te,li,Ei),ht=te,Dt=li,pe=Ei)},setLocked:function(te){F=te},setClear:function(te){Ie!==te&&(s.clearStencil(te),Ie=te)},reset:function(){F=!1,ct=null,$=null,Z=null,ut=null,ht=null,Dt=null,pe=null,Ie=null}}}const a=new e,r=new i,o=new n,l=new WeakMap,c=new WeakMap;let h={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,y=null,x=null,C=null,E=null,A=new et(0,0,0),L=0,w=!1,M=null,D=null,B=null,k=null,G=null;const V=s.getParameter(s.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let X=!1,j=0;const W=s.getParameter(s.VERSION);W.indexOf("WebGL")!==-1?(j=parseFloat(/^WebGL (\d)/.exec(W)[1]),X=j>=1):W.indexOf("OpenGL ES")!==-1&&(j=parseFloat(/^OpenGL ES (\d)/.exec(W)[1]),X=j>=2);let at=null,ft={};const yt=s.getParameter(s.SCISSOR_BOX),Ut=s.getParameter(s.VIEWPORT),re=new Kt().fromArray(yt),Y=new Kt().fromArray(Ut);function it(F,ct,$,Z){const ut=new Uint8Array(4),ht=s.createTexture();s.bindTexture(F,ht),s.texParameteri(F,s.TEXTURE_MIN_FILTER,s.NEAREST),s.texParameteri(F,s.TEXTURE_MAG_FILTER,s.NEAREST);for(let Dt=0;Dt<$;Dt++)F===s.TEXTURE_3D||F===s.TEXTURE_2D_ARRAY?s.texImage3D(ct,0,s.RGBA,1,1,Z,0,s.RGBA,s.UNSIGNED_BYTE,ut):s.texImage2D(ct+Dt,0,s.RGBA,1,1,0,s.RGBA,s.UNSIGNED_BYTE,ut);return ht}const _t={};_t[s.TEXTURE_2D]=it(s.TEXTURE_2D,s.TEXTURE_2D,1),_t[s.TEXTURE_CUBE_MAP]=it(s.TEXTURE_CUBE_MAP,s.TEXTURE_CUBE_MAP_POSITIVE_X,6),_t[s.TEXTURE_2D_ARRAY]=it(s.TEXTURE_2D_ARRAY,s.TEXTURE_2D_ARRAY,1,1),_t[s.TEXTURE_3D]=it(s.TEXTURE_3D,s.TEXTURE_3D,1,1),a.setClear(0,0,0,1),r.setClear(1),o.setClear(0),ot(s.DEPTH_TEST),r.setFunc(os),Xt(!1),Vt(Zl),ot(s.CULL_FACE),I(Bi);function ot(F){h[F]!==!0&&(s.enable(F),h[F]=!0)}function Tt(F){h[F]!==!1&&(s.disable(F),h[F]=!1)}function jt(F,ct){return u[F]!==ct?(s.bindFramebuffer(F,ct),u[F]=ct,F===s.DRAW_FRAMEBUFFER&&(u[s.FRAMEBUFFER]=ct),F===s.FRAMEBUFFER&&(u[s.DRAW_FRAMEBUFFER]=ct),!0):!1}function At(F,ct){let $=f,Z=!1;if(F){$=d.get(ct),$===void 0&&($=[],d.set(ct,$));const ut=F.textures;if($.length!==ut.length||$[0]!==s.COLOR_ATTACHMENT0){for(let ht=0,Dt=ut.length;ht<Dt;ht++)$[ht]=s.COLOR_ATTACHMENT0+ht;$.length=ut.length,Z=!0}}else $[0]!==s.BACK&&($[0]=s.BACK,Z=!0);Z&&s.drawBuffers($)}function ve(F){return g!==F?(s.useProgram(F),g=F,!0):!1}const de={[_n]:s.FUNC_ADD,[rd]:s.FUNC_SUBTRACT,[od]:s.FUNC_REVERSE_SUBTRACT};de[ld]=s.MIN,de[cd]=s.MAX;const Gt={[hd]:s.ZERO,[ud]:s.ONE,[dd]:s.SRC_COLOR,[yo]:s.SRC_ALPHA,[_d]:s.SRC_ALPHA_SATURATE,[gd]:s.DST_COLOR,[pd]:s.DST_ALPHA,[fd]:s.ONE_MINUS_SRC_COLOR,[Mo]:s.ONE_MINUS_SRC_ALPHA,[vd]:s.ONE_MINUS_DST_COLOR,[md]:s.ONE_MINUS_DST_ALPHA,[bd]:s.CONSTANT_COLOR,[xd]:s.ONE_MINUS_CONSTANT_COLOR,[yd]:s.CONSTANT_ALPHA,[Md]:s.ONE_MINUS_CONSTANT_ALPHA};function I(F,ct,$,Z,ut,ht,Dt,pe,Ie,te){if(F===Bi){v===!0&&(Tt(s.BLEND),v=!1);return}if(v===!1&&(ot(s.BLEND),v=!0),F!==ad){if(F!==m||te!==w){if((p!==_n||x!==_n)&&(s.blendEquation(s.FUNC_ADD),p=_n,x=_n),te)switch(F){case ns:s.blendFuncSeparate(s.ONE,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gi:s.blendFunc(s.ONE,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ql:s.blendFuncSeparate(s.ZERO,s.SRC_COLOR,s.ZERO,s.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ns:s.blendFuncSeparate(s.SRC_ALPHA,s.ONE_MINUS_SRC_ALPHA,s.ONE,s.ONE_MINUS_SRC_ALPHA);break;case gi:s.blendFunc(s.SRC_ALPHA,s.ONE);break;case Jl:s.blendFuncSeparate(s.ZERO,s.ONE_MINUS_SRC_COLOR,s.ZERO,s.ONE);break;case Ql:s.blendFunc(s.ZERO,s.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}b=null,y=null,C=null,E=null,A.set(0,0,0),L=0,m=F,w=te}return}ut=ut||ct,ht=ht||$,Dt=Dt||Z,(ct!==p||ut!==x)&&(s.blendEquationSeparate(de[ct],de[ut]),p=ct,x=ut),($!==b||Z!==y||ht!==C||Dt!==E)&&(s.blendFuncSeparate(Gt[$],Gt[Z],Gt[ht],Gt[Dt]),b=$,y=Z,C=ht,E=Dt),(pe.equals(A)===!1||Ie!==L)&&(s.blendColor(pe.r,pe.g,pe.b,Ie),A.copy(pe),L=Ie),m=F,w=!1}function Qe(F,ct){F.side===Ce?Tt(s.CULL_FACE):ot(s.CULL_FACE);let $=F.side===Ve;ct&&($=!$),Xt($),F.blending===ns&&F.transparent===!1?I(Bi):I(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),r.setFunc(F.depthFunc),r.setTest(F.depthTest),r.setMask(F.depthWrite),a.setMask(F.colorWrite);const Z=F.stencilWrite;o.setTest(Z),Z&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),ce(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ot(s.SAMPLE_ALPHA_TO_COVERAGE):Tt(s.SAMPLE_ALPHA_TO_COVERAGE)}function Xt(F){M!==F&&(F?s.frontFace(s.CW):s.frontFace(s.CCW),M=F)}function Vt(F){F!==nd?(ot(s.CULL_FACE),F!==D&&(F===Zl?s.cullFace(s.BACK):F===sd?s.cullFace(s.FRONT):s.cullFace(s.FRONT_AND_BACK))):Tt(s.CULL_FACE),D=F}function Mt(F){F!==B&&(X&&s.lineWidth(F),B=F)}function ce(F,ct,$){F?(ot(s.POLYGON_OFFSET_FILL),(k!==ct||G!==$)&&(s.polygonOffset(ct,$),k=ct,G=$)):Tt(s.POLYGON_OFFSET_FILL)}function xt(F){F?ot(s.SCISSOR_TEST):Tt(s.SCISSOR_TEST)}function P(F){F===void 0&&(F=s.TEXTURE0+V-1),at!==F&&(s.activeTexture(F),at=F)}function S(F,ct,$){$===void 0&&(at===null?$=s.TEXTURE0+V-1:$=at);let Z=ft[$];Z===void 0&&(Z={type:void 0,texture:void 0},ft[$]=Z),(Z.type!==F||Z.texture!==ct)&&(at!==$&&(s.activeTexture($),at=$),s.bindTexture(F,ct||_t[F]),Z.type=F,Z.texture=ct)}function O(){const F=ft[at];F!==void 0&&F.type!==void 0&&(s.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function K(){try{s.compressedTexImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{s.compressedTexImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function q(){try{s.texSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function bt(){try{s.texSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function lt(){try{s.compressedTexSubImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function pt(){try{s.compressedTexSubImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function $t(){try{s.texStorage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function tt(){try{s.texStorage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function mt(){try{s.texImage2D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{s.texImage3D(...arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ct(F){re.equals(F)===!1&&(s.scissor(F.x,F.y,F.z,F.w),re.copy(F))}function gt(F){Y.equals(F)===!1&&(s.viewport(F.x,F.y,F.z,F.w),Y.copy(F))}function Wt(F,ct){let $=c.get(ct);$===void 0&&($=new WeakMap,c.set(ct,$));let Z=$.get(F);Z===void 0&&(Z=s.getUniformBlockIndex(ct,F.name),$.set(F,Z))}function Ft(F,ct){const Z=c.get(ct).get(F);l.get(ct)!==Z&&(s.uniformBlockBinding(ct,Z,F.__bindingPointIndex),l.set(ct,Z))}function le(){s.disable(s.BLEND),s.disable(s.CULL_FACE),s.disable(s.DEPTH_TEST),s.disable(s.POLYGON_OFFSET_FILL),s.disable(s.SCISSOR_TEST),s.disable(s.STENCIL_TEST),s.disable(s.SAMPLE_ALPHA_TO_COVERAGE),s.blendEquation(s.FUNC_ADD),s.blendFunc(s.ONE,s.ZERO),s.blendFuncSeparate(s.ONE,s.ZERO,s.ONE,s.ZERO),s.blendColor(0,0,0,0),s.colorMask(!0,!0,!0,!0),s.clearColor(0,0,0,0),s.depthMask(!0),s.depthFunc(s.LESS),r.setReversed(!1),s.clearDepth(1),s.stencilMask(4294967295),s.stencilFunc(s.ALWAYS,0,4294967295),s.stencilOp(s.KEEP,s.KEEP,s.KEEP),s.clearStencil(0),s.cullFace(s.BACK),s.frontFace(s.CCW),s.polygonOffset(0,0),s.activeTexture(s.TEXTURE0),s.bindFramebuffer(s.FRAMEBUFFER,null),s.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),s.bindFramebuffer(s.READ_FRAMEBUFFER,null),s.useProgram(null),s.lineWidth(1),s.scissor(0,0,s.canvas.width,s.canvas.height),s.viewport(0,0,s.canvas.width,s.canvas.height),h={},at=null,ft={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,b=null,y=null,x=null,C=null,E=null,A=new et(0,0,0),L=0,w=!1,M=null,D=null,B=null,k=null,G=null,re.set(0,0,s.canvas.width,s.canvas.height),Y.set(0,0,s.canvas.width,s.canvas.height),a.reset(),r.reset(),o.reset()}return{buffers:{color:a,depth:r,stencil:o},enable:ot,disable:Tt,bindFramebuffer:jt,drawBuffers:At,useProgram:ve,setBlending:I,setMaterial:Qe,setFlipSided:Xt,setCullFace:Vt,setLineWidth:Mt,setPolygonOffset:ce,setScissorTest:xt,activeTexture:P,bindTexture:S,unbindTexture:O,compressedTexImage2D:K,compressedTexImage3D:J,texImage2D:mt,texImage3D:Et,updateUBOMapping:Wt,uniformBlockBinding:Ft,texStorage2D:$t,texStorage3D:tt,texSubImage2D:q,texSubImage3D:bt,compressedTexSubImage2D:lt,compressedTexSubImage3D:pt,scissor:Ct,viewport:gt,reset:le}}function Jv(s,t,e,i,n,a,r){const o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new nt,h=new WeakMap;let u;const d=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(P,S){return f?new OffscreenCanvas(P,S):Ys("canvas")}function v(P,S,O){let K=1;const J=xt(P);if((J.width>O||J.height>O)&&(K=O/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&P instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&P instanceof ImageBitmap||typeof VideoFrame<"u"&&P instanceof VideoFrame){const q=Math.floor(K*J.width),bt=Math.floor(K*J.height);u===void 0&&(u=g(q,bt));const lt=S?g(q,bt):u;return lt.width=q,lt.height=bt,lt.getContext("2d").drawImage(P,0,0,q,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+q+"x"+bt+")."),lt}else return"data"in P&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),P;return P}function m(P){return P.generateMipmaps}function p(P){s.generateMipmap(P)}function b(P){return P.isWebGLCubeRenderTarget?s.TEXTURE_CUBE_MAP:P.isWebGL3DRenderTarget?s.TEXTURE_3D:P.isWebGLArrayRenderTarget||P.isCompressedArrayTexture?s.TEXTURE_2D_ARRAY:s.TEXTURE_2D}function y(P,S,O,K,J=!1){if(P!==null){if(s[P]!==void 0)return s[P];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+P+"'")}let q=S;if(S===s.RED&&(O===s.FLOAT&&(q=s.R32F),O===s.HALF_FLOAT&&(q=s.R16F),O===s.UNSIGNED_BYTE&&(q=s.R8)),S===s.RED_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.R8UI),O===s.UNSIGNED_SHORT&&(q=s.R16UI),O===s.UNSIGNED_INT&&(q=s.R32UI),O===s.BYTE&&(q=s.R8I),O===s.SHORT&&(q=s.R16I),O===s.INT&&(q=s.R32I)),S===s.RG&&(O===s.FLOAT&&(q=s.RG32F),O===s.HALF_FLOAT&&(q=s.RG16F),O===s.UNSIGNED_BYTE&&(q=s.RG8)),S===s.RG_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RG8UI),O===s.UNSIGNED_SHORT&&(q=s.RG16UI),O===s.UNSIGNED_INT&&(q=s.RG32UI),O===s.BYTE&&(q=s.RG8I),O===s.SHORT&&(q=s.RG16I),O===s.INT&&(q=s.RG32I)),S===s.RGB_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGB8UI),O===s.UNSIGNED_SHORT&&(q=s.RGB16UI),O===s.UNSIGNED_INT&&(q=s.RGB32UI),O===s.BYTE&&(q=s.RGB8I),O===s.SHORT&&(q=s.RGB16I),O===s.INT&&(q=s.RGB32I)),S===s.RGBA_INTEGER&&(O===s.UNSIGNED_BYTE&&(q=s.RGBA8UI),O===s.UNSIGNED_SHORT&&(q=s.RGBA16UI),O===s.UNSIGNED_INT&&(q=s.RGBA32UI),O===s.BYTE&&(q=s.RGBA8I),O===s.SHORT&&(q=s.RGBA16I),O===s.INT&&(q=s.RGBA32I)),S===s.RGB&&O===s.UNSIGNED_INT_5_9_9_9_REV&&(q=s.RGB9_E5),S===s.RGBA){const bt=J?or:Ht.getTransfer(K);O===s.FLOAT&&(q=s.RGBA32F),O===s.HALF_FLOAT&&(q=s.RGBA16F),O===s.UNSIGNED_BYTE&&(q=bt===ie?s.SRGB8_ALPHA8:s.RGBA8),O===s.UNSIGNED_SHORT_4_4_4_4&&(q=s.RGBA4),O===s.UNSIGNED_SHORT_5_5_5_1&&(q=s.RGB5_A1)}return(q===s.R16F||q===s.R32F||q===s.RG16F||q===s.RG32F||q===s.RGBA16F||q===s.RGBA32F)&&t.get("EXT_color_buffer_float"),q}function x(P,S){let O;return P?S===null||S===Mn||S===Ws?O=s.DEPTH24_STENCIL8:S===ri?O=s.DEPTH32F_STENCIL8:S===Vs&&(O=s.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===Mn||S===Ws?O=s.DEPTH_COMPONENT24:S===ri?O=s.DEPTH_COMPONENT32F:S===Vs&&(O=s.DEPTH_COMPONENT16),O}function C(P,S){return m(P)===!0||P.isFramebufferTexture&&P.minFilter!==Le&&P.minFilter!==ze?Math.log2(Math.max(S.width,S.height))+1:P.mipmaps!==void 0&&P.mipmaps.length>0?P.mipmaps.length:P.isCompressedTexture&&Array.isArray(P.image)?S.mipmaps.length:1}function E(P){const S=P.target;S.removeEventListener("dispose",E),L(S),S.isVideoTexture&&h.delete(S)}function A(P){const S=P.target;S.removeEventListener("dispose",A),M(S)}function L(P){const S=i.get(P);if(S.__webglInit===void 0)return;const O=P.source,K=d.get(O);if(K){const J=K[S.__cacheKey];J.usedTimes--,J.usedTimes===0&&w(P),Object.keys(K).length===0&&d.delete(O)}i.remove(P)}function w(P){const S=i.get(P);s.deleteTexture(S.__webglTexture);const O=P.source,K=d.get(O);delete K[S.__cacheKey],r.memory.textures--}function M(P){const S=i.get(P);if(P.depthTexture&&(P.depthTexture.dispose(),i.remove(P.depthTexture)),P.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(S.__webglFramebuffer[K]))for(let J=0;J<S.__webglFramebuffer[K].length;J++)s.deleteFramebuffer(S.__webglFramebuffer[K][J]);else s.deleteFramebuffer(S.__webglFramebuffer[K]);S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer[K])}else{if(Array.isArray(S.__webglFramebuffer))for(let K=0;K<S.__webglFramebuffer.length;K++)s.deleteFramebuffer(S.__webglFramebuffer[K]);else s.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&s.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&s.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let K=0;K<S.__webglColorRenderbuffer.length;K++)S.__webglColorRenderbuffer[K]&&s.deleteRenderbuffer(S.__webglColorRenderbuffer[K]);S.__webglDepthRenderbuffer&&s.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const O=P.textures;for(let K=0,J=O.length;K<J;K++){const q=i.get(O[K]);q.__webglTexture&&(s.deleteTexture(q.__webglTexture),r.memory.textures--),i.remove(O[K])}i.remove(P)}let D=0;function B(){D=0}function k(){const P=D;return P>=n.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+P+" texture units while this GPU supports only "+n.maxTextures),D+=1,P}function G(P){const S=[];return S.push(P.wrapS),S.push(P.wrapT),S.push(P.wrapR||0),S.push(P.magFilter),S.push(P.minFilter),S.push(P.anisotropy),S.push(P.internalFormat),S.push(P.format),S.push(P.type),S.push(P.generateMipmaps),S.push(P.premultiplyAlpha),S.push(P.flipY),S.push(P.unpackAlignment),S.push(P.colorSpace),S.join()}function V(P,S){const O=i.get(P);if(P.isVideoTexture&&Mt(P),P.isRenderTargetTexture===!1&&P.version>0&&O.__version!==P.version){const K=P.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Y(O,P,S);return}}e.bindTexture(s.TEXTURE_2D,O.__webglTexture,s.TEXTURE0+S)}function X(P,S){const O=i.get(P);if(P.version>0&&O.__version!==P.version){Y(O,P,S);return}e.bindTexture(s.TEXTURE_2D_ARRAY,O.__webglTexture,s.TEXTURE0+S)}function j(P,S){const O=i.get(P);if(P.version>0&&O.__version!==P.version){Y(O,P,S);return}e.bindTexture(s.TEXTURE_3D,O.__webglTexture,s.TEXTURE0+S)}function W(P,S){const O=i.get(P);if(P.version>0&&O.__version!==P.version){it(O,P,S);return}e.bindTexture(s.TEXTURE_CUBE_MAP,O.__webglTexture,s.TEXTURE0+S)}const at={[sn]:s.REPEAT,[ai]:s.CLAMP_TO_EDGE,[ar]:s.MIRRORED_REPEAT},ft={[Le]:s.NEAREST,[Zh]:s.NEAREST_MIPMAP_NEAREST,[Ns]:s.NEAREST_MIPMAP_LINEAR,[ze]:s.LINEAR,[qa]:s.LINEAR_MIPMAP_NEAREST,[mi]:s.LINEAR_MIPMAP_LINEAR},yt={[Fd]:s.NEVER,[Hd]:s.ALWAYS,[kd]:s.LESS,[cu]:s.LEQUAL,[Nd]:s.EQUAL,[Od]:s.GEQUAL,[Ud]:s.GREATER,[Bd]:s.NOTEQUAL};function Ut(P,S){if(S.type===ri&&t.has("OES_texture_float_linear")===!1&&(S.magFilter===ze||S.magFilter===qa||S.magFilter===Ns||S.magFilter===mi||S.minFilter===ze||S.minFilter===qa||S.minFilter===Ns||S.minFilter===mi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),s.texParameteri(P,s.TEXTURE_WRAP_S,at[S.wrapS]),s.texParameteri(P,s.TEXTURE_WRAP_T,at[S.wrapT]),(P===s.TEXTURE_3D||P===s.TEXTURE_2D_ARRAY)&&s.texParameteri(P,s.TEXTURE_WRAP_R,at[S.wrapR]),s.texParameteri(P,s.TEXTURE_MAG_FILTER,ft[S.magFilter]),s.texParameteri(P,s.TEXTURE_MIN_FILTER,ft[S.minFilter]),S.compareFunction&&(s.texParameteri(P,s.TEXTURE_COMPARE_MODE,s.COMPARE_REF_TO_TEXTURE),s.texParameteri(P,s.TEXTURE_COMPARE_FUNC,yt[S.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===Le||S.minFilter!==Ns&&S.minFilter!==mi||S.type===ri&&t.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const O=t.get("EXT_texture_filter_anisotropic");s.texParameterf(P,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,n.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function re(P,S){let O=!1;P.__webglInit===void 0&&(P.__webglInit=!0,S.addEventListener("dispose",E));const K=S.source;let J=d.get(K);J===void 0&&(J={},d.set(K,J));const q=G(S);if(q!==P.__cacheKey){J[q]===void 0&&(J[q]={texture:s.createTexture(),usedTimes:0},r.memory.textures++,O=!0),J[q].usedTimes++;const bt=J[P.__cacheKey];bt!==void 0&&(J[P.__cacheKey].usedTimes--,bt.usedTimes===0&&w(S)),P.__cacheKey=q,P.__webglTexture=J[q].texture}return O}function Y(P,S,O){let K=s.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(K=s.TEXTURE_2D_ARRAY),S.isData3DTexture&&(K=s.TEXTURE_3D);const J=re(P,S),q=S.source;e.bindTexture(K,P.__webglTexture,s.TEXTURE0+O);const bt=i.get(q);if(q.version!==bt.__version||J===!0){e.activeTexture(s.TEXTURE0+O);const lt=Ht.getPrimaries(Ht.workingColorSpace),pt=S.colorSpace===Qi?null:Ht.getPrimaries(S.colorSpace),$t=S.colorSpace===Qi||lt===pt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,$t);let tt=v(S.image,!1,n.maxTextureSize);tt=ce(S,tt);const mt=a.convert(S.format,S.colorSpace),Et=a.convert(S.type);let Ct=y(S.internalFormat,mt,Et,S.colorSpace,S.isVideoTexture);Ut(K,S);let gt;const Wt=S.mipmaps,Ft=S.isVideoTexture!==!0,le=bt.__version===void 0||J===!0,F=q.dataReady,ct=C(S,tt);if(S.isDepthTexture)Ct=x(S.format===Xs,S.type),le&&(Ft?e.texStorage2D(s.TEXTURE_2D,1,Ct,tt.width,tt.height):e.texImage2D(s.TEXTURE_2D,0,Ct,tt.width,tt.height,0,mt,Et,null));else if(S.isDataTexture)if(Wt.length>0){Ft&&le&&e.texStorage2D(s.TEXTURE_2D,ct,Ct,Wt[0].width,Wt[0].height);for(let $=0,Z=Wt.length;$<Z;$++)gt=Wt[$],Ft?F&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,gt.width,gt.height,mt,Et,gt.data):e.texImage2D(s.TEXTURE_2D,$,Ct,gt.width,gt.height,0,mt,Et,gt.data);S.generateMipmaps=!1}else Ft?(le&&e.texStorage2D(s.TEXTURE_2D,ct,Ct,tt.width,tt.height),F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,tt.width,tt.height,mt,Et,tt.data)):e.texImage2D(s.TEXTURE_2D,0,Ct,tt.width,tt.height,0,mt,Et,tt.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Ft&&le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,Ct,Wt[0].width,Wt[0].height,tt.depth);for(let $=0,Z=Wt.length;$<Z;$++)if(gt=Wt[$],S.format!==Ge)if(mt!==null)if(Ft){if(F)if(S.layerUpdates.size>0){const ut=Vc(gt.width,gt.height,S.format,S.type);for(const ht of S.layerUpdates){const Dt=gt.data.subarray(ht*ut/gt.data.BYTES_PER_ELEMENT,(ht+1)*ut/gt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,ht,gt.width,gt.height,1,mt,Dt)}S.clearLayerUpdates()}else e.compressedTexSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,gt.width,gt.height,tt.depth,mt,gt.data)}else e.compressedTexImage3D(s.TEXTURE_2D_ARRAY,$,Ct,gt.width,gt.height,tt.depth,0,gt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Ft?F&&e.texSubImage3D(s.TEXTURE_2D_ARRAY,$,0,0,0,gt.width,gt.height,tt.depth,mt,Et,gt.data):e.texImage3D(s.TEXTURE_2D_ARRAY,$,Ct,gt.width,gt.height,tt.depth,0,mt,Et,gt.data)}else{Ft&&le&&e.texStorage2D(s.TEXTURE_2D,ct,Ct,Wt[0].width,Wt[0].height);for(let $=0,Z=Wt.length;$<Z;$++)gt=Wt[$],S.format!==Ge?mt!==null?Ft?F&&e.compressedTexSubImage2D(s.TEXTURE_2D,$,0,0,gt.width,gt.height,mt,gt.data):e.compressedTexImage2D(s.TEXTURE_2D,$,Ct,gt.width,gt.height,0,gt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Ft?F&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,gt.width,gt.height,mt,Et,gt.data):e.texImage2D(s.TEXTURE_2D,$,Ct,gt.width,gt.height,0,mt,Et,gt.data)}else if(S.isDataArrayTexture)if(Ft){if(le&&e.texStorage3D(s.TEXTURE_2D_ARRAY,ct,Ct,tt.width,tt.height,tt.depth),F)if(S.layerUpdates.size>0){const $=Vc(tt.width,tt.height,S.format,S.type);for(const Z of S.layerUpdates){const ut=tt.data.subarray(Z*$/tt.data.BYTES_PER_ELEMENT,(Z+1)*$/tt.data.BYTES_PER_ELEMENT);e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,Z,tt.width,tt.height,1,mt,Et,ut)}S.clearLayerUpdates()}else e.texSubImage3D(s.TEXTURE_2D_ARRAY,0,0,0,0,tt.width,tt.height,tt.depth,mt,Et,tt.data)}else e.texImage3D(s.TEXTURE_2D_ARRAY,0,Ct,tt.width,tt.height,tt.depth,0,mt,Et,tt.data);else if(S.isData3DTexture)Ft?(le&&e.texStorage3D(s.TEXTURE_3D,ct,Ct,tt.width,tt.height,tt.depth),F&&e.texSubImage3D(s.TEXTURE_3D,0,0,0,0,tt.width,tt.height,tt.depth,mt,Et,tt.data)):e.texImage3D(s.TEXTURE_3D,0,Ct,tt.width,tt.height,tt.depth,0,mt,Et,tt.data);else if(S.isFramebufferTexture){if(le)if(Ft)e.texStorage2D(s.TEXTURE_2D,ct,Ct,tt.width,tt.height);else{let $=tt.width,Z=tt.height;for(let ut=0;ut<ct;ut++)e.texImage2D(s.TEXTURE_2D,ut,Ct,$,Z,0,mt,Et,null),$>>=1,Z>>=1}}else if(Wt.length>0){if(Ft&&le){const $=xt(Wt[0]);e.texStorage2D(s.TEXTURE_2D,ct,Ct,$.width,$.height)}for(let $=0,Z=Wt.length;$<Z;$++)gt=Wt[$],Ft?F&&e.texSubImage2D(s.TEXTURE_2D,$,0,0,mt,Et,gt):e.texImage2D(s.TEXTURE_2D,$,Ct,mt,Et,gt);S.generateMipmaps=!1}else if(Ft){if(le){const $=xt(tt);e.texStorage2D(s.TEXTURE_2D,ct,Ct,$.width,$.height)}F&&e.texSubImage2D(s.TEXTURE_2D,0,0,0,mt,Et,tt)}else e.texImage2D(s.TEXTURE_2D,0,Ct,mt,Et,tt);m(S)&&p(K),bt.__version=q.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function it(P,S,O){if(S.image.length!==6)return;const K=re(P,S),J=S.source;e.bindTexture(s.TEXTURE_CUBE_MAP,P.__webglTexture,s.TEXTURE0+O);const q=i.get(J);if(J.version!==q.__version||K===!0){e.activeTexture(s.TEXTURE0+O);const bt=Ht.getPrimaries(Ht.workingColorSpace),lt=S.colorSpace===Qi?null:Ht.getPrimaries(S.colorSpace),pt=S.colorSpace===Qi||bt===lt?s.NONE:s.BROWSER_DEFAULT_WEBGL;s.pixelStorei(s.UNPACK_FLIP_Y_WEBGL,S.flipY),s.pixelStorei(s.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),s.pixelStorei(s.UNPACK_ALIGNMENT,S.unpackAlignment),s.pixelStorei(s.UNPACK_COLORSPACE_CONVERSION_WEBGL,pt);const $t=S.isCompressedTexture||S.image[0].isCompressedTexture,tt=S.image[0]&&S.image[0].isDataTexture,mt=[];for(let Z=0;Z<6;Z++)!$t&&!tt?mt[Z]=v(S.image[Z],!0,n.maxCubemapSize):mt[Z]=tt?S.image[Z].image:S.image[Z],mt[Z]=ce(S,mt[Z]);const Et=mt[0],Ct=a.convert(S.format,S.colorSpace),gt=a.convert(S.type),Wt=y(S.internalFormat,Ct,gt,S.colorSpace),Ft=S.isVideoTexture!==!0,le=q.__version===void 0||K===!0,F=J.dataReady;let ct=C(S,Et);Ut(s.TEXTURE_CUBE_MAP,S);let $;if($t){Ft&&le&&e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Wt,Et.width,Et.height);for(let Z=0;Z<6;Z++){$=mt[Z].mipmaps;for(let ut=0;ut<$.length;ut++){const ht=$[ut];S.format!==Ge?Ct!==null?Ft?F&&e.compressedTexSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,0,0,ht.width,ht.height,Ct,ht.data):e.compressedTexImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,Wt,ht.width,ht.height,0,ht.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Ft?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,0,0,ht.width,ht.height,Ct,gt,ht.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut,Wt,ht.width,ht.height,0,Ct,gt,ht.data)}}}else{if($=S.mipmaps,Ft&&le){$.length>0&&ct++;const Z=xt(mt[0]);e.texStorage2D(s.TEXTURE_CUBE_MAP,ct,Wt,Z.width,Z.height)}for(let Z=0;Z<6;Z++)if(tt){Ft?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,mt[Z].width,mt[Z].height,Ct,gt,mt[Z].data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Wt,mt[Z].width,mt[Z].height,0,Ct,gt,mt[Z].data);for(let ut=0;ut<$.length;ut++){const Dt=$[ut].image[Z].image;Ft?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,0,0,Dt.width,Dt.height,Ct,gt,Dt.data):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,Wt,Dt.width,Dt.height,0,Ct,gt,Dt.data)}}else{Ft?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,0,0,Ct,gt,mt[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,0,Wt,Ct,gt,mt[Z]);for(let ut=0;ut<$.length;ut++){const ht=$[ut];Ft?F&&e.texSubImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,0,0,Ct,gt,ht.image[Z]):e.texImage2D(s.TEXTURE_CUBE_MAP_POSITIVE_X+Z,ut+1,Wt,Ct,gt,ht.image[Z])}}}m(S)&&p(s.TEXTURE_CUBE_MAP),q.__version=J.version,S.onUpdate&&S.onUpdate(S)}P.__version=S.version}function _t(P,S,O,K,J,q){const bt=a.convert(O.format,O.colorSpace),lt=a.convert(O.type),pt=y(O.internalFormat,bt,lt,O.colorSpace),$t=i.get(S),tt=i.get(O);if(tt.__renderTarget=S,!$t.__hasExternalTextures){const mt=Math.max(1,S.width>>q),Et=Math.max(1,S.height>>q);J===s.TEXTURE_3D||J===s.TEXTURE_2D_ARRAY?e.texImage3D(J,q,pt,mt,Et,S.depth,0,bt,lt,null):e.texImage2D(J,q,pt,mt,Et,0,bt,lt,null)}e.bindFramebuffer(s.FRAMEBUFFER,P),Vt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,K,J,tt.__webglTexture,0,Xt(S)):(J===s.TEXTURE_2D||J>=s.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=s.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&s.framebufferTexture2D(s.FRAMEBUFFER,K,J,tt.__webglTexture,q),e.bindFramebuffer(s.FRAMEBUFFER,null)}function ot(P,S,O){if(s.bindRenderbuffer(s.RENDERBUFFER,P),S.depthBuffer){const K=S.depthTexture,J=K&&K.isDepthTexture?K.type:null,q=x(S.stencilBuffer,J),bt=S.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,lt=Xt(S);Vt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,lt,q,S.width,S.height):O?s.renderbufferStorageMultisample(s.RENDERBUFFER,lt,q,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,q,S.width,S.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,bt,s.RENDERBUFFER,P)}else{const K=S.textures;for(let J=0;J<K.length;J++){const q=K[J],bt=a.convert(q.format,q.colorSpace),lt=a.convert(q.type),pt=y(q.internalFormat,bt,lt,q.colorSpace),$t=Xt(S);O&&Vt(S)===!1?s.renderbufferStorageMultisample(s.RENDERBUFFER,$t,pt,S.width,S.height):Vt(S)?o.renderbufferStorageMultisampleEXT(s.RENDERBUFFER,$t,pt,S.width,S.height):s.renderbufferStorage(s.RENDERBUFFER,pt,S.width,S.height)}}s.bindRenderbuffer(s.RENDERBUFFER,null)}function Tt(P,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(s.FRAMEBUFFER,P),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const K=i.get(S.depthTexture);K.__renderTarget=S,(!K.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),V(S.depthTexture,0);const J=K.__webglTexture,q=Xt(S);if(S.depthTexture.format===hs)Vt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_ATTACHMENT,s.TEXTURE_2D,J,0);else if(S.depthTexture.format===Xs)Vt(S)?o.framebufferTexture2DMultisampleEXT(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0,q):s.framebufferTexture2D(s.FRAMEBUFFER,s.DEPTH_STENCIL_ATTACHMENT,s.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function jt(P){const S=i.get(P),O=P.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==P.depthTexture){const K=P.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),K){const J=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),S.__depthDisposeCallback=J}S.__boundDepthTexture=K}if(P.depthTexture&&!S.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");Tt(S.__webglFramebuffer,P)}else if(O){S.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer[K]),S.__webglDepthbuffer[K]===void 0)S.__webglDepthbuffer[K]=s.createRenderbuffer(),ot(S.__webglDepthbuffer[K],P,!1);else{const J=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,q=S.__webglDepthbuffer[K];s.bindRenderbuffer(s.RENDERBUFFER,q),s.framebufferRenderbuffer(s.FRAMEBUFFER,J,s.RENDERBUFFER,q)}}else if(e.bindFramebuffer(s.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=s.createRenderbuffer(),ot(S.__webglDepthbuffer,P,!1);else{const K=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer;s.bindRenderbuffer(s.RENDERBUFFER,J),s.framebufferRenderbuffer(s.FRAMEBUFFER,K,s.RENDERBUFFER,J)}e.bindFramebuffer(s.FRAMEBUFFER,null)}function At(P,S,O){const K=i.get(P);S!==void 0&&_t(K.__webglFramebuffer,P,P.texture,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,0),O!==void 0&&jt(P)}function ve(P){const S=P.texture,O=i.get(P),K=i.get(S);P.addEventListener("dispose",A);const J=P.textures,q=P.isWebGLCubeRenderTarget===!0,bt=J.length>1;if(bt||(K.__webglTexture===void 0&&(K.__webglTexture=s.createTexture()),K.__version=S.version,r.memory.textures++),q){O.__webglFramebuffer=[];for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer[lt]=[];for(let pt=0;pt<S.mipmaps.length;pt++)O.__webglFramebuffer[lt][pt]=s.createFramebuffer()}else O.__webglFramebuffer[lt]=s.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){O.__webglFramebuffer=[];for(let lt=0;lt<S.mipmaps.length;lt++)O.__webglFramebuffer[lt]=s.createFramebuffer()}else O.__webglFramebuffer=s.createFramebuffer();if(bt)for(let lt=0,pt=J.length;lt<pt;lt++){const $t=i.get(J[lt]);$t.__webglTexture===void 0&&($t.__webglTexture=s.createTexture(),r.memory.textures++)}if(P.samples>0&&Vt(P)===!1){O.__webglMultisampledFramebuffer=s.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(s.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let lt=0;lt<J.length;lt++){const pt=J[lt];O.__webglColorRenderbuffer[lt]=s.createRenderbuffer(),s.bindRenderbuffer(s.RENDERBUFFER,O.__webglColorRenderbuffer[lt]);const $t=a.convert(pt.format,pt.colorSpace),tt=a.convert(pt.type),mt=y(pt.internalFormat,$t,tt,pt.colorSpace,P.isXRRenderTarget===!0),Et=Xt(P);s.renderbufferStorageMultisample(s.RENDERBUFFER,Et,mt,P.width,P.height),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+lt,s.RENDERBUFFER,O.__webglColorRenderbuffer[lt])}s.bindRenderbuffer(s.RENDERBUFFER,null),P.depthBuffer&&(O.__webglDepthRenderbuffer=s.createRenderbuffer(),ot(O.__webglDepthRenderbuffer,P,!0)),e.bindFramebuffer(s.FRAMEBUFFER,null)}}if(q){e.bindTexture(s.TEXTURE_CUBE_MAP,K.__webglTexture),Ut(s.TEXTURE_CUBE_MAP,S);for(let lt=0;lt<6;lt++)if(S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)_t(O.__webglFramebuffer[lt][pt],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,pt);else _t(O.__webglFramebuffer[lt],P,S,s.COLOR_ATTACHMENT0,s.TEXTURE_CUBE_MAP_POSITIVE_X+lt,0);m(S)&&p(s.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let lt=0,pt=J.length;lt<pt;lt++){const $t=J[lt],tt=i.get($t);e.bindTexture(s.TEXTURE_2D,tt.__webglTexture),Ut(s.TEXTURE_2D,$t),_t(O.__webglFramebuffer,P,$t,s.COLOR_ATTACHMENT0+lt,s.TEXTURE_2D,0),m($t)&&p(s.TEXTURE_2D)}e.unbindTexture()}else{let lt=s.TEXTURE_2D;if((P.isWebGL3DRenderTarget||P.isWebGLArrayRenderTarget)&&(lt=P.isWebGL3DRenderTarget?s.TEXTURE_3D:s.TEXTURE_2D_ARRAY),e.bindTexture(lt,K.__webglTexture),Ut(lt,S),S.mipmaps&&S.mipmaps.length>0)for(let pt=0;pt<S.mipmaps.length;pt++)_t(O.__webglFramebuffer[pt],P,S,s.COLOR_ATTACHMENT0,lt,pt);else _t(O.__webglFramebuffer,P,S,s.COLOR_ATTACHMENT0,lt,0);m(S)&&p(lt),e.unbindTexture()}P.depthBuffer&&jt(P)}function de(P){const S=P.textures;for(let O=0,K=S.length;O<K;O++){const J=S[O];if(m(J)){const q=b(P),bt=i.get(J).__webglTexture;e.bindTexture(q,bt),p(q),e.unbindTexture()}}}const Gt=[],I=[];function Qe(P){if(P.samples>0){if(Vt(P)===!1){const S=P.textures,O=P.width,K=P.height;let J=s.COLOR_BUFFER_BIT;const q=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT,bt=i.get(P),lt=S.length>1;if(lt)for(let pt=0;pt<S.length;pt++)e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,null),e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,null,0);e.bindFramebuffer(s.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let pt=0;pt<S.length;pt++){if(P.resolveDepthBuffer&&(P.depthBuffer&&(J|=s.DEPTH_BUFFER_BIT),P.stencilBuffer&&P.resolveStencilBuffer&&(J|=s.STENCIL_BUFFER_BIT)),lt){s.framebufferRenderbuffer(s.READ_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);const $t=i.get(S[pt]).__webglTexture;s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0,s.TEXTURE_2D,$t,0)}s.blitFramebuffer(0,0,O,K,0,0,O,K,J,s.NEAREST),l===!0&&(Gt.length=0,I.length=0,Gt.push(s.COLOR_ATTACHMENT0+pt),P.depthBuffer&&P.resolveDepthBuffer===!1&&(Gt.push(q),I.push(q),s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,I)),s.invalidateFramebuffer(s.READ_FRAMEBUFFER,Gt))}if(e.bindFramebuffer(s.READ_FRAMEBUFFER,null),e.bindFramebuffer(s.DRAW_FRAMEBUFFER,null),lt)for(let pt=0;pt<S.length;pt++){e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),s.framebufferRenderbuffer(s.FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.RENDERBUFFER,bt.__webglColorRenderbuffer[pt]);const $t=i.get(S[pt]).__webglTexture;e.bindFramebuffer(s.FRAMEBUFFER,bt.__webglFramebuffer),s.framebufferTexture2D(s.DRAW_FRAMEBUFFER,s.COLOR_ATTACHMENT0+pt,s.TEXTURE_2D,$t,0)}e.bindFramebuffer(s.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(P.depthBuffer&&P.resolveDepthBuffer===!1&&l){const S=P.stencilBuffer?s.DEPTH_STENCIL_ATTACHMENT:s.DEPTH_ATTACHMENT;s.invalidateFramebuffer(s.DRAW_FRAMEBUFFER,[S])}}}function Xt(P){return Math.min(n.maxSamples,P.samples)}function Vt(P){const S=i.get(P);return P.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Mt(P){const S=r.render.frame;h.get(P)!==S&&(h.set(P,S),P.update())}function ce(P,S){const O=P.colorSpace,K=P.format,J=P.type;return P.isCompressedTexture===!0||P.isVideoTexture===!0||O!==We&&O!==Qi&&(Ht.getTransfer(O)===ie?(K!==Ge||J!==zi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),S}function xt(P){return typeof HTMLImageElement<"u"&&P instanceof HTMLImageElement?(c.width=P.naturalWidth||P.width,c.height=P.naturalHeight||P.height):typeof VideoFrame<"u"&&P instanceof VideoFrame?(c.width=P.displayWidth,c.height=P.displayHeight):(c.width=P.width,c.height=P.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=B,this.setTexture2D=V,this.setTexture2DArray=X,this.setTexture3D=j,this.setTextureCube=W,this.rebindTextures=At,this.setupRenderTarget=ve,this.updateRenderTargetMipmap=de,this.updateMultisampleRenderTarget=Qe,this.setupDepthRenderbuffer=jt,this.setupFrameBufferTexture=_t,this.useMultisampledRTT=Vt}function Qv(s,t){function e(i,n=Qi){let a;const r=Ht.getTransfer(n);if(i===zi)return s.UNSIGNED_BYTE;if(i===vl)return s.UNSIGNED_SHORT_4_4_4_4;if(i===_l)return s.UNSIGNED_SHORT_5_5_5_1;if(i===tu)return s.UNSIGNED_INT_5_9_9_9_REV;if(i===Jh)return s.BYTE;if(i===Qh)return s.SHORT;if(i===Vs)return s.UNSIGNED_SHORT;if(i===gl)return s.INT;if(i===Mn)return s.UNSIGNED_INT;if(i===ri)return s.FLOAT;if(i===Mi)return s.HALF_FLOAT;if(i===eu)return s.ALPHA;if(i===iu)return s.RGB;if(i===Ge)return s.RGBA;if(i===nu)return s.LUMINANCE;if(i===su)return s.LUMINANCE_ALPHA;if(i===hs)return s.DEPTH_COMPONENT;if(i===Xs)return s.DEPTH_STENCIL;if(i===bl)return s.RED;if(i===xl)return s.RED_INTEGER;if(i===au)return s.RG;if(i===yl)return s.RG_INTEGER;if(i===Ml)return s.RGBA_INTEGER;if(i===Ya||i===ja||i===Ka||i===Za)if(r===ie)if(a=t.get("WEBGL_compressed_texture_s3tc_srgb"),a!==null){if(i===Ya)return a.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===ja)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===Ka)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===Za)return a.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(a=t.get("WEBGL_compressed_texture_s3tc"),a!==null){if(i===Ya)return a.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===ja)return a.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===Ka)return a.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===Za)return a.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===Do||i===Io||i===Fo||i===ko)if(a=t.get("WEBGL_compressed_texture_pvrtc"),a!==null){if(i===Do)return a.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===Io)return a.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===Fo)return a.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===ko)return a.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===No||i===Uo||i===Bo)if(a=t.get("WEBGL_compressed_texture_etc"),a!==null){if(i===No||i===Uo)return r===ie?a.COMPRESSED_SRGB8_ETC2:a.COMPRESSED_RGB8_ETC2;if(i===Bo)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:a.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===Oo||i===Ho||i===zo||i===Go||i===Vo||i===Wo||i===Xo||i===$o||i===qo||i===Yo||i===jo||i===Ko||i===Zo||i===Jo)if(a=t.get("WEBGL_compressed_texture_astc"),a!==null){if(i===Oo)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:a.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===Ho)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:a.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===zo)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:a.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===Go)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:a.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===Vo)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:a.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===Wo)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:a.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===Xo)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:a.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===$o)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:a.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===qo)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:a.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===Yo)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:a.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===jo)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:a.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===Ko)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:a.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===Zo)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:a.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===Jo)return r===ie?a.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:a.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===Ja||i===Qo||i===tl)if(a=t.get("EXT_texture_compression_bptc"),a!==null){if(i===Ja)return r===ie?a.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:a.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===Qo)return a.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===tl)return a.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===ru||i===el||i===il||i===nl)if(a=t.get("EXT_texture_compression_rgtc"),a!==null){if(i===Ja)return a.COMPRESSED_RED_RGTC1_EXT;if(i===el)return a.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===il)return a.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===nl)return a.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===Ws?s.UNSIGNED_INT_24_8:s[i]!==void 0?s[i]:null}return{convert:e}}const t_=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,e_=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class i_{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,i){if(this.texture===null){const n=new Ae,a=t.properties.get(n);a.__webglTexture=e.texture,(e.depthNear!==i.depthNear||e.depthFar!==i.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){const e=t.cameras[0].viewport,i=new _e({vertexShader:t_,fragmentShader:e_,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ae(new an(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class n_ extends rn{constructor(t,e){super();const i=this;let n=null,a=1,r=null,o="local-floor",l=1,c=null,h=null,u=null,d=null,f=null,g=null;const v=new i_,m=e.getContextAttributes();let p=null,b=null;const y=[],x=[],C=new nt;let E=null;const A=new Ne;A.viewport=new Kt;const L=new Ne;L.viewport=new Kt;const w=[A,L],M=new op;let D=null,B=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Y){let it=y[Y];return it===void 0&&(it=new Wr,y[Y]=it),it.getTargetRaySpace()},this.getControllerGrip=function(Y){let it=y[Y];return it===void 0&&(it=new Wr,y[Y]=it),it.getGripSpace()},this.getHand=function(Y){let it=y[Y];return it===void 0&&(it=new Wr,y[Y]=it),it.getHandSpace()};function k(Y){const it=x.indexOf(Y.inputSource);if(it===-1)return;const _t=y[it];_t!==void 0&&(_t.update(Y.inputSource,Y.frame,c||r),_t.dispatchEvent({type:Y.type,data:Y.inputSource}))}function G(){n.removeEventListener("select",k),n.removeEventListener("selectstart",k),n.removeEventListener("selectend",k),n.removeEventListener("squeeze",k),n.removeEventListener("squeezestart",k),n.removeEventListener("squeezeend",k),n.removeEventListener("end",G),n.removeEventListener("inputsourceschange",V);for(let Y=0;Y<y.length;Y++){const it=x[Y];it!==null&&(x[Y]=null,y[Y].disconnect(it))}D=null,B=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,n=null,b=null,re.stop(),i.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Y){a=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Y){o=Y,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||r},this.setReferenceSpace=function(Y){c=Y},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return n},this.setSession=async function(Y){if(n=Y,n!==null){if(p=t.getRenderTarget(),n.addEventListener("select",k),n.addEventListener("selectstart",k),n.addEventListener("selectend",k),n.addEventListener("squeeze",k),n.addEventListener("squeezestart",k),n.addEventListener("squeezeend",k),n.addEventListener("end",G),n.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),typeof XRWebGLBinding<"u"&&"createProjectionLayer"in XRWebGLBinding.prototype){let _t=null,ot=null,Tt=null;m.depth&&(Tt=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,_t=m.stencil?Xs:hs,ot=m.stencil?Ws:Mn);const jt={colorFormat:e.RGBA8,depthFormat:Tt,scaleFactor:a};u=new XRWebGLBinding(n,e),d=u.createProjectionLayer(jt),n.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),b=new Je(d.textureWidth,d.textureHeight,{format:Ge,type:zi,depthTexture:new Pl(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,_t),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{const _t={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:a};f=new XRWebGLLayer(n,e,_t),n.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),b=new Je(f.framebufferWidth,f.framebufferHeight,{format:Ge,type:zi,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1})}b.isXRRenderTarget=!0,this.setFoveation(l),c=null,r=await n.requestReferenceSpace(o),re.setContext(n),re.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(n!==null)return n.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(Y){for(let it=0;it<Y.removed.length;it++){const _t=Y.removed[it],ot=x.indexOf(_t);ot>=0&&(x[ot]=null,y[ot].disconnect(_t))}for(let it=0;it<Y.added.length;it++){const _t=Y.added[it];let ot=x.indexOf(_t);if(ot===-1){for(let jt=0;jt<y.length;jt++)if(jt>=x.length){x.push(_t),ot=jt;break}else if(x[jt]===null){x[jt]=_t,ot=jt;break}if(ot===-1)break}const Tt=y[ot];Tt&&Tt.connect(_t)}}const X=new R,j=new R;function W(Y,it,_t){X.setFromMatrixPosition(it.matrixWorld),j.setFromMatrixPosition(_t.matrixWorld);const ot=X.distanceTo(j),Tt=it.projectionMatrix.elements,jt=_t.projectionMatrix.elements,At=Tt[14]/(Tt[10]-1),ve=Tt[14]/(Tt[10]+1),de=(Tt[9]+1)/Tt[5],Gt=(Tt[9]-1)/Tt[5],I=(Tt[8]-1)/Tt[0],Qe=(jt[8]+1)/jt[0],Xt=At*I,Vt=At*Qe,Mt=ot/(-I+Qe),ce=Mt*-I;if(it.matrixWorld.decompose(Y.position,Y.quaternion,Y.scale),Y.translateX(ce),Y.translateZ(Mt),Y.matrixWorld.compose(Y.position,Y.quaternion,Y.scale),Y.matrixWorldInverse.copy(Y.matrixWorld).invert(),Tt[10]===-1)Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse);else{const xt=At+Mt,P=ve+Mt,S=Xt-ce,O=Vt+(ot-ce),K=de*ve/P*xt,J=Gt*ve/P*xt;Y.projectionMatrix.makePerspective(S,O,K,J,xt,P),Y.projectionMatrixInverse.copy(Y.projectionMatrix).invert()}}function at(Y,it){it===null?Y.matrixWorld.copy(Y.matrix):Y.matrixWorld.multiplyMatrices(it.matrixWorld,Y.matrix),Y.matrixWorldInverse.copy(Y.matrixWorld).invert()}this.updateCamera=function(Y){if(n===null)return;let it=Y.near,_t=Y.far;v.texture!==null&&(v.depthNear>0&&(it=v.depthNear),v.depthFar>0&&(_t=v.depthFar)),M.near=L.near=A.near=it,M.far=L.far=A.far=_t,(D!==M.near||B!==M.far)&&(n.updateRenderState({depthNear:M.near,depthFar:M.far}),D=M.near,B=M.far),A.layers.mask=Y.layers.mask|2,L.layers.mask=Y.layers.mask|4,M.layers.mask=A.layers.mask|L.layers.mask;const ot=Y.parent,Tt=M.cameras;at(M,ot);for(let jt=0;jt<Tt.length;jt++)at(Tt[jt],ot);Tt.length===2?W(M,A,L):M.projectionMatrix.copy(A.projectionMatrix),ft(Y,M,ot)};function ft(Y,it,_t){_t===null?Y.matrix.copy(it.matrixWorld):(Y.matrix.copy(_t.matrixWorld),Y.matrix.invert(),Y.matrix.multiply(it.matrixWorld)),Y.matrix.decompose(Y.position,Y.quaternion,Y.scale),Y.updateMatrixWorld(!0),Y.projectionMatrix.copy(it.projectionMatrix),Y.projectionMatrixInverse.copy(it.projectionMatrixInverse),Y.isPerspectiveCamera&&(Y.fov=us*2*Math.atan(1/Y.projectionMatrix.elements[5]),Y.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(Y){l=Y,d!==null&&(d.fixedFoveation=Y),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=Y)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let yt=null;function Ut(Y,it){if(h=it.getViewerPose(c||r),g=it,h!==null){const _t=h.views;f!==null&&(t.setRenderTargetFramebuffer(b,f.framebuffer),t.setRenderTarget(b));let ot=!1;_t.length!==M.cameras.length&&(M.cameras.length=0,ot=!0);for(let At=0;At<_t.length;At++){const ve=_t[At];let de=null;if(f!==null)de=f.getViewport(ve);else{const I=u.getViewSubImage(d,ve);de=I.viewport,At===0&&(t.setRenderTargetTextures(b,I.colorTexture,I.depthStencilTexture),t.setRenderTarget(b))}let Gt=w[At];Gt===void 0&&(Gt=new Ne,Gt.layers.enable(At),Gt.viewport=new Kt,w[At]=Gt),Gt.matrix.fromArray(ve.transform.matrix),Gt.matrix.decompose(Gt.position,Gt.quaternion,Gt.scale),Gt.projectionMatrix.fromArray(ve.projectionMatrix),Gt.projectionMatrixInverse.copy(Gt.projectionMatrix).invert(),Gt.viewport.set(de.x,de.y,de.width,de.height),At===0&&(M.matrix.copy(Gt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),ot===!0&&M.cameras.push(Gt)}const Tt=n.enabledFeatures;if(Tt&&Tt.includes("depth-sensing")&&n.depthUsage=="gpu-optimized"&&u){const At=u.getDepthInformation(_t[0]);At&&At.isValid&&At.texture&&v.init(t,At,n.renderState)}}for(let _t=0;_t<y.length;_t++){const ot=x[_t],Tt=y[_t];ot!==null&&Tt!==void 0&&Tt.update(ot,it,c||r)}yt&&yt(Y,it),it.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:it}),g=null}const re=new Lu;re.setAnimationLoop(Ut),this.setAnimationLoop=function(Y){yt=Y},this.dispose=function(){}}}const pn=new Si,s_=new Lt;function a_(s,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function i(m,p){p.color.getRGB(m.fogColor.value,gu(s)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function n(m,p,b,y,x){p.isMeshBasicMaterial||p.isMeshLambertMaterial?a(m,p):p.isMeshToonMaterial?(a(m,p),u(m,p)):p.isMeshPhongMaterial?(a(m,p),h(m,p)):p.isMeshStandardMaterial?(a(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,x)):p.isMeshMatcapMaterial?(a(m,p),g(m,p)):p.isMeshDepthMaterial?a(m,p):p.isMeshDistanceMaterial?(a(m,p),v(m,p)):p.isMeshNormalMaterial?a(m,p):p.isLineBasicMaterial?(r(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,b,y):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function a(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ve&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ve&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);const b=t.get(p),y=b.envMap,x=b.envMapRotation;y&&(m.envMap.value=y,pn.copy(x),pn.x*=-1,pn.y*=-1,pn.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(pn.y*=-1,pn.z*=-1),m.envMapRotation.value.setFromMatrix4(s_.makeRotationFromEuler(pn)),m.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function r(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,b,y){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*b,m.scale.value=y*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,b){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ve&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){const b=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:n}}function r_(s,t,e,i){let n={},a={},r=[];const o=s.getParameter(s.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,y){const x=y.program;i.uniformBlockBinding(b,x)}function c(b,y){let x=n[b.id];x===void 0&&(g(b),x=h(b),n[b.id]=x,b.addEventListener("dispose",m));const C=y.program;i.updateUBOMapping(b,C);const E=t.render.frame;a[b.id]!==E&&(d(b),a[b.id]=E)}function h(b){const y=u();b.__bindingPointIndex=y;const x=s.createBuffer(),C=b.__size,E=b.usage;return s.bindBuffer(s.UNIFORM_BUFFER,x),s.bufferData(s.UNIFORM_BUFFER,C,E),s.bindBuffer(s.UNIFORM_BUFFER,null),s.bindBufferBase(s.UNIFORM_BUFFER,y,x),x}function u(){for(let b=0;b<o;b++)if(r.indexOf(b)===-1)return r.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){const y=n[b.id],x=b.uniforms,C=b.__cache;s.bindBuffer(s.UNIFORM_BUFFER,y);for(let E=0,A=x.length;E<A;E++){const L=Array.isArray(x[E])?x[E]:[x[E]];for(let w=0,M=L.length;w<M;w++){const D=L[w];if(f(D,E,w,C)===!0){const B=D.__offset,k=Array.isArray(D.value)?D.value:[D.value];let G=0;for(let V=0;V<k.length;V++){const X=k[V],j=v(X);typeof X=="number"||typeof X=="boolean"?(D.__data[0]=X,s.bufferSubData(s.UNIFORM_BUFFER,B+G,D.__data)):X.isMatrix3?(D.__data[0]=X.elements[0],D.__data[1]=X.elements[1],D.__data[2]=X.elements[2],D.__data[3]=0,D.__data[4]=X.elements[3],D.__data[5]=X.elements[4],D.__data[6]=X.elements[5],D.__data[7]=0,D.__data[8]=X.elements[6],D.__data[9]=X.elements[7],D.__data[10]=X.elements[8],D.__data[11]=0):(X.toArray(D.__data,G),G+=j.storage/Float32Array.BYTES_PER_ELEMENT)}s.bufferSubData(s.UNIFORM_BUFFER,B,D.__data)}}}s.bindBuffer(s.UNIFORM_BUFFER,null)}function f(b,y,x,C){const E=b.value,A=y+"_"+x;if(C[A]===void 0)return typeof E=="number"||typeof E=="boolean"?C[A]=E:C[A]=E.clone(),!0;{const L=C[A];if(typeof E=="number"||typeof E=="boolean"){if(L!==E)return C[A]=E,!0}else if(L.equals(E)===!1)return L.copy(E),!0}return!1}function g(b){const y=b.uniforms;let x=0;const C=16;for(let A=0,L=y.length;A<L;A++){const w=Array.isArray(y[A])?y[A]:[y[A]];for(let M=0,D=w.length;M<D;M++){const B=w[M],k=Array.isArray(B.value)?B.value:[B.value];for(let G=0,V=k.length;G<V;G++){const X=k[G],j=v(X),W=x%C,at=W%j.boundary,ft=W+at;x+=at,ft!==0&&C-ft<j.storage&&(x+=C-ft),B.__data=new Float32Array(j.storage/Float32Array.BYTES_PER_ELEMENT),B.__offset=x,x+=j.storage}}}const E=x%C;return E>0&&(x+=C-E),b.__size=x,b.__cache={},this}function v(b){const y={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(y.boundary=4,y.storage=4):b.isVector2?(y.boundary=8,y.storage=8):b.isVector3||b.isColor?(y.boundary=16,y.storage=12):b.isVector4?(y.boundary=16,y.storage=16):b.isMatrix3?(y.boundary=48,y.storage=48):b.isMatrix4?(y.boundary=64,y.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),y}function m(b){const y=b.target;y.removeEventListener("dispose",m);const x=r.indexOf(y.__bindingPointIndex);r.splice(x,1),s.deleteBuffer(n[y.id]),delete n[y.id],delete a[y.id]}function p(){for(const b in n)s.deleteBuffer(n[b]);r=[],n={},a={}}return{bind:l,update:c,dispose:p}}class Nu{constructor(t={}){const{canvas:e=sf(),context:i=null,depth:n=!0,stencil:a=!1,alpha:r=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=r;const g=new Uint32Array(4),v=new Int32Array(4);let m=null,p=null;const b=[],y=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=nn,this.toneMappingExposure=1,this.transmissionResolutionScale=1;const x=this;let C=!1;this._outputColorSpace=Me;let E=0,A=0,L=null,w=-1,M=null;const D=new Kt,B=new Kt;let k=null;const G=new et(0);let V=0,X=e.width,j=e.height,W=1,at=null,ft=null;const yt=new Kt(0,0,X,j),Ut=new Kt(0,0,X,j);let re=!1;const Y=new Al;let it=!1,_t=!1;const ot=new Lt,Tt=new Lt,jt=new R,At=new Kt,ve={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let de=!1;function Gt(){return L===null?W:1}let I=i;function Qe(T,N){return e.getContext(T,N)}try{const T={alpha:!0,depth:n,stencil:a,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${pl}`),e.addEventListener("webglcontextlost",Z,!1),e.addEventListener("webglcontextrestored",ut,!1),e.addEventListener("webglcontextcreationerror",ht,!1),I===null){const N="webgl2";if(I=Qe(N,T),I===null)throw Qe(N)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let Xt,Vt,Mt,ce,xt,P,S,O,K,J,q,bt,lt,pt,$t,tt,mt,Et,Ct,gt,Wt,Ft,le,F;function ct(){Xt=new v0(I),Xt.init(),Ft=new Qv(I,Xt),Vt=new h0(I,Xt,t,Ft),Mt=new Zv(I,Xt),Vt.reverseDepthBuffer&&d&&Mt.buffers.depth.setReversed(!0),ce=new x0(I),xt=new Bv,P=new Jv(I,Xt,Mt,xt,Vt,Ft,ce),S=new d0(x),O=new g0(x),K=new Ep(I),le=new l0(I,K),J=new _0(I,K,ce,le),q=new M0(I,J,K,ce),Ct=new y0(I,Vt,P),tt=new u0(xt),bt=new Uv(x,S,O,Xt,Vt,le,tt),lt=new a_(x,xt),pt=new Hv,$t=new $v(Xt),Et=new o0(x,S,O,Mt,q,f,l),mt=new jv(x,q,Vt),F=new r_(I,ce,Vt,Mt),gt=new c0(I,Xt,ce),Wt=new b0(I,Xt,ce),ce.programs=bt.programs,x.capabilities=Vt,x.extensions=Xt,x.properties=xt,x.renderLists=pt,x.shadowMap=mt,x.state=Mt,x.info=ce}ct();const $=new n_(x,I);this.xr=$,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){const T=Xt.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){const T=Xt.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return W},this.setPixelRatio=function(T){T!==void 0&&(W=T,this.setSize(X,j,!1))},this.getSize=function(T){return T.set(X,j)},this.setSize=function(T,N,H=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}X=T,j=N,e.width=Math.floor(T*W),e.height=Math.floor(N*W),H===!0&&(e.style.width=T+"px",e.style.height=N+"px"),this.setViewport(0,0,T,N)},this.getDrawingBufferSize=function(T){return T.set(X*W,j*W).floor()},this.setDrawingBufferSize=function(T,N,H){X=T,j=N,W=H,e.width=Math.floor(T*H),e.height=Math.floor(N*H),this.setViewport(0,0,T,N)},this.getCurrentViewport=function(T){return T.copy(D)},this.getViewport=function(T){return T.copy(yt)},this.setViewport=function(T,N,H,z){T.isVector4?yt.set(T.x,T.y,T.z,T.w):yt.set(T,N,H,z),Mt.viewport(D.copy(yt).multiplyScalar(W).round())},this.getScissor=function(T){return T.copy(Ut)},this.setScissor=function(T,N,H,z){T.isVector4?Ut.set(T.x,T.y,T.z,T.w):Ut.set(T,N,H,z),Mt.scissor(B.copy(Ut).multiplyScalar(W).round())},this.getScissorTest=function(){return re},this.setScissorTest=function(T){Mt.setScissorTest(re=T)},this.setOpaqueSort=function(T){at=T},this.setTransparentSort=function(T){ft=T},this.getClearColor=function(T){return T.copy(Et.getClearColor())},this.setClearColor=function(){Et.setClearColor(...arguments)},this.getClearAlpha=function(){return Et.getClearAlpha()},this.setClearAlpha=function(){Et.setClearAlpha(...arguments)},this.clear=function(T=!0,N=!0,H=!0){let z=0;if(T){let U=!1;if(L!==null){const Q=L.texture.format;U=Q===Ml||Q===yl||Q===xl}if(U){const Q=L.texture.type,rt=Q===zi||Q===Mn||Q===Vs||Q===Ws||Q===vl||Q===_l,dt=Et.getClearColor(),vt=Et.getClearAlpha(),Pt=dt.r,Rt=dt.g,St=dt.b;rt?(g[0]=Pt,g[1]=Rt,g[2]=St,g[3]=vt,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Pt,v[1]=Rt,v[2]=St,v[3]=vt,I.clearBufferiv(I.COLOR,0,v))}else z|=I.COLOR_BUFFER_BIT}N&&(z|=I.DEPTH_BUFFER_BIT),H&&(z|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(z)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Z,!1),e.removeEventListener("webglcontextrestored",ut,!1),e.removeEventListener("webglcontextcreationerror",ht,!1),Et.dispose(),pt.dispose(),$t.dispose(),xt.dispose(),S.dispose(),O.dispose(),q.dispose(),le.dispose(),F.dispose(),bt.dispose(),$.dispose(),$.removeEventListener("sessionstart",Wl),$.removeEventListener("sessionend",Xl),on.stop()};function Z(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function ut(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;const T=ce.autoReset,N=mt.enabled,H=mt.autoUpdate,z=mt.needsUpdate,U=mt.type;ct(),ce.autoReset=T,mt.enabled=N,mt.autoUpdate=H,mt.needsUpdate=z,mt.type=U}function ht(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Dt(T){const N=T.target;N.removeEventListener("dispose",Dt),pe(N)}function pe(T){Ie(T),xt.remove(T)}function Ie(T){const N=xt.get(T).programs;N!==void 0&&(N.forEach(function(H){bt.releaseProgram(H)}),T.isShaderMaterial&&bt.releaseShaderCache(T))}this.renderBufferDirect=function(T,N,H,z,U,Q){N===null&&(N=ve);const rt=U.isMesh&&U.matrixWorld.determinant()<0,dt=ju(T,N,H,z,U);Mt.setMaterial(z,rt);let vt=H.index,Pt=1;if(z.wireframe===!0){if(vt=J.getWireframeAttribute(H),vt===void 0)return;Pt=2}const Rt=H.drawRange,St=H.attributes.position;let qt=Rt.start*Pt,Zt=(Rt.start+Rt.count)*Pt;Q!==null&&(qt=Math.max(qt,Q.start*Pt),Zt=Math.min(Zt,(Q.start+Q.count)*Pt)),vt!==null?(qt=Math.max(qt,0),Zt=Math.min(Zt,vt.count)):St!=null&&(qt=Math.max(qt,0),Zt=Math.min(Zt,St.count));const be=Zt-qt;if(be<0||be===1/0)return;le.setup(U,z,dt,H,vt);let me,Yt=gt;if(vt!==null&&(me=K.get(vt),Yt=Wt,Yt.setIndex(me)),U.isMesh)z.wireframe===!0?(Mt.setLineWidth(z.wireframeLinewidth*Gt()),Yt.setMode(I.LINES)):Yt.setMode(I.TRIANGLES);else if(U.isLine){let wt=z.linewidth;wt===void 0&&(wt=1),Mt.setLineWidth(wt*Gt()),U.isLineSegments?Yt.setMode(I.LINES):U.isLineLoop?Yt.setMode(I.LINE_LOOP):Yt.setMode(I.LINE_STRIP)}else U.isPoints?Yt.setMode(I.POINTS):U.isSprite&&Yt.setMode(I.TRIANGLES);if(U.isBatchedMesh)if(U._multiDrawInstances!==null)Qa("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Yt.renderMultiDrawInstances(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount,U._multiDrawInstances);else if(Xt.get("WEBGL_multi_draw"))Yt.renderMultiDraw(U._multiDrawStarts,U._multiDrawCounts,U._multiDrawCount);else{const wt=U._multiDrawStarts,Re=U._multiDrawCounts,Jt=U._multiDrawCount,ci=vt?K.get(vt).bytesPerElement:1,Tn=xt.get(z).currentProgram.getUniforms();for(let Ye=0;Ye<Jt;Ye++)Tn.setValue(I,"_gl_DrawID",Ye),Yt.render(wt[Ye]/ci,Re[Ye])}else if(U.isInstancedMesh)Yt.renderInstances(qt,be,U.count);else if(H.isInstancedBufferGeometry){const wt=H._maxInstanceCount!==void 0?H._maxInstanceCount:1/0,Re=Math.min(H.instanceCount,wt);Yt.renderInstances(qt,be,Re)}else Yt.render(qt,be)};function te(T,N,H){T.transparent===!0&&T.side===Ce&&T.forceSinglePass===!1?(T.side=Ve,T.needsUpdate=!0,na(T,N,H),T.side=Hi,T.needsUpdate=!0,na(T,N,H),T.side=Ce):na(T,N,H)}this.compile=function(T,N,H=null){H===null&&(H=T),p=$t.get(H),p.init(N),y.push(p),H.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),T!==H&&T.traverseVisible(function(U){U.isLight&&U.layers.test(N.layers)&&(p.pushLight(U),U.castShadow&&p.pushShadow(U))}),p.setupLights();const z=new Set;return T.traverse(function(U){if(!(U.isMesh||U.isPoints||U.isLine||U.isSprite))return;const Q=U.material;if(Q)if(Array.isArray(Q))for(let rt=0;rt<Q.length;rt++){const dt=Q[rt];te(dt,H,U),z.add(dt)}else te(Q,H,U),z.add(Q)}),p=y.pop(),z},this.compileAsync=function(T,N,H=null){const z=this.compile(T,N,H);return new Promise(U=>{function Q(){if(z.forEach(function(rt){xt.get(rt).currentProgram.isReady()&&z.delete(rt)}),z.size===0){U(T);return}setTimeout(Q,10)}Xt.get("KHR_parallel_shader_compile")!==null?Q():setTimeout(Q,10)})};let li=null;function Ei(T){li&&li(T)}function Wl(){on.stop()}function Xl(){on.start()}const on=new Lu;on.setAnimationLoop(Ei),typeof self<"u"&&on.setContext(self),this.setAnimationLoop=function(T){li=T,$.setAnimationLoop(T),T===null?on.stop():on.start()},$.addEventListener("sessionstart",Wl),$.addEventListener("sessionend",Xl),this.render=function(T,N){if(N!==void 0&&N.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),N.parent===null&&N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(N),N=$.getCamera()),T.isScene===!0&&T.onBeforeRender(x,T,N,L),p=$t.get(T,y.length),p.init(N),y.push(p),Tt.multiplyMatrices(N.projectionMatrix,N.matrixWorldInverse),Y.setFromProjectionMatrix(Tt),_t=this.localClippingEnabled,it=tt.init(this.clippingPlanes,_t),m=pt.get(T,b.length),m.init(),b.push(m),$.enabled===!0&&$.isPresenting===!0){const Q=x.xr.getDepthSensingMesh();Q!==null&&Mr(Q,N,-1/0,x.sortObjects)}Mr(T,N,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(at,ft),de=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,de&&Et.addToRenderList(m,T),this.info.render.frame++,it===!0&&tt.beginShadows();const H=p.state.shadowsArray;mt.render(H,T,N),it===!0&&tt.endShadows(),this.info.autoReset===!0&&this.info.reset();const z=m.opaque,U=m.transmissive;if(p.setupLights(),N.isArrayCamera){const Q=N.cameras;if(U.length>0)for(let rt=0,dt=Q.length;rt<dt;rt++){const vt=Q[rt];ql(z,U,T,vt)}de&&Et.render(T);for(let rt=0,dt=Q.length;rt<dt;rt++){const vt=Q[rt];$l(m,T,vt,vt.viewport)}}else U.length>0&&ql(z,U,T,N),de&&Et.render(T),$l(m,T,N);L!==null&&A===0&&(P.updateMultisampleRenderTarget(L),P.updateRenderTargetMipmap(L)),T.isScene===!0&&T.onAfterRender(x,T,N),le.resetDefaultState(),w=-1,M=null,y.pop(),y.length>0?(p=y[y.length-1],it===!0&&tt.setGlobalState(x.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Mr(T,N,H,z){if(T.visible===!1)return;if(T.layers.test(N.layers)){if(T.isGroup)H=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(N);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||Y.intersectsSprite(T)){z&&At.setFromMatrixPosition(T.matrixWorld).applyMatrix4(Tt);const rt=q.update(T),dt=T.material;dt.visible&&m.push(T,rt,dt,H,At.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||Y.intersectsObject(T))){const rt=q.update(T),dt=T.material;if(z&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),At.copy(T.boundingSphere.center)):(rt.boundingSphere===null&&rt.computeBoundingSphere(),At.copy(rt.boundingSphere.center)),At.applyMatrix4(T.matrixWorld).applyMatrix4(Tt)),Array.isArray(dt)){const vt=rt.groups;for(let Pt=0,Rt=vt.length;Pt<Rt;Pt++){const St=vt[Pt],qt=dt[St.materialIndex];qt&&qt.visible&&m.push(T,rt,qt,H,At.z,St)}}else dt.visible&&m.push(T,rt,dt,H,At.z,null)}}const Q=T.children;for(let rt=0,dt=Q.length;rt<dt;rt++)Mr(Q[rt],N,H,z)}function $l(T,N,H,z){const U=T.opaque,Q=T.transmissive,rt=T.transparent;p.setupLightsView(H),it===!0&&tt.setGlobalState(x.clippingPlanes,H),z&&Mt.viewport(D.copy(z)),U.length>0&&ia(U,N,H),Q.length>0&&ia(Q,N,H),rt.length>0&&ia(rt,N,H),Mt.buffers.depth.setTest(!0),Mt.buffers.depth.setMask(!0),Mt.buffers.color.setMask(!0),Mt.setPolygonOffset(!1)}function ql(T,N,H,z){if((H.isScene===!0?H.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[z.id]===void 0&&(p.state.transmissionRenderTarget[z.id]=new Je(1,1,{generateMipmaps:!0,type:Xt.has("EXT_color_buffer_half_float")||Xt.has("EXT_color_buffer_float")?Mi:zi,minFilter:mi,samples:4,stencilBuffer:a,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ht.workingColorSpace}));const Q=p.state.transmissionRenderTarget[z.id],rt=z.viewport||D;Q.setSize(rt.z*x.transmissionResolutionScale,rt.w*x.transmissionResolutionScale);const dt=x.getRenderTarget();x.setRenderTarget(Q),x.getClearColor(G),V=x.getClearAlpha(),V<1&&x.setClearColor(16777215,.5),x.clear(),de&&Et.render(H);const vt=x.toneMapping;x.toneMapping=nn;const Pt=z.viewport;if(z.viewport!==void 0&&(z.viewport=void 0),p.setupLightsView(z),it===!0&&tt.setGlobalState(x.clippingPlanes,z),ia(T,H,z),P.updateMultisampleRenderTarget(Q),P.updateRenderTargetMipmap(Q),Xt.has("WEBGL_multisampled_render_to_texture")===!1){let Rt=!1;for(let St=0,qt=N.length;St<qt;St++){const Zt=N[St],be=Zt.object,me=Zt.geometry,Yt=Zt.material,wt=Zt.group;if(Yt.side===Ce&&be.layers.test(z.layers)){const Re=Yt.side;Yt.side=Ve,Yt.needsUpdate=!0,Yl(be,H,z,me,Yt,wt),Yt.side=Re,Yt.needsUpdate=!0,Rt=!0}}Rt===!0&&(P.updateMultisampleRenderTarget(Q),P.updateRenderTargetMipmap(Q))}x.setRenderTarget(dt),x.setClearColor(G,V),Pt!==void 0&&(z.viewport=Pt),x.toneMapping=vt}function ia(T,N,H){const z=N.isScene===!0?N.overrideMaterial:null;for(let U=0,Q=T.length;U<Q;U++){const rt=T[U],dt=rt.object,vt=rt.geometry,Pt=rt.group;let Rt=rt.material;Rt.allowOverride===!0&&z!==null&&(Rt=z),dt.layers.test(H.layers)&&Yl(dt,N,H,vt,Rt,Pt)}}function Yl(T,N,H,z,U,Q){T.onBeforeRender(x,N,H,z,U,Q),T.modelViewMatrix.multiplyMatrices(H.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),U.onBeforeRender(x,N,H,z,T,Q),U.transparent===!0&&U.side===Ce&&U.forceSinglePass===!1?(U.side=Ve,U.needsUpdate=!0,x.renderBufferDirect(H,N,z,U,T,Q),U.side=Hi,U.needsUpdate=!0,x.renderBufferDirect(H,N,z,U,T,Q),U.side=Ce):x.renderBufferDirect(H,N,z,U,T,Q),T.onAfterRender(x,N,H,z,U,Q)}function na(T,N,H){N.isScene!==!0&&(N=ve);const z=xt.get(T),U=p.state.lights,Q=p.state.shadowsArray,rt=U.state.version,dt=bt.getParameters(T,U.state,Q,N,H),vt=bt.getProgramCacheKey(dt);let Pt=z.programs;z.environment=T.isMeshStandardMaterial?N.environment:null,z.fog=N.fog,z.envMap=(T.isMeshStandardMaterial?O:S).get(T.envMap||z.environment),z.envMapRotation=z.environment!==null&&T.envMap===null?N.environmentRotation:T.envMapRotation,Pt===void 0&&(T.addEventListener("dispose",Dt),Pt=new Map,z.programs=Pt);let Rt=Pt.get(vt);if(Rt!==void 0){if(z.currentProgram===Rt&&z.lightsStateVersion===rt)return Kl(T,dt),Rt}else dt.uniforms=bt.getUniforms(T),T.onBeforeCompile(dt,x),Rt=bt.acquireProgram(dt,vt),Pt.set(vt,Rt),z.uniforms=dt.uniforms;const St=z.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(St.clippingPlanes=tt.uniform),Kl(T,dt),z.needsLights=Zu(T),z.lightsStateVersion=rt,z.needsLights&&(St.ambientLightColor.value=U.state.ambient,St.lightProbe.value=U.state.probe,St.directionalLights.value=U.state.directional,St.directionalLightShadows.value=U.state.directionalShadow,St.spotLights.value=U.state.spot,St.spotLightShadows.value=U.state.spotShadow,St.rectAreaLights.value=U.state.rectArea,St.ltc_1.value=U.state.rectAreaLTC1,St.ltc_2.value=U.state.rectAreaLTC2,St.pointLights.value=U.state.point,St.pointLightShadows.value=U.state.pointShadow,St.hemisphereLights.value=U.state.hemi,St.directionalShadowMap.value=U.state.directionalShadowMap,St.directionalShadowMatrix.value=U.state.directionalShadowMatrix,St.spotShadowMap.value=U.state.spotShadowMap,St.spotLightMatrix.value=U.state.spotLightMatrix,St.spotLightMap.value=U.state.spotLightMap,St.pointShadowMap.value=U.state.pointShadowMap,St.pointShadowMatrix.value=U.state.pointShadowMatrix),z.currentProgram=Rt,z.uniformsList=null,Rt}function jl(T){if(T.uniformsList===null){const N=T.currentProgram.getUniforms();T.uniformsList=tr.seqWithValue(N.seq,T.uniforms)}return T.uniformsList}function Kl(T,N){const H=xt.get(T);H.outputColorSpace=N.outputColorSpace,H.batching=N.batching,H.batchingColor=N.batchingColor,H.instancing=N.instancing,H.instancingColor=N.instancingColor,H.instancingMorph=N.instancingMorph,H.skinning=N.skinning,H.morphTargets=N.morphTargets,H.morphNormals=N.morphNormals,H.morphColors=N.morphColors,H.morphTargetsCount=N.morphTargetsCount,H.numClippingPlanes=N.numClippingPlanes,H.numIntersection=N.numClipIntersection,H.vertexAlphas=N.vertexAlphas,H.vertexTangents=N.vertexTangents,H.toneMapping=N.toneMapping}function ju(T,N,H,z,U){N.isScene!==!0&&(N=ve),P.resetTextureUnits();const Q=N.fog,rt=z.isMeshStandardMaterial?N.environment:null,dt=L===null?x.outputColorSpace:L.isXRRenderTarget===!0?L.texture.colorSpace:We,vt=(z.isMeshStandardMaterial?O:S).get(z.envMap||rt),Pt=z.vertexColors===!0&&!!H.attributes.color&&H.attributes.color.itemSize===4,Rt=!!H.attributes.tangent&&(!!z.normalMap||z.anisotropy>0),St=!!H.morphAttributes.position,qt=!!H.morphAttributes.normal,Zt=!!H.morphAttributes.color;let be=nn;z.toneMapped&&(L===null||L.isXRRenderTarget===!0)&&(be=x.toneMapping);const me=H.morphAttributes.position||H.morphAttributes.normal||H.morphAttributes.color,Yt=me!==void 0?me.length:0,wt=xt.get(z),Re=p.state.lights;if(it===!0&&(_t===!0||T!==M)){const Be=T===M&&z.id===w;tt.setState(z,T,Be)}let Jt=!1;z.version===wt.__version?(wt.needsLights&&wt.lightsStateVersion!==Re.state.version||wt.outputColorSpace!==dt||U.isBatchedMesh&&wt.batching===!1||!U.isBatchedMesh&&wt.batching===!0||U.isBatchedMesh&&wt.batchingColor===!0&&U.colorTexture===null||U.isBatchedMesh&&wt.batchingColor===!1&&U.colorTexture!==null||U.isInstancedMesh&&wt.instancing===!1||!U.isInstancedMesh&&wt.instancing===!0||U.isSkinnedMesh&&wt.skinning===!1||!U.isSkinnedMesh&&wt.skinning===!0||U.isInstancedMesh&&wt.instancingColor===!0&&U.instanceColor===null||U.isInstancedMesh&&wt.instancingColor===!1&&U.instanceColor!==null||U.isInstancedMesh&&wt.instancingMorph===!0&&U.morphTexture===null||U.isInstancedMesh&&wt.instancingMorph===!1&&U.morphTexture!==null||wt.envMap!==vt||z.fog===!0&&wt.fog!==Q||wt.numClippingPlanes!==void 0&&(wt.numClippingPlanes!==tt.numPlanes||wt.numIntersection!==tt.numIntersection)||wt.vertexAlphas!==Pt||wt.vertexTangents!==Rt||wt.morphTargets!==St||wt.morphNormals!==qt||wt.morphColors!==Zt||wt.toneMapping!==be||wt.morphTargetsCount!==Yt)&&(Jt=!0):(Jt=!0,wt.__version=z.version);let ci=wt.currentProgram;Jt===!0&&(ci=na(z,N,U));let Tn=!1,Ye=!1,xs=!1;const ue=ci.getUniforms(),ti=wt.uniforms;if(Mt.useProgram(ci.program)&&(Tn=!0,Ye=!0,xs=!0),z.id!==w&&(w=z.id,Ye=!0),Tn||M!==T){Mt.buffers.depth.getReversed()?(ot.copy(T.projectionMatrix),rf(ot),of(ot),ue.setValue(I,"projectionMatrix",ot)):ue.setValue(I,"projectionMatrix",T.projectionMatrix),ue.setValue(I,"viewMatrix",T.matrixWorldInverse);const Xe=ue.map.cameraPosition;Xe!==void 0&&Xe.setValue(I,jt.setFromMatrixPosition(T.matrixWorld)),Vt.logarithmicDepthBuffer&&ue.setValue(I,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(z.isMeshPhongMaterial||z.isMeshToonMaterial||z.isMeshLambertMaterial||z.isMeshBasicMaterial||z.isMeshStandardMaterial||z.isShaderMaterial)&&ue.setValue(I,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,Ye=!0,xs=!0)}if(U.isSkinnedMesh){ue.setOptional(I,U,"bindMatrix"),ue.setOptional(I,U,"bindMatrixInverse");const Be=U.skeleton;Be&&(Be.boneTexture===null&&Be.computeBoneTexture(),ue.setValue(I,"boneTexture",Be.boneTexture,P))}U.isBatchedMesh&&(ue.setOptional(I,U,"batchingTexture"),ue.setValue(I,"batchingTexture",U._matricesTexture,P),ue.setOptional(I,U,"batchingIdTexture"),ue.setValue(I,"batchingIdTexture",U._indirectTexture,P),ue.setOptional(I,U,"batchingColorTexture"),U._colorsTexture!==null&&ue.setValue(I,"batchingColorTexture",U._colorsTexture,P));const ei=H.morphAttributes;if((ei.position!==void 0||ei.normal!==void 0||ei.color!==void 0)&&Ct.update(U,H,ci),(Ye||wt.receiveShadow!==U.receiveShadow)&&(wt.receiveShadow=U.receiveShadow,ue.setValue(I,"receiveShadow",U.receiveShadow)),z.isMeshGouraudMaterial&&z.envMap!==null&&(ti.envMap.value=vt,ti.flipEnvMap.value=vt.isCubeTexture&&vt.isRenderTargetTexture===!1?-1:1),z.isMeshStandardMaterial&&z.envMap===null&&N.environment!==null&&(ti.envMapIntensity.value=N.environmentIntensity),Ye&&(ue.setValue(I,"toneMappingExposure",x.toneMappingExposure),wt.needsLights&&Ku(ti,xs),Q&&z.fog===!0&&lt.refreshFogUniforms(ti,Q),lt.refreshMaterialUniforms(ti,z,W,j,p.state.transmissionRenderTarget[T.id]),tr.upload(I,jl(wt),ti,P)),z.isShaderMaterial&&z.uniformsNeedUpdate===!0&&(tr.upload(I,jl(wt),ti,P),z.uniformsNeedUpdate=!1),z.isSpriteMaterial&&ue.setValue(I,"center",U.center),ue.setValue(I,"modelViewMatrix",U.modelViewMatrix),ue.setValue(I,"normalMatrix",U.normalMatrix),ue.setValue(I,"modelMatrix",U.matrixWorld),z.isShaderMaterial||z.isRawShaderMaterial){const Be=z.uniformsGroups;for(let Xe=0,Sr=Be.length;Xe<Sr;Xe++){const ln=Be[Xe];F.update(ln,ci),F.bind(ln,ci)}}return ci}function Ku(T,N){T.ambientLightColor.needsUpdate=N,T.lightProbe.needsUpdate=N,T.directionalLights.needsUpdate=N,T.directionalLightShadows.needsUpdate=N,T.pointLights.needsUpdate=N,T.pointLightShadows.needsUpdate=N,T.spotLights.needsUpdate=N,T.spotLightShadows.needsUpdate=N,T.rectAreaLights.needsUpdate=N,T.hemisphereLights.needsUpdate=N}function Zu(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return L},this.setRenderTargetTextures=function(T,N,H){const z=xt.get(T);z.__autoAllocateDepthBuffer=T.resolveDepthBuffer===!1,z.__autoAllocateDepthBuffer===!1&&(z.__useRenderToTexture=!1),xt.get(T.texture).__webglTexture=N,xt.get(T.depthTexture).__webglTexture=z.__autoAllocateDepthBuffer?void 0:H,z.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(T,N){const H=xt.get(T);H.__webglFramebuffer=N,H.__useDefaultFramebuffer=N===void 0};const Ju=I.createFramebuffer();this.setRenderTarget=function(T,N=0,H=0){L=T,E=N,A=H;let z=!0,U=null,Q=!1,rt=!1;if(T){const vt=xt.get(T);if(vt.__useDefaultFramebuffer!==void 0)Mt.bindFramebuffer(I.FRAMEBUFFER,null),z=!1;else if(vt.__webglFramebuffer===void 0)P.setupRenderTarget(T);else if(vt.__hasExternalTextures)P.rebindTextures(T,xt.get(T.texture).__webglTexture,xt.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){const St=T.depthTexture;if(vt.__boundDepthTexture!==St){if(St!==null&&xt.has(St)&&(T.width!==St.image.width||T.height!==St.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");P.setupDepthRenderbuffer(T)}}const Pt=T.texture;(Pt.isData3DTexture||Pt.isDataArrayTexture||Pt.isCompressedArrayTexture)&&(rt=!0);const Rt=xt.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Rt[N])?U=Rt[N][H]:U=Rt[N],Q=!0):T.samples>0&&P.useMultisampledRTT(T)===!1?U=xt.get(T).__webglMultisampledFramebuffer:Array.isArray(Rt)?U=Rt[H]:U=Rt,D.copy(T.viewport),B.copy(T.scissor),k=T.scissorTest}else D.copy(yt).multiplyScalar(W).floor(),B.copy(Ut).multiplyScalar(W).floor(),k=re;if(H!==0&&(U=Ju),Mt.bindFramebuffer(I.FRAMEBUFFER,U)&&z&&Mt.drawBuffers(T,U),Mt.viewport(D),Mt.scissor(B),Mt.setScissorTest(k),Q){const vt=xt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+N,vt.__webglTexture,H)}else if(rt){const vt=xt.get(T.texture),Pt=N;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,vt.__webglTexture,H,Pt)}else if(T!==null&&H!==0){const vt=xt.get(T.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,vt.__webglTexture,H)}w=-1},this.readRenderTargetPixels=function(T,N,H,z,U,Q,rt){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let dt=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&rt!==void 0&&(dt=dt[rt]),dt){Mt.bindFramebuffer(I.FRAMEBUFFER,dt);try{const vt=T.texture,Pt=vt.format,Rt=vt.type;if(!Vt.textureFormatReadable(Pt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Vt.textureTypeReadable(Rt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}N>=0&&N<=T.width-z&&H>=0&&H<=T.height-U&&I.readPixels(N,H,z,U,Ft.convert(Pt),Ft.convert(Rt),Q)}finally{const vt=L!==null?xt.get(L).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,vt)}}},this.readRenderTargetPixelsAsync=async function(T,N,H,z,U,Q,rt){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let dt=xt.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&rt!==void 0&&(dt=dt[rt]),dt)if(N>=0&&N<=T.width-z&&H>=0&&H<=T.height-U){Mt.bindFramebuffer(I.FRAMEBUFFER,dt);const vt=T.texture,Pt=vt.format,Rt=vt.type;if(!Vt.textureFormatReadable(Pt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Vt.textureTypeReadable(Rt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");const St=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,St),I.bufferData(I.PIXEL_PACK_BUFFER,Q.byteLength,I.STREAM_READ),I.readPixels(N,H,z,U,Ft.convert(Pt),Ft.convert(Rt),0);const qt=L!==null?xt.get(L).__webglFramebuffer:null;Mt.bindFramebuffer(I.FRAMEBUFFER,qt);const Zt=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await af(I,Zt,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,St),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,Q),I.deleteBuffer(St),I.deleteSync(Zt),Q}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(T,N=null,H=0){const z=Math.pow(2,-H),U=Math.floor(T.image.width*z),Q=Math.floor(T.image.height*z),rt=N!==null?N.x:0,dt=N!==null?N.y:0;P.setTexture2D(T,0),I.copyTexSubImage2D(I.TEXTURE_2D,H,0,0,rt,dt,U,Q),Mt.unbindTexture()};const Qu=I.createFramebuffer(),td=I.createFramebuffer();this.copyTextureToTexture=function(T,N,H=null,z=null,U=0,Q=null){Q===null&&(U!==0?(Qa("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Q=U,U=0):Q=0);let rt,dt,vt,Pt,Rt,St,qt,Zt,be;const me=T.isCompressedTexture?T.mipmaps[Q]:T.image;if(H!==null)rt=H.max.x-H.min.x,dt=H.max.y-H.min.y,vt=H.isBox3?H.max.z-H.min.z:1,Pt=H.min.x,Rt=H.min.y,St=H.isBox3?H.min.z:0;else{const ei=Math.pow(2,-U);rt=Math.floor(me.width*ei),dt=Math.floor(me.height*ei),T.isDataArrayTexture?vt=me.depth:T.isData3DTexture?vt=Math.floor(me.depth*ei):vt=1,Pt=0,Rt=0,St=0}z!==null?(qt=z.x,Zt=z.y,be=z.z):(qt=0,Zt=0,be=0);const Yt=Ft.convert(N.format),wt=Ft.convert(N.type);let Re;N.isData3DTexture?(P.setTexture3D(N,0),Re=I.TEXTURE_3D):N.isDataArrayTexture||N.isCompressedArrayTexture?(P.setTexture2DArray(N,0),Re=I.TEXTURE_2D_ARRAY):(P.setTexture2D(N,0),Re=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,N.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,N.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,N.unpackAlignment);const Jt=I.getParameter(I.UNPACK_ROW_LENGTH),ci=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Tn=I.getParameter(I.UNPACK_SKIP_PIXELS),Ye=I.getParameter(I.UNPACK_SKIP_ROWS),xs=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,me.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,me.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Pt),I.pixelStorei(I.UNPACK_SKIP_ROWS,Rt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,St);const ue=T.isDataArrayTexture||T.isData3DTexture,ti=N.isDataArrayTexture||N.isData3DTexture;if(T.isDepthTexture){const ei=xt.get(T),Be=xt.get(N),Xe=xt.get(ei.__renderTarget),Sr=xt.get(Be.__renderTarget);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,Xe.__webglFramebuffer),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,Sr.__webglFramebuffer);for(let ln=0;ln<vt;ln++)ue&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(T).__webglTexture,U,St+ln),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,xt.get(N).__webglTexture,Q,be+ln)),I.blitFramebuffer(Pt,Rt,rt,dt,qt,Zt,rt,dt,I.DEPTH_BUFFER_BIT,I.NEAREST);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(U!==0||T.isRenderTargetTexture||xt.has(T)){const ei=xt.get(T),Be=xt.get(N);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,Qu),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,td);for(let Xe=0;Xe<vt;Xe++)ue?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,ei.__webglTexture,U,St+Xe):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,ei.__webglTexture,U),ti?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Be.__webglTexture,Q,be+Xe):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,Be.__webglTexture,Q),U!==0?I.blitFramebuffer(Pt,Rt,rt,dt,qt,Zt,rt,dt,I.COLOR_BUFFER_BIT,I.NEAREST):ti?I.copyTexSubImage3D(Re,Q,qt,Zt,be+Xe,Pt,Rt,rt,dt):I.copyTexSubImage2D(Re,Q,qt,Zt,Pt,Rt,rt,dt);Mt.bindFramebuffer(I.READ_FRAMEBUFFER,null),Mt.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ti?T.isDataTexture||T.isData3DTexture?I.texSubImage3D(Re,Q,qt,Zt,be,rt,dt,vt,Yt,wt,me.data):N.isCompressedArrayTexture?I.compressedTexSubImage3D(Re,Q,qt,Zt,be,rt,dt,vt,Yt,me.data):I.texSubImage3D(Re,Q,qt,Zt,be,rt,dt,vt,Yt,wt,me):T.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,Q,qt,Zt,rt,dt,Yt,wt,me.data):T.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,Q,qt,Zt,me.width,me.height,Yt,me.data):I.texSubImage2D(I.TEXTURE_2D,Q,qt,Zt,rt,dt,Yt,wt,me);I.pixelStorei(I.UNPACK_ROW_LENGTH,Jt),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ci),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Tn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Ye),I.pixelStorei(I.UNPACK_SKIP_IMAGES,xs),Q===0&&N.generateMipmaps&&I.generateMipmap(Re),Mt.unbindTexture()},this.copyTextureToTexture3D=function(T,N,H=null,z=null,U=0){return Qa('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,N,H,z,U)},this.initRenderTarget=function(T){xt.get(T).__webglFramebuffer===void 0&&P.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?P.setTextureCube(T,0):T.isData3DTexture?P.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?P.setTexture2DArray(T,0):P.setTexture2D(T,0),Mt.unbindTexture()},this.resetState=function(){E=0,A=0,L=null,Mt.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ui}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;const e=this.getContext();e.drawingBufferColorSpace=Ht._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ht._getUnpackColorSpace()}}const er={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};class bs{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}}const o_=new br(-1,1,1,-1,0,1);class l_ extends fe{constructor(){super(),this.setAttribute("position",new zt([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new zt([0,2,0,0,2,0],2))}}const c_=new l_;class zl{constructor(t){this._mesh=new ae(c_,t)}dispose(){this._mesh.geometry.dispose()}render(t){t.render(this._mesh,o_)}get material(){return this._mesh.material}set material(t){this._mesh.material=t}}class Uu extends bs{constructor(t,e="tDiffuse"){super(),this.textureID=e,this.uniforms=null,this.material=null,t instanceof _e?(this.uniforms=t.uniforms,this.material=t):t&&(this.uniforms=js.clone(t.uniforms),this.material=new _e({name:t.name!==void 0?t.name:"unspecified",defines:Object.assign({},t.defines),uniforms:this.uniforms,vertexShader:t.vertexShader,fragmentShader:t.fragmentShader})),this._fsQuad=new zl(this.material)}render(t,e,i){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=i.texture),this._fsQuad.material=this.material,this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class ph extends bs{constructor(t,e){super(),this.scene=t,this.camera=e,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(t,e,i){const n=t.getContext(),a=t.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let r,o;this.inverse?(r=0,o=1):(r=1,o=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(n.REPLACE,n.REPLACE,n.REPLACE),a.buffers.stencil.setFunc(n.ALWAYS,r,4294967295),a.buffers.stencil.setClear(o),a.buffers.stencil.setLocked(!0),t.setRenderTarget(i),this.clear&&t.clear(),t.render(this.scene,this.camera),t.setRenderTarget(e),this.clear&&t.clear(),t.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(n.EQUAL,1,4294967295),a.buffers.stencil.setOp(n.KEEP,n.KEEP,n.KEEP),a.buffers.stencil.setLocked(!0)}}class h_ extends bs{constructor(){super(),this.needsSwap=!1}render(t){t.state.buffers.stencil.setLocked(!1),t.state.buffers.stencil.setTest(!1)}}class u_{constructor(t,e){if(this.renderer=t,this._pixelRatio=t.getPixelRatio(),e===void 0){const i=t.getSize(new nt);this._width=i.width,this._height=i.height,e=new Je(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Mi}),e.texture.name="EffectComposer.rt1"}else this._width=e.width,this._height=e.height;this.renderTarget1=e,this.renderTarget2=e.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Uu(er),this.copyPass.material.blending=Bi,this.clock=new lp}swapBuffers(){const t=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=t}addPass(t){this.passes.push(t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(t,e){this.passes.splice(e,0,t),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(t){const e=this.passes.indexOf(t);e!==-1&&this.passes.splice(e,1)}isLastEnabledPass(t){for(let e=t+1;e<this.passes.length;e++)if(this.passes[e].enabled)return!1;return!0}render(t){t===void 0&&(t=this.clock.getDelta());const e=this.renderer.getRenderTarget();let i=!1;for(let n=0,a=this.passes.length;n<a;n++){const r=this.passes[n];if(r.enabled!==!1){if(r.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(n),r.render(this.renderer,this.writeBuffer,this.readBuffer,t,i),r.needsSwap){if(i){const o=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(o.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,t),l.setFunc(o.EQUAL,1,4294967295)}this.swapBuffers()}ph!==void 0&&(r instanceof ph?i=!0:r instanceof h_&&(i=!1))}}this.renderer.setRenderTarget(e)}reset(t){if(t===void 0){const e=this.renderer.getSize(new nt);this._pixelRatio=this.renderer.getPixelRatio(),this._width=e.width,this._height=e.height,t=this.renderTarget1.clone(),t.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=t,this.renderTarget2=t.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(t,e){this._width=t,this._height=e;const i=this._width*this._pixelRatio,n=this._height*this._pixelRatio;this.renderTarget1.setSize(i,n),this.renderTarget2.setSize(i,n);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(i,n)}setPixelRatio(t){this._pixelRatio=t,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}}const ka={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};class d_ extends bs{constructor(){super(),this.uniforms=js.clone(ka.uniforms),this.material=new zf({name:ka.name,uniforms:this.uniforms,vertexShader:ka.vertexShader,fragmentShader:ka.fragmentShader}),this._fsQuad=new zl(this.material),this._outputColorSpace=null,this._toneMapping=null}render(t,e,i){this.uniforms.tDiffuse.value=i.texture,this.uniforms.toneMappingExposure.value=t.toneMappingExposure,(this._outputColorSpace!==t.outputColorSpace||this._toneMapping!==t.toneMapping)&&(this._outputColorSpace=t.outputColorSpace,this._toneMapping=t.toneMapping,this.material.defines={},Ht.getTransfer(this._outputColorSpace)===ie&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Wh?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Xh?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===$h?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===mr?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Yh?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===jh?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===qh&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(e),this.clear&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),this._fsQuad.render(t))}dispose(){this.material.dispose(),this._fsQuad.dispose()}}class f_ extends bs{constructor(t,e,i=null,n=null,a=null){super(),this.scene=t,this.camera=e,this.overrideMaterial=i,this.clearColor=n,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this._oldClearColor=new et}render(t,e,i){const n=t.autoClear;t.autoClear=!1;let a,r;this.overrideMaterial!==null&&(r=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(t.getClearColor(this._oldClearColor),t.setClearColor(this.clearColor,t.getClearAlpha())),this.clearAlpha!==null&&(a=t.getClearAlpha(),t.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&t.clearDepth(),t.setRenderTarget(this.renderToScreen?null:i),this.clear===!0&&t.clear(t.autoClearColor,t.autoClearDepth,t.autoClearStencil),t.render(this.scene,this.camera),this.clearColor!==null&&t.setClearColor(this._oldClearColor),this.clearAlpha!==null&&t.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=r),t.autoClear=n}}const p_={uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new et(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};class ps extends bs{constructor(t,e=1,i,n){super(),this.strength=e,this.radius=i,this.threshold=n,this.resolution=t!==void 0?new nt(t.x,t.y):new nt(256,256),this.clearColor=new et(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);this.renderTargetBright=new Je(a,r,{type:Mi}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let h=0;h<this.nMips;h++){const u=new Je(a,r,{type:Mi});u.texture.name="UnrealBloomPass.h"+h,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);const d=new Je(a,r,{type:Mi});d.texture.name="UnrealBloomPass.v"+h,d.texture.generateMipmaps=!1,this.renderTargetsVertical.push(d),a=Math.round(a/2),r=Math.round(r/2)}const o=p_;this.highPassUniforms=js.clone(o.uniforms),this.highPassUniforms.luminosityThreshold.value=n,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new _e({uniforms:this.highPassUniforms,vertexShader:o.vertexShader,fragmentShader:o.fragmentShader}),this.separableBlurMaterials=[];const l=[3,5,7,9,11];a=Math.round(this.resolution.x/2),r=Math.round(this.resolution.y/2);for(let h=0;h<this.nMips;h++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[h])),this.separableBlurMaterials[h].uniforms.invSize.value=new nt(1/a,1/r),a=Math.round(a/2),r=Math.round(r/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=e,this.compositeMaterial.uniforms.bloomRadius.value=.1;const c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1),new R(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=js.clone(er.uniforms),this.blendMaterial=new _e({uniforms:this.copyUniforms,vertexShader:er.vertexShader,fragmentShader:er.fragmentShader,blending:gi,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new et,this._oldClearAlpha=1,this._basic=new Ue,this._fsQuad=new zl(null)}dispose(){for(let t=0;t<this.renderTargetsHorizontal.length;t++)this.renderTargetsHorizontal[t].dispose();for(let t=0;t<this.renderTargetsVertical.length;t++)this.renderTargetsVertical[t].dispose();this.renderTargetBright.dispose();for(let t=0;t<this.separableBlurMaterials.length;t++)this.separableBlurMaterials[t].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(t,e){let i=Math.round(t/2),n=Math.round(e/2);this.renderTargetBright.setSize(i,n);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(i,n),this.renderTargetsVertical[a].setSize(i,n),this.separableBlurMaterials[a].uniforms.invSize.value=new nt(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2)}render(t,e,i,n,a){t.getClearColor(this._oldClearColor),this._oldClearAlpha=t.getClearAlpha();const r=t.autoClear;t.autoClear=!1,t.setClearColor(this.clearColor,0),a&&t.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=i.texture,t.setRenderTarget(null),t.clear(),this._fsQuad.render(t)),this.highPassUniforms.tDiffuse.value=i.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,t.setRenderTarget(this.renderTargetBright),t.clear(),this._fsQuad.render(t);let o=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=o.texture,this.separableBlurMaterials[l].uniforms.direction.value=ps.BlurDirectionX,t.setRenderTarget(this.renderTargetsHorizontal[l]),t.clear(),this._fsQuad.render(t),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=ps.BlurDirectionY,t.setRenderTarget(this.renderTargetsVertical[l]),t.clear(),this._fsQuad.render(t),o=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,t.setRenderTarget(this.renderTargetsHorizontal[0]),t.clear(),this._fsQuad.render(t),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&t.state.buffers.stencil.setTest(!0),this.renderToScreen?(t.setRenderTarget(null),this._fsQuad.render(t)):(t.setRenderTarget(i),this._fsQuad.render(t)),t.setClearColor(this._oldClearColor,this._oldClearAlpha),t.autoClear=r}_getSeparableBlurMaterial(t){const e=[];for(let i=0;i<t;i++)e.push(.39894*Math.exp(-.5*i*i/(t*t))/t);return new _e({defines:{KERNEL_RADIUS:t},uniforms:{colorTexture:{value:null},invSize:{value:new nt(.5,.5)},direction:{value:new nt(.5,.5)},gaussianCoefficients:{value:e}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`#include <common>
				varying vec2 vUv;
				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float gaussianCoefficients[KERNEL_RADIUS];

				void main() {
					float weightSum = gaussianCoefficients[0];
					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * weightSum;
					for( int i = 1; i < KERNEL_RADIUS; i ++ ) {
						float x = float(i);
						float w = gaussianCoefficients[i];
						vec2 uvOffset = direction * invSize * x;
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += (sample1 + sample2) * w;
						weightSum += 2.0 * w;
					}
					gl_FragColor = vec4(diffuseSum/weightSum, 1.0);
				}`})}_getCompositeMaterial(t){return new _e({defines:{NUM_MIPS:t},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`varying vec2 vUv;
				void main() {
					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
				}`,fragmentShader:`varying vec2 vUv;
				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor(const in float factor) {
					float mirrorFactor = 1.2 - factor;
					return mix(factor, mirrorFactor, bloomRadius);
				}

				void main() {
					gl_FragColor = bloomStrength * ( lerpBloomFactor(bloomFactors[0]) * vec4(bloomTintColors[0], 1.0) * texture2D(blurTexture1, vUv) +
						lerpBloomFactor(bloomFactors[1]) * vec4(bloomTintColors[1], 1.0) * texture2D(blurTexture2, vUv) +
						lerpBloomFactor(bloomFactors[2]) * vec4(bloomTintColors[2], 1.0) * texture2D(blurTexture3, vUv) +
						lerpBloomFactor(bloomFactors[3]) * vec4(bloomTintColors[3], 1.0) * texture2D(blurTexture4, vUv) +
						lerpBloomFactor(bloomFactors[4]) * vec4(bloomTintColors[4], 1.0) * texture2D(blurTexture5, vUv) );
				}`})}}ps.BlurDirectionX=new nt(1,0);ps.BlurDirectionY=new nt(0,1);const xn=s=>Math.max(0,Math.min(1,s)),ao=s=>{const t=1-xn(s);return 1-t*t*t},Xn=s=>{const t=xn(s);return t>=1?1:1-Math.pow(2,-10*t)};function Bu(s){let t=s|0;return()=>(t=t*1664525+1013904223|0,(t>>>0)%1e6/1e6)}function ts(s,t,e){let i=s*374761393+t*668265263+e*1442695041|0;return i=Math.imul(i^i>>>13,1274126177),i=i^i>>>16,(i>>>0)/4294967295}function m_(s,t,e,i,n){const a=Math.floor(s),r=Math.floor(t),o=s-a,l=t-r,c=o*o*(3-2*o),h=l*l*(3-2*l),u=(a%e+e)%e,d=(u+1)%e,f=(r%i+i)%i,g=(f+1)%i,v=ts(u,f,n),m=ts(d,f,n),p=ts(u,g,n),b=ts(d,g,n);return v+(m-v)*c+(p-v)*h+(v-m-p+b)*c*h}function Ni(s,t,e,i,n,a){let r=0,o=.5,l=0,c=e,h=i;for(let u=0;u<n;u+=1)r+=o*m_(s*c,t*h,c,h,a+u*31),l+=o,o*=.5,c*=2,h*=2;return r/l}function g_(s,t,e,i,n){const a=s*e,r=t*i,o=Math.floor(a),l=Math.floor(r);let c=10,h=10;for(let u=-1;u<=1;u+=1)for(let d=-1;d<=1;d+=1){const f=((o+d)%e+e)%e,g=((l+u)%i+i)%i,v=ts(f,g,n),m=ts(f,g,n+17),p=o+d+v-a,b=l+u+m-r,y=Math.sqrt(p*p+b*b);y<c?(h=c,c=y):y<h&&(h=y)}return Math.max(0,Math.min(1,1-(h-c)*2.5))}function yr(s,t,e){const i=new Qs(s,t,t,Ge);return i.wrapS=e,i.wrapT=e,i.magFilter=ze,i.minFilter=mi,i.generateMipmaps=!0,i.needsUpdate=!0,i}function v_(s=256){const t=new Uint8Array(s*s*4);for(let e=0;e<s;e+=1){const i=e/s;for(let n=0;n<s;n+=1){const a=n/s,r=Ni(a,i,4,4,3,11)-.5,o=Ni(a,i,4,4,3,29)-.5,l=Ni(a+r*.26,i+o*.26,5,5,4,47),c=(Ni(a,i,3,8,2,71)-.5)*.15,h=Ni(a+c*.4,i+c*.15,3,14,4,103),u=Ni(a,i+o*.08,4,24,3,157),d=Math.max(0,Math.min(1,(u-.27)*2.15)),f=g_(a+r*.08,i+o*.08,7,7,211),g=(e*s+n)*4;t[g]=Math.round(l*255),t[g+1]=Math.round(h*255),t[g+2]=Math.round(d*255),t[g+3]=Math.round(f*255)}}return yr(t,s,sn)}function __(s=192){const t=new Float32Array(s*s);for(let i=0;i<s;i+=1){const n=i/s;for(let a=0;a<s;a+=1)t[i*s+a]=Ni(a/s,n,4,4,4,521)}const e=new Uint8Array(s*s*4);for(let i=0;i<s;i+=1){const n=(i-1+s)%s,a=(i+1)%s;for(let r=0;r<s;r+=1){const o=(r-1+s)%s,l=(r+1)%s,c=(t[i*s+l]-t[i*s+o])*s*.14,h=(t[a*s+r]-t[n*s+r])*s*.14,u=Math.max(-1,Math.min(1,h)),d=Math.max(-1,Math.min(1,-c)),f=Math.min(1,Math.sqrt(u*u+d*d)),g=(i*s+r)*4;e[g]=Math.round((u*.5+.5)*255),e[g+1]=Math.round((d*.5+.5)*255),e[g+2]=Math.round(f*255),e[g+3]=Math.round(t[i*s+r]*255)}}return yr(e,s,sn)}function b_(s=192){const t=new Uint8Array(s*s*4);for(let e=0;e<s;e+=1){const i=e/s*2-1,n=e/s;for(let a=0;a<s;a+=1){const r=a/s*2-1,o=Math.sqrt(r*r+i*i),l=a/s,c=Ni(l,n,4,4,4,313),h=Ni(l,n,8,8,3,409),u=Math.max(0,Math.min(1,(1-o)*1.18+(c-.48)*.68)),d=Math.max(0,Math.min(1,.38+(.5-i*.48)*.48+(h-.5)*.42)),f=(e*s+a)*4;t[f]=Math.round(d*255),t[f+1]=Math.round(c*255),t[f+2]=Math.round(h*255),t[f+3]=Math.round(u*255)}}return yr(t,s,ai)}function x_(s=128){const t=new Uint8Array(s*s*4);for(let e=0;e<s;e+=1){const i=(e+.5)/s*2-1;for(let n=0;n<s;n+=1){const a=(n+.5)/s*2-1,r=Math.sqrt(a*a+i*i),o=Math.abs(a),l=Math.abs(i),c=Math.exp(-r*r*28),h=Math.exp(-l*18)*Math.max(0,1-o*1.04),u=Math.exp(-o*18)*Math.max(0,1-l*1.04),d=Math.pow(Math.max(1e-4,Math.max(h,u)),1.35)*.92,f=Math.exp(-r*r*6.5)*.32*Math.max(0,1-r),g=Math.max(0,Math.min(1,(1-r)*4.5)),v=Math.max(0,Math.min(1,(c+d+f)*g)),m=Math.round(v*255),p=(e*s+n)*4;t[p]=m,t[p+1]=m,t[p+2]=m,t[p+3]=m}}return yr(t,s,ai)}function y_(s=!1){const t=v_(s?192:256),e=__(s?128:192),i=b_(s?128:192),n=x_(128);return{noise:t,flowmap:e,smokePuff:i,starGlint:n,dispose(){t.dispose(),e.dispose(),i.dispose(),n.dispose()}}}const Ou=`
  uniform sampler2D tDepth;
  uniform vec2 uResolution;
  uniform float uCameraNear;
  uniform float uCameraFar;
  uniform float uHasDepth;

  float linearizeSceneDepth(float z) {
    float ndc = z * 2.0 - 1.0;
    return (2.0 * uCameraNear * uCameraFar) /
           max(0.0001, uCameraFar + uCameraNear - ndc * (uCameraFar - uCameraNear));
  }

  float getSceneDepthDiff() {
    if (uHasDepth < 0.5) return 99.0;
    vec2 suv = gl_FragCoord.xy / max(uResolution, vec2(1.0));
    float rawScene = texture2D(tDepth, suv).r;
    float sceneZ = linearizeSceneDepth(rawScene);
    float fragZ = linearizeSceneDepth(gl_FragCoord.z);
    return max(0.0, sceneZ - fragZ);
  }
`;function Hu(s){return s?{tDepth:s.tDepth,uResolution:s.uResolution,uCameraNear:s.uCameraNear,uCameraFar:s.uCameraFar,uHasDepth:s.uHasDepth}:{tDepth:{value:null},uResolution:{value:new nt(1280,720)},uCameraNear:{value:.1},uCameraFar:{value:250},uHasDepth:{value:0}}}function ro(s,t,e=64,i=8,n=0){const a=[],r=[],o=[];for(let h=0;h<=i;h+=1){const u=h/i,d=s+(t-s)*u,f=n*u*u;for(let g=0;g<=e;g+=1){const v=g/e,m=v*Math.PI*2;a.push(Math.cos(m)*d,f,Math.sin(m)*d),r.push(v,u)}}const l=e+1;for(let h=0;h<i;h+=1)for(let u=0;u<e;u+=1){const d=h*l+u,f=d+1,g=(h+1)*l+u,v=g+1;o.push(d,g,f,f,g,v)}const c=new fe;return c.setAttribute("position",new zt(a,3)),c.setAttribute("uv",new zt(r,2)),c.setIndex(o),c.computeVertexNormals(),c}function M_(s=1,t=36,e=20){const i=[],n=[],a=[],r=[];for(let c=0;c<=e;c+=1){const h=c/e,u=(1-h)*(Math.PI*.5),d=Math.sin(u),f=Math.cos(u),g=s*(d*(1+.04*Math.pow(1-h,3))),v=s*.98*f;for(let m=0;m<=t;m+=1){const p=m/t,b=p*Math.PI*2,y=Math.cos(b),x=Math.sin(b);i.push(y*g,v,x*g),n.push(y*d,f,x*d),a.push(p,h)}}const o=t+1;for(let c=0;c<e;c+=1)for(let h=0;h<t;h+=1){const u=c*o+h,d=u+1,f=(c+1)*o+h,g=f+1;r.push(u,d,f,d,g,f)}const l=new fe;return l.setAttribute("position",new zt(i,3)),l.setAttribute("normal",new zt(n,3)),l.setAttribute("uv",new zt(a,2)),l.setIndex(r),l}function S_(){const s=new Fl(.5,0);s.scale(.32,1,.22);const t=s.toNonIndexed();return s.dispose(),t.computeVertexNormals(),t}function w_(s=18,t){const e=Math.max(4,s),i=new Float32Array(e*2*3),n=new Float32Array(e*2*2),a=[];for(let v=0;v<e;v+=1){const m=v/(e-1);if(n[v*4+0]=m,n[v*4+1]=0,n[v*4+2]=m,n[v*4+3]=1,v<e-1){const p=v*2;a.push(p,p+2,p+1,p+1,p+2,p+3)}}const r=new fe,o=new Se(i,3);o.setUsage(lr),r.setAttribute("position",o),r.setAttribute("uv",new Se(n,2)),r.setIndex(a);const l=new ae(r,t);l.frustumCulled=!1;const c=Array.from({length:e},()=>new R),h=new R,u=new R,d=new R;function f(v){for(let m=0;m<e;m+=1){c[m].copy(v);const p=m*6;i[p+0]=v.x,i[p+1]=v.y,i[p+2]=v.z,i[p+3]=v.x,i[p+4]=v.y,i[p+5]=v.z}o.needsUpdate=!0}function g(v,m,p=.24){for(let b=e-1;b>0;b-=1)c[b].copy(c[b-1]);c[0].copy(v);for(let b=0;b<e;b+=1){const y=b/(e-1),x=c[b];b===0?h.subVectors(c[0],c[1]):b===e-1?h.subVectors(c[e-2],c[e-1]):h.subVectors(c[b-1],c[b+1]),h.lengthSq()<1e-8?h.set(0,1,0):h.normalize(),u.subVectors(m,x),u.lengthSq()<1e-8?u.set(0,0,1):u.normalize(),d.crossVectors(h,u),d.lengthSq()<1e-8?d.set(1,0,0):d.normalize();const C=p*.5*(1-y),E=b*6;i[E+0]=x.x-d.x*C,i[E+1]=x.y-d.y*C,i[E+2]=x.z-d.z*C,i[E+3]=x.x+d.x*C,i[E+4]=x.y+d.y*C,i[E+5]=x.z+d.z*C}o.needsUpdate=!0}return{mesh:l,reset:f,push:g,dispose(){r.dispose()}}}function T_(s=16,t){const e=(s+1)*2,i=new Float32Array(e*3),n=new Float32Array(e*2),a=[];for(let p=0;p<=s;p+=1){const b=p/s;if(n[p*4+0]=b,n[p*4+1]=0,n[p*4+2]=b,n[p*4+3]=1,p<s){const y=p*2;a.push(y,y+2,y+1,y+1,y+2,y+3)}}const r=new fe,o=new Se(i,3);o.setUsage(lr),r.setAttribute("position",o),r.setAttribute("uv",new Se(n,2)),r.setIndex(a);const l=new ae(r,t);l.frustumCulled=!1;const c=Array.from({length:s+1},()=>new R),h=new R,u=new R,d=new R,f=new R,g=new R,v=new R;function m(p,b,{cameraPos:y,seed:x=1,jitter:C=.28,widthStart:E=.1,widthEnd:A=.03,archY:L=0}){h.subVectors(b,p);const w=h.length();if(w<1e-4){l.visible=!1;return}l.visible=!0,h.divideScalar(w),Math.abs(h.y)<.92?u.set(0,1,0).cross(h).normalize():u.set(1,0,0).cross(h).normalize(),d.crossVectors(h,u).normalize();const M=Bu(x);let D=0,B=0;for(let k=0;k<=s;k+=1){const G=k/s,V=Math.sin(G*Math.PI);k>0&&k<s?(D=D*.45+(M()-.5)*2*C,B=B*.45+(M()-.5)*2*C):(D=0,B=0),c[k].lerpVectors(p,b,G).addScaledVector(u,D*V).addScaledVector(d,B*V),c[k].y+=L*V}for(let k=0;k<=s;k+=1){const G=k/s,V=c[k];k<s?f.subVectors(c[k+1],V):f.subVectors(V,c[k-1]),f.lengthSq()<1e-8?f.copy(h):f.normalize(),g.subVectors(y,V),g.lengthSq()<1e-8?g.set(0,1,0):g.normalize(),v.crossVectors(f,g),v.lengthSq()<1e-8?v.copy(u):v.normalize();const X=(E+(A-E)*G)*.5,j=k*6;i[j+0]=V.x-v.x*X,i[j+1]=V.y-v.y*X,i[j+2]=V.z-v.z*X,i[j+3]=V.x+v.x*X,i[j+4]=V.y+v.y*X,i[j+5]=V.z+v.z*X}o.needsUpdate=!0}return{mesh:l,update:m,dispose(){r.dispose()}}}function oo(s,t,e,i,n,a,r=1.45){return new _e({transparent:!0,depthWrite:!1,side:Ce,blending:gi,uniforms:{uNoise:{value:s},uFlow:{value:t??s},uUseFlow:{value:t?1:0},uFlowStrength:{value:.14},uTime:{value:0},uOpacity:{value:0},uDissolve:{value:0},uSwirlTwist:{value:2.8},uSpinSpeed:{value:2.2},uRadialSpeed:{value:.55},uScaleUV:{value:new nt(3,1.8)},uFades:{value:new nt(.08,.96)},uSerration:{value:.22},uHdrBoost:{value:r},uColorOuter:{value:new et(e)},uColorMid:{value:new et(i)},uColorInner:{value:new et(n)},uColorHot:{value:new et(a)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uNoise;
      uniform sampler2D uFlow;
      uniform float uUseFlow;
      uniform float uFlowStrength;
      uniform float uTime;
      uniform float uOpacity;
      uniform float uDissolve;
      uniform float uSwirlTwist;
      uniform float uSpinSpeed;
      uniform float uRadialSpeed;
      uniform vec2 uScaleUV;
      uniform vec2 uFades;
      uniform float uSerration;
      uniform float uHdrBoost;
      uniform vec3 uColorOuter;
      uniform vec3 uColorMid;
      uniform vec3 uColorInner;
      uniform vec3 uColorHot;
      varying vec2 vUv;

      void main() {
        if (uOpacity <= 0.001) discard;
        float angle = vUv.x;
        float rad = clamp(vUv.y, 0.0, 1.0);

        float twist = pow(max(0.0001, 1.0 - rad), 1.35) * uSwirlTwist;
        vec2 baseUV = vec2(angle * uScaleUV.x + twist - uTime * uSpinSpeed, rad * uScaleUV.y + uTime * uRadialSpeed);

        vec4 n1;
        if (uUseFlow > 0.5) {
          vec2 flowVec = (texture2D(uFlow, vec2(angle * 2.0, rad * 1.5)).rg * 2.0 - 1.0) * uFlowStrength;
          float fTime = uTime * 0.65;
          float p0 = fract(fTime);
          float p1 = fract(fTime + 0.5);
          float blend = abs(p0 * 2.0 - 1.0);
          n1 = mix(texture2D(uNoise, baseUV + flowVec * p0), texture2D(uNoise, baseUV + flowVec * p1), blend);
        } else {
          n1 = texture2D(uNoise, baseUV);
        }

        vec2 warpUV = vec2(
          angle * (uScaleUV.x * 1.5) + twist * 1.3 - uTime * (uSpinSpeed * 1.25) + (n1.r - 0.5) * 0.24,
          rad * (uScaleUV.y * 1.35) - uTime * (uRadialSpeed * 0.6) + (n1.g - 0.5) * 0.16
        );
        vec4 n2 = texture2D(uNoise, warpUV);

        float rDist = rad + (n2.g - 0.45) * uSerration + (n1.b - 0.4) * (uSerration * 0.65);
        float radialMask = smoothstep(uFades.x, uFades.x + 0.14, rDist) *
                           (1.0 - smoothstep(uFades.y - 0.18, uFades.y, rDist));

        float energy = clamp(n1.r * 0.42 + n2.g * 0.36 + n1.b * 0.32, 0.0, 1.0) * radialMask;
        float mask = smoothstep(uDissolve, uDissolve + 0.16, energy);
        float erodeEdge = smoothstep(uDissolve, uDissolve + 0.04, energy) *
                          (1.0 - smoothstep(uDissolve + 0.04, uDissolve + 0.16, energy));

        vec3 col = mix(uColorOuter, uColorMid, smoothstep(0.14, 0.48, energy));
        col = mix(col, uColorInner, smoothstep(0.48, 0.78, energy));
        col = mix(col, uColorHot * uHdrBoost, smoothstep(0.78, 0.96, energy));
        col += uColorHot * erodeEdge * uHdrBoost * 0.85;

        float alpha = clamp(mask * uOpacity, 0.0, 1.0);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function lo(s,t,e,i,n=1.65){return new _e({transparent:!0,depthWrite:!1,side:Ce,blending:gi,uniforms:{uNoise:{value:s},uTime:{value:0},uOpacity:{value:0},uDissolve:{value:0},uScrollSpeed:{value:2.6},uHdrBoost:{value:n},uColorOuter:{value:new et(t)},uColorMid:{value:new et(e)},uColorHot:{value:new et(i)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      uniform sampler2D uNoise;
      uniform float uTime;
      uniform float uOpacity;
      uniform float uDissolve;
      uniform float uScrollSpeed;
      uniform float uHdrBoost;
      uniform vec3 uColorOuter;
      uniform vec3 uColorMid;
      uniform vec3 uColorHot;
      varying vec2 vUv;

      void main() {
        if (uOpacity <= 0.001) discard;
        vec2 uv1 = vec2(vUv.x * 2.2 - uTime * uScrollSpeed, vUv.y * 1.15);
        vec4 n = texture2D(uNoise, uv1);

        float endFade = smoothstep(0.0, 0.14, vUv.x) * (1.0 - smoothstep(0.76, 1.0, vUv.x));
        float crossCenter = 1.0 - abs(vUv.y * 2.0 - 1.0);
        float coreBand = pow(max(0.0001, crossCenter), 1.65);

        float energy = clamp((coreBand * 0.72 + n.g * 0.35 + n.b * 0.25) * endFade, 0.0, 1.0);
        float mask = smoothstep(uDissolve, uDissolve + 0.18, energy);

        vec3 col = mix(uColorOuter, uColorMid, smoothstep(0.18, 0.56, energy));
        col = mix(col, uColorHot * uHdrBoost, smoothstep(0.56, 0.88, energy));

        float alpha = clamp(mask * uOpacity, 0.0, 1.0);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function E_(s,t,e,i,n,a=1.6){return new _e({transparent:!0,depthWrite:!1,side:Ce,blending:gi,uniforms:{...Hu(t),uNoise:{value:s},uTime:{value:0},uOpacity:{value:0},uFresnelPower:{value:2.3},uContactWidth:{value:.55},uHdrBoost:{value:a},uColorBase:{value:new et(e)},uColorRim:{value:new et(i)},uColorHot:{value:new et(n)}},vertexShader:`
      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDir;
      void main() {
        vUv = uv;
        vec4 wp = modelMatrix * vec4(position, 1.0);
        vNormalW = normalize(mat3(modelMatrix) * normal + vec3(1e-5));
        vViewDir = normalize(cameraPosition - wp.xyz + vec3(1e-5));
        gl_Position = projectionMatrix * viewMatrix * wp;
      }
    `,fragmentShader:`
      ${Ou}
      uniform sampler2D uNoise;
      uniform float uTime;
      uniform float uOpacity;
      uniform float uFresnelPower;
      uniform float uContactWidth;
      uniform float uHdrBoost;
      uniform vec3 uColorBase;
      uniform vec3 uColorRim;
      uniform vec3 uColorHot;

      varying vec2 vUv;
      varying vec3 vNormalW;
      varying vec3 vViewDir;

      void main() {
        if (uOpacity <= 0.001) discard;
        float ndotv = clamp(abs(dot(normalize(vNormalW), normalize(vViewDir))), 0.0, 1.0);
        float fresnel = pow(max(0.0001, 1.0 - ndotv), uFresnelPower);

        vec4 n1 = texture2D(uNoise, vec2(vUv.x * 3.0 - uTime * 0.25, vUv.y * 2.0 + uTime * 0.18));
        float caustics = smoothstep(0.45, 0.92, n1.a);

        float depthDiff = getSceneDepthDiff();
        float contactRim = (1.0 - smoothstep(0.0, max(0.01, uContactWidth), depthDiff)) * step(0.5, uHasDepth);
        float baseRim = (1.0 - smoothstep(0.0, 0.12, vUv.y)) * 0.55;
        float seam = max(contactRim, baseRim);

        vec3 col = mix(uColorBase, uColorRim * 1.25, clamp(fresnel + caustics * 0.45, 0.0, 1.0));
        col += uColorHot * (seam * 1.35 + fresnel * caustics * 0.65) * uHdrBoost;

        float alpha = clamp((0.16 + fresnel * 0.72 + caustics * 0.24 + seam * 0.65) * uOpacity, 0.0, 1.0);
        if (alpha < 0.01) discard;
        gl_FragColor = vec4(col, alpha);
      }
    `})}function A_(s,t,e="#282e3b",i="#9aa7ba",n=.65){return new _e({transparent:!0,depthWrite:!1,side:Ce,uniforms:{...Hu(t),uSmoke:{value:s},uOpacity:{value:1},uDissolve:{value:0},uSoftRange:{value:n},uColorShadow:{value:new et(e)},uColorLit:{value:new et(i)}},vertexShader:`
      varying vec2 vUv;
      void main() {
        vUv = uv;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
      }
    `,fragmentShader:`
      ${Ou}
      uniform sampler2D uSmoke;
      uniform float uOpacity;
      uniform float uDissolve;
      uniform float uSoftRange;
      uniform vec3 uColorShadow;
      uniform vec3 uColorLit;
      varying vec2 vUv;

      void main() {
        if (uOpacity <= 0.001) discard;
        vec4 s = texture2D(uSmoke, vUv);
        float shape = smoothstep(uDissolve, uDissolve + 0.24, s.a);
        float softFade = smoothstep(0.0, max(0.01, uSoftRange), getSceneDepthDiff());
        float alpha = clamp(shape * softFade * uOpacity, 0.0, 1.0);
        if (alpha < 0.01) discard;
        vec3 col = mix(uColorShadow, uColorLit, smoothstep(0.22, 0.78, s.r));
        gl_FragColor = vec4(col, alpha);
      }
    `})}const R_={uniforms:{tDiffuse:{value:null},uTime:{value:0},uAspect:{value:16/9},uTargetUV:{value:new nt(.5,.5)},uImpactFrame:{value:0},uImpactMode:{value:0},uImpactAngle:{value:-.45},uColorWash:{value:0},uWashColorA:{value:new et("#ff3b30")},uWashColorB:{value:new et("#ffd166")},uChroma:{value:0},uFlash:{value:0},uShockwaveProgress:{value:0},uShockwaveStrength:{value:0}},vertexShader:`
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `,fragmentShader:`
    uniform sampler2D tDiffuse;
    uniform float uTime;
    uniform float uAspect;
    uniform vec2 uTargetUV;
    uniform float uImpactFrame;
    uniform float uImpactMode;
    uniform float uImpactAngle;
    uniform float uColorWash;
    uniform vec3 uWashColorA;
    uniform vec3 uWashColorB;
    uniform float uChroma;
    uniform float uFlash;
    uniform float uShockwaveProgress;
    uniform float uShockwaveStrength;
    varying vec2 vUv;

    float sq(float x) {
      return x * x;
    }

    float hash11(float p) {
      p = fract(p * 0.1031);
      p *= p + 33.33;
      p *= p + p;
      return fract(p);
    }

    float angularNoise(float ang, float freq, float seed) {
      float x = (ang / 6.2831853 + 0.5) * freq;
      float i = floor(x);
      float f = fract(x);
      float u = f * f * (3.0 - 2.0 * f);
      float a = hash11(mod(i, freq) + seed * 37.0);
      float b = hash11(mod(i + 1.0, freq) + seed * 37.0);
      return mix(a, b, u);
    }

    float speedLines(float ang, float r, float seed) {
      float l1 = angularNoise(ang, 160.0, 2.0 + seed);
      float l2 = angularNoise(ang, 320.0, 8.0 + seed);
      float base = clamp(l1 * 0.5 + l2 * 0.65, 0.0, 1.0);
      return pow(max(0.0001, base), 3.0) * smoothstep(0.12, 0.36, r);
    }

    void main() {
      float activeSum = uImpactFrame + uColorWash + uChroma + uFlash + uShockwaveStrength;
      if (activeSum <= 0.001) {
        gl_FragColor = texture2D(tDiffuse, vUv);
        return;
      }

      vec2 uv = vUv;
      vec2 toTarget = uv - uTargetUV;
      vec2 toAspect = vec2(toTarget.x * uAspect, toTarget.y);
      float r = length(toAspect);
      float ang = atan(toAspect.y, toAspect.x);
      vec2 radDir = (r > 1e-4) ? (toTarget / max(length(toTarget), 1e-4)) : vec2(0.0);

      float shockCa = 0.0;
      if (uShockwaveStrength > 0.001 && uShockwaveProgress > 0.001 && uShockwaveProgress < 0.999) {
        float waveR = uShockwaveProgress * 1.15;
        float distWave = r - waveR;
        float bandArg = distWave / 0.065;
        float waveBand = exp(-(bandArg * bandArg));
        float fadeWave = (1.0 - uShockwaveProgress) * uShockwaveStrength;
        uv += radDir * sin(distWave * 42.0) * waveBand * 0.022 * fadeWave;
        shockCa = waveBand * fadeWave * 0.012;
      }

      float totalCa = uChroma + shockCa;
      vec3 col;
      if (totalCa > 0.0005) {
        vec2 caOff = radDir * totalCa;
        col.r = texture2D(tDiffuse, clamp(uv + caOff, 0.001, 0.999)).r;
        col.g = texture2D(tDiffuse, clamp(uv, 0.001, 0.999)).g;
        col.b = texture2D(tDiffuse, clamp(uv - caOff, 0.001, 0.999)).b;
      } else {
        col = texture2D(tDiffuse, clamp(uv, 0.001, 0.999)).rgb;
      }

      if (uColorWash > 0.001) {
        vec3 wash = mix(uWashColorA, uWashColorB, smoothstep(0.1, 0.9, vUv.x + vUv.y * 0.35));
        col = mix(col, col * wash * 1.35 + wash * 0.14, clamp(uColorWash, 0.0, 0.75));
      }
      if (uFlash > 0.001) {
        float radialFlash = exp(-r * r * 2.2) * uFlash;
        col += mix(uWashColorB, vec3(1.0), 0.6) * radialFlash * 0.75;
      }

      if (uImpactFrame > 0.001) {
        float lum = dot(col, vec3(0.299, 0.587, 0.114));
        float lines = speedLines(ang, r, floor(uImpactMode + 0.5));
        vec3 impactCol = col;
        if (uImpactMode < 0.5) {
          float ca = cos(uImpactAngle), sa = sin(uImpactAngle);
          vec2 rot = vec2(toAspect.x * ca - toAspect.y * sa, toAspect.x * sa + toAspect.y * ca);
          float cut = exp(-abs(rot.y) * 55.0);
          float sideInvert = step(0.0, rot.y);
          vec3 hi = mix(vec3(0.04, 0.01, 0.02), uWashColorA, step(0.32, lum));
          impactCol = mix(hi, 1.0 - hi, sideInvert * 0.72) + vec3(1.0) * cut * 1.6 + uWashColorB * lines * 0.75;
        } else {
          float corona = exp(-sq((r - 0.24) * 16.0)) * (1.2 + lines * 2.0);
          impactCol = mix(vec3(0.03, 0.015, 0.02), uWashColorA * 1.35, corona + lines * 0.65);
        }
        col = mix(col, impactCol, clamp(uImpactFrame, 0.0, 1.0));
      }

      gl_FragColor = vec4(col, 1.0);
    }
  `};function C_(s=16/9){const t=new Uu(R_);return t.uniforms.uAspect.value=s,t}function co(s){const t=s.uniforms;t.uImpactFrame.value=0,t.uColorWash.value=0,t.uChroma.value=0,t.uFlash.value=0,t.uShockwaveProgress.value=0,t.uShockwaveStrength.value=0}const Na=new R;function P_(s,t,e){return Na.copy(t).project(e),Na.z>1?!1:(s.uniforms.uTargetUV.value.set(Na.x*.5+.5,Na.y*.5+.5),!0)}const mh=new WeakSet;function zu(s,t,e,i){if(s.map){const n=s.map;n.colorSpace=Me,n.anisotropy=t;const a=(s.name||"").toLowerCase(),r=(n.name||"").toLowerCase();let o=a.endsWith("_n")||r.endsWith("_n")||s.transparent;if(typeof document<"u"&&n.image&&!mh.has(n)){mh.add(n);const l=n.image,c=l.width??0,h=l.height??0;if(c>0&&h>0&&c<=1024&&h<=1024)try{const u=document.createElement("canvas");u.width=c,u.height=h;const d=u.getContext("2d");if(d){d.drawImage(n.image,0,0,c,h);const f=d.getImageData(0,0,c,h),g=f.data;let v=!1;for(let m=3;m<g.length;m+=4)if(g[m]<245){v=!0;break}if(v){o=!0;const m=new Uint8ClampedArray(g);for(let p=0;p<h;p++)for(let b=0;b<c;b++){const y=(p*c+b)*4;if(m[y+3]>=32)continue;let x=0,C=0,E=0,A=0;for(let L=-1;L<=1;L++){const w=p+L;if(!(w<0||w>=h))for(let M=-1;M<=1;M++){const D=b+M;if(D<0||D>=c)continue;const B=(w*c+D)*4;m[B+3]>=64&&(x+=m[B],C+=m[B+1],E+=m[B+2],A++)}}A>0?(g[y]=Math.round(x/A),g[y+1]=Math.round(C/A),g[y+2]=Math.round(E/A)):(g[y]=16,g[y+1]=18,g[y+2]=22)}d.putImageData(f,0,0),n.image=u}}}catch{}}o&&(s.alphaTest=.42,s.transparent=!1),n.needsUpdate=!0}typeof s.roughness=="number"&&(s.roughness=Math.max(s.roughness,e)),typeof s.metalness=="number"&&(s.metalness=Math.min(s.metalness,i)),s.needsUpdate=!0}const Ua=80,L_=8,D_=8,I_=28,gh=48,F_=36;class k_{constructor(t=null,e=!1){_(this,"group",new Pe);_(this,"atlas");_(this,"sparkGeo");_(this,"sparkMat");_(this,"sparkInst");_(this,"sparks",[]);_(this,"ringGeo");_(this,"rings",[]);_(this,"flashes",[]);_(this,"dustGeo");_(this,"dustSlots",[]);_(this,"emberGeo");_(this,"emberMat");_(this,"emberInst");_(this,"pillar");_(this,"guardDome");_(this,"lightning");_(this,"lightningMat");_(this,"trails",[]);_(this,"vfxLightA");_(this,"vfxLightB");_(this,"lightATimer",0);_(this,"lightBTimer",0);_(this,"debugGroup",new Pe);_(this,"debugGeo");_(this,"debugMatHit");_(this,"debugMatHurt");_(this,"debugMatGrab");_(this,"debugMeshes",[]);_(this,"debugEnabled",!1);_(this,"rng",Bu(4049));_(this,"elapsed",0);_(this,"_dummy",new oe);_(this,"_vel",new R);_(this,"_up",new R(0,1,0));_(this,"_quat",new De);_(this,"_color",new et);_(this,"_lStart",new R);_(this,"_lEnd",new R);this.group.name="CombatVfxGroup",this.atlas=y_(e),this.sparkGeo=S_(),this.sparkMat=new Ue({color:16777215,transparent:!0,opacity:.95,blending:gi,depthWrite:!1}),this.sparkInst=new hr(this.sparkGeo,this.sparkMat,Ua),this.sparkInst.instanceMatrix.setUsage(lr),this.sparkInst.frustumCulled=!1;for(let v=0;v<Ua;v++)this.sparks.push({active:!1,age:0,life:.35,ox:0,oy:0,oz:0,vx:0,vy:0,vz:0,scale:.1,r:1,g:.7,b:.2}),this._dummy.scale.setScalar(0),this._dummy.updateMatrix(),this.sparkInst.setMatrixAt(v,this._dummy.matrix),this.sparkInst.setColorAt(v,this._color.setRGB(1,.7,.2));this.sparkInst.instanceMatrix.needsUpdate=!0,this.sparkInst.instanceColor&&(this.sparkInst.instanceColor.needsUpdate=!0),this.group.add(this.sparkInst),this.ringGeo=ro(.32,1,48,6,.06);for(let v=0;v<L_;v++){const m=oo(this.atlas.noise,this.atlas.flowmap,"#7a2800","#ff8800","#ffd166","#ffffff",1.65);m.uniforms.uOpacity.value=0;const p=new ae(this.ringGeo,m);p.visible=!1,p.frustumCulled=!1,this.group.add(p),this.rings.push({active:!1,age:0,life:.35,maxScale:1.5,mesh:p,mat:m})}for(let v=0;v<D_;v++){const m=new yu({map:this.atlas.starGlint,color:16777215,transparent:!0,opacity:0,blending:gi,depthWrite:!1}),p=new Lf(m);p.visible=!1,this.group.add(p),this.flashes.push({active:!1,age:0,life:.16,maxScale:1.2,sprite:p,mat:m})}this.dustGeo=new an(1,1);for(let v=0;v<I_;v++){const m=A_(this.atlas.smokePuff,t,"#383330","#b5ab9e",.5);m.uniforms.uOpacity.value=0;const p=new ae(this.dustGeo,m);p.visible=!1,p.frustumCulled=!1,this.group.add(p),this.dustSlots.push({active:!1,age:0,life:.45,x:0,y:0,z:0,vx:0,vy:0,vz:0,startScale:.3,endScale:.85,rot:0,spin:0,mesh:p,mat:m})}this.emberGeo=new an(.18,.18),this.emberMat=new Ue({map:this.atlas.starGlint,color:16777215,transparent:!0,opacity:.9,blending:gi,depthWrite:!1,side:Ce}),this.emberInst=new hr(this.emberGeo,this.emberMat,gh),this.emberInst.instanceMatrix.setUsage(lr),this.emberInst.frustumCulled=!1;for(let v=0;v<gh;v++)this._dummy.scale.setScalar(0),this._dummy.updateMatrix(),this.emberInst.setMatrixAt(v,this._dummy.matrix),this.emberInst.setColorAt(v,this._color.setHex(v<24?16731448:16758531));this.emberInst.instanceMatrix.needsUpdate=!0,this.emberInst.instanceColor&&(this.emberInst.instanceColor.needsUpdate=!0),this.group.add(this.emberInst);const i=new Dl(.45,.76,3.8,24,1,!0);i.translate(0,1.9,0);const n=lo(this.atlas.noise,"#6b0014","#ff2e4c","#ffe28a",1.85);n.uniforms.uOpacity.value=0;const a=new ae(i,n);a.visible=!1,a.frustumCulled=!1,this.group.add(a);const r=ro(.6,1.5,48,8,2.2),o=oo(this.atlas.noise,this.atlas.flowmap,"#520010","#ff223d","#ffb703","#fff8de",1.75);o.uniforms.uOpacity.value=0;const l=new ae(r,o);l.visible=!1,l.frustumCulled=!1,this.group.add(l);const c=ro(.25,2.4,56,8,.08),h=oo(this.atlas.noise,this.atlas.flowmap,"#40000e","#e11d48","#fbbf24","#ffffff",1.85);h.uniforms.uOpacity.value=0;const u=new ae(c,h);u.visible=!1,u.frustumCulled=!1,this.group.add(u),this.pillar={active:!1,age:0,life:.72,x:0,y:0,z:0,pillarMesh:a,pillarMat:n,helixMesh:l,helixMat:o,vortexMesh:u,vortexMat:h};const d=M_(.95,28,16),f=E_(this.atlas.noise,t,"#0a3d62","#00d2ff","#e8ffff",1.6);f.uniforms.uOpacity.value=0;const g=new ae(d,f);g.visible=!1,g.frustumCulled=!1,this.group.add(g),this.guardDome={active:!1,age:0,life:.24,mesh:g,mat:f},this.lightningMat=lo(this.atlas.noise,"#6e0820","#ff3355","#fff4cf",2.1),this.lightning=T_(16,this.lightningMat),this.lightning.mesh.visible=!1,this.group.add(this.lightning.mesh);for(let v=0;v<4;v++){const m=lo(this.atlas.noise,"#0c4a6e","#38bdf8","#ffffff",1.65);m.uniforms.uOpacity.value=0;const p=w_(16,m);p.mesh.visible=!1,this.group.add(p.mesh),this.trails.push({trail:p,mat:m,active:!1,fade:0,wasActive:!1})}this.vfxLightA=new ll(16747520,0,7.5,2),this.vfxLightB=new ll(16720452,0,9,2),this.group.add(this.vfxLightA,this.vfxLightB),this.debugGroup.name="DebugHitboxWireframes",this.debugGroup.visible=!1,this.debugGeo=new ta(1,14,10),this.debugMatHit=new Ue({color:16726862,wireframe:!0,transparent:!0,opacity:.85}),this.debugMatHurt=new Ue({color:3718648,wireframe:!0,transparent:!0,opacity:.52}),this.debugMatGrab=new Ue({color:16096779,wireframe:!0,transparent:!0,opacity:.85});for(let v=0;v<F_;v++){const m=new ae(this.debugGeo,this.debugMatHurt);m.visible=!1,this.debugGroup.add(m),this.debugMeshes.push(m)}this.group.add(this.debugGroup)}setDebugHitboxes(t){if(this.debugEnabled=t,this.debugGroup.visible=t,!t)for(let e=0;e<this.debugMeshes.length;e++)this.debugMeshes[e].visible=!1}syncDebugSpheres(t){if(!this.debugEnabled)return;const e=Math.min(t.length,this.debugMeshes.length);for(let i=0;i<e;i++){const n=t[i],a=this.debugMeshes[i];if(!Number.isFinite(n.x)||!Number.isFinite(n.y)||!Number.isFinite(n.z)||!Number.isFinite(n.radius)){a.visible=!1;continue}a.visible=!0,a.position.set(n.x,n.y,n.z),a.scale.setScalar(Math.max(.05,n.radius)),a.material=n.kind==="hit"?this.debugMatHit:n.kind==="grab"?this.debugMatGrab:this.debugMatHurt}for(let i=e;i<this.debugMeshes.length;i++)this.debugMeshes[i].visible=!1}triggerHit(t,e,i,n,a,r,o=1){if(!Number.isFinite(t)||!Number.isFinite(e)||!Number.isFinite(i))return;const l=Math.hypot(n,a),c=l>1e-4?n/l:1,h=l>1e-4?a/l:0;let u=1,d=.68,f=.12,g="#7a2c00",v="#ff9100",m="#ffd166",p="#fff7d6",b=Math.round(14*o),y=1.1*o,x=1.25*o;r==="counter"||r==="beast"?(u=1,d=.18,f=.24,g="#5c0011",v="#ff1f3d",m="#ff8559",p="#ffffff",b=Math.round(22*o),y=1.65*o,x=1.75*o):(r==="guard"||r==="guard_break")&&(u=.15,d=.85,f=1,g="#083358",v="#00b4d8",m="#72efdd",p="#f0ffff",b=r==="guard_break"?24:12,y=r==="guard_break"?1.75:1,x=r==="guard_break"?1.9:1.15,this.guardDome.active=!0,this.guardDome.age=0,this.guardDome.life=r==="guard_break"?.34:.22,this.guardDome.mesh.position.set(t,Math.max(0,e-.85),i),this.guardDome.mesh.scale.setScalar(r==="guard_break"?1.35:.95),this.guardDome.mesh.visible=!0),this.spawnSparks(t,e,i,c,h,b,u,d,f,3.8+o*2.2),this.spawnShockRing(t,e,i,c,h,x,g,v,m,p,!0),this.spawnFlash(t,e,i,y,p,.15),this.pulseLightA(t,e,i,v,r==="counter"||r==="beast"?7.5:4.5,.16)}triggerBeastorize(t,e,i){!Number.isFinite(t)||!Number.isFinite(e)||!Number.isFinite(i)||(this.pillar.active=!0,this.pillar.age=0,this.pillar.life=.78,this.pillar.x=t,this.pillar.y=Math.max(0,e),this.pillar.z=i,this.pillar.pillarMesh.position.set(t,this.pillar.y,i),this.pillar.helixMesh.position.set(t,this.pillar.y+.03,i),this.pillar.vortexMesh.position.set(t,this.pillar.y+.02,i),this.pillar.pillarMesh.visible=!0,this.pillar.helixMesh.visible=!0,this.pillar.vortexMesh.visible=!0,this.spawnSparks(t,e+.9,i,0,0,28,1,.25,.18,6.2),this.spawnShockRing(t,e+.04,i,0,0,3.2,"#4a0010","#ff1f3d","#fbbf24","#ffffff",!1),this.spawnFlash(t,e+1,i,2.4,"#ffd166",.26),this.spawnDustBurst(t,e+.05,i,8,1.15),this.pulseLightB(t,e+1.2,i,"#ff2842",11,.52))}triggerBeastDrive(t,e,i,n,a,r){this.triggerBeastorize(t,e,i),this._lStart.set(t,e+1.1,i),this._lEnd.set(n,a+1,r),this.lightning.mesh.visible=!0,this.lightningMat.uniforms.uOpacity.value=1,this.spawnShockRing(n,a+.9,r,0,1,2.5,"#5c0011","#ff1f3d","#ffd166","#ffffff",!0)}triggerWallSplat(t,e,i,n,a){!Number.isFinite(t)||!Number.isFinite(e)||!Number.isFinite(i)||(this.spawnSparks(t,e+1,i,n,a,24,1,.55,.15,5.8),this.spawnShockRing(t,e+1,i,n,a,2.2,"#5c1800","#ff5400","#ffd166","#ffffff",!0),this.spawnDustBurst(t,e+.5,i,7,1.25),this.spawnFlash(t,e+1,i,2.1,"#ffb703",.2),this.pulseLightA(t,e+1,i,"#ff6b00",8.5,.24))}triggerDust(t,e,i,n=4,a=.75){!Number.isFinite(t)||!Number.isFinite(e)||!Number.isFinite(i)||this.spawnDustBurst(t,Math.max(.04,e),i,n,a)}updateLimbTrail(t,e,i,n,a){const r=this.trails[t];r&&(!Number.isFinite(e.x)||!Number.isFinite(e.y)||!Number.isFinite(e.z)||(i?(r.wasActive||(r.trail.reset(e),r.wasActive=!0),r.active=!0,r.fade=1,r.trail.mesh.visible=!0,r.trail.push(e,a,n?.34:.22),n?(r.mat.uniforms.uColorOuter.value.set("#7a0418"),r.mat.uniforms.uColorMid.value.set("#ff2644"),r.mat.uniforms.uColorHot.value.set("#ffe07d")):(r.mat.uniforms.uColorOuter.value.set("#0c4a6e"),r.mat.uniforms.uColorMid.value.set("#38bdf8"),r.mat.uniforms.uColorHot.value.set("#f0fbff"))):(r.wasActive=!1,r.active=!1)))}resetAllTrails(){for(const t of this.trails)t.active=!1,t.wasActive=!1,t.fade=0,t.trail.mesh.visible=!1,t.mat.uniforms.uOpacity.value=0}update(t,e,i,n,a,r){const o=Number.isFinite(t)?Math.min(Math.max(t,1e-4),.1):.016666666666666666;this.elapsed+=o;let l=!1;for(let c=0;c<Ua;c++){const h=this.sparks[c];if(!h.active)continue;if(l=!0,h.age+=o,h.age>=h.life){h.active=!1,this._dummy.scale.setScalar(0),this._dummy.updateMatrix(),this.sparkInst.setMatrixAt(c,this._dummy.matrix);continue}const u=h.age/h.life,d=h.age,f=h.ox+h.vx*d,g=Math.max(.04,h.oy+h.vy*d-4.9*d*d),v=h.oz+h.vz*d;this._vel.set(h.vx,h.vy-9.8*d,h.vz),this._vel.lengthSq()>1e-6?(this._vel.normalize(),this._quat.setFromUnitVectors(this._up,this._vel)):this._quat.identity();const m=1-ao(u);this._dummy.position.set(f,g,v),this._dummy.quaternion.copy(this._quat),this._dummy.scale.set(h.scale*m,h.scale*(1.2+u*.8)*m,h.scale*m),this._dummy.updateMatrix(),this.sparkInst.setMatrixAt(c,this._dummy.matrix),this.sparkInst.setColorAt(c,this._color.setRGB(h.r*(1.4-u*.6),h.g*(1.4-u*.6),h.b*(1.4-u*.6)))}l&&(this.sparkInst.instanceMatrix.needsUpdate=!0,this.sparkInst.instanceColor&&(this.sparkInst.instanceColor.needsUpdate=!0));for(const c of this.rings){if(!c.active)continue;if(c.age+=o,c.age>=c.life){c.active=!1,c.mesh.visible=!1,c.mat.uniforms.uOpacity.value=0;continue}const h=c.age/c.life,u=.25+c.maxScale*Xn(h);c.mesh.scale.setScalar(u),c.mat.uniforms.uTime.value=this.elapsed,c.mat.uniforms.uOpacity.value=(1-h)*.95,c.mat.uniforms.uDissolve.value=xn(h*.88)}for(const c of this.flashes){if(!c.active)continue;if(c.age+=o,c.age>=c.life){c.active=!1,c.sprite.visible=!1,c.mat.opacity=0;continue}const h=c.age/c.life,u=c.maxScale*(.45+.75*Xn(h));c.sprite.scale.set(u,u,1),c.mat.opacity=1-h*h}for(const c of this.dustSlots){if(!c.active)continue;if(c.age+=o,c.age>=c.life){c.active=!1,c.mesh.visible=!1,c.mat.uniforms.uOpacity.value=0;continue}const h=c.age/c.life;c.x+=c.vx*o,c.y=Math.max(.05,c.y+c.vy*o),c.z+=c.vz*o,c.vx*=Math.exp(-4.5*o),c.vz*=Math.exp(-4.5*o),c.rot+=c.spin*o;const u=c.startScale+(c.endScale-c.startScale)*ao(h);c.mesh.position.set(c.x,c.y,c.z),c.mesh.quaternion.copy(e.quaternion),c.mesh.rotateZ(c.rot),c.mesh.scale.setScalar(u),c.mat.uniforms.uOpacity.value=(1-h)*.62,c.mat.uniforms.uDissolve.value=xn(h*.75)}if(this.updateBeastEmbers(n,i,0,24,e),this.updateBeastEmbers(r,a,24,24,e),this.emberInst.instanceMatrix.needsUpdate=!0,this.pillar.active)if(this.pillar.age+=o,this.pillar.age>=this.pillar.life)this.pillar.active=!1,this.pillar.pillarMesh.visible=!1,this.pillar.helixMesh.visible=!1,this.pillar.vortexMesh.visible=!1,this.lightning.mesh.visible=!1;else{const c=this.pillar.age/this.pillar.life,h=c<.16?Xn(c/.16):1-ao((c-.16)/.84),u=.5+.9*Xn(c);this.pillar.pillarMesh.scale.set(u,.8+h*.6,u),this.pillar.pillarMesh.rotation.y+=o*4.5,this.pillar.pillarMat.uniforms.uTime.value=this.elapsed,this.pillar.pillarMat.uniforms.uOpacity.value=h*.62,this.pillar.pillarMat.uniforms.uDissolve.value=xn(.22+c*.65),this.pillar.helixMesh.scale.setScalar(.6+1.15*Xn(c)),this.pillar.helixMesh.rotation.y-=o*6,this.pillar.helixMat.uniforms.uTime.value=this.elapsed,this.pillar.helixMat.uniforms.uOpacity.value=h*.85,this.pillar.helixMat.uniforms.uDissolve.value=xn(c*.75),this.pillar.vortexMesh.scale.setScalar(.45+1.2*Xn(c)),this.pillar.vortexMat.uniforms.uTime.value=this.elapsed,this.pillar.vortexMat.uniforms.uOpacity.value=h*.95,this.pillar.vortexMat.uniforms.uDissolve.value=xn(c*.8),this.lightning.mesh.visible&&(this.lightning.update(this._lStart,this._lEnd,{cameraPos:e.position,seed:Math.floor(this.elapsed*24)+7,jitter:.34,widthStart:.18,widthEnd:.06,archY:.35}),this.lightningMat.uniforms.uTime.value=this.elapsed,this.lightningMat.uniforms.uOpacity.value=h)}if(this.guardDome.active)if(this.guardDome.age+=o,this.guardDome.age>=this.guardDome.life)this.guardDome.active=!1,this.guardDome.mesh.visible=!1,this.guardDome.mat.uniforms.uOpacity.value=0;else{const c=this.guardDome.age/this.guardDome.life;this.guardDome.mat.uniforms.uTime.value=this.elapsed,this.guardDome.mat.uniforms.uOpacity.value=(1-c)*.95}for(const c of this.trails)if(c.trail.mesh.visible){if(!c.active&&(c.fade=Math.max(0,c.fade-o*7.5),c.fade<=.005)){c.trail.mesh.visible=!1,c.mat.uniforms.uOpacity.value=0;continue}c.mat.uniforms.uTime.value=this.elapsed,c.mat.uniforms.uOpacity.value=c.fade*.9}this.lightATimer>0&&(this.lightATimer=Math.max(0,this.lightATimer-o),this.lightATimer<=0?this.vfxLightA.intensity=0:this.vfxLightA.intensity*=Math.exp(-12*o)),this.lightBTimer>0&&(this.lightBTimer=Math.max(0,this.lightBTimer-o),this.lightBTimer<=0?this.vfxLightB.intensity=0:this.vfxLightB.intensity*=Math.exp(-6*o))}updateBeastEmbers(t,e,i,n,a){if(!t||!Number.isFinite(e.x)||!Number.isFinite(e.z)){for(let r=0;r<n;r++)this._dummy.scale.setScalar(0),this._dummy.updateMatrix(),this.emberInst.setMatrixAt(i+r,this._dummy.matrix);return}for(let r=0;r<n;r++){const o=r/n*Math.PI*2,l=(this.elapsed*.85+r*.137)%1,c=o+this.elapsed*(1.8+r%3*.45),h=.42+Math.sin(l*Math.PI)*.34,u=e.y+.12+l*1.75,d=Math.sin(l*Math.PI)*(.65+r%4*.16);this._dummy.position.set(e.x+Math.cos(c)*h,u,e.z+Math.sin(c)*h),this._dummy.quaternion.copy(a.quaternion),this._dummy.scale.setScalar(Math.max(.01,d)),this._dummy.updateMatrix(),this.emberInst.setMatrixAt(i+r,this._dummy.matrix)}}spawnSparks(t,e,i,n,a,r,o,l,c,h){let u=0;for(let d=0;d<Ua&&u<r;d++){const f=this.sparks[d];if(f.active)continue;f.active=!0,f.age=0,f.life=.22+this.rng()*.24,f.ox=t,f.oy=Math.max(.1,e),f.oz=i;const g=(this.rng()-.5)*2.2,v=h*(.55+this.rng()*.85),m=Math.atan2(a,n)+g,b=Math.hypot(n,a)>.1?m:this.rng()*Math.PI*2;f.vx=Math.cos(b)*v,f.vy=(this.rng()*.85+.15)*v*.8,f.vz=Math.sin(b)*v,f.scale=.08+this.rng()*.09,f.r=o,f.g=l,f.b=c,u++}}spawnShockRing(t,e,i,n,a,r,o,l,c,h,u){for(const d of this.rings)if(!d.active){d.active=!0,d.age=0,d.life=u?.28:.48,d.maxScale=r,d.mesh.position.set(t,e,i),u?(this._vel.set(n,.08,a).normalize(),d.mesh.quaternion.setFromUnitVectors(this._up,this._vel)):d.mesh.quaternion.identity(),d.mesh.scale.setScalar(.25),d.mesh.visible=!0,d.mat.uniforms.uColorOuter.value.set(o),d.mat.uniforms.uColorMid.value.set(l),d.mat.uniforms.uColorInner.value.set(c),d.mat.uniforms.uColorHot.value.set(h),d.mat.uniforms.uOpacity.value=1,d.mat.uniforms.uDissolve.value=0;return}}spawnFlash(t,e,i,n,a,r){for(const o of this.flashes)if(!o.active){o.active=!0,o.age=0,o.life=r,o.maxScale=n,o.sprite.position.set(t,e,i),o.sprite.scale.set(n*.4,n*.4,1),o.mat.color.set(a),o.mat.opacity=1,o.sprite.visible=!0;return}}spawnDustBurst(t,e,i,n,a){let r=0;for(const o of this.dustSlots){if(r>=n)break;if(o.active)continue;o.active=!0,o.age=0,o.life=.34+this.rng()*.24;const l=this.rng()*Math.PI*2,c=(.7+this.rng()*1.4)*a;o.x=t+Math.cos(l)*.14,o.y=e+.14,o.z=i+Math.sin(l)*.14,o.vx=Math.cos(l)*c,o.vy=.35+this.rng()*.45,o.vz=Math.sin(l)*c,o.startScale=.28*a,o.endScale=(.72+this.rng()*.35)*a,o.rot=this.rng()*Math.PI*2,o.spin=(this.rng()-.5)*3,o.mesh.visible=!0,r++}}pulseLightA(t,e,i,n,a,r){this.vfxLightA.position.set(t,e+.2,i),this.vfxLightA.color.set(n),this.vfxLightA.intensity=a,this.lightATimer=r}pulseLightB(t,e,i,n,a,r){this.vfxLightB.position.set(t,e+.4,i),this.vfxLightB.color.set(n),this.vfxLightB.intensity=a,this.lightBTimer=r}dispose(){this.atlas.dispose(),this.sparkGeo.dispose(),this.sparkMat.dispose(),this.ringGeo.dispose();for(const t of this.rings)t.mat.dispose();for(const t of this.flashes)t.mat.dispose();this.dustGeo.dispose();for(const t of this.dustSlots)t.mat.dispose();this.emberGeo.dispose(),this.emberMat.dispose(),this.pillar.pillarMesh.geometry.dispose(),this.pillar.pillarMat.dispose(),this.pillar.helixMesh.geometry.dispose(),this.pillar.helixMat.dispose(),this.pillar.vortexMesh.geometry.dispose(),this.pillar.vortexMat.dispose(),this.guardDome.mesh.geometry.dispose(),this.guardDome.mat.dispose(),this.lightning.dispose(),this.lightningMat.dispose();for(const t of this.trails)t.trail.dispose(),t.mat.dispose();this.debugGeo.dispose(),this.debugMatHit.dispose(),this.debugMatHurt.dispose(),this.debugMatGrab.dispose()}}function ir(s){let t=s;for(;t>Math.PI;)t-=Math.PI*2;for(;t<-Math.PI;)t+=Math.PI*2;return t}function N_(s,t,e,i){const n=ir(t-s);return s+n*(1-Math.exp(-5.5*i))}function Ds(s,t,e,i){return s+(t-s)*(1-Math.exp(-e*i))}class U_{constructor(t=16/9){_(this,"camera");_(this,"mode","title");_(this,"elapsed",0);_(this,"smoothOrbitAngle",0);_(this,"smoothDistance",5.4);_(this,"smoothHeight",1.65);_(this,"smoothFov",42);_(this,"smoothLookAt",new R(0,1.05,0));_(this,"smoothPos",new R(0,1.65,5.4));_(this,"trauma",0);_(this,"shakeDir",new R(0,0,0));_(this,"reducedMotion",!1);_(this,"touchControlsActive",!1);_(this,"cinematicTimer",0);_(this,"cinematicDuration",0);_(this,"cinematicKind","beastorize");_(this,"cinematicFocus",new R(0,1.1,0));_(this,"cinematicOpp",new R(0,1.1,0));_(this,"_mid",new R);_(this,"_delta",new R);_(this,"_targetPos",new R);_(this,"_targetLook",new R);_(this,"_shakeOffset",new R);this.camera=new Ne(42,Math.max(.1,t),.1,320),this.camera.position.copy(this.smoothPos),this.camera.lookAt(this.smoothLookAt)}setAspect(t,e){const i=t/Math.max(1,e);Number.isFinite(i)&&i>.05&&(this.camera.aspect=i,this.camera.updateProjectionMatrix())}setMode(t){this.mode=t,t!=="cinematic"&&(this.cinematicTimer=0,this.cinematicDuration=0)}setReducedMotion(t){this.reducedMotion=t}setTouchControlsActive(t){this.touchControlsActive=t}getScreenRightXZ(){const t=this.smoothLookAt.x-this.smoothPos.x,e=this.smoothLookAt.z-this.smoothPos.z,i=Math.hypot(t,e);return i>1e-4?[-e/i,t/i]:[Math.cos(this.smoothOrbitAngle),Math.sin(this.smoothOrbitAngle)]}getP1ScreenRightSign(t,e,i,n){const[a,r]=this.getScreenRightXZ();return(i-t)*a+(n-e)*r>=0?1:-1}getNarrowFactor(){const t=Number.isFinite(this.camera.aspect)&&this.camera.aspect>.1?this.camera.aspect:1.7777777777777777,e=t<1.35?fi.clamp((1.35-t)/(1.35-.42),0,1):0;return{aspect:t,narrowT:e}}computeBattleFraming(t,e){const{aspect:i,narrowT:n}=this.getNarrowFactor();let a=fi.clamp(3.65+t*.68,3.85,8.6),r=fi.clamp(1.48+t*.13+e*.56,1.4,2.55),o=fi.clamp(39+t*1.45,39,49);if(this.touchControlsActive&&n===0&&(a=fi.clamp(a+.75,4.4,9.4),o=Math.min(52,o+2)),n>0){o=Math.min(70,o+n*21);const c=fi.degToRad(o*.5),h=Math.max(.18,i*Math.tan(c)),u=t*.5+1.15,d=fi.clamp(u/h,5.2,16.5),f=Math.min(1,n*1.25+.15);a=Math.max(a,mn(a,d,f)),r=Math.max(r,1.5+Math.max(0,a-6.5)*.14+e*.4)}const l=this.touchControlsActive?.78:1.04;return{dist:a,height:r,fov:o,lookOffsetY:l}}snapToBattle(t,e,i,n,a,r){this.mode="battle",this.cinematicTimer=0,this.cinematicDuration=0,this.trauma=0;const o=Number.isFinite(t)?t:-1.8,l=Number.isFinite(e)?e:0,c=Number.isFinite(i)?i:0,h=Number.isFinite(n)?n:1.8,u=Number.isFinite(a)?a:0,d=Number.isFinite(r)?r:0,f=h-o,g=d-c,v=Math.hypot(f,g),m=v>.001?Math.atan2(g,f):0,p=(l+u)*.5,b=this.computeBattleFraming(v,p);this.smoothOrbitAngle=m,this.smoothDistance=b.dist,this.smoothHeight=b.height,this.smoothFov=b.fov;const y=(o+h)*.5,x=p+b.lookOffsetY,C=(c+d)*.5;this.smoothLookAt.set(y,x,C);const E=Math.cos(this.smoothOrbitAngle+Math.PI*.5),A=Math.sin(this.smoothOrbitAngle+Math.PI*.5);this.smoothPos.set(y+E*this.smoothDistance,Math.max(.55,this.smoothHeight+p*.5),C+A*this.smoothDistance),this.applyCamera()}addTrauma(t,e=0,i=0){if(!Number.isFinite(t)||t<=0)return;const n=this.reducedMotion?.25:1;this.trauma=Math.min(1,this.trauma+t*n);const a=Math.hypot(e,i);a>1e-4?this.shakeDir.set(e/a,.25,i/a).normalize():this.shakeDir.set(0,.4,0)}triggerCinematic(t){this.cinematicKind=t.kind,this.cinematicFocus.copy(t.focusPos),t.opponentPos?this.cinematicOpp.copy(t.opponentPos):this.cinematicOpp.copy(t.focusPos),this.cinematicDuration=Math.max(.25,t.duration),this.cinematicTimer=this.cinematicDuration}update(t,e,i,n,a,r,o){const l=Number.isFinite(t)?Math.min(Math.max(t,1e-4),.1):.016666666666666666;this.elapsed+=l;const{narrowT:c}=this.getNarrowFactor();if(this.mode==="title"){const k=this.elapsed*.22,G=5.9+Math.sin(this.elapsed*.35)*.45+c*1.8;this._targetLook.set(0,1.12,0),this._targetPos.set(Math.sin(k)*G,1.78+Math.sin(this.elapsed*.45)*.2,Math.cos(k)*G),this.smoothPos.lerp(this._targetPos,1-Math.exp(-4.5*l)),this.smoothLookAt.lerp(this._targetLook,1-Math.exp(-6*l)),this.smoothFov=Ds(this.smoothFov,44+c*12,5,l),this.applyCamera();return}if(this.mode==="preview"){const k=Math.sin(this.elapsed*.65)*.42,G=2.85+c*1.15;this._targetLook.set(0,.98,0),this._targetPos.set(Math.sin(k)*G,1.32,Math.cos(k)*G),this.smoothPos.lerp(this._targetPos,1-Math.exp(-7*l)),this.smoothLookAt.lerp(this._targetLook,1-Math.exp(-8*l)),this.smoothFov=Ds(this.smoothFov,38+c*10,7,l),this.applyCamera();return}const h=Number.isFinite(e)?e:-1.8,u=Number.isFinite(i)?i:0,d=Number.isFinite(n)?n:0,f=Number.isFinite(a)?a:1.8,g=Number.isFinite(r)?r:0,v=Number.isFinite(o)?o:0,m=f-h,p=v-d,b=Math.hypot(m,p);if(b>.25){const k=Math.atan2(p,m),G=ir(k+Math.PI),V=Math.abs(ir(k-this.smoothOrbitAngle))<=Math.abs(ir(G-this.smoothOrbitAngle))?k:G;this.smoothOrbitAngle=N_(this.smoothOrbitAngle,V,5.5,l)}const y=(u+g)*.5,x=this.computeBattleFraming(b,y),C=(h+f)*.5,E=y+x.lookOffsetY,A=(d+v)*.5;this._mid.set(C,E,A);let L=x.dist,w=x.height,M=x.fov;this._targetLook.copy(this._mid);let D=8.5,B=11;if(this.cinematicTimer>0){this.cinematicTimer=Math.max(0,this.cinematicTimer-l);const k=1-this.cinematicTimer/Math.max(.01,this.cinematicDuration),G=k<.22?k/.22:k>.72?(1-k)/.28:1,V=fi.clamp(G,0,1);if(this.cinematicKind==="beastorize"||this.cinematicKind==="beast_drive"){const X=(this.cinematicKind==="beast_drive"?.55:.38)*V,j=(this.cinematicKind==="beast_drive"?2.55:2.95)+c*1.35,W=(this.cinematicKind==="beast_drive"?34:36)+c*10;L=mn(L,j,V),w=mn(w,this.cinematicFocus.y+.18,V),M=mn(M,W,V),this._targetLook.lerp(this._delta.set(this.cinematicFocus.x,this.cinematicFocus.y+(this.touchControlsActive?.92:1.08),this.cinematicFocus.z),V*.85);const at=this.smoothOrbitAngle+Math.PI*.5+X;this._targetPos.set(this._targetLook.x+Math.cos(at)*L,Math.max(.55,w),this._targetLook.z+Math.sin(at)*L),D=12,B=14}else{const X=this.smoothOrbitAngle+Math.PI*.5+.48*V;L=mn(L,3.15,V),w=mn(w,1.05,V),M=mn(M,35,V),this._targetLook.lerp(this._delta.set(this.cinematicFocus.x,Math.max(.55,this.cinematicFocus.y+.85),this.cinematicFocus.z),V*.78),this._targetPos.set(this._targetLook.x+Math.cos(X)*L,Math.max(.5,w),this._targetLook.z+Math.sin(X)*L),D=7.5,B=9}}else{const k=this.smoothOrbitAngle+Math.PI*.5;this._targetPos.set(this._mid.x+Math.cos(k)*L,Math.max(.55,w),this._mid.z+Math.sin(k)*L)}if(this.smoothDistance=Ds(this.smoothDistance,L,D,l),this.smoothHeight=Ds(this.smoothHeight,w,D,l),this.smoothFov=Ds(this.smoothFov,M,D,l),this.smoothPos.lerp(this._targetPos,1-Math.exp(-D*l)),this.smoothLookAt.lerp(this._targetLook,1-Math.exp(-B*l)),this.trauma>.001){const k=this.trauma*this.trauma,G=this.elapsed*52,V=Math.sin(G*1.13)*.65+Math.cos(G*2.31)*.35,X=Math.cos(G*1.71)*.6+Math.sin(G*2.89)*.4,j=Math.sin(G*1.47+1.1)*.5,W=(this.reducedMotion?.06:.22)*k;this._shakeOffset.set(V*W+this.shakeDir.x*W*.65,X*W*.85,j*W+this.shakeDir.z*W*.65),this.trauma=Math.max(0,this.trauma-l*2.6)}else this._shakeOffset.set(0,0,0),this.trauma=0;this.applyCamera()}applyCamera(){const t=this.smoothPos.x+this._shakeOffset.x,e=Math.max(.45,this.smoothPos.y+this._shakeOffset.y),i=this.smoothPos.z+this._shakeOffset.z;Number.isFinite(t)&&Number.isFinite(e)&&Number.isFinite(i)&&this.camera.position.set(t,e,i),Number.isFinite(this.smoothLookAt.x)&&Number.isFinite(this.smoothLookAt.y)&&Number.isFinite(this.smoothLookAt.z)&&this.camera.lookAt(this.smoothLookAt),Math.abs(this.camera.fov-this.smoothFov)>.05&&Number.isFinite(this.smoothFov)&&(this.camera.fov=this.smoothFov,this.camera.updateProjectionMatrix())}}function mn(s,t,e){return s+(t-s)*e}function vh(s,t){if(t===Pd)return console.warn("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Geometry already defined as triangles."),s;if(t===sl||t===ou){let e=s.getIndex();if(e===null){const r=[],o=s.getAttribute("position");if(o!==void 0){for(let l=0;l<o.count;l++)r.push(l);s.setIndex(r),e=s.getIndex()}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Undefined position attribute. Processing not possible."),s}const i=e.count-2,n=[];if(t===sl)for(let r=1;r<=i;r++)n.push(e.getX(0)),n.push(e.getX(r)),n.push(e.getX(r+1));else for(let r=0;r<i;r++)r%2===0?(n.push(e.getX(r)),n.push(e.getX(r+1)),n.push(e.getX(r+2))):(n.push(e.getX(r+2)),n.push(e.getX(r+1)),n.push(e.getX(r)));n.length/3!==i&&console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unable to generate correct amount of triangles.");const a=s.clone();return a.setIndex(n),a.clearGroups(),a}else return console.error("THREE.BufferGeometryUtils.toTrianglesDrawMode(): Unknown draw mode:",t),s}class Gl extends vs{constructor(t){super(t),this.dracoLoader=null,this.ktx2Loader=null,this.meshoptDecoder=null,this.pluginCallbacks=[],this.register(function(e){return new G_(e)}),this.register(function(e){return new V_(e)}),this.register(function(e){return new J_(e)}),this.register(function(e){return new Q_(e)}),this.register(function(e){return new tb(e)}),this.register(function(e){return new X_(e)}),this.register(function(e){return new $_(e)}),this.register(function(e){return new q_(e)}),this.register(function(e){return new Y_(e)}),this.register(function(e){return new z_(e)}),this.register(function(e){return new j_(e)}),this.register(function(e){return new W_(e)}),this.register(function(e){return new Z_(e)}),this.register(function(e){return new K_(e)}),this.register(function(e){return new O_(e)}),this.register(function(e){return new eb(e)}),this.register(function(e){return new ib(e)})}load(t,e,i,n){const a=this;let r;if(this.resourcePath!=="")r=this.resourcePath;else if(this.path!==""){const c=Gs.extractUrlBase(t);r=Gs.resolveURL(c,this.path)}else r=Gs.extractUrlBase(t);this.manager.itemStart(t);const o=function(c){n?n(c):console.error(c),a.manager.itemError(t),a.manager.itemEnd(t)},l=new Ru(this.manager);l.setPath(this.path),l.setResponseType("arraybuffer"),l.setRequestHeader(this.requestHeader),l.setWithCredentials(this.withCredentials),l.load(t,function(c){try{a.parse(c,r,function(h){e(h),a.manager.itemEnd(t)},o)}catch(h){o(h)}},i,o)}setDRACOLoader(t){return this.dracoLoader=t,this}setKTX2Loader(t){return this.ktx2Loader=t,this}setMeshoptDecoder(t){return this.meshoptDecoder=t,this}register(t){return this.pluginCallbacks.indexOf(t)===-1&&this.pluginCallbacks.push(t),this}unregister(t){return this.pluginCallbacks.indexOf(t)!==-1&&this.pluginCallbacks.splice(this.pluginCallbacks.indexOf(t),1),this}parse(t,e,i,n){let a;const r={},o={},l=new TextDecoder;if(typeof t=="string")a=JSON.parse(t);else if(t instanceof ArrayBuffer)if(l.decode(new Uint8Array(t,0,4))===Gu){try{r[Ot.KHR_BINARY_GLTF]=new nb(t)}catch(u){n&&n(u);return}a=JSON.parse(r[Ot.KHR_BINARY_GLTF].content)}else a=JSON.parse(l.decode(t));else a=t;if(a.asset===void 0||a.asset.version[0]<2){n&&n(new Error("THREE.GLTFLoader: Unsupported asset. glTF versions >=2.0 are supported."));return}const c=new gb(a,{path:e||this.resourcePath||"",crossOrigin:this.crossOrigin,requestHeader:this.requestHeader,manager:this.manager,ktx2Loader:this.ktx2Loader,meshoptDecoder:this.meshoptDecoder});c.fileLoader.setRequestHeader(this.requestHeader);for(let h=0;h<this.pluginCallbacks.length;h++){const u=this.pluginCallbacks[h](c);u.name||console.error("THREE.GLTFLoader: Invalid plugin found: missing name"),o[u.name]=u,r[u.name]=!0}if(a.extensionsUsed)for(let h=0;h<a.extensionsUsed.length;++h){const u=a.extensionsUsed[h],d=a.extensionsRequired||[];switch(u){case Ot.KHR_MATERIALS_UNLIT:r[u]=new H_;break;case Ot.KHR_DRACO_MESH_COMPRESSION:r[u]=new sb(a,this.dracoLoader);break;case Ot.KHR_TEXTURE_TRANSFORM:r[u]=new ab;break;case Ot.KHR_MESH_QUANTIZATION:r[u]=new rb;break;default:d.indexOf(u)>=0&&o[u]===void 0&&console.warn('THREE.GLTFLoader: Unknown extension "'+u+'".')}}c.setExtensions(r),c.setPlugins(o),c.parse(i,n)}parseAsync(t,e){const i=this;return new Promise(function(n,a){i.parse(t,e,n,a)})}}function B_(){let s={};return{get:function(t){return s[t]},add:function(t,e){s[t]=e},remove:function(t){delete s[t]},removeAll:function(){s={}}}}const Ot={KHR_BINARY_GLTF:"KHR_binary_glTF",KHR_DRACO_MESH_COMPRESSION:"KHR_draco_mesh_compression",KHR_LIGHTS_PUNCTUAL:"KHR_lights_punctual",KHR_MATERIALS_CLEARCOAT:"KHR_materials_clearcoat",KHR_MATERIALS_DISPERSION:"KHR_materials_dispersion",KHR_MATERIALS_IOR:"KHR_materials_ior",KHR_MATERIALS_SHEEN:"KHR_materials_sheen",KHR_MATERIALS_SPECULAR:"KHR_materials_specular",KHR_MATERIALS_TRANSMISSION:"KHR_materials_transmission",KHR_MATERIALS_IRIDESCENCE:"KHR_materials_iridescence",KHR_MATERIALS_ANISOTROPY:"KHR_materials_anisotropy",KHR_MATERIALS_UNLIT:"KHR_materials_unlit",KHR_MATERIALS_VOLUME:"KHR_materials_volume",KHR_TEXTURE_BASISU:"KHR_texture_basisu",KHR_TEXTURE_TRANSFORM:"KHR_texture_transform",KHR_MESH_QUANTIZATION:"KHR_mesh_quantization",KHR_MATERIALS_EMISSIVE_STRENGTH:"KHR_materials_emissive_strength",EXT_MATERIALS_BUMP:"EXT_materials_bump",EXT_TEXTURE_WEBP:"EXT_texture_webp",EXT_TEXTURE_AVIF:"EXT_texture_avif",EXT_MESHOPT_COMPRESSION:"EXT_meshopt_compression",EXT_MESH_GPU_INSTANCING:"EXT_mesh_gpu_instancing"};class O_{constructor(t){this.parser=t,this.name=Ot.KHR_LIGHTS_PUNCTUAL,this.cache={refs:{},uses:{}}}_markDefs(){const t=this.parser,e=this.parser.json.nodes||[];for(let i=0,n=e.length;i<n;i++){const a=e[i];a.extensions&&a.extensions[this.name]&&a.extensions[this.name].light!==void 0&&t._addNodeRef(this.cache,a.extensions[this.name].light)}}_loadLight(t){const e=this.parser,i="light:"+t;let n=e.cache.get(i);if(n)return n;const a=e.json,l=((a.extensions&&a.extensions[this.name]||{}).lights||[])[t];let c;const h=new et(16777215);l.color!==void 0&&h.setRGB(l.color[0],l.color[1],l.color[2],We);const u=l.range!==void 0?l.range:0;switch(l.type){case"directional":c=new yn(h),c.target.position.set(0,0,-1),c.add(c.target);break;case"point":c=new ll(h),c.distance=u;break;case"spot":c=new np(h),c.distance=u,l.spot=l.spot||{},l.spot.innerConeAngle=l.spot.innerConeAngle!==void 0?l.spot.innerConeAngle:0,l.spot.outerConeAngle=l.spot.outerConeAngle!==void 0?l.spot.outerConeAngle:Math.PI/4,c.angle=l.spot.outerConeAngle,c.penumbra=1-l.spot.innerConeAngle/l.spot.outerConeAngle,c.target.position.set(0,0,-1),c.add(c.target);break;default:throw new Error("THREE.GLTFLoader: Unexpected light type: "+l.type)}return c.position.set(0,0,0),ki(c,l),l.intensity!==void 0&&(c.intensity=l.intensity),c.name=e.createUniqueName(l.name||"light_"+t),n=Promise.resolve(c),e.cache.add(i,n),n}getDependency(t,e){if(t==="light")return this._loadLight(e)}createNodeAttachment(t){const e=this,i=this.parser,a=i.json.nodes[t],o=(a.extensions&&a.extensions[this.name]||{}).light;return o===void 0?null:this._loadLight(o).then(function(l){return i._getNodeRef(e.cache,o,l)})}}class H_{constructor(){this.name=Ot.KHR_MATERIALS_UNLIT}getMaterialType(){return Ue}extendParams(t,e,i){const n=[];t.color=new et(1,1,1),t.opacity=1;const a=e.pbrMetallicRoughness;if(a){if(Array.isArray(a.baseColorFactor)){const r=a.baseColorFactor;t.color.setRGB(r[0],r[1],r[2],We),t.opacity=r[3]}a.baseColorTexture!==void 0&&n.push(i.assignTexture(t,"map",a.baseColorTexture,Me))}return Promise.all(n)}}class z_{constructor(t){this.parser=t,this.name=Ot.KHR_MATERIALS_EMISSIVE_STRENGTH}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const a=n.extensions[this.name].emissiveStrength;return a!==void 0&&(e.emissiveIntensity=a),Promise.resolve()}}class G_{constructor(t){this.parser=t,this.name=Ot.KHR_MATERIALS_CLEARCOAT}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const a=[],r=n.extensions[this.name];if(r.clearcoatFactor!==void 0&&(e.clearcoat=r.clearcoatFactor),r.clearcoatTexture!==void 0&&a.push(i.assignTexture(e,"clearcoatMap",r.clearcoatTexture)),r.clearcoatRoughnessFactor!==void 0&&(e.clearcoatRoughness=r.clearcoatRoughnessFactor),r.clearcoatRoughnessTexture!==void 0&&a.push(i.assignTexture(e,"clearcoatRoughnessMap",r.clearcoatRoughnessTexture)),r.clearcoatNormalTexture!==void 0&&(a.push(i.assignTexture(e,"clearcoatNormalMap",r.clearcoatNormalTexture)),r.clearcoatNormalTexture.scale!==void 0)){const o=r.clearcoatNormalTexture.scale;e.clearcoatNormalScale=new nt(o,o)}return Promise.all(a)}}class V_{constructor(t){this.parser=t,this.name=Ot.KHR_MATERIALS_DISPERSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const a=n.extensions[this.name];return e.dispersion=a.dispersion!==void 0?a.dispersion:0,Promise.resolve()}}class W_{constructor(t){this.parser=t,this.name=Ot.KHR_MATERIALS_IRIDESCENCE}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const a=[],r=n.extensions[this.name];return r.iridescenceFactor!==void 0&&(e.iridescence=r.iridescenceFactor),r.iridescenceTexture!==void 0&&a.push(i.assignTexture(e,"iridescenceMap",r.iridescenceTexture)),r.iridescenceIor!==void 0&&(e.iridescenceIOR=r.iridescenceIor),e.iridescenceThicknessRange===void 0&&(e.iridescenceThicknessRange=[100,400]),r.iridescenceThicknessMinimum!==void 0&&(e.iridescenceThicknessRange[0]=r.iridescenceThicknessMinimum),r.iridescenceThicknessMaximum!==void 0&&(e.iridescenceThicknessRange[1]=r.iridescenceThicknessMaximum),r.iridescenceThicknessTexture!==void 0&&a.push(i.assignTexture(e,"iridescenceThicknessMap",r.iridescenceThicknessTexture)),Promise.all(a)}}class X_{constructor(t){this.parser=t,this.name=Ot.KHR_MATERIALS_SHEEN}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const a=[];e.sheenColor=new et(0,0,0),e.sheenRoughness=0,e.sheen=1;const r=n.extensions[this.name];if(r.sheenColorFactor!==void 0){const o=r.sheenColorFactor;e.sheenColor.setRGB(o[0],o[1],o[2],We)}return r.sheenRoughnessFactor!==void 0&&(e.sheenRoughness=r.sheenRoughnessFactor),r.sheenColorTexture!==void 0&&a.push(i.assignTexture(e,"sheenColorMap",r.sheenColorTexture,Me)),r.sheenRoughnessTexture!==void 0&&a.push(i.assignTexture(e,"sheenRoughnessMap",r.sheenRoughnessTexture)),Promise.all(a)}}class $_{constructor(t){this.parser=t,this.name=Ot.KHR_MATERIALS_TRANSMISSION}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const a=[],r=n.extensions[this.name];return r.transmissionFactor!==void 0&&(e.transmission=r.transmissionFactor),r.transmissionTexture!==void 0&&a.push(i.assignTexture(e,"transmissionMap",r.transmissionTexture)),Promise.all(a)}}class q_{constructor(t){this.parser=t,this.name=Ot.KHR_MATERIALS_VOLUME}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const a=[],r=n.extensions[this.name];e.thickness=r.thicknessFactor!==void 0?r.thicknessFactor:0,r.thicknessTexture!==void 0&&a.push(i.assignTexture(e,"thicknessMap",r.thicknessTexture)),e.attenuationDistance=r.attenuationDistance||1/0;const o=r.attenuationColor||[1,1,1];return e.attenuationColor=new et().setRGB(o[0],o[1],o[2],We),Promise.all(a)}}class Y_{constructor(t){this.parser=t,this.name=Ot.KHR_MATERIALS_IOR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(t,e){const n=this.parser.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const a=n.extensions[this.name];return e.ior=a.ior!==void 0?a.ior:1.5,Promise.resolve()}}class j_{constructor(t){this.parser=t,this.name=Ot.KHR_MATERIALS_SPECULAR}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const a=[],r=n.extensions[this.name];e.specularIntensity=r.specularFactor!==void 0?r.specularFactor:1,r.specularTexture!==void 0&&a.push(i.assignTexture(e,"specularIntensityMap",r.specularTexture));const o=r.specularColorFactor||[1,1,1];return e.specularColor=new et().setRGB(o[0],o[1],o[2],We),r.specularColorTexture!==void 0&&a.push(i.assignTexture(e,"specularColorMap",r.specularColorTexture,Me)),Promise.all(a)}}class K_{constructor(t){this.parser=t,this.name=Ot.EXT_MATERIALS_BUMP}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const a=[],r=n.extensions[this.name];return e.bumpScale=r.bumpFactor!==void 0?r.bumpFactor:1,r.bumpTexture!==void 0&&a.push(i.assignTexture(e,"bumpMap",r.bumpTexture)),Promise.all(a)}}class Z_{constructor(t){this.parser=t,this.name=Ot.KHR_MATERIALS_ANISOTROPY}getMaterialType(t){const i=this.parser.json.materials[t];return!i.extensions||!i.extensions[this.name]?null:Ti}extendMaterialParams(t,e){const i=this.parser,n=i.json.materials[t];if(!n.extensions||!n.extensions[this.name])return Promise.resolve();const a=[],r=n.extensions[this.name];return r.anisotropyStrength!==void 0&&(e.anisotropy=r.anisotropyStrength),r.anisotropyRotation!==void 0&&(e.anisotropyRotation=r.anisotropyRotation),r.anisotropyTexture!==void 0&&a.push(i.assignTexture(e,"anisotropyMap",r.anisotropyTexture)),Promise.all(a)}}class J_{constructor(t){this.parser=t,this.name=Ot.KHR_TEXTURE_BASISU}loadTexture(t){const e=this.parser,i=e.json,n=i.textures[t];if(!n.extensions||!n.extensions[this.name])return null;const a=n.extensions[this.name],r=e.options.ktx2Loader;if(!r){if(i.extensionsRequired&&i.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setKTX2Loader must be called before loading KTX2 textures");return null}return e.loadTextureImage(t,a.source,r)}}class Q_{constructor(t){this.parser=t,this.name=Ot.EXT_TEXTURE_WEBP,this.isSupported=null}loadTexture(t){const e=this.name,i=this.parser,n=i.json,a=n.textures[t];if(!a.extensions||!a.extensions[e])return null;const r=a.extensions[e],o=n.images[r.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(t,r.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: WebP required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/webp;base64,UklGRiIAAABXRUJQVlA4IBYAAAAwAQCdASoBAAEADsD+JaQAA3AAAAAA",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class tb{constructor(t){this.parser=t,this.name=Ot.EXT_TEXTURE_AVIF,this.isSupported=null}loadTexture(t){const e=this.name,i=this.parser,n=i.json,a=n.textures[t];if(!a.extensions||!a.extensions[e])return null;const r=a.extensions[e],o=n.images[r.source];let l=i.textureLoader;if(o.uri){const c=i.options.manager.getHandler(o.uri);c!==null&&(l=c)}return this.detectSupport().then(function(c){if(c)return i.loadTextureImage(t,r.source,l);if(n.extensionsRequired&&n.extensionsRequired.indexOf(e)>=0)throw new Error("THREE.GLTFLoader: AVIF required by asset but unsupported.");return i.loadTexture(t)})}detectSupport(){return this.isSupported||(this.isSupported=new Promise(function(t){const e=new Image;e.src="data:image/avif;base64,AAAAIGZ0eXBhdmlmAAAAAGF2aWZtaWYxbWlhZk1BMUIAAADybWV0YQAAAAAAAAAoaGRscgAAAAAAAAAAcGljdAAAAAAAAAAAAAAAAGxpYmF2aWYAAAAADnBpdG0AAAAAAAEAAAAeaWxvYwAAAABEAAABAAEAAAABAAABGgAAABcAAAAoaWluZgAAAAAAAQAAABppbmZlAgAAAAABAABhdjAxQ29sb3IAAAAAamlwcnAAAABLaXBjbwAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAMAAAAABNjb2xybmNseAACAAIABoAAAAAXaXBtYQAAAAAAAAABAAEEAQKDBAAAAB9tZGF0EgAKCBgABogQEDQgMgkQAAAAB8dSLfI=",e.onload=e.onerror=function(){t(e.height===1)}})),this.isSupported}}class eb{constructor(t){this.name=Ot.EXT_MESHOPT_COMPRESSION,this.parser=t}loadBufferView(t){const e=this.parser.json,i=e.bufferViews[t];if(i.extensions&&i.extensions[this.name]){const n=i.extensions[this.name],a=this.parser.getDependency("buffer",n.buffer),r=this.parser.options.meshoptDecoder;if(!r||!r.supported){if(e.extensionsRequired&&e.extensionsRequired.indexOf(this.name)>=0)throw new Error("THREE.GLTFLoader: setMeshoptDecoder must be called before loading compressed files");return null}return a.then(function(o){const l=n.byteOffset||0,c=n.byteLength||0,h=n.count,u=n.byteStride,d=new Uint8Array(o,l,c);return r.decodeGltfBufferAsync?r.decodeGltfBufferAsync(h,u,d,n.mode,n.filter).then(function(f){return f.buffer}):r.ready.then(function(){const f=new ArrayBuffer(h*u);return r.decodeGltfBuffer(new Uint8Array(f),h,u,d,n.mode,n.filter),f})})}else return null}}class ib{constructor(t){this.name=Ot.EXT_MESH_GPU_INSTANCING,this.parser=t}createNodeMesh(t){const e=this.parser.json,i=e.nodes[t];if(!i.extensions||!i.extensions[this.name]||i.mesh===void 0)return null;const n=e.meshes[i.mesh];for(const c of n.primitives)if(c.mode!==ni.TRIANGLES&&c.mode!==ni.TRIANGLE_STRIP&&c.mode!==ni.TRIANGLE_FAN&&c.mode!==void 0)return null;const r=i.extensions[this.name].attributes,o=[],l={};for(const c in r)o.push(this.parser.getDependency("accessor",r[c]).then(h=>(l[c]=h,l[c])));return o.length<1?null:(o.push(this.parser.createNodeMesh(t)),Promise.all(o).then(c=>{const h=c.pop(),u=h.isGroup?h.children:[h],d=c[0].count,f=[];for(const g of u){const v=new Lt,m=new R,p=new De,b=new R(1,1,1),y=new hr(g.geometry,g.material,d);for(let x=0;x<d;x++)l.TRANSLATION&&m.fromBufferAttribute(l.TRANSLATION,x),l.ROTATION&&p.fromBufferAttribute(l.ROTATION,x),l.SCALE&&b.fromBufferAttribute(l.SCALE,x),y.setMatrixAt(x,v.compose(m,p,b));for(const x in l)if(x==="_COLOR_0"){const C=l[x];y.instanceColor=new rl(C.array,C.itemSize,C.normalized)}else x!=="TRANSLATION"&&x!=="ROTATION"&&x!=="SCALE"&&g.geometry.setAttribute(x,l[x]);oe.prototype.copy.call(y,g),this.parser.assignFinalMaterial(y),f.push(y)}return h.isGroup?(h.clear(),h.add(...f),h):f[0]}))}}const Gu="glTF",Is=12,_h={JSON:1313821514,BIN:5130562};class nb{constructor(t){this.name=Ot.KHR_BINARY_GLTF,this.content=null,this.body=null;const e=new DataView(t,0,Is),i=new TextDecoder;if(this.header={magic:i.decode(new Uint8Array(t.slice(0,4))),version:e.getUint32(4,!0),length:e.getUint32(8,!0)},this.header.magic!==Gu)throw new Error("THREE.GLTFLoader: Unsupported glTF-Binary header.");if(this.header.version<2)throw new Error("THREE.GLTFLoader: Legacy binary file detected.");const n=this.header.length-Is,a=new DataView(t,Is);let r=0;for(;r<n;){const o=a.getUint32(r,!0);r+=4;const l=a.getUint32(r,!0);if(r+=4,l===_h.JSON){const c=new Uint8Array(t,Is+r,o);this.content=i.decode(c)}else if(l===_h.BIN){const c=Is+r;this.body=t.slice(c,c+o)}r+=o}if(this.content===null)throw new Error("THREE.GLTFLoader: JSON content not found.")}}class sb{constructor(t,e){if(!e)throw new Error("THREE.GLTFLoader: No DRACOLoader instance provided.");this.name=Ot.KHR_DRACO_MESH_COMPRESSION,this.json=t,this.dracoLoader=e,this.dracoLoader.preload()}decodePrimitive(t,e){const i=this.json,n=this.dracoLoader,a=t.extensions[this.name].bufferView,r=t.extensions[this.name].attributes,o={},l={},c={};for(const h in r){const u=hl[h]||h.toLowerCase();o[u]=r[h]}for(const h in t.attributes){const u=hl[h]||h.toLowerCase();if(r[h]!==void 0){const d=i.accessors[t.attributes[h]],f=rs[d.componentType];c[u]=f.name,l[u]=d.normalized===!0}}return e.getDependency("bufferView",a).then(function(h){return new Promise(function(u,d){n.decodeDracoFile(h,function(f){for(const g in f.attributes){const v=f.attributes[g],m=l[g];m!==void 0&&(v.normalized=m)}u(f)},o,c,We,d)})})}}class ab{constructor(){this.name=Ot.KHR_TEXTURE_TRANSFORM}extendTexture(t,e){return(e.texCoord===void 0||e.texCoord===t.channel)&&e.offset===void 0&&e.rotation===void 0&&e.scale===void 0||(t=t.clone(),e.texCoord!==void 0&&(t.channel=e.texCoord),e.offset!==void 0&&t.offset.fromArray(e.offset),e.rotation!==void 0&&(t.rotation=e.rotation),e.scale!==void 0&&t.repeat.fromArray(e.scale),t.needsUpdate=!0),t}}class rb{constructor(){this.name=Ot.KHR_MESH_QUANTIZATION}}class Vu extends ea{constructor(t,e,i,n){super(t,e,i,n)}copySampleValue_(t){const e=this.resultBuffer,i=this.sampleValues,n=this.valueSize,a=t*n*3+n;for(let r=0;r!==n;r++)e[r]=i[a+r];return e}interpolate_(t,e,i,n){const a=this.resultBuffer,r=this.sampleValues,o=this.valueSize,l=o*2,c=o*3,h=n-e,u=(i-e)/h,d=u*u,f=d*u,g=t*c,v=g-c,m=-2*f+3*d,p=f-d,b=1-m,y=p-d+u;for(let x=0;x!==o;x++){const C=r[v+x+o],E=r[v+x+l]*h,A=r[g+x+o],L=r[g+x]*h;a[x]=b*C+y*E+m*A+p*L}return a}}const ob=new De;class lb extends Vu{interpolate_(t,e,i,n){const a=super.interpolate_(t,e,i,n);return ob.fromArray(a).normalize().toArray(a),a}}const ni={POINTS:0,LINES:1,LINE_LOOP:2,LINE_STRIP:3,TRIANGLES:4,TRIANGLE_STRIP:5,TRIANGLE_FAN:6},rs={5120:Int8Array,5121:Uint8Array,5122:Int16Array,5123:Uint16Array,5125:Uint32Array,5126:Float32Array},bh={9728:Le,9729:ze,9984:Zh,9985:qa,9986:Ns,9987:mi},xh={33071:ai,33648:ar,10497:sn},ho={SCALAR:1,VEC2:2,VEC3:3,VEC4:4,MAT2:4,MAT3:9,MAT4:16},hl={POSITION:"position",NORMAL:"normal",TANGENT:"tangent",TEXCOORD_0:"uv",TEXCOORD_1:"uv1",TEXCOORD_2:"uv2",TEXCOORD_3:"uv3",COLOR_0:"color",WEIGHTS_0:"skinWeight",JOINTS_0:"skinIndex"},ji={scale:"scale",translation:"position",rotation:"quaternion",weights:"morphTargetInfluences"},cb={CUBICSPLINE:void 0,LINEAR:qs,STEP:$s},uo={OPAQUE:"OPAQUE",MASK:"MASK",BLEND:"BLEND"};function hb(s){return s.DefaultMaterial===void 0&&(s.DefaultMaterial=new Nl({color:16777215,emissive:0,metalness:1,roughness:1,transparent:!1,depthTest:!0,side:Hi})),s.DefaultMaterial}function gn(s,t,e){for(const i in e.extensions)s[i]===void 0&&(t.userData.gltfExtensions=t.userData.gltfExtensions||{},t.userData.gltfExtensions[i]=e.extensions[i])}function ki(s,t){t.extras!==void 0&&(typeof t.extras=="object"?Object.assign(s.userData,t.extras):console.warn("THREE.GLTFLoader: Ignoring primitive type .extras, "+t.extras))}function ub(s,t,e){let i=!1,n=!1,a=!1;for(let c=0,h=t.length;c<h;c++){const u=t[c];if(u.POSITION!==void 0&&(i=!0),u.NORMAL!==void 0&&(n=!0),u.COLOR_0!==void 0&&(a=!0),i&&n&&a)break}if(!i&&!n&&!a)return Promise.resolve(s);const r=[],o=[],l=[];for(let c=0,h=t.length;c<h;c++){const u=t[c];if(i){const d=u.POSITION!==void 0?e.getDependency("accessor",u.POSITION):s.attributes.position;r.push(d)}if(n){const d=u.NORMAL!==void 0?e.getDependency("accessor",u.NORMAL):s.attributes.normal;o.push(d)}if(a){const d=u.COLOR_0!==void 0?e.getDependency("accessor",u.COLOR_0):s.attributes.color;l.push(d)}}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l)]).then(function(c){const h=c[0],u=c[1],d=c[2];return i&&(s.morphAttributes.position=h),n&&(s.morphAttributes.normal=u),a&&(s.morphAttributes.color=d),s.morphTargetsRelative=!0,s})}function db(s,t){if(s.updateMorphTargets(),t.weights!==void 0)for(let e=0,i=t.weights.length;e<i;e++)s.morphTargetInfluences[e]=t.weights[e];if(t.extras&&Array.isArray(t.extras.targetNames)){const e=t.extras.targetNames;if(s.morphTargetInfluences.length===e.length){s.morphTargetDictionary={};for(let i=0,n=e.length;i<n;i++)s.morphTargetDictionary[e[i]]=i}else console.warn("THREE.GLTFLoader: Invalid extras.targetNames length. Ignoring names.")}}function fb(s){let t;const e=s.extensions&&s.extensions[Ot.KHR_DRACO_MESH_COMPRESSION];if(e?t="draco:"+e.bufferView+":"+e.indices+":"+fo(e.attributes):t=s.indices+":"+fo(s.attributes)+":"+s.mode,s.targets!==void 0)for(let i=0,n=s.targets.length;i<n;i++)t+=":"+fo(s.targets[i]);return t}function fo(s){let t="";const e=Object.keys(s).sort();for(let i=0,n=e.length;i<n;i++)t+=e[i]+":"+s[e[i]]+";";return t}function ul(s){switch(s){case Int8Array:return 1/127;case Uint8Array:return 1/255;case Int16Array:return 1/32767;case Uint16Array:return 1/65535;default:throw new Error("THREE.GLTFLoader: Unsupported normalized accessor component type.")}}function pb(s){return s.search(/\.jpe?g($|\?)/i)>0||s.search(/^data\:image\/jpeg/)===0?"image/jpeg":s.search(/\.webp($|\?)/i)>0||s.search(/^data\:image\/webp/)===0?"image/webp":s.search(/\.ktx2($|\?)/i)>0||s.search(/^data\:image\/ktx2/)===0?"image/ktx2":"image/png"}const mb=new Lt;class gb{constructor(t={},e={}){this.json=t,this.extensions={},this.plugins={},this.options=e,this.cache=new B_,this.associations=new Map,this.primitiveCache={},this.nodeCache={},this.meshCache={refs:{},uses:{}},this.cameraCache={refs:{},uses:{}},this.lightCache={refs:{},uses:{}},this.sourceCache={},this.textureCache={},this.nodeNamesUsed={};let i=!1,n=-1,a=!1,r=-1;if(typeof navigator<"u"){const o=navigator.userAgent;i=/^((?!chrome|android).)*safari/i.test(o)===!0;const l=o.match(/Version\/(\d+)/);n=i&&l?parseInt(l[1],10):-1,a=o.indexOf("Firefox")>-1,r=a?o.match(/Firefox\/([0-9]+)\./)[1]:-1}typeof createImageBitmap>"u"||i&&n<17||a&&r<98?this.textureLoader=new ep(this.options.manager):this.textureLoader=new rp(this.options.manager),this.textureLoader.setCrossOrigin(this.options.crossOrigin),this.textureLoader.setRequestHeader(this.options.requestHeader),this.fileLoader=new Ru(this.options.manager),this.fileLoader.setResponseType("arraybuffer"),this.options.crossOrigin==="use-credentials"&&this.fileLoader.setWithCredentials(!0)}setExtensions(t){this.extensions=t}setPlugins(t){this.plugins=t}parse(t,e){const i=this,n=this.json,a=this.extensions;this.cache.removeAll(),this.nodeCache={},this._invokeAll(function(r){return r._markDefs&&r._markDefs()}),Promise.all(this._invokeAll(function(r){return r.beforeRoot&&r.beforeRoot()})).then(function(){return Promise.all([i.getDependencies("scene"),i.getDependencies("animation"),i.getDependencies("camera")])}).then(function(r){const o={scene:r[0][n.scene||0],scenes:r[0],animations:r[1],cameras:r[2],asset:n.asset,parser:i,userData:{}};return gn(a,o,n),ki(o,n),Promise.all(i._invokeAll(function(l){return l.afterRoot&&l.afterRoot(o)})).then(function(){for(const l of o.scenes)l.updateMatrixWorld();t(o)})}).catch(e)}_markDefs(){const t=this.json.nodes||[],e=this.json.skins||[],i=this.json.meshes||[];for(let n=0,a=e.length;n<a;n++){const r=e[n].joints;for(let o=0,l=r.length;o<l;o++)t[r[o]].isBone=!0}for(let n=0,a=t.length;n<a;n++){const r=t[n];r.mesh!==void 0&&(this._addNodeRef(this.meshCache,r.mesh),r.skin!==void 0&&(i[r.mesh].isSkinnedMesh=!0)),r.camera!==void 0&&this._addNodeRef(this.cameraCache,r.camera)}}_addNodeRef(t,e){e!==void 0&&(t.refs[e]===void 0&&(t.refs[e]=t.uses[e]=0),t.refs[e]++)}_getNodeRef(t,e,i){if(t.refs[e]<=1)return i;const n=i.clone(),a=(r,o)=>{const l=this.associations.get(r);l!=null&&this.associations.set(o,l);for(const[c,h]of r.children.entries())a(h,o.children[c])};return a(i,n),n.name+="_instance_"+t.uses[e]++,n}_invokeOne(t){const e=Object.values(this.plugins);e.push(this);for(let i=0;i<e.length;i++){const n=t(e[i]);if(n)return n}return null}_invokeAll(t){const e=Object.values(this.plugins);e.unshift(this);const i=[];for(let n=0;n<e.length;n++){const a=t(e[n]);a&&i.push(a)}return i}getDependency(t,e){const i=t+":"+e;let n=this.cache.get(i);if(!n){switch(t){case"scene":n=this.loadScene(e);break;case"node":n=this._invokeOne(function(a){return a.loadNode&&a.loadNode(e)});break;case"mesh":n=this._invokeOne(function(a){return a.loadMesh&&a.loadMesh(e)});break;case"accessor":n=this.loadAccessor(e);break;case"bufferView":n=this._invokeOne(function(a){return a.loadBufferView&&a.loadBufferView(e)});break;case"buffer":n=this.loadBuffer(e);break;case"material":n=this._invokeOne(function(a){return a.loadMaterial&&a.loadMaterial(e)});break;case"texture":n=this._invokeOne(function(a){return a.loadTexture&&a.loadTexture(e)});break;case"skin":n=this.loadSkin(e);break;case"animation":n=this._invokeOne(function(a){return a.loadAnimation&&a.loadAnimation(e)});break;case"camera":n=this.loadCamera(e);break;default:if(n=this._invokeOne(function(a){return a!=this&&a.getDependency&&a.getDependency(t,e)}),!n)throw new Error("Unknown type: "+t);break}this.cache.add(i,n)}return n}getDependencies(t){let e=this.cache.get(t);if(!e){const i=this,n=this.json[t+(t==="mesh"?"es":"s")]||[];e=Promise.all(n.map(function(a,r){return i.getDependency(t,r)})),this.cache.add(t,e)}return e}loadBuffer(t){const e=this.json.buffers[t],i=this.fileLoader;if(e.type&&e.type!=="arraybuffer")throw new Error("THREE.GLTFLoader: "+e.type+" buffer type is not supported.");if(e.uri===void 0&&t===0)return Promise.resolve(this.extensions[Ot.KHR_BINARY_GLTF].body);const n=this.options;return new Promise(function(a,r){i.load(Gs.resolveURL(e.uri,n.path),a,void 0,function(){r(new Error('THREE.GLTFLoader: Failed to load buffer "'+e.uri+'".'))})})}loadBufferView(t){const e=this.json.bufferViews[t];return this.getDependency("buffer",e.buffer).then(function(i){const n=e.byteLength||0,a=e.byteOffset||0;return i.slice(a,a+n)})}loadAccessor(t){const e=this,i=this.json,n=this.json.accessors[t];if(n.bufferView===void 0&&n.sparse===void 0){const r=ho[n.type],o=rs[n.componentType],l=n.normalized===!0,c=new o(n.count*r);return Promise.resolve(new Se(c,r,l))}const a=[];return n.bufferView!==void 0?a.push(this.getDependency("bufferView",n.bufferView)):a.push(null),n.sparse!==void 0&&(a.push(this.getDependency("bufferView",n.sparse.indices.bufferView)),a.push(this.getDependency("bufferView",n.sparse.values.bufferView))),Promise.all(a).then(function(r){const o=r[0],l=ho[n.type],c=rs[n.componentType],h=c.BYTES_PER_ELEMENT,u=h*l,d=n.byteOffset||0,f=n.bufferView!==void 0?i.bufferViews[n.bufferView].byteStride:void 0,g=n.normalized===!0;let v,m;if(f&&f!==u){const p=Math.floor(d/f),b="InterleavedBuffer:"+n.bufferView+":"+n.componentType+":"+p+":"+n.count;let y=e.cache.get(b);y||(v=new c(o,p*f,n.count*f/h),y=new xu(v,f/h),e.cache.add(b,y)),m=new Ks(y,l,d%f/h,g)}else o===null?v=new c(n.count*l):v=new c(o,d,n.count*l),m=new Se(v,l,g);if(n.sparse!==void 0){const p=ho.SCALAR,b=rs[n.sparse.indices.componentType],y=n.sparse.indices.byteOffset||0,x=n.sparse.values.byteOffset||0,C=new b(r[1],y,n.sparse.count*p),E=new c(r[2],x,n.sparse.count*l);o!==null&&(m=new Se(m.array.slice(),m.itemSize,m.normalized)),m.normalized=!1;for(let A=0,L=C.length;A<L;A++){const w=C[A];if(m.setX(w,E[A*l]),l>=2&&m.setY(w,E[A*l+1]),l>=3&&m.setZ(w,E[A*l+2]),l>=4&&m.setW(w,E[A*l+3]),l>=5)throw new Error("THREE.GLTFLoader: Unsupported itemSize in sparse BufferAttribute.")}m.normalized=g}return m})}loadTexture(t){const e=this.json,i=this.options,a=e.textures[t].source,r=e.images[a];let o=this.textureLoader;if(r.uri){const l=i.manager.getHandler(r.uri);l!==null&&(o=l)}return this.loadTextureImage(t,a,o)}loadTextureImage(t,e,i){const n=this,a=this.json,r=a.textures[t],o=a.images[e],l=(o.uri||o.bufferView)+":"+r.sampler;if(this.textureCache[l])return this.textureCache[l];const c=this.loadImageSource(e,i).then(function(h){h.flipY=!1,h.name=r.name||o.name||"",h.name===""&&typeof o.uri=="string"&&o.uri.startsWith("data:image/")===!1&&(h.name=o.uri);const d=(a.samplers||{})[r.sampler]||{};return h.magFilter=bh[d.magFilter]||ze,h.minFilter=bh[d.minFilter]||mi,h.wrapS=xh[d.wrapS]||sn,h.wrapT=xh[d.wrapT]||sn,h.generateMipmaps=!h.isCompressedTexture&&h.minFilter!==Le&&h.minFilter!==ze,n.associations.set(h,{textures:t}),h}).catch(function(){return null});return this.textureCache[l]=c,c}loadImageSource(t,e){const i=this,n=this.json,a=this.options;if(this.sourceCache[t]!==void 0)return this.sourceCache[t].then(u=>u.clone());const r=n.images[t],o=self.URL||self.webkitURL;let l=r.uri||"",c=!1;if(r.bufferView!==void 0)l=i.getDependency("bufferView",r.bufferView).then(function(u){c=!0;const d=new Blob([u],{type:r.mimeType});return l=o.createObjectURL(d),l});else if(r.uri===void 0)throw new Error("THREE.GLTFLoader: Image "+t+" is missing URI and bufferView");const h=Promise.resolve(l).then(function(u){return new Promise(function(d,f){let g=d;e.isImageBitmapLoader===!0&&(g=function(v){const m=new Ae(v);m.needsUpdate=!0,d(m)}),e.load(Gs.resolveURL(u,a.path),g,void 0,f)})}).then(function(u){return c===!0&&o.revokeObjectURL(l),ki(u,r),u.userData.mimeType=r.mimeType||pb(r.uri),u}).catch(function(u){throw console.error("THREE.GLTFLoader: Couldn't load texture",l),u});return this.sourceCache[t]=h,h}assignTexture(t,e,i,n){const a=this;return this.getDependency("texture",i.index).then(function(r){if(!r)return null;if(i.texCoord!==void 0&&i.texCoord>0&&(r=r.clone(),r.channel=i.texCoord),a.extensions[Ot.KHR_TEXTURE_TRANSFORM]){const o=i.extensions!==void 0?i.extensions[Ot.KHR_TEXTURE_TRANSFORM]:void 0;if(o){const l=a.associations.get(r);r=a.extensions[Ot.KHR_TEXTURE_TRANSFORM].extendTexture(r,o),a.associations.set(r,l)}}return n!==void 0&&(r.colorSpace=n),t[e]=r,r})}assignFinalMaterial(t){const e=t.geometry;let i=t.material;const n=e.attributes.tangent===void 0,a=e.attributes.color!==void 0,r=e.attributes.normal===void 0;if(t.isPoints){const o="PointsMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new wu,oi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,l.sizeAttenuation=!1,this.cache.add(o,l)),i=l}else if(t.isLine){const o="LineBasicMaterial:"+i.uuid;let l=this.cache.get(o);l||(l=new vr,oi.prototype.copy.call(l,i),l.color.copy(i.color),l.map=i.map,this.cache.add(o,l)),i=l}if(n||a||r){let o="ClonedMaterial:"+i.uuid+":";n&&(o+="derivative-tangents:"),a&&(o+="vertex-colors:"),r&&(o+="flat-shading:");let l=this.cache.get(o);l||(l=i.clone(),a&&(l.vertexColors=!0),r&&(l.flatShading=!0),n&&(l.normalScale&&(l.normalScale.y*=-1),l.clearcoatNormalScale&&(l.clearcoatNormalScale.y*=-1)),this.cache.add(o,l),this.associations.set(l,this.associations.get(i))),i=l}t.material=i}getMaterialType(){return Nl}loadMaterial(t){const e=this,i=this.json,n=this.extensions,a=i.materials[t];let r;const o={},l=a.extensions||{},c=[];if(l[Ot.KHR_MATERIALS_UNLIT]){const u=n[Ot.KHR_MATERIALS_UNLIT];r=u.getMaterialType(),c.push(u.extendParams(o,a,e))}else{const u=a.pbrMetallicRoughness||{};if(o.color=new et(1,1,1),o.opacity=1,Array.isArray(u.baseColorFactor)){const d=u.baseColorFactor;o.color.setRGB(d[0],d[1],d[2],We),o.opacity=d[3]}u.baseColorTexture!==void 0&&c.push(e.assignTexture(o,"map",u.baseColorTexture,Me)),o.metalness=u.metallicFactor!==void 0?u.metallicFactor:1,o.roughness=u.roughnessFactor!==void 0?u.roughnessFactor:1,u.metallicRoughnessTexture!==void 0&&(c.push(e.assignTexture(o,"metalnessMap",u.metallicRoughnessTexture)),c.push(e.assignTexture(o,"roughnessMap",u.metallicRoughnessTexture))),r=this._invokeOne(function(d){return d.getMaterialType&&d.getMaterialType(t)}),c.push(Promise.all(this._invokeAll(function(d){return d.extendMaterialParams&&d.extendMaterialParams(t,o)})))}a.doubleSided===!0&&(o.side=Ce);const h=a.alphaMode||uo.OPAQUE;if(h===uo.BLEND?(o.transparent=!0,o.depthWrite=!1):(o.transparent=!1,h===uo.MASK&&(o.alphaTest=a.alphaCutoff!==void 0?a.alphaCutoff:.5)),a.normalTexture!==void 0&&r!==Ue&&(c.push(e.assignTexture(o,"normalMap",a.normalTexture)),o.normalScale=new nt(1,1),a.normalTexture.scale!==void 0)){const u=a.normalTexture.scale;o.normalScale.set(u,u)}if(a.occlusionTexture!==void 0&&r!==Ue&&(c.push(e.assignTexture(o,"aoMap",a.occlusionTexture)),a.occlusionTexture.strength!==void 0&&(o.aoMapIntensity=a.occlusionTexture.strength)),a.emissiveFactor!==void 0&&r!==Ue){const u=a.emissiveFactor;o.emissive=new et().setRGB(u[0],u[1],u[2],We)}return a.emissiveTexture!==void 0&&r!==Ue&&c.push(e.assignTexture(o,"emissiveMap",a.emissiveTexture,Me)),Promise.all(c).then(function(){const u=new r(o);return a.name&&(u.name=a.name),ki(u,a),e.associations.set(u,{materials:t}),a.extensions&&gn(n,u,a),u})}createUniqueName(t){const e=Qt.sanitizeNodeName(t||"");return e in this.nodeNamesUsed?e+"_"+ ++this.nodeNamesUsed[e]:(this.nodeNamesUsed[e]=0,e)}loadGeometries(t){const e=this,i=this.extensions,n=this.primitiveCache;function a(o){return i[Ot.KHR_DRACO_MESH_COMPRESSION].decodePrimitive(o,e).then(function(l){return yh(l,o,e)})}const r=[];for(let o=0,l=t.length;o<l;o++){const c=t[o],h=fb(c),u=n[h];if(u)r.push(u.promise);else{let d;c.extensions&&c.extensions[Ot.KHR_DRACO_MESH_COMPRESSION]?d=a(c):d=yh(new fe,c,e),n[h]={primitive:c,promise:d},r.push(d)}}return Promise.all(r)}loadMesh(t){const e=this,i=this.json,n=this.extensions,a=i.meshes[t],r=a.primitives,o=[];for(let l=0,c=r.length;l<c;l++){const h=r[l].material===void 0?hb(this.cache):this.getDependency("material",r[l].material);o.push(h)}return o.push(e.loadGeometries(r)),Promise.all(o).then(function(l){const c=l.slice(0,l.length-1),h=l[l.length-1],u=[];for(let f=0,g=h.length;f<g;f++){const v=h[f],m=r[f];let p;const b=c[f];if(m.mode===ni.TRIANGLES||m.mode===ni.TRIANGLE_STRIP||m.mode===ni.TRIANGLE_FAN||m.mode===void 0)p=a.isSkinnedMesh===!0?new If(v,b):new ae(v,b),p.isSkinnedMesh===!0&&p.normalizeSkinWeights(),m.mode===ni.TRIANGLE_STRIP?p.geometry=vh(p.geometry,ou):m.mode===ni.TRIANGLE_FAN&&(p.geometry=vh(p.geometry,sl));else if(m.mode===ni.LINES)p=new Cl(v,b);else if(m.mode===ni.LINE_STRIP)p=new Rl(v,b);else if(m.mode===ni.LINE_LOOP)p=new Bf(v,b);else if(m.mode===ni.POINTS)p=new Of(v,b);else throw new Error("THREE.GLTFLoader: Primitive mode unsupported: "+m.mode);Object.keys(p.geometry.morphAttributes).length>0&&db(p,a),p.name=e.createUniqueName(a.name||"mesh_"+t),ki(p,a),m.extensions&&gn(n,p,m),e.assignFinalMaterial(p),u.push(p)}for(let f=0,g=u.length;f<g;f++)e.associations.set(u[f],{meshes:t,primitives:f});if(u.length===1)return a.extensions&&gn(n,u[0],a),u[0];const d=new Pe;a.extensions&&gn(n,d,a),e.associations.set(d,{meshes:t});for(let f=0,g=u.length;f<g;f++)d.add(u[f]);return d})}loadCamera(t){let e;const i=this.json.cameras[t],n=i[i.type];if(!n){console.warn("THREE.GLTFLoader: Missing camera parameters.");return}return i.type==="perspective"?e=new Ne(fi.radToDeg(n.yfov),n.aspectRatio||1,n.znear||1,n.zfar||2e6):i.type==="orthographic"&&(e=new br(-n.xmag,n.xmag,n.ymag,-n.ymag,n.znear,n.zfar)),i.name&&(e.name=this.createUniqueName(i.name)),ki(e,i),Promise.resolve(e)}loadSkin(t){const e=this.json.skins[t],i=[];for(let n=0,a=e.joints.length;n<a;n++)i.push(this._loadNodeShallow(e.joints[n]));return e.inverseBindMatrices!==void 0?i.push(this.getDependency("accessor",e.inverseBindMatrices)):i.push(null),Promise.all(i).then(function(n){const a=n.pop(),r=n,o=[],l=[];for(let c=0,h=r.length;c<h;c++){const u=r[c];if(u){o.push(u);const d=new Lt;a!==null&&d.fromArray(a.array,c*16),l.push(d)}else console.warn('THREE.GLTFLoader: Joint "%s" could not be found.',e.joints[c])}return new El(o,l)})}loadAnimation(t){const e=this.json,i=this,n=e.animations[t],a=n.name?n.name:"animation_"+t,r=[],o=[],l=[],c=[],h=[];for(let u=0,d=n.channels.length;u<d;u++){const f=n.channels[u],g=n.samplers[f.sampler],v=f.target,m=v.node,p=n.parameters!==void 0?n.parameters[g.input]:g.input,b=n.parameters!==void 0?n.parameters[g.output]:g.output;v.node!==void 0&&(r.push(this.getDependency("node",m)),o.push(this.getDependency("accessor",p)),l.push(this.getDependency("accessor",b)),c.push(g),h.push(v))}return Promise.all([Promise.all(r),Promise.all(o),Promise.all(l),Promise.all(c),Promise.all(h)]).then(function(u){const d=u[0],f=u[1],g=u[2],v=u[3],m=u[4],p=[];for(let b=0,y=d.length;b<y;b++){const x=d[b],C=f[b],E=g[b],A=v[b],L=m[b];if(x===void 0)continue;x.updateMatrix&&x.updateMatrix();const w=i._createAnimationTracks(x,C,E,A,L);if(w)for(let M=0;M<w.length;M++)p.push(w[M])}return new fr(a,void 0,p)})}createNodeMesh(t){const e=this.json,i=this,n=e.nodes[t];return n.mesh===void 0?null:i.getDependency("mesh",n.mesh).then(function(a){const r=i._getNodeRef(i.meshCache,n.mesh,a);return n.weights!==void 0&&r.traverse(function(o){if(o.isMesh)for(let l=0,c=n.weights.length;l<c;l++)o.morphTargetInfluences[l]=n.weights[l]}),r})}loadNode(t){const e=this.json,i=this,n=e.nodes[t],a=i._loadNodeShallow(t),r=[],o=n.children||[];for(let c=0,h=o.length;c<h;c++)r.push(i.getDependency("node",o[c]));const l=n.skin===void 0?Promise.resolve(null):i.getDependency("skin",n.skin);return Promise.all([a,Promise.all(r),l]).then(function(c){const h=c[0],u=c[1],d=c[2];d!==null&&h.traverse(function(f){f.isSkinnedMesh&&f.bind(d,mb)});for(let f=0,g=u.length;f<g;f++)h.add(u[f]);return h})}_loadNodeShallow(t){const e=this.json,i=this.extensions,n=this;if(this.nodeCache[t]!==void 0)return this.nodeCache[t];const a=e.nodes[t],r=a.name?n.createUniqueName(a.name):"",o=[],l=n._invokeOne(function(c){return c.createNodeMesh&&c.createNodeMesh(t)});return l&&o.push(l),a.camera!==void 0&&o.push(n.getDependency("camera",a.camera).then(function(c){return n._getNodeRef(n.cameraCache,a.camera,c)})),n._invokeAll(function(c){return c.createNodeAttachment&&c.createNodeAttachment(t)}).forEach(function(c){o.push(c)}),this.nodeCache[t]=Promise.all(o).then(function(c){let h;if(a.isBone===!0?h=new Su:c.length>1?h=new Pe:c.length===1?h=c[0]:h=new oe,h!==c[0])for(let u=0,d=c.length;u<d;u++)h.add(c[u]);if(a.name&&(h.userData.name=a.name,h.name=r),ki(h,a),a.extensions&&gn(i,h,a),a.matrix!==void 0){const u=new Lt;u.fromArray(a.matrix),h.applyMatrix4(u)}else a.translation!==void 0&&h.position.fromArray(a.translation),a.rotation!==void 0&&h.quaternion.fromArray(a.rotation),a.scale!==void 0&&h.scale.fromArray(a.scale);return n.associations.has(h)||n.associations.set(h,{}),n.associations.get(h).nodes=t,h}),this.nodeCache[t]}loadScene(t){const e=this.extensions,i=this.json.scenes[t],n=this,a=new Pe;i.name&&(a.name=n.createUniqueName(i.name)),ki(a,i),i.extensions&&gn(e,a,i);const r=i.nodes||[],o=[];for(let l=0,c=r.length;l<c;l++)o.push(n.getDependency("node",r[l]));return Promise.all(o).then(function(l){for(let h=0,u=l.length;h<u;h++)a.add(l[h]);const c=h=>{const u=new Map;for(const[d,f]of n.associations)(d instanceof oi||d instanceof Ae)&&u.set(d,f);return h.traverse(d=>{const f=n.associations.get(d);f!=null&&u.set(d,f)}),u};return n.associations=c(a),a})}_createAnimationTracks(t,e,i,n,a){const r=[],o=t.name?t.name:t.uuid,l=[];ji[a.path]===ji.weights?t.traverse(function(d){d.morphTargetInfluences&&l.push(d.name?d.name:d.uuid)}):l.push(o);let c;switch(ji[a.path]){case ji.weights:c=fs;break;case ji.rotation:c=Sn;break;case ji.translation:case ji.scale:c=wn;break;default:switch(i.itemSize){case 1:c=fs;break;case 2:case 3:default:c=wn;break}break}const h=n.interpolation!==void 0?cb[n.interpolation]:qs,u=this._getArrayFromAccessor(i);for(let d=0,f=l.length;d<f;d++){const g=new c(l[d]+"."+ji[a.path],e.array,u,h);n.interpolation==="CUBICSPLINE"&&this._createCubicSplineTrackInterpolant(g),r.push(g)}return r}_getArrayFromAccessor(t){let e=t.array;if(t.normalized){const i=ul(e.constructor),n=new Float32Array(e.length);for(let a=0,r=e.length;a<r;a++)n[a]=e[a]*i;e=n}return e}_createCubicSplineTrackInterpolant(t){t.createInterpolant=function(i){const n=this instanceof Sn?lb:Vu;return new n(this.times,this.values,this.getValueSize()/3,i)},t.createInterpolant.isInterpolantFactoryMethodGLTFCubicSpline=!0}}function vb(s,t,e){const i=t.attributes,n=new qe;if(i.POSITION!==void 0){const o=e.json.accessors[i.POSITION],l=o.min,c=o.max;if(l!==void 0&&c!==void 0){if(n.set(new R(l[0],l[1],l[2]),new R(c[0],c[1],c[2])),o.normalized){const h=ul(rs[o.componentType]);n.min.multiplyScalar(h),n.max.multiplyScalar(h)}}else{console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.");return}}else return;const a=t.targets;if(a!==void 0){const o=new R,l=new R;for(let c=0,h=a.length;c<h;c++){const u=a[c];if(u.POSITION!==void 0){const d=e.json.accessors[u.POSITION],f=d.min,g=d.max;if(f!==void 0&&g!==void 0){if(l.setX(Math.max(Math.abs(f[0]),Math.abs(g[0]))),l.setY(Math.max(Math.abs(f[1]),Math.abs(g[1]))),l.setZ(Math.max(Math.abs(f[2]),Math.abs(g[2]))),d.normalized){const v=ul(rs[d.componentType]);l.multiplyScalar(v)}o.max(l)}else console.warn("THREE.GLTFLoader: Missing min/max properties for accessor POSITION.")}}n.expandByVector(o)}s.boundingBox=n;const r=new wi;n.getCenter(r.center),r.radius=n.min.distanceTo(n.max)/2,s.boundingSphere=r}function yh(s,t,e){const i=t.attributes,n=[];function a(r,o){return e.getDependency("accessor",r).then(function(l){s.setAttribute(o,l)})}for(const r in i){const o=hl[r]||r.toLowerCase();o in s.attributes||n.push(a(i[r],o))}if(t.indices!==void 0&&!s.index){const r=e.getDependency("accessor",t.indices).then(function(o){s.setIndex(o)});n.push(r)}return Ht.workingColorSpace!==We&&"COLOR_0"in i&&console.warn(`THREE.GLTFLoader: Converting vertex colors from "srgb-linear" to "${Ht.workingColorSpace}" not supported.`),ki(s,t),vb(s,t,e),Promise.all(n).then(function(){return t.targets!==void 0?ub(s,t.targets,e):s})}const Mh=Math.PI/180,_b=.08,bb=.12,Sh=new Lt,po=new R,wh=new R,Th=new R,dl=new De,Ba=new R;function Eh(s){return Number.isFinite(s)?Math.min(bb,Math.max(_b,s)):.1}function en(s){return!!s&&s.length>=4&&Number.isFinite(s[0])&&Number.isFinite(s[1])&&Number.isFinite(s[2])&&Number.isFinite(s[3])}function es(s,t,e,i,n=new De){const a=Number.isFinite(s)?s:1,r=Number.isFinite(t)?t:0,o=Number.isFinite(e)?e:0,l=Number.isFinite(i)?i:0,c=a*a+r*r+o*o;if(c<1e-10)return n.setFromAxisAngle(po.set(1,0,0),l*Mh).normalize();const h=1/Math.sqrt(c),u=a*h,d=r*h,f=o*h;let g,v,m,p,b,y;if(u<-.99999)g=0,v=-1,m=0,p=0,b=0,y=1;else{const A=1/(1+u);g=-d,v=1-d*d*A,m=-d*f*A,p=-f,b=-d*f*A,y=1-f*f*A}const x=l*Mh,C=Math.cos(x),E=Math.sin(x);return po.set(u,d,f),wh.set(C*g+E*p,C*v+E*b,C*m+E*y),Th.set(-E*g+C*p,-E*v+C*b,-E*m+C*y),Sh.makeBasis(po,wh,Th),n.setFromRotationMatrix(Sh).normalize(),(!Number.isFinite(n.x)||!Number.isFinite(n.y)||!Number.isFinite(n.z)||!Number.isFinite(n.w))&&n.identity(),n}function Ah(s,t,e=new De){const{times:i,keys:n}=s,a=Math.min(i.length,n.length);if(a<=0)return e.identity();if(a===1||t<=i[0]){const g=n[0];return en(g)?es(g[0],g[1],g[2],g[3],e):e.identity()}const r=a-1;if(t>=i[r]){const g=n[r];return en(g)?es(g[0],g[1],g[2],g[3],e):e.identity()}let o=0;for(let g=0;g<r;g++)if(t<=i[g+1]){o=g;break}const l=i[o],h=i[o+1]-l,u=h>1e-6?Math.min(1,Math.max(0,(t-l)/h)):0,d=n[o],f=n[o+1];return!en(d)||!en(f)?e.identity():(es(d[0],d[1],d[2],d[3],e),es(f[0],f[1],f[2],f[3],dl),e.slerp(dl,u).normalize())}function xb(s,t,e=new R){const{times:i,keys:n}=s,a=Math.min(i.length,n.length);if(a<=0)return e.set(0,0,0);if(a===1||t<=i[0]){const g=n[0];return en(g)?e.set(g[0],g[1],g[2]):e.set(0,0,0)}const r=a-1;if(t>=i[r]){const g=n[r];return en(g)?e.set(g[0],g[1],g[2]):e.set(0,0,0)}let o=0;for(let g=0;g<r;g++)if(t<=i[g+1]){o=g;break}const l=i[o],h=i[o+1]-l,u=h>1e-6?Math.min(1,Math.max(0,(t-l)/h)):0,d=n[o],f=n[o+1];return!en(d)||!en(f)?e.set(0,0,0):e.set(d[0]+(f[0]-d[0])*u,d[1]+(f[1]-d[1])*u,d[2]+(f[2]-d[2])*u)}const ee={3:[.968,-.166,.178,-48],5:[.934,.348,.072,20],6:[.984,.125,.12,28],8:[.383,.445,-.805,-10],9:[-.5,.866,0,0],10:[.938,.055,.342,20],12:[.471,.438,.762,0],13:[.57,.822,0,0],14:[.883,.373,-.277,25],15:[.949,.26,.165,-15],16:[.496,-.868,0,0],17:[.805,.527,-.262,0],18:[.926,.23,-.299,17],19:[.691,-.723,0,0],20:[.832,.355,.418,0]};function ge(s,t,e){return[s[0]+(t[0]-s[0])*e,s[1]+(t[1]-s[1])*e,s[2]+(t[2]-s[2])*e,s[3]+(t[3]-s[3])*e]}function Rh(s,t,e,i,n,a){const r={...ee},o=Math.max(1,e),l=Math.min(1,Math.max(0,t/o)),c=Math.sin(i*4.2);let h=.11+c*.015;switch(a&&(r[3]=[.92,.25,.15,-45],r[5]=[.85,.52,.05,18],r[8]=[.42,.55,-.72,-15],r[9]=[-.25,.96,0,0],r[12]=[.42,.55,.72,15],r[13]=[-.25,.96,0,0],h=.19+c*.02),s){case"idle":{r[5]=[ee[5][0],ee[5][1]+c*.06,ee[5][2],ee[5][3]],r[8]=[.38,.45+c*.05,-.8,-10],r[12]=[.47,.44+c*.05,.76,0];break}case"walk_fwd":case"walk_back":case"dash_fwd":case"dash_back":{const u=s.startsWith("dash")?14:9.5,d=s.endsWith("back")?-1:1,f=Math.sin(i*u*d);r[3]=[.96,.18*d,.1,-25],r[5]=[.94,.25,f*.12,15],r[15]=[.88,.42*f,.14,-10],r[16]=[.68-Math.abs(f)*.35,-.75,0,0],r[18]=[.88,-.42*f,-.14,10],r[19]=[.68-Math.abs(-f)*.35,-.75,0,0],r[8]=[.35,.48-f*.3,-.78,-10],r[12]=[.38,.48+f*.3,.78,10],h=s.startsWith("dash")?.2:.12+Math.abs(f)*.04;break}case"sidestep_left":case"sidestep_right":{const u=s==="sidestep_left"?1:-1,d=Math.sin(i*12);r[3]=[.93,.1,.32*u,-35],r[15]=[.9,.2,.35*u*d,-10],r[18]=[.9,.2,-.35*u*d,10],h=.17;break}case"crouch":case"guard_low":{r[3]=[.86,.46,.15,-45],r[5]=[.82,.56,.05,25],r[15]=[.55,.82,.14,-15],r[16]=[.15,-.98,0,0],r[18]=[.52,.83,-.18,15],r[19]=[.18,-.98,0,0],s==="guard_low"&&(r[8]=[.65,.65,-.38,-25],r[9]=[-.2,.98,0,0],r[12]=[.68,.62,.38,25],r[13]=[.2,.98,0,0]),h=.36;break}case"guard_high":case"guard_mid":case"blockstun":{r[5]=[.9,.4,0,15],r[8]=[.18,.92,-.35,-30],r[9]=[-.4,.91,0,0],r[12]=[.18,.92,.35,30],r[13]=[.4,.91,0,0],h=.16;break}case"jump":{r[15]=[.45,.88,.12,-10],r[16]=[.1,-.99,0,0],r[18]=[.6,.78,-.14,10],r[19]=[.2,-.98,0,0],r[8]=[.2,.65,-.72,-15],r[12]=[.2,.65,.72,15],h=.05;break}case"attack":case"beast_attack":case"beast_drive":case"throw_startup":case"throw_exec":{const u=l<.35?l/.35:l<.6?1:Math.max(0,1-(l-.6)/.4);n==="kick"?(r[3]=ge(ee[3],[.9,-.35,.15,-72],u),r[5]=ge(ee[5],[.85,-.45,.12,35],u),r[15]=ge(ee[15],[.05,.99,.1,-15],u),r[16]=ge(ee[16],[.98,-.15,0,0],u),r[17]=ge(ee[17],[.95,.3,0,0],u),r[8]=ge(ee[8],[.45,-.4,-.78,10],u),r[12]=ge(ee[12],[.3,.6,.7,0],u)):s==="beast_attack"||s==="beast_drive"||n==="beast"?(r[3]=ge(ee[3],[.88,.42,.12,-30],u),r[5]=ge(ee[5],[.8,.58,0,10],u),r[8]=ge(ee[8],[-.15,.95,-.22,-40],u),r[9]=ge(ee[9],[.95,.3,0,0],u),r[12]=ge(ee[12],[-.1,.96,.22,40],u),r[13]=ge(ee[13],[.95,.3,0,0],u),h=.24):(r[3]=ge(ee[3],[.95,.18,.2,-10],u),r[5]=ge(ee[5],[.88,.4,-.2,42],u),r[8]=ge(ee[8],[-.08,.98,-.15,-20],u),r[9]=ge(ee[9],[.98,.18,0,0],u),r[12]=ge(ee[12],[.55,.25,.78,-10],u),h=.16);break}case"hitstun":case"guard_break":case"throw_victim":{r[3]=[.92,-.35,.12,-35],r[5]=[.8,-.58,.1,15],r[6]=[.84,-.52,.1,20],r[8]=[.1,.2,-.97,-30],r[12]=[.1,.2,.97,30],h=.16;break}case"launch":case"juggle":{r[3]=[.4,-.9,.1,-20],r[5]=[.5,-.85,0,10],r[15]=[.8,.55,.2,0],r[18]=[.75,.6,-.2,0],r[8]=[-.5,.3,-.8,0],r[12]=[-.5,.3,.8,0],h=0;break}case"knockdown":case"wall_splat":case"ko":{const u=s==="wall_splat"?[.95,.25,0,0]:[.08,-.99,.06,-15];r[3]=u,r[5]=[.95,.25,0,0],r[6]=[.92,.38,0,0],r[15]=[.94,.28,.15,0],r[16]=[.86,-.5,0,0],r[18]=[.94,.22,-.18,0],r[19]=[.9,-.43,0,0],h=s==="wall_splat"?.15:.72;break}case"transform":{const u=Math.sin(l*Math.PI);r[3]=[.94,-.18,0,-35],r[5]=ge(ee[5],[.8,-.55,0,0],u),r[6]=ge(ee[6],[.78,-.62,0,0],u),r[8]=ge(ee[8],[.1,-.35,-.93,-35],u),r[12]=ge(ee[12],[.1,-.35,.93,35],u),h=.22*(1-u*.5);break}case"wakeup":case"victory":{const u=Math.min(1,l*1.4);r[3]=[.98,.08,.06,-15],r[5]=[.98,.12,0,10],r[8]=s==="victory"?[-.35*u,.65,-.65,-20]:ee[8],r[12]=s==="victory"?[-.35*u,.65,.65,20]:ee[12],h=.05;break}}return{dirRolls:r,hipDip:h}}class Ch{constructor(t={}){_(this,"defaultBlendSec");_(this,"ignoreRootXZTravel");_(this,"bones",new Map);_(this,"moves",new Map);_(this,"evaluatedQuats",new Map);_(this,"currentMoveKey","");_(this,"blendElapsedSec",1);_(this,"blendDurationSec",.1);this.defaultBlendSec=Eh(t.defaultBlendSec??.1),this.ignoreRootXZTravel=t.ignoreRootXZTravel??!0}setMoveset(t){var i;this.moves.clear();const e=((i=t==null?void 0:t.mot)==null?void 0:i.moves)??(t==null?void 0:t.moves)??[];for(const n of e)n&&typeof n.move_id=="number"&&this.moves.set(n.move_id,n)}hasMove(t){const e=this.moves.get(t);return!!e&&e.subtracks.some(i=>i.flags==="0x02020028")}getBoundBoneCount(){return this.bones.size}bindSkeleton(t){this.bones.clear(),this.evaluatedQuats.clear(),this.currentMoveKey="",t.traverse(e=>{const i=/BONETAG=(\d+)/i.exec(e.name??"");if(!i)return;const n=Number.parseInt(i[1],10);if(!Number.isFinite(n))return;const a={boneTag:n,object:e,bindPosition:e.position.clone(),bindQuaternion:e.quaternion.clone().normalize(),prevQuaternion:e.quaternion.clone().normalize(),prevPosition:e.position.clone(),currQuaternion:e.quaternion.clone().normalize(),currPosition:e.position.clone()};this.bones.set(n,a),this.evaluatedQuats.set(n,a.currQuaternion.clone())})}triggerTransition(t,e=this.defaultBlendSec){if(t!==this.currentMoveKey){this.currentMoveKey=t;for(const i of this.bones.values())i.prevQuaternion.copy(i.currQuaternion),i.prevPosition.copy(i.currPosition);this.blendDurationSec=Eh(e),this.blendElapsedSec=0}}update(t,e){const i=Number.isFinite(t)&&t>=0?t:0,n=`${e.action}:${e.moveId??"proc"}:${e.isBeast?1:0}`;this.triggerTransition(n,this.defaultBlendSec),this.blendElapsedSec<this.blendDurationSec&&(this.blendElapsedSec=Math.min(this.blendDurationSec,this.blendElapsedSec+i));const a=this.blendDurationSec>1e-5?Math.min(1,this.blendElapsedSec/this.blendDurationSec):1,r=new Map,o=new Map,l=e.moveId!==null?this.moves.get(e.moveId):void 0;if(l&&l.subtracks.length>0){const c=l.duration_sec>1e-5?l.duration_sec:1,u=new Set(["idle","walk_fwd","walk_back","guard_high","guard_mid","guard_low","crouch"]).has(e.action)?(e.animTimeSec%c+c)%c:Math.min(c,Math.max(0,e.animTimeSec));for(const d of l.subtracks)d.bone_id<0||(d.flags==="0x02020028"?r.set(d.bone_id,Ah(d,u)):d.flags==="0x02020021"&&o.set(d.bone_id,xb(d,u)))}if(r.size===0){const c=Rh(e.action,e.actionFrame,e.actionDuration,e.animTimeSec,e.moveCategory,e.isBeast);for(const[h,u]of Object.entries(c.dirRolls)){const d=Number(h);r.set(d,es(u[0],u[1],u[2],u[3]))}o.set(1,new R(0,-.0375,c.hipDip))}for(const c of this.bones.values()){const h=r.get(c.boneTag),u=dl.copy(c.bindQuaternion);h&&u.multiply(h),u.normalize(),a<1?c.currQuaternion.copy(c.prevQuaternion).slerp(u,a).normalize():c.currQuaternion.copy(u);const d=o.get(c.boneTag);if(Ba.copy(c.bindPosition),d&&!(this.ignoreRootXZTravel&&c.boneTag===0)){const g=d.clone().applyQuaternion(c.bindQuaternion);Ba.add(g)}a<1?c.currPosition.copy(c.prevPosition).lerp(Ba,a):c.currPosition.copy(Ba),(!Number.isFinite(c.currQuaternion.x)||!Number.isFinite(c.currQuaternion.y)||!Number.isFinite(c.currQuaternion.z)||!Number.isFinite(c.currQuaternion.w))&&c.currQuaternion.copy(c.bindQuaternion),c.object.quaternion.copy(c.currQuaternion),c.object.position.copy(c.currPosition),this.evaluatedQuats.set(c.boneTag,c.currQuaternion.clone())}}getBoneWorldPosition(t,e=new R){const i=this.bones.get(t);return i?(i.object.updateWorldMatrix(!0,!1),i.object.getWorldPosition(e)):null}getLastEvaluatedQuaternions(){return this.evaluatedQuats}evaluateStandalonePose(t){const e=new Map,i=t.moveId!==null?this.moves.get(t.moveId):void 0;if(i&&i.subtracks.length>0){const n=i.duration_sec>1e-5?i.duration_sec:1,a=Math.min(n,Math.max(0,t.animTimeSec%n));for(const r of i.subtracks)r.bone_id>=0&&r.flags==="0x02020028"&&e.set(r.bone_id,Ah(r,a))}if(e.size===0){const n=Rh(t.action,t.actionFrame,t.actionDuration,t.animTimeSec,t.moveCategory,t.isBeast);for(const[a,r]of Object.entries(n.dirRolls))e.set(Number(a),es(r[0],r[1],r[2],r[3]))}return e}}const yb=[{name:"J_HANDR",tag:10},{name:"J_HANDL",tag:14},{name:"J_FOOTR",tag:17},{name:"J_FOOTL",tag:20},{name:"J_HEAD",tag:6},{name:"J_BREAST",tag:5},{name:"J_HIP",tag:3}];function Mb(s=128){const t=new Uint8Array(s*s*4);for(let i=0;i<s;i++){const n=(i+.5)/s*2-1;for(let a=0;a<s;a++){const r=(a+.5)/s*2-1,o=Math.sqrt(r*r+n*n),l=Math.max(0,Math.min(1,Math.exp(-o*o*3.4)*(1-Math.max(0,o-.85)*6))),c=(i*s+a)*4;t[c]=8,t[c+1]=10,t[c+2]=14,t[c+3]=Math.round(l*195)}}const e=new Qs(t,s,s,Ge);return e.wrapS=ai,e.wrapT=ai,e.magFilter=ze,e.minFilter=mi,e.generateMipmaps=!0,e.needsUpdate=!0,e}function Ki(s){s.traverse(t=>{var e,i,n,a,r,o;if(t.isMesh){const l=t;(e=l.geometry)==null||e.dispose();const c=Array.isArray(l.material)?l.material:[l.material];for(const h of c){if(!h)continue;const u=h;(i=u.map)==null||i.dispose(),(n=u.normalMap)==null||n.dispose(),(a=u.roughnessMap)==null||a.dispose(),(r=u.metalnessMap)==null||r.dispose(),(o=u.emissiveMap)==null||o.dispose(),h.dispose()}}})}function Ph(s){const t=new Map;return s.traverse(e=>{const i=/BONETAG=(\d+)/i.exec(e.name??"");if(!i)return;const n=Number.parseInt(i[1],10);Number.isFinite(n)&&!t.has(n)&&t.set(n,e)}),t}function Sb(s){let t=null;return s.traverse(e=>{if(t)return;const i=/BONETAG=(\d+)/i.exec(e.name??"");if(!i)return;const n=Number.parseInt(i[1],10);Number.isFinite(n)&&(t={tag:n,node:e})}),t}class Lh{constructor(t,e,i=8){_(this,"slot");_(this,"root",new Pe);_(this,"modelContainer",new Pe);_(this,"scene");_(this,"loader",new Gl);_(this,"maxAnisotropy");_(this,"humanRoot",null);_(this,"beastRoot",null);_(this,"humanAttachments",{partRoots:[],attachedBones:[],syncedBones:[]});_(this,"beastAttachments",{partRoots:[],attachedBones:[],syncedBones:[]});_(this,"humanAnimator",new Ch({defaultBlendSec:.1,ignoreRootXZTravel:!0}));_(this,"beastAnimator",new Ch({defaultBlendSec:.1,ignoreRootXZTravel:!0}));_(this,"humanMaterials",[]);_(this,"beastMaterials",[]);_(this,"baseColors",new Map);_(this,"shadowTex");_(this,"shadowMat");_(this,"shadowDisc");_(this,"bonePositions",{J_HANDR:new R(0,1,0),J_HANDL:new R(0,1,0),J_FOOTR:new R(0,.1,0),J_FOOTL:new R(0,.1,0),J_HEAD:new R(0,1.55,0),J_BREAST:new R(0,1.2,0),J_HIP:new R(0,.9,0)});_(this,"flashTimer",0);_(this,"flashDuration",.14);_(this,"flashPeak",1.6);_(this,"flashColor",new et(16758531));_(this,"activeConfig",null);_(this,"catalogActions",null);_(this,"currentIsBeast",!1);_(this,"mirrorTint",!1);_(this,"loadSeq",0);_(this,"previewSpinYaw",0);_(this,"_tmpPos",new R);_(this,"_mirrorColor",new et("#73b8ff"));this.scene=t,this.slot=e,this.maxAnisotropy=Math.min(8,Math.max(1,i)),this.root.name=`FighterRig_P${e+1}`,this.modelContainer.name=`FighterModels_P${e+1}`,this.root.add(this.modelContainer),this.shadowTex=Mb(128);const n=new an(1.45,1.45);n.rotateX(-Math.PI/2),this.shadowMat=new Ue({map:this.shadowTex,transparent:!0,depthWrite:!1,opacity:.78}),this.shadowDisc=new ae(n,this.shadowMat),this.shadowDisc.position.set(0,.008,0),this.shadowDisc.renderOrder=1,this.scene.add(this.shadowDisc),this.scene.add(this.root)}getFighterId(){var t;return((t=this.activeConfig)==null?void 0:t.id)??""}isBeastForm(){return this.currentIsBeast}async loadFighter(t,e,i=null,n=!1,a=null){var y;const r=++this.loadSeq;if(this.mirrorTint=e,this.catalogActions=i,((y=this.activeConfig)==null?void 0:y.id)===t.id&&this.humanRoot!==null&&this.beastRoot!==null){this.activeConfig=t,this.applyMirrorTintToAll(),this.setForm(n);return}const l=t,c=(a==null?void 0:a.humanParts)??l.humanParts??[],h=(a==null?void 0:a.beastParts)??l.beastParts??[],u=l.movesetLiteJson??(a==null?void 0:a.movesetLiteJson)??t.movesetUrl??l.movesetJson??(a==null?void 0:a.movesetJson)??"",d=t.movesetUrl??l.movesetJson??(a==null?void 0:a.movesetJson)??"",[f,g,v,m,p]=await Promise.all([this.loadGltf(t.humanModelUrl),this.loadGltf(t.beastModelUrl),this.fetchMoveset(u,d),Promise.all(c.map(x=>this.loadGltfSafe(x))),Promise.all(h.map(x=>this.loadGltfSafe(x)))]);if(r!==this.loadSeq){Ki(f.scene),Ki(g.scene);for(const x of m)x&&Ki(x.scene);for(const x of p)x&&Ki(x.scene);return}this.clearLoadedModels(),this.activeConfig=t,this.humanRoot=f.scene,this.beastRoot=g.scene,this.humanMaterials=this.prepareModel(this.humanRoot),this.beastMaterials=this.prepareModel(this.beastRoot),this.humanAnimator.setMoveset(v),this.beastAnimator.setMoveset(v),this.humanAnimator.bindSkeleton(this.humanRoot),this.beastAnimator.bindSkeleton(this.beastRoot),this.modelContainer.add(this.humanRoot),this.modelContainer.add(this.beastRoot),this.humanAttachments=this.attachSubParts(this.humanRoot,m,this.humanMaterials),this.beastAttachments=this.attachSubParts(this.beastRoot,p,this.beastMaterials),this.applyMirrorTintToAll(),this.setForm(n);const b={action:"idle",actionFrame:0,actionDuration:80,moveId:this.resolveMoveId("idle",0,n),moveCategory:null,isBeast:n,animTimeSec:0};this.humanAnimator.update(0,b),this.beastAnimator.update(0,{...b,isBeast:!0}),this.syncAttachments(this.humanAttachments),this.syncAttachments(this.beastAttachments),this.updateBonePositions()}attachSubParts(t,e,i){const n={partRoots:[],attachedBones:[],syncedBones:[]},a=Ph(t);for(const r of e){if(!r)continue;const o=r.scene,l=this.prepareModel(o);for(const u of l)i.push(u);const c=Ph(o),h=Sb(o);if(h){let u=a.get(h.tag);if(!u&&h.tag===21?u=a.get(5)??a.get(6):!u&&h.tag===34?u=a.get(10)??a.get(9):!u&&h.tag===39&&(u=a.get(14)??a.get(13)),u){u.add(h.node),h.node.position.set(0,0,0),h.node.quaternion.identity(),h.node.scale.set(1,1,1),n.attachedBones.push(h.node);for(const[d,f]of c.entries()){if(d===h.tag)continue;const g=a.get(d);g&&n.syncedBones.push({subBone:f,bodyBone:g})}}}t.add(o),n.partRoots.push(o)}return n}syncAttachments(t){for(const e of t.syncedBones)e.subBone.quaternion.copy(e.bodyBone.quaternion),e.subBone.position.copy(e.bodyBone.position)}prepareModel(t){const e=[];return t.scale.setScalar(1),t.traverse(i=>{var n;if(i.isMesh){const a=i;a.castShadow=!0,a.receiveShadow=!0,a.frustumCulled=!1;const r=!!((n=a.geometry)!=null&&n.getAttribute("color")),o=Array.isArray(a.material)?a.material:[a.material],l=[];let c=r&&o.length>0;for(const h of o){if(!h)continue;const u=h.clone();u.side=Ce,u.map&&(c=!1),zu(u,this.maxAnisotropy,.56,.24),u.emissive||(u.emissive=new et(0)),u.emissiveIntensity=0,this.baseColors.set(u,u.color.clone()),e.push(u),l.push(u)}if(c){a.castShadow=!1,a.receiveShadow=!1;for(const h of l)h.visible=!1}a.material=Array.isArray(a.material)?l:l[0]}}),e}applyMirrorTintToAll(){const t=e=>{for(const i of e){const n=this.baseColors.get(i);n&&(this.mirrorTint?i.color.copy(n).lerp(this._mirrorColor,.36):i.color.copy(n))}};t(this.humanMaterials),t(this.beastMaterials)}setForm(t){this.currentIsBeast=t,this.humanRoot&&(this.humanRoot.visible=!t),this.beastRoot&&(this.beastRoot.visible=t)}triggerHitFlash(t,e=1.8,i=.14){this.flashColor.set(t),this.flashPeak=e,this.flashDuration=Math.max(.05,i),this.flashTimer=this.flashDuration}syncPreview(t,e){const i=Number.isFinite(t)?Math.min(Math.max(t,0),.1):.016666666666666666;this.previewSpinYaw+=i*.85,this.setForm(e),this.root.position.set(0,0,0),this.root.rotation.set(0,this.previewSpinYaw,0),this.shadowDisc.position.set(0,.008,0),this.shadowDisc.scale.setScalar(1),this.shadowMat.opacity=.78;const n=e?this.beastAnimator:this.humanAnimator,a=e?"victory":"idle",r=this.resolveMoveId(a,0,e);n.update(i,{action:a,actionFrame:0,actionDuration:80,moveId:r,moveCategory:null,isBeast:e,animTimeSec:this.previewSpinYaw}),this.syncAttachments(e?this.beastAttachments:this.humanAttachments),this.root.updateMatrixWorld(!0),this.updateBonePositions(),this.updateHitFlash(i)}syncFromState(t,e,i=0){const n=Number.isFinite(e)?Math.min(Math.max(e,0),.1):.016666666666666666,a=Number.isFinite(t.position[0])?t.position[0]:0,o=(Number.isFinite(t.position[1])?t.position[1]:0)-(Number.isFinite(i)?i:0),l=Number.isFinite(t.position[2])?t.position[2]:0,c=Number.isFinite(t.facingYaw)?t.facingYaw:0;t.isBeast!==this.currentIsBeast&&this.setForm(t.isBeast),this.root.position.set(a,o,l),this.root.rotation.set(0,c,0);const h=Math.max(.35,1-Math.max(0,o)*.25);this.shadowDisc.position.set(a,.008,l),this.shadowDisc.scale.setScalar((t.isBeast?1.15:.96)*h),this.shadowMat.opacity=.76*h;const u=t.isBeast?this.beastAnimator:this.humanAnimator,d=this.resolveMoveId(t.action,t.moveId,t.isBeast);if(u.update(n,{action:t.action,actionFrame:t.actionFrame,actionDuration:t.actionDuration,moveId:d,moveCategory:t.moveCategory,isBeast:t.isBeast,animTimeSec:t.animTimeSec}),this.syncAttachments(t.isBeast?this.beastAttachments:this.humanAttachments),this.root.updateMatrixWorld(!0),this.updateBonePositions(),t.action!=="knockdown"&&t.action!=="ko"&&!t.isAirborne&&o<=.02){const f=Math.min(this.bonePositions.J_FOOTR.y,this.bonePositions.J_FOOTL.y);if(Number.isFinite(f)&&f<o+.03){const g=Math.min(.45,o+.04-f);this.root.position.y=o+g,this.root.updateMatrixWorld(!0),this.updateBonePositions()}}this.updateHitFlash(n)}resolveMoveId(t,e,i){const n=i?this.beastAnimator:this.humanAnimator;let a=null;switch(t){case"idle":a="idle";break;case"walk_fwd":case"dash_fwd":a="walk_fwd";break;case"walk_back":case"dash_back":a="walk_back";break;case"crouch":case"guard_low":a="crouch";break;case"jump":a="jump";break;case"guard_high":case"guard_mid":a="guard_stand";break;case"hitstun":case"guard_break":case"throw_victim":case"wall_splat":case"launch":case"juggle":a="hitstun";break;case"blockstun":a="blockstun";break;case"knockdown":case"ko":a="knockdown";break;case"wakeup":a="getup";break;case"transform":a="beast_transform";break;case"victory":a="victory";break;default:a=null;break}if(a!==null){if(this.catalogActions){const r=this.catalogActions[a];if(r&&n.hasMove(r.moveId))return r.moveId}if(t!=="idle")return null}return e!==null&&n.hasMove(e),e}updateBonePositions(){const t=this.currentIsBeast?this.beastAnimator:this.humanAnimator;for(const e of yb){const i=t.getBoneWorldPosition(e.tag,this._tmpPos);i&&Number.isFinite(i.x)&&Number.isFinite(i.y)&&Number.isFinite(i.z)?this.bonePositions[e.name].copy(i):this.bonePositions[e.name].copy(this.root.position)}}updateHitFlash(t){const e=this.currentIsBeast?this.beastMaterials:this.humanMaterials;if(this.flashTimer>0){this.flashTimer=Math.max(0,this.flashTimer-t);const i=this.flashTimer/Math.max(.001,this.flashDuration),n=this.flashPeak*i;for(const a of e)a.emissive.copy(this.flashColor),a.emissiveIntensity=n}else{const i=this.currentIsBeast?.14:0;for(const n of e)i>0?(n.emissive.setHex(9047842),n.emissiveIntensity=i):n.emissiveIntensity!==0&&(n.emissiveIntensity=0)}}loadGltf(t){return new Promise((e,i)=>{this.loader.load(t,e,void 0,i)})}async loadGltfSafe(t){if(!t)return null;try{return await this.loadGltf(t)}catch{return null}}async fetchMoveset(t,e=""){const i=[];t&&i.push(t),e&&e!==t&&i.push(e);for(const n of i)try{const a=await fetch(n);if(!a.ok)continue;return await a.json()}catch{}return null}clearLoadedModels(){var t,e;for(const i of this.humanAttachments.partRoots)Ki(i);for(const i of this.humanAttachments.attachedBones)(t=i.parent)==null||t.remove(i);for(const i of this.beastAttachments.partRoots)Ki(i);for(const i of this.beastAttachments.attachedBones)(e=i.parent)==null||e.remove(i);this.humanAttachments={partRoots:[],attachedBones:[],syncedBones:[]},this.beastAttachments={partRoots:[],attachedBones:[],syncedBones:[]},this.humanRoot&&(Ki(this.humanRoot),this.modelContainer.remove(this.humanRoot),this.humanRoot=null),this.beastRoot&&(Ki(this.beastRoot),this.modelContainer.remove(this.beastRoot),this.beastRoot=null),this.humanMaterials=[],this.beastMaterials=[],this.baseColors.clear()}dispose(){this.loadSeq++,this.clearLoadedModels(),this.shadowDisc.geometry.dispose(),this.shadowMat.dispose(),this.shadowTex.dispose(),this.scene.remove(this.shadowDisc),this.scene.remove(this.root)}}function mo(s){s.traverse(t=>{var e,i,n,a,r,o;if(t.isMesh){const l=t;(e=l.geometry)==null||e.dispose();const c=Array.isArray(l.material)?l.material:[l.material];for(const h of c){if(!h)continue;const u=h;(i=u.map)==null||i.dispose(),(n=u.normalMap)==null||n.dispose(),(a=u.roughnessMap)==null||a.dispose(),(r=u.metalnessMap)==null||r.dispose(),(o=u.emissiveMap)==null||o.dispose(),h.dispose()}}})}class wb{constructor(t,e=8){_(this,"root",new Pe);_(this,"stageMeshGroup",new Pe);_(this,"scene");_(this,"loader",new Gl);_(this,"maxAnisotropy");_(this,"hemiLight");_(this,"keyLight");_(this,"fillLight");_(this,"p1RimLight");_(this,"p2RimLight");_(this,"skyMesh");_(this,"skyMat");_(this,"boundaryRingMesh",null);_(this,"boundaryRingMat",null);_(this,"boundaryTicksMesh",null);_(this,"shadowCatcherMesh");_(this,"shadowCatcherMat");_(this,"arenaRadius",7.5);_(this,"loadedStageId","");_(this,"loadSeq",0);_(this,"_tmpColor",new et);this.scene=t,this.maxAnisotropy=Math.min(8,Math.max(1,e)),this.root.name="StageEnvironmentRoot",this.stageMeshGroup.name="StageBspGroup",this.root.add(this.stageMeshGroup);const i=new ta(235,32,20);this.skyMat=new _e({side:Ve,depthWrite:!1,fog:!1,uniforms:{uTime:{value:0},uSkyTop:{value:new et("#0b132b")},uSkyHorizon:{value:new et("#2b1c2e")},uSkyBottom:{value:new et("#080a10")},uAccentColor:{value:new et("#ff4d38")}},vertexShader:`
        varying vec3 vWorldDir;
        void main() {
          vec4 wp = modelMatrix * vec4(position, 1.0);
          vWorldDir = normalize(position);
          gl_Position = projectionMatrix * viewMatrix * wp;
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform vec3 uSkyTop;
        uniform vec3 uSkyHorizon;
        uniform vec3 uSkyBottom;
        uniform vec3 uAccentColor;
        varying vec3 vWorldDir;

        void main() {
          vec3 dir = normalize(vWorldDir + vec3(1e-5));
          float h = dir.y;
          float upT = smoothstep(0.0, 0.62, max(0.0, h));
          float downT = smoothstep(0.0, 0.35, max(0.0, -h));

          vec3 col = mix(uSkyHorizon, uSkyTop, upT);
          col = mix(col, uSkyBottom, downT);

          // Subtle atmospheric horizon band + drifting mist streaks
          float horizonBand = exp(-(h * h) * 32.0);
          float angle = atan(dir.z, dir.x);
          float mist = 0.5 + 0.5 * sin(angle * 4.0 + uTime * 0.08 + h * 14.0);
          col += mix(uSkyHorizon, uAccentColor, 0.28) * horizonBand * (0.22 + 0.14 * mist);

          gl_FragColor = vec4(col, 1.0);
        }
      `}),this.skyMesh=new ae(i,this.skyMat),this.skyMesh.renderOrder=-10,this.skyMesh.frustumCulled=!1,this.root.add(this.skyMesh);const n=new Ll(14,48);n.rotateX(-Math.PI/2),this.shadowCatcherMat=new Hf({opacity:.34}),this.shadowCatcherMesh=new ae(n,this.shadowCatcherMat),this.shadowCatcherMesh.position.y=.004,this.shadowCatcherMesh.receiveShadow=!0,this.root.add(this.shadowCatcherMesh),this.hemiLight=new Cu(12375295,2497817,.95),this.root.add(this.hemiLight),this.keyLight=new yn(16773341,2.25),this.keyLight.position.set(5.5,11,6.5),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(2048,2048),this.keyLight.shadow.camera.near=1,this.keyLight.shadow.camera.far=36,this.keyLight.shadow.camera.left=-11,this.keyLight.shadow.camera.right=11,this.keyLight.shadow.camera.top=11,this.keyLight.shadow.camera.bottom=-11,this.keyLight.shadow.bias=-4e-4,this.keyLight.shadow.normalBias=.025,this.root.add(this.keyLight),this.fillLight=new yn(8959208,.78),this.fillLight.position.set(-6,4.5,4),this.root.add(this.fillLight),this.p1RimLight=new yn(16732728,1.35),this.p1RimLight.position.set(-6.5,3.8,-6.5),this.root.add(this.p1RimLight),this.p2RimLight=new yn(3718648,1.35),this.p2RimLight.position.set(6.5,3.8,-6.5),this.root.add(this.p2RimLight),this.scene.fog=new as(1251106,.01),this.scene.background=new et(725019),this.scene.add(this.root),this.buildBoundaryMarker(this.arenaRadius)}getArenaRadius(){return this.arenaRadius}async loadStage(t){const e=++this.loadSeq,i=Number.isFinite(t.arenaRadius)&&t.arenaRadius>1?t.arenaRadius:7.5;if(this.arenaRadius=i,this.applyStageMood(t),this.buildBoundaryMarker(i),this.loadedStageId===t.id&&this.stageMeshGroup.children.length>0)return;const n=t.glbUrl||t.glb||"",a=await this.loadGltf(n);if(e!==this.loadSeq){mo(a.scene);return}mo(this.stageMeshGroup),this.stageMeshGroup.clear();const r=a.scene;r.scale.setScalar(1);const o=Number.isFinite(t.floorY)?t.floorY:0;r.position.set(0,-o,0),r.updateMatrixWorld(!0),r.traverse(l=>{if(l.isMesh){const c=l;c.receiveShadow=!0,c.castShadow=!1;const h=Array.isArray(c.material)?c.material:[c.material];for(const u of h){if(!u)continue;zu(u,this.maxAnisotropy,.72,.14)}}}),this.stageMeshGroup.add(r),this.loadedStageId=t.id}applyStageMood(t){const e=t,i=t.skyTopColor||e.skyTop||"#0c1428",n=t.skyBottomColor||e.skyBottom||"#1f1826",a=t.fogColor||"#131724",r=e.keyColor||"#fff0dd",o=e.rimColor||"#38bdf8";this.skyMat.uniforms.uSkyTop.value.set(i),this.skyMat.uniforms.uSkyHorizon.value.set(a),this.skyMat.uniforms.uSkyBottom.value.set(n).multiplyScalar(.45),this.skyMat.uniforms.uAccentColor.value.set(o),this._tmpColor.set(a),this.scene.fog instanceof as?this.scene.fog.color.copy(this._tmpColor):this.scene.fog=new as(this._tmpColor.getHex(),.01),this.scene.background=this._tmpColor.clone(),this.keyLight.color.set(r),this.hemiLight.color.set(i).lerp(new et(16777215),.45),this.hemiLight.groundColor.set(n).multiplyScalar(.5),this.p2RimLight.color.set(o)}buildBoundaryMarker(t){var h;this.boundaryRingMesh&&(this.root.remove(this.boundaryRingMesh),this.boundaryRingMesh.geometry.dispose(),(h=this.boundaryRingMat)==null||h.dispose(),this.boundaryRingMesh=null,this.boundaryRingMat=null),this.boundaryTicksMesh&&(this.root.remove(this.boundaryTicksMesh),this.boundaryTicksMesh.geometry.dispose(),this.boundaryTicksMesh.material.dispose(),this.boundaryTicksMesh=null);const e=Math.max(2,t-.14),i=t+.04,n=new kl(e,i,96,1);n.rotateX(-Math.PI/2),this.boundaryRingMat=new _e({transparent:!0,depthWrite:!1,blending:gi,uniforms:{uTime:{value:0},uWallAlert:{value:0},uBaseColor:{value:new et("#f59e0b")},uAlertColor:{value:new et("#ff2d3c")}},vertexShader:`
        varying vec2 vUv;
        varying vec3 vLocalPos;
        void main() {
          vUv = uv;
          vLocalPos = position;
          gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        }
      `,fragmentShader:`
        uniform float uTime;
        uniform float uWallAlert;
        uniform vec3 uBaseColor;
        uniform vec3 uAlertColor;
        varying vec2 vUv;
        varying vec3 vLocalPos;

        void main() {
          float ang = atan(vLocalPos.z, vLocalPos.x);
          float dash = 0.55 + 0.45 * sin(ang * 24.0 - uTime * 1.4);
          vec3 col = mix(uBaseColor, uAlertColor, clamp(uWallAlert, 0.0, 1.0));
          float alpha = (0.16 + 0.12 * dash + uWallAlert * 0.42);
          gl_FragColor = vec4(col * (1.0 + uWallAlert * 0.9), clamp(alpha, 0.0, 0.85));
        }
      `}),this.boundaryRingMesh=new ae(n,this.boundaryRingMat),this.boundaryRingMesh.position.y=.015,this.boundaryRingMesh.renderOrder=2,this.root.add(this.boundaryRingMesh);const a=24,r=new an(.08,.28);r.rotateX(-Math.PI/2);const o=new Ue({color:16096779,transparent:!0,opacity:.24,depthWrite:!1,blending:gi}),l=new hr(r,o,a),c=new oe;for(let u=0;u<a;u++){const d=u/a*Math.PI*2,f=t+.22;c.position.set(Math.cos(d)*f,.016,Math.sin(d)*f),c.rotation.set(0,-d+Math.PI*.5,0),c.updateMatrix(),l.setMatrixAt(u,c.matrix)}l.instanceMatrix.needsUpdate=!0,this.boundaryTicksMesh=l,this.root.add(l)}update(t,e,i=0,n=0){if(this.skyMat.uniforms.uTime.value=e,this.boundaryRingMat){this.boundaryRingMat.uniforms.uTime.value=e;const a=Math.max(i,n),r=fi.clamp((a-(this.arenaRadius-1.1))/1.1,0,1);this.boundaryRingMat.uniforms.uWallAlert.value=r}}loadGltf(t){return new Promise((e,i)=>{this.loader.load(t,e,void 0,i)})}dispose(){var t;this.loadSeq++,mo(this.stageMeshGroup),this.stageMeshGroup.clear(),this.skyMesh.geometry.dispose(),this.skyMat.dispose(),this.shadowCatcherMesh.geometry.dispose(),this.shadowCatcherMat.dispose(),this.boundaryRingMesh&&(this.boundaryRingMesh.geometry.dispose(),(t=this.boundaryRingMat)==null||t.dispose()),this.boundaryTicksMesh&&(this.boundaryTicksMesh.geometry.dispose(),this.boundaryTicksMesh.material.dispose()),this.scene.remove(this.root)}}class Tb{constructor(t){_(this,"container");_(this,"renderer");_(this,"scene");_(this,"vfxRootGroup",new Pe);_(this,"stageEnv");_(this,"p1Rig");_(this,"p2Rig");_(this,"combatVfx");_(this,"dynamicCamera");_(this,"depthTarget",null);_(this,"fallbackDepthTex");_(this,"depthShared");_(this,"hdrTarget",null);_(this,"composer",null);_(this,"bloomPass",null);_(this,"impactPass",null);_(this,"useDepthPass");_(this,"renderQuality","auto");_(this,"activeRenderProfile","desktop");_(this,"currentDpr",1);_(this,"lastRenderWidth",0);_(this,"lastRenderHeight",0);_(this,"lastRenderDpr",0);_(this,"lowFpsAccumSec",0);_(this,"mobileDprDowngraded",!1);_(this,"touchControlsOverride",null);_(this,"resizeObserver");_(this,"rafId",0);_(this,"orientationRafId",0);_(this,"lastTs",0);_(this,"elapsed",0);_(this,"disposed",!1);_(this,"renderPaused",!1);_(this,"fpsAccumTime",0);_(this,"fpsFrameCount",0);_(this,"currentScreen","title");_(this,"stageFloorY",0);_(this,"previewBeast",!1);_(this,"previewLoaded",!1);_(this,"matchLoaded",!1);_(this,"lastSnapshot",null);_(this,"moveCatalogCache",null);_(this,"catalogPromise",null);_(this,"partsCache",null);_(this,"partsPromise",null);_(this,"shockwaveTimer",0);_(this,"shockwaveDur",.42);_(this,"impactFrameTimer",0);_(this,"colorWashTimer",0);_(this,"flashTimer",0);_(this,"chromaTimer",0);_(this,"reducedMotion",!1);_(this,"impactWorldAnchor",new R(0,1,0));_(this,"_p1Pos",new R(-1.8,0,0));_(this,"_p2Pos",new R(1.8,0,0));_(this,"_eventPos",new R);_(this,"_eventTargetPos",new R);_(this,"_debugSpheresPool",Array.from({length:36},()=>({x:0,y:0,z:0,radius:.1,kind:"hurt"})));_(this,"telemetry",{fps:60,drawCalls:0,triangles:0,geometries:0,textures:0,renderProfile:"desktop",renderQuality:"auto",dpr:1,screen:"title",stageId:"",phase:"intro",roundNumber:1,camRight:[1,0],p1RightSign:1,p1:{id:"",hp:0,maxHp:0,beastGauge:0,form:"human",action:"idle",pos:[0,0,0]},p2:{id:"",hp:0,maxHp:0,beastGauge:0,form:"human",action:"idle",pos:[0,0,0]}});_(this,"onWindowResize",()=>{this.handleResize(!0)});_(this,"onVisualViewportResize",()=>{this.handleResize(!0)});_(this,"onOrientationChange",()=>{this.handleResize(!0),this.orientationRafId&&cancelAnimationFrame(this.orientationRafId),this.orientationRafId=requestAnimationFrame(()=>{this.orientationRafId=0,this.handleResize(!0)})});var o;this.container=t;const e=Math.max(t.clientWidth,320),i=Math.max(t.clientHeight,240);this.activeRenderProfile=this.resolveRenderProfile("auto"),this.currentDpr=this.computeEffectiveDpr(),this.lastRenderWidth=e,this.lastRenderHeight=i,this.lastRenderDpr=this.currentDpr,this.scene=new bu,this.vfxRootGroup.name="VfxRootGroup",this.renderer=new Nu({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(this.currentDpr),this.renderer.setSize(e,i,!1),this.renderer.domElement.style.width="100%",this.renderer.domElement.style.height="100%",this.renderer.domElement.style.display="block",this.renderer.outputColorSpace=Me,this.renderer.toneMapping=mr,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.enabled=this.activeRenderProfile==="desktop",this.renderer.shadowMap.autoUpdate=this.activeRenderProfile==="desktop",this.renderer.shadowMap.type=ml,this.renderer.info.autoReset=!1,t.appendChild(this.renderer.domElement),this.dynamicCamera=new U_(e/i),this.dynamicCamera.setTouchControlsActive(this.activeRenderProfile==="mobile");const n=this.renderer.capabilities.isWebGL2,a=new nt;this.renderer.getDrawingBufferSize(a),this.fallbackDepthTex=new Qs(new Uint8Array([255,255,255,255]),1,1,Ge),this.fallbackDepthTex.needsUpdate=!0,this.useDepthPass=n,this.depthShared={tDepth:{value:this.fallbackDepthTex},uResolution:{value:a.clone()},uCameraNear:{value:this.dynamicCamera.camera.near},uCameraFar:{value:this.dynamicCamera.camera.far},uHasDepth:{value:0}},this.activeRenderProfile==="desktop"&&(this.ensurePostProcessing(e,i,this.currentDpr),this.depthShared.uHasDepth.value=this.useDepthPass?1:0);const r=this.renderer.capabilities.getMaxAnisotropy();this.stageEnv=new wb(this.scene,r),this.p1Rig=new Lh(this.scene,0,r),this.p2Rig=new Lh(this.scene,1,r),this.combatVfx=new k_(this.depthShared,this.activeRenderProfile==="mobile"),this.vfxRootGroup.add(this.combatVfx.group),this.scene.add(this.vfxRootGroup),this.resizeObserver=new ResizeObserver(()=>this.handleResize(!0)),this.resizeObserver.observe(t),window.addEventListener("resize",this.onWindowResize),window.addEventListener("orientationchange",this.onOrientationChange),(o=window.visualViewport)==null||o.addEventListener("resize",this.onVisualViewportResize),this.publishTelemetry(),this.startLoop()}resolveRenderProfile(t){if(t==="mobile")return"mobile";if(t==="desktop")return"desktop";const e=typeof window<"u"&&typeof window.matchMedia=="function"&&window.matchMedia("(pointer: coarse)").matches,i=typeof navigator<"u"&&/iPhone|iPad|iPod|Android/i.test(navigator.userAgent),n=typeof window<"u"&&window.innerWidth>0&&window.innerHeight>0?Math.min(window.innerWidth,window.innerHeight):Math.min(this.container.clientWidth||1280,this.container.clientHeight||720);return e||i||n<=900?"mobile":"desktop"}computeEffectiveDpr(){const t=typeof window<"u"&&Number.isFinite(window.devicePixelRatio)&&window.devicePixelRatio>0?window.devicePixelRatio:1;if(this.activeRenderProfile==="mobile"){const e=this.mobileDprDowngraded?1.15:1.5;return Math.min(t,e)}return Math.min(t,2)}ensurePostProcessing(t,e,i){if(this.composer)return;const n=this.renderer.capabilities.isWebGL2,a=new nt;this.renderer.getDrawingBufferSize(a),this.depthTarget=new Je(Math.max(1,a.x),Math.max(1,a.y),{minFilter:Le,magFilter:Le}),this.depthTarget.depthTexture=new Pl(Math.max(1,a.x),Math.max(1,a.y),ri),this.depthTarget.depthTexture.format=hs,this.depthShared.tDepth.value=this.depthTarget.depthTexture,this.hdrTarget=new Je(t,e,{type:Mi,samples:n?4:0}),this.composer=new u_(this.renderer,this.hdrTarget),this.composer.setPixelRatio(i),this.composer.setSize(t,e),this.composer.addPass(new f_(this.scene,this.dynamicCamera.camera)),this.bloomPass=new ps(new nt(t,e),.3,.26,1.08),this.composer.addPass(this.bloomPass),this.composer.addPass(new d_),this.impactPass=C_(t/Math.max(1,e)),this.composer.addPass(this.impactPass)}applyRenderProfile(t){var n;const e=this.resolveRenderProfile(this.renderQuality);this.activeRenderProfile=e;const i=e==="desktop";if(this.renderer.shadowMap.enabled=i,this.renderer.shadowMap.autoUpdate=i,i){const a=Math.max(this.container.clientWidth,320),r=Math.max(this.container.clientHeight,240);this.ensurePostProcessing(a,r,this.computeEffectiveDpr()),(n=this.depthTarget)!=null&&n.depthTexture&&(this.depthShared.tDepth.value=this.depthTarget.depthTexture),this.depthShared.uHasDepth.value=this.useDepthPass?1:0}else this.depthShared.uHasDepth.value=0,this.renderer.setRenderTarget(null);this.dynamicCamera.setTouchControlsActive(this.touchControlsOverride!==null?this.touchControlsOverride:e==="mobile"),t?this.handleResize(!0):this.publishTelemetry()}setRenderQuality(t){t!=="auto"&&t!=="mobile"&&t!=="desktop"||(this.renderQuality=t,this.lowFpsAccumSec=0,this.mobileDprDowngraded=!1,this.applyRenderProfile(!0))}getRenderQuality(){return this.renderQuality}getActiveRenderProfile(){return this.activeRenderProfile}setTouchControlsActive(t){this.touchControlsOverride=t,this.dynamicCamera.setTouchControlsActive(t)}setRenderPaused(t){this.renderPaused=t,t||(this.lastTs=performance.now())}getCameraRightXZ(){return this.dynamicCamera.getScreenRightXZ()}getP1ScreenRightSign(){return this.dynamicCamera.getP1ScreenRightSign(this._p1Pos.x,this._p1Pos.z,this._p2Pos.x,this._p2Pos.z)}setScreen(t){this.currentScreen=t,this.telemetry.screen=t,t==="title"?this.dynamicCamera.setMode("title"):t==="select"?this.dynamicCamera.setMode("preview"):t==="battle"&&this.dynamicCamera.setMode("battle")}setReducedMotion(t){this.reducedMotion=t,this.dynamicCamera.setReducedMotion(t)}async loadTitleBackdrop(t){this.stageFloorY=Number.isFinite(t.floorY)?t.floorY:0,this.telemetry.stageId=t.id,await this.stageEnv.loadStage(t),this.p1Rig.root.visible=!1,this.p2Rig.root.visible=!1,this.matchLoaded=!1,this.previewLoaded=!1,this.setScreen("title")}async loadPreviewFighter(t,e=!1){this.previewBeast=e,this.previewLoaded=!0,this.matchLoaded=!1,this.setScreen("select");const[i,n]=await Promise.all([this.ensureMoveCatalog(),this.ensureFighterParts()]),a=i[t.id]??null;this.p2Rig.root.visible=!1,this.p1Rig.root.visible=!0,await this.p1Rig.loadFighter(t,!1,a,e,n[t.id]??null),this.p1Rig.setForm(e),this.combatVfx.resetAllTrails(),this.impactPass&&co(this.impactPass)}async loadMatch(t,e){var h,u,d,f;this.stageFloorY=Number.isFinite(e.floorY)?e.floorY:0,this.telemetry.stageId=e.id,this.previewLoaded=!1,this.matchLoaded=!0,this.lastSnapshot=null,this.setScreen("battle");const[i,n]=await Promise.all([this.ensureMoveCatalog(),this.ensureFighterParts()]),a=t[0].id===t[1].id;await Promise.all([this.stageEnv.loadStage(e),this.p1Rig.loadFighter(t[0],!1,i[t[0].id]??null,!1,n[t[0].id]??null),this.p2Rig.loadFighter(t[1],a,i[t[1].id]??null,!1,n[t[1].id]??null)]),this.p1Rig.root.visible=!0,this.p2Rig.root.visible=!0,this.combatVfx.resetAllTrails(),this.impactPass&&co(this.impactPass);const r=((h=e.p1Spawn)==null?void 0:h[0])??-2.1,o=((u=e.p1Spawn)==null?void 0:u[2])??0,l=((d=e.p2Spawn)==null?void 0:d[0])??2.1,c=((f=e.p2Spawn)==null?void 0:f[2])??0;this._p1Pos.set(r,0,o),this._p2Pos.set(l,0,c),this.p1Rig.root.position.copy(this._p1Pos),this.p2Rig.root.position.copy(this._p2Pos),this.p1Rig.root.rotation.y=Math.atan2(l-r,c-o),this.p2Rig.root.rotation.y=Math.atan2(r-l,o-c),this.dynamicCamera.snapToBattle(r,0,o,l,0,c)}syncSnapshot(t,e){this.lastSnapshot=t,this.matchLoaded=!0,this.currentScreen!=="battle"&&this.setScreen("battle");const n=(Number.isFinite(e)?Math.min(Math.max(e,0),.1):1/60)*(Number.isFinite(t.timeScale)?t.timeScale:1),[a,r]=t.fighters;this.p1Rig.syncFromState(a,n,this.stageFloorY),this.p2Rig.syncFromState(r,n,this.stageFloorY),this._p1Pos.set(a.position[0],a.position[1]-this.stageFloorY,a.position[2]),this._p2Pos.set(r.position[0],r.position[1]-this.stageFloorY,r.position[2]),this.updateFighterTrails(0,a,this.p1Rig),this.updateFighterTrails(2,r,this.p2Rig),this.syncDebugWireframes(a,r),this.telemetry.phase=t.phase,this.telemetry.roundNumber=t.roundNumber,this.writeFighterTelemetry(this.telemetry.p1,a),this.writeFighterTelemetry(this.telemetry.p2,r)}triggerEvents(t){for(const e of t)switch(e.type){case"hit":{const i=e.point[0],n=e.point[1]-this.stageFloorY,a=e.point[2],r=e.isCounterHit?"counter":e.isBeast?"beast":"normal",o=e.isHeavy||e.isCounterHit?1.45:1;this.combatVfx.triggerHit(i,n,a,e.normal[0],e.normal[2],r,o),(e.defender===0?this.p1Rig:this.p2Rig).triggerHitFlash(e.isCounterHit?"#ff3b4e":e.isBeast?"#ff6a2b":"#ffd166",e.isHeavy?2.2:1.4,.14),this.dynamicCamera.addTrauma(e.isCounterHit?.55:e.isHeavy?.42:.24,e.normal[0],e.normal[2]),(e.isCounterHit||e.isHeavy||e.isBeast)&&this.triggerOpticalShockwave(i,n,a,e.isCounterHit?"#ff2a40":"#ffb703",e.isCounterHit?.95:.55,e.isCounterHit);break}case"block":{const i=e.point[0],n=e.point[1]-this.stageFloorY,a=e.point[2];this.combatVfx.triggerHit(i,n,a,0,1,"guard",.95),(e.defender===0?this.p1Rig:this.p2Rig).triggerHitFlash("#38bdf8",1.15,.11),this.dynamicCamera.addTrauma(.16,0,0);break}case"guard_break":{const i=e.point[0],n=e.point[1]-this.stageFloorY,a=e.point[2];this.combatVfx.triggerHit(i,n,a,0,1,"guard_break",1.5),(e.defender===0?this.p1Rig:this.p2Rig).triggerHitFlash("#00e5ff",2.4,.22),this.dynamicCamera.addTrauma(.65,0,0),this.triggerOpticalShockwave(i,n,a,"#00e5ff",.95,!0);break}case"throw":{const i=e.point[0],n=e.point[1]-this.stageFloorY,a=e.point[2];this.combatVfx.triggerHit(i,n,a,0,1,"normal",1.25),this.dynamicCamera.addTrauma(.4,0,0);break}case"wall_splat":{const i=e.point[0],n=e.point[1]-this.stageFloorY,a=e.point[2];this.combatVfx.triggerWallSplat(i,n,a,e.normal[0],e.normal[2]),(e.defender===0?this.p1Rig:this.p2Rig).triggerHitFlash("#ff5400",2.2,.2),this.dynamicCamera.addTrauma(.75,e.normal[0],e.normal[2]),this.triggerOpticalShockwave(i,n+.8,a,"#ff5400",1,!0);break}case"launch":{const i=e.point[0],n=e.point[1]-this.stageFloorY,a=e.point[2];this.combatVfx.triggerDust(i,Math.max(.05,n),a,6,1),this.dynamicCamera.addTrauma(.32,0,0);break}case"knockdown":{const i=e.point[0],n=e.point[1]-this.stageFloorY,a=e.point[2];this.combatVfx.triggerDust(i,Math.max(.04,n),a,e.isSweep?5:8,1.2),this.dynamicCamera.addTrauma(.36,0,0);break}case"beast_transform":{const i=e.position[0],n=e.position[1]-this.stageFloorY,a=e.position[2],r=e.slot===0?this.p1Rig:this.p2Rig;r.setForm(e.toBeast),e.toBeast?(this.combatVfx.triggerBeastorize(i,n,a),r.triggerHitFlash("#ff2842",2.5,.28),this._eventPos.set(i,n,a),this.dynamicCamera.triggerCinematic({kind:"beastorize",focusPos:this._eventPos,duration:.68}),this.dynamicCamera.addTrauma(.58,0,0),this.triggerOpticalShockwave(i,n+1,a,"#ff223d",1,!1),this.colorWashTimer=.38):this.combatVfx.triggerDust(i,n+.1,a,5,.8);break}case"beast_drive":{const i=e.position[0],n=e.position[1]-this.stageFloorY,a=e.position[2],r=e.targetPosition[0],o=e.targetPosition[1]-this.stageFloorY,l=e.targetPosition[2];this.combatVfx.triggerBeastDrive(i,n,a,r,o,l),this._eventPos.set(i,n,a),this._eventTargetPos.set(r,o,l),this.dynamicCamera.triggerCinematic({kind:"beast_drive",focusPos:this._eventPos,opponentPos:this._eventTargetPos,duration:.85}),this.dynamicCamera.addTrauma(.85,r-i,l-a),this.triggerOpticalShockwave(r,o+1,l,"#ff1e3a",1.2,!0),this.colorWashTimer=.52;break}case"dash":case"jump":case"land":{const i=e.position[0],n=e.position[1]-this.stageFloorY,a=e.position[2];this.combatVfx.triggerDust(i,n,a,e.type==="land"?5:4,.8);break}case"round_ko":{const n=(e.loserSlot??1)===0?this._p1Pos:this._p2Pos;this.dynamicCamera.triggerCinematic({kind:"ko",focusPos:n,duration:1.25}),this.dynamicCamera.addTrauma(.92,0,0),this.triggerOpticalShockwave(n.x,n.y+1,n.z,"#ff1f3d",1.15,!0),this.colorWashTimer=.55;break}case"round_start":{if(this.combatVfx.resetAllTrails(),this.impactPass&&co(this.impactPass),this.shockwaveTimer=0,this.impactFrameTimer=0,this.colorWashTimer=0,this.flashTimer=0,this.chromaTimer=0,this.lastSnapshot){const[i,n]=this.lastSnapshot.fighters;this.dynamicCamera.snapToBattle(i.position[0],i.position[1]-this.stageFloorY,i.position[2],n.position[0],n.position[1]-this.stageFloorY,n.position[2])}break}}}setDebugHitboxes(t){this.combatVfx.setDebugHitboxes(t)}updateFighterTrails(t,e,i){const n=(e.action==="attack"||e.action==="beast_attack"||e.action==="beast_drive")&&e.actionFrame>=2&&e.actionFrame<=Math.max(4,e.actionDuration-4);e.moveCategory==="kick"?(this.combatVfx.updateLimbTrail(t,i.bonePositions.J_FOOTR,n,e.isBeast,this.dynamicCamera.camera.position),this.combatVfx.updateLimbTrail(t+1,i.bonePositions.J_FOOTL,!1,e.isBeast,this.dynamicCamera.camera.position)):(this.combatVfx.updateLimbTrail(t,i.bonePositions.J_HANDR,n,e.isBeast,this.dynamicCamera.camera.position),this.combatVfx.updateLimbTrail(t+1,i.bonePositions.J_HANDL,n&&(e.isBeast||e.action==="beast_drive"),e.isBeast,this.dynamicCamera.camera.position))}syncDebugWireframes(t,e){let i=0;const n=(a,r)=>{for(const o of a){if(i>=this._debugSpheresPool.length)break;const l=this._debugSpheresPool[i++];l.x=o.center[0],l.y=o.center[1]-this.stageFloorY,l.z=o.center[2],l.radius=o.radius,l.kind=r}};n(t.hurtboxes,"hurt"),n(e.hurtboxes,"hurt"),n(t.activeHitboxes,t.action==="throw_startup"?"grab":"hit"),n(e.activeHitboxes,e.action==="throw_startup"?"grab":"hit"),this.combatVfx.syncDebugSpheres(this._debugSpheresPool.slice(0,i))}triggerOpticalShockwave(t,e,i,n,a,r){!this.impactPass||this.activeRenderProfile!=="desktop"||(this.impactWorldAnchor.set(t,e,i),this.impactPass.uniforms.uWashColorA.value.set(n),this.impactPass.uniforms.uWashColorB.value.set("#ffd166"),this.shockwaveDur=.36,this.shockwaveTimer=this.shockwaveDur,this.impactPass.uniforms.uShockwaveStrength.value=this.reducedMotion?a*.35:a,this.flashTimer=.14,this.chromaTimer=this.reducedMotion?0:.16,r&&!this.reducedMotion&&(this.impactFrameTimer=.05,this.impactPass.uniforms.uImpactMode.value=0,this.impactPass.uniforms.uImpactAngle.value=-.48))}updateOpticalPostPass(t){if(!this.impactPass||this.activeRenderProfile!=="desktop")return;const e=this.impactPass.uniforms;e.uTime.value=this.elapsed;const i=P_(this.impactPass,this.impactWorldAnchor,this.dynamicCamera.camera);if(this.shockwaveTimer>0&&i){this.shockwaveTimer=Math.max(0,this.shockwaveTimer-t);const n=1-this.shockwaveTimer/Math.max(.01,this.shockwaveDur);e.uShockwaveProgress.value=n,this.shockwaveTimer<=0&&(e.uShockwaveStrength.value=0,e.uShockwaveProgress.value=0)}else e.uShockwaveStrength.value=0,e.uShockwaveProgress.value=0;this.impactFrameTimer>0&&!this.reducedMotion?(this.impactFrameTimer=Math.max(0,this.impactFrameTimer-t),e.uImpactFrame.value=Math.min(1,this.impactFrameTimer/.05)*.72):e.uImpactFrame.value=0,this.colorWashTimer>0?(this.colorWashTimer=Math.max(0,this.colorWashTimer-t),e.uColorWash.value=Math.min(.45,this.colorWashTimer*.9)):e.uColorWash.value=0,this.flashTimer>0?(this.flashTimer=Math.max(0,this.flashTimer-t),e.uFlash.value=this.flashTimer/.14*(this.reducedMotion?.2:.48)):e.uFlash.value=0,this.chromaTimer>0&&!this.reducedMotion?(this.chromaTimer=Math.max(0,this.chromaTimer-t),e.uChroma.value=this.chromaTimer/.16*.008):e.uChroma.value=0}startLoop(){this.lastTs=performance.now();const t=e=>{if(this.disposed)return;if(this.renderPaused||typeof document<"u"&&document.hidden){this.lastTs=e,this.rafId=requestAnimationFrame(t);return}const i=Math.min(Math.max((e-this.lastTs)/1e3,1e-4),.1);if(this.lastTs=e,this.elapsed+=i,this.fpsAccumTime+=i,this.fpsFrameCount++,this.fpsAccumTime>=.4){const r=this.fpsFrameCount/this.fpsAccumTime;this.telemetry.fps=Math.round(r),this.activeRenderProfile==="mobile"&&this.currentScreen==="battle"&&!this.mobileDprDowngraded?r<42?(this.lowFpsAccumSec+=this.fpsAccumTime,this.lowFpsAccumSec>=2&&(this.mobileDprDowngraded=!0,this.handleResize(!1))):this.lowFpsAccumSec=Math.max(0,this.lowFpsAccumSec-this.fpsAccumTime*.5):this.currentScreen!=="battle"&&(this.lowFpsAccumSec=0),this.fpsAccumTime=0,this.fpsFrameCount=0}this.previewLoaded&&this.currentScreen==="select"&&this.p1Rig.syncPreview(i,this.previewBeast);const n=Math.hypot(this._p1Pos.x,this._p1Pos.z),a=Math.hypot(this._p2Pos.x,this._p2Pos.z);this.stageEnv.update(i,this.elapsed,n,a),this.dynamicCamera.update(i,this._p1Pos.x,this._p1Pos.y,this._p1Pos.z,this._p2Pos.x,this._p2Pos.y,this._p2Pos.z),this.combatVfx.update(i,this.dynamicCamera.camera,this._p1Pos,this.matchLoaded&&this.p1Rig.isBeastForm(),this._p2Pos,this.matchLoaded&&this.p2Rig.isBeastForm()),this.updateOpticalPostPass(i),this.renderPipeline(),this.publishTelemetry(),this.rafId=requestAnimationFrame(t)};this.rafId=requestAnimationFrame(t)}renderPipeline(){if(this.activeRenderProfile==="mobile"||!this.composer){this.renderer.setRenderTarget(null),this.renderer.info.reset(),this.renderer.render(this.scene,this.dynamicCamera.camera);return}this.useDepthPass&&this.depthTarget&&(this.vfxRootGroup.visible=!1,this.renderer.setRenderTarget(this.depthTarget),this.renderer.clear(),this.renderer.info.reset(),this.renderer.render(this.scene,this.dynamicCamera.camera),this.renderer.setRenderTarget(null),this.vfxRootGroup.visible=!0),this.renderer.info.reset(),this.composer.render()}handleResize(t=!0){var h,u;if(this.disposed)return;this.renderQuality==="auto"&&this.resolveRenderProfile("auto")!==this.activeRenderProfile&&this.applyRenderProfile(!1);const e=typeof window<"u"&&(((h=window.visualViewport)==null?void 0:h.width)||window.innerWidth)||0,i=typeof window<"u"&&(((u=window.visualViewport)==null?void 0:u.height)||window.innerHeight)||0,n=this.container.clientWidth>0?this.container.clientWidth:e,a=this.container.clientHeight>0?this.container.clientHeight:i,r=Math.max(Math.round(n||320),1),o=Math.max(Math.round(a||240),1),l=this.computeEffectiveDpr();if(this.currentDpr=l,this.dynamicCamera.setAspect(r,o),r!==this.lastRenderWidth||o!==this.lastRenderHeight||Math.abs(l-this.lastRenderDpr)>.001){this.lastRenderWidth=r,this.lastRenderHeight=o,this.lastRenderDpr=l,this.renderer.setPixelRatio(l),this.renderer.setSize(r,o,!1);const d=new nt;this.renderer.getDrawingBufferSize(d),this.depthShared.uResolution.value.copy(d),this.depthShared.uCameraNear.value=this.dynamicCamera.camera.near,this.depthShared.uCameraFar.value=this.dynamicCamera.camera.far,this.composer&&this.bloomPass&&this.depthTarget&&this.impactPass&&(this.composer.setPixelRatio(l),this.composer.setSize(r,o),this.bloomPass.resolution.set(r,o),this.depthTarget.setSize(Math.max(1,d.x),Math.max(1,d.y)),this.impactPass.uniforms.uAspect.value=r/Math.max(1,o)),t&&r>1&&o>1&&this.renderPipeline()}this.publishTelemetry()}writeFighterTelemetry(t,e){t.id=e.fighterId,t.hp=Math.round(e.hp*100)/100,t.maxHp=e.maxHp,t.beastGauge=Math.round(e.beastGauge*100)/100,t.form=e.isBeast?"beast":"human",t.action=e.action,t.pos[0]=Math.round(e.position[0]*1e3)/1e3,t.pos[1]=Math.round((e.position[1]-this.stageFloorY)*1e3)/1e3,t.pos[2]=Math.round(e.position[2]*1e3)/1e3}publishTelemetry(){this.telemetry.drawCalls=this.renderer.info.render.calls,this.telemetry.triangles=this.renderer.info.render.triangles,this.telemetry.geometries=this.renderer.info.memory.geometries,this.telemetry.textures=this.renderer.info.memory.textures,this.telemetry.renderProfile=this.activeRenderProfile,this.telemetry.renderQuality=this.renderQuality,this.telemetry.dpr=Math.round(this.currentDpr*100)/100;const[t,e]=this.dynamicCamera.getScreenRightXZ();this.telemetry.camRight[0]=Math.round(t*1e3)/1e3,this.telemetry.camRight[1]=Math.round(e*1e3)/1e3,this.telemetry.p1RightSign=this.getP1ScreenRightSign(),window.__BR4_DEBUG__=this.telemetry}async ensureMoveCatalog(){return this.moveCatalogCache?this.moveCatalogCache:(this.catalogPromise||(this.catalogPromise=(async()=>{try{const t=await fetch("./assets/move_catalog.json");if(!t.ok)return{};const e=await t.json(),i={};if(e.fighters)for(const[n,a]of Object.entries(e.fighters))a!=null&&a.actions&&(i[n]=a.actions);return this.moveCatalogCache=i,i}catch{return{}}})()),this.catalogPromise)}async ensureFighterParts(){return this.partsCache?this.partsCache:(this.partsPromise||(this.partsPromise=(async()=>{try{const t=await fetch("./assets/manifest.json");if(!t.ok)return{};const e=await t.json(),i={};if(Array.isArray(e.fighters))for(const n of e.fighters)n!=null&&n.id&&(i[n.id]={humanParts:Array.isArray(n.humanParts)?n.humanParts:[],beastParts:Array.isArray(n.beastParts)?n.beastParts:[],movesetLiteJson:typeof n.movesetLiteJson=="string"?n.movesetLiteJson:void 0,movesetJson:typeof n.movesetJson=="string"?n.movesetJson:void 0});return this.partsCache=i,i}catch{return{}}})()),this.partsPromise)}dispose(){var t,e,i,n,a;this.disposed||(this.disposed=!0,cancelAnimationFrame(this.rafId),this.orientationRafId&&cancelAnimationFrame(this.orientationRafId),this.resizeObserver.disconnect(),window.removeEventListener("resize",this.onWindowResize),window.removeEventListener("orientationchange",this.onOrientationChange),(t=window.visualViewport)==null||t.removeEventListener("resize",this.onVisualViewportResize),this.stageEnv.dispose(),this.p1Rig.dispose(),this.p2Rig.dispose(),this.combatVfx.dispose(),this.fallbackDepthTex.dispose(),(e=this.depthTarget)==null||e.dispose(),(i=this.hdrTarget)==null||i.dispose(),(n=this.bloomPass)==null||n.dispose(),(a=this.composer)==null||a.dispose(),this.renderer.dispose(),this.renderer.domElement.parentNode===this.container&&this.container.removeChild(this.renderer.domElement))}}function Wu(s){if(s.length<44)throw new Error(`WAV buffer too small (${s.length} bytes)`);const t=new DataView(s.buffer,s.byteOffset,s.byteLength),e=String.fromCharCode(s[0],s[1],s[2],s[3]),i=String.fromCharCode(s[8],s[9],s[10],s[11]);if(e!=="RIFF"||i!=="WAVE")throw new Error(`Invalid WAV container: ${e}/${i}`);let n=12,a=0,r=0,o=0,l=-1,c=0;for(;n+8<=s.length;){const g=String.fromCharCode(s[n],s[n+1],s[n+2],s[n+3]),v=t.getUint32(n+4,!0),m=n+8;if(g==="fmt "&&v>=16&&m+16<=s.length)r=t.getUint16(m+2,!0),a=t.getUint32(m+4,!0),o=t.getUint16(m+14,!0);else if(g==="data"){l=m,c=Math.min(v,s.length-m);break}n=m+v+(v&1)}if(l<0||a===0||o!==16)throw new Error(`Unsupported or incomplete WAV format (sr=${a}, bps=${o})`);const h=Math.floor(c/2),u=new Int16Array(h);let d=0,f=0;for(let g=0;g<h;g++){const v=t.getInt16(l+g*2,!0);u[g]=v;const m=v<0?-v:v;m>d&&(d=m),f+=v*v}return{sampleRate:a,channels:r,bitsPerSample:o,samples:u,peakAbs:d,rms:h>0?Math.sqrt(f/h):0}}class Eb{constructor(){_(this,"ctx",null);_(this,"masterGain",null);_(this,"bgmGain",null);_(this,"sfxGain",null);_(this,"manifest",null);_(this,"fallbackUrls",new Map);_(this,"bufferCache",new Map);_(this,"loadingPromises",new Map);_(this,"bgmSource",null);_(this,"currentBgmUrl",null);_(this,"pendingBgmUrl",null);_(this,"bgmToken",0);_(this,"muted",!1);_(this,"masterVolume",.78);_(this,"bgmVolume",.42);_(this,"sfxVolume",.92);_(this,"unlocked",!1);_(this,"silentBufferPlayed",!1);_(this,"unlockListenersBound",!1);_(this,"onUserGesture",()=>{this.unlock()})}init(t,e){var i;if(this.manifest=t,this.fallbackUrls.clear(),e&&e!==t){for(const[n,a]of Object.entries(t.sfx)){const r=e.sfx[n];a&&r&&r!==a&&this.fallbackUrls.set(a,r)}for(let n=0;n<t.bgm.length;n++){const a=(i=t.bgm[n])==null?void 0:i.path,r=e.bgm.find(o=>{var l;return o.id===((l=t.bgm[n])==null?void 0:l.id)})??e.bgm[n];a&&(r!=null&&r.path)&&r.path!==a&&this.fallbackUrls.set(a,r.path)}for(const[n,a]of Object.entries(t.voices)){const r=e.voices[n];a!=null&&a.attack&&(r!=null&&r.attack)&&r.attack!==a.attack&&this.fallbackUrls.set(a.attack,r.attack),a!=null&&a.beast&&(r!=null&&r.beast)&&r.beast!==a.beast&&this.fallbackUrls.set(a.beast,r.beast)}}this.bindUnlockListeners()}bindUnlockListeners(){this.unlockListenersBound||typeof window>"u"||(this.unlockListenersBound=!0,window.addEventListener("touchstart",this.onUserGesture,{capture:!0,passive:!0}),window.addEventListener("pointerdown",this.onUserGesture,{capture:!0,passive:!0}),window.addEventListener("keydown",this.onUserGesture,{capture:!0,passive:!0}))}ensureContext(){if(typeof window>"u")return null;if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;if(!t)return null;this.ctx=new t,this.masterGain=this.ctx.createGain(),this.bgmGain=this.ctx.createGain(),this.sfxGain=this.ctx.createGain(),this.bgmGain.connect(this.masterGain),this.sfxGain.connect(this.masterGain),this.masterGain.connect(this.ctx.destination),this.applyGains()}return this.ctx}applyGains(){!this.masterGain||!this.bgmGain||!this.sfxGain||(this.masterGain.gain.value=this.muted?0:this.masterVolume,this.bgmGain.gain.value=this.bgmVolume,this.sfxGain.gain.value=this.sfxVolume)}onContextRunning(){if(this.unlocked=!0,this.pendingBgmUrl&&!this.bgmSource){const t=this.pendingBgmUrl;this.pendingBgmUrl=null,this.playBgmUrl(t)}}unlock(){const t=this.ensureContext();if(!t)return Promise.resolve();if(!this.silentBufferPlayed)try{const i=t.createBuffer(1,1,22050),n=t.createBufferSource();n.buffer=i,n.connect(t.destination),n.start(0),this.silentBufferPlayed=!0}catch{}const e=t.state==="suspended"?t.resume():null;return e?e.then(()=>{t.state==="running"&&this.onContextRunning()}).catch(()=>{}):(t.state==="running"&&this.onContextRunning(),Promise.resolve())}async preloadCommon(){if(!this.manifest)return;const t=Object.values(this.manifest.sfx).filter(e=>typeof e=="string"&&e.length>0);await Promise.all(t.map(e=>this.loadBuffer(e)))}async preloadFighterVoices(t){if(!this.manifest)return;const e=[];for(const i of t){const n=this.manifest.voices[i];n!=null&&n.attack&&e.push(n.attack),n!=null&&n.beast&&e.push(n.beast)}await Promise.all(e.map(i=>this.loadBuffer(i)))}async fetchAndDecode(t){try{const e=await fetch(t);if(!e.ok)return null;const i=await e.arrayBuffer(),n=this.ensureContext();if(!n)return null;const a=new Uint8Array(i);if(a.length>=12&&a[0]===82&&a[1]===73&&a[2]===70&&a[3]===70)try{const o=Wu(a),l=Math.max(1,o.channels),c=Math.floor(o.samples.length/l);if(c<=0)return null;const h=n.createBuffer(l,c,o.sampleRate);for(let u=0;u<l;u++){const d=h.getChannelData(u);for(let f=0;f<c;f++)d[f]=o.samples[f*l+u]/32768}return h}catch{}return await n.decodeAudioData(i.slice(0))}catch{return null}}async loadBuffer(t){const e=this.bufferCache.get(t);if(e)return e;const i=this.loadingPromises.get(t);if(i)return i;const n=(async()=>{try{let a=await this.fetchAndDecode(t);if(!a){const r=this.fallbackUrls.get(t);r&&r!==t&&(a=this.bufferCache.get(r)??await this.fetchAndDecode(r),a&&this.bufferCache.set(r,a))}return a&&this.bufferCache.set(t,a),a}finally{this.loadingPromises.delete(t)}})();return this.loadingPromises.set(t,n),n}setMuted(t){this.muted=t,this.applyGains()}toggleMute(){return this.setMuted(!this.muted),this.muted}isMuted(){return this.muted}setMasterVolume(t){this.masterVolume=Math.max(0,Math.min(1,t)),this.applyGains()}setBgmVolume(t){this.bgmVolume=Math.max(0,Math.min(1,t)),this.applyGains()}setSfxVolume(t){this.sfxVolume=Math.max(0,Math.min(1,t)),this.applyGains()}playBgmByIndex(t){if(!this.manifest||this.manifest.bgm.length===0)return;const e=this.manifest.bgm[(t%this.manifest.bgm.length+this.manifest.bgm.length)%this.manifest.bgm.length];e&&this.playBgmUrl(e.path)}playBgmForStage(t){if(!this.manifest||this.manifest.bgm.length===0)return;const e=Number.parseInt(t,10),i=Number.isFinite(e)?Math.abs(e-1):0;this.playBgmByIndex(i)}async playBgmUrl(t){if(this.currentBgmUrl===t&&this.bgmSource)return;const e=this.ensureContext();if(!e)return;if(!this.unlocked&&e.state==="suspended"){this.pendingBgmUrl=t;return}const i=++this.bgmToken,n=await this.loadBuffer(t);if(!n||i!==this.bgmToken||(this.stopBgm(),!this.bgmGain))return;const a=e.createBufferSource();a.buffer=n,a.loop=!0,a.connect(this.bgmGain),a.onended=()=>{this.bgmSource===a&&(this.bgmSource=null)};try{a.start(0),this.bgmSource=a,this.currentBgmUrl=t,this.pendingBgmUrl=null}catch{this.pendingBgmUrl=t}}stopBgm(){if(this.bgmSource){try{this.bgmSource.stop()}catch{}this.bgmSource.disconnect(),this.bgmSource=null}this.currentBgmUrl=null}playSfx(t,e=1,i=.04){if(!this.manifest||this.muted)return;const n=this.manifest.sfx[t];if(!n)return;const a=1+(Math.random()*2-1)*i;this.playOneShot(n,e,a)}playVoice(t,e,i=.9){if(!this.manifest||this.muted)return;const n=this.manifest.voices[t],a=e==="beast"?(n==null?void 0:n.beast)??(n==null?void 0:n.attack):(n==null?void 0:n.attack)??(n==null?void 0:n.beast);if(!a)return;const r=1+(Math.random()*2-1)*.05;this.playOneShot(a,i,r)}async playOneShot(t,e=1,i=1){const n=this.ensureContext();if(!n||!this.sfxGain||n.state==="suspended")return;const a=await this.loadBuffer(t);if(!a||!this.sfxGain)return;const r=n.createBufferSource();if(r.buffer=a,r.playbackRate.value=Math.max(.5,Math.min(2,i)),Math.abs(e-1)>.01){const o=n.createGain();o.gain.value=Math.max(0,Math.min(2,e)),r.connect(o),o.connect(this.sfxGain)}else r.connect(this.sfxGain);try{r.start(0)}catch{}}playCombatEvents(t,e){var i;for(const n of t)switch(n.type){case"round_start":this.playSfx("roundChime",.9,0),(i=this.manifest)!=null&&i.sfx.announcerReady&&this.playSfx("announcerReady",.85,0);break;case"swing":{this.playSfx(n.isHeavy||n.isBeast?"heavySwing":"lightSwing",.72,.06);const a=e[n.slot];Math.random()<.55&&this.playVoice(a.fighterId,n.isBeast?"beast":"attack",.75);break}case"hit":n.isCounterHit?this.playSfx("counterHit",1,.02):this.playSfx(n.isHeavy||n.isBeast?"heavyHit":"lightHit",.95,.05);break;case"block":this.playSfx("guardClang",.85,.04);break;case"guard_break":this.playSfx("guardBreak",1,.02);break;case"throw":this.playSfx("throwGrab",.9,.03);break;case"wall_splat":this.playSfx("heavyHit",1,.04);break;case"beast_transform":this.playSfx("beastTransform",1,.02),this.playVoice(n.fighterId,"beast",1);break;case"beast_drive":this.playSfx("beastDrive",1,.02),this.playVoice(n.fighterId,"beast",1);break;case"round_ko":this.playSfx("ko",1,0);break;case"round_timeout":this.playSfx("roundChime",.9,0);break}}dispose(){this.stopBgm(),this.unlockListenersBound&&typeof window<"u"&&(window.removeEventListener("touchstart",this.onUserGesture,{capture:!0}),window.removeEventListener("pointerdown",this.onUserGesture,{capture:!0}),window.removeEventListener("keydown",this.onUserGesture,{capture:!0}),this.unlockListenersBound=!1),this.ctx&&(this.ctx.close(),this.ctx=null),this.bufferCache.clear(),this.loadingPromises.clear(),this.fallbackUrls.clear()}}const Ab=10,Rb=14,Oa=["punch","kick","beast","guard","throw","beast_drive"];function yi(s=!1){return{punch:s,kick:s,beast:s,guard:s,throw:s,beast_drive:s}}function Ha(){return{prevHeld:yi(!1),bufferedUntilFrame:{punch:-100,kick:-100,beast:-100,guard:-100,throw:-100,beast_drive:-100},dashForwardUntilFrame:-100,dashBackUntilFrame:-100,pendingTouchDash:0,tap:{lastForwardPressFrame:-100,lastBackPressFrame:-100,wasForward:!1,wasBack:!1,releasedSinceForwardPress:!0,releasedSinceBackPress:!0},touchButtons:yi(!1),pendingTouchPress:yi(!1),pendingTouchMacro:null,touchMoveX:0,touchUp:!1,touchDown:!1,touchSidestepLeft:!1,touchSidestepRight:!1}}class Xu{constructor(t={}){_(this,"mode");_(this,"bufferFrames");_(this,"doubleTapWindowFrames");_(this,"keysDown",new Set);_(this,"players",[Ha(),Ha()]);_(this,"attached",!1);_(this,"onKeyDown",t=>{this.keysDown.add(t.code)});_(this,"onKeyUp",t=>{this.keysDown.delete(t.code)});_(this,"onWindowBlur",()=>{this.keysDown.clear(),this.clearTouchInputs(0),this.clearTouchInputs(1)});this.mode=t.mode??"arcade",this.bufferFrames=t.bufferFrames??Ab,this.doubleTapWindowFrames=t.doubleTapWindowFrames??Rb}setMode(t){this.mode=t}attach(){this.attached||typeof window>"u"||(window.addEventListener("keydown",this.onKeyDown),window.addEventListener("keyup",this.onKeyUp),window.addEventListener("blur",this.onWindowBlur),this.attached=!0)}detach(){!this.attached||typeof window>"u"||(window.removeEventListener("keydown",this.onKeyDown),window.removeEventListener("keyup",this.onKeyUp),window.removeEventListener("blur",this.onWindowBlur),this.keysDown.clear(),this.attached=!1)}resetBuffers(){this.keysDown.clear(),this.players[0]=Ha(),this.players[1]=Ha()}setKey(t,e){e?this.keysDown.add(t):this.keysDown.delete(t)}setTouchDirection(t,e,i){const n=this.players[t];n.touchMoveX=Math.max(-1,Math.min(1,Number.isFinite(e)?e:0)),(i==null?void 0:i.up)!==void 0&&(n.touchUp=i.up),(i==null?void 0:i.down)!==void 0&&(n.touchDown=i.down),(i==null?void 0:i.sidestepLeft)!==void 0&&(n.touchSidestepLeft=i.sidestepLeft),(i==null?void 0:i.sidestepRight)!==void 0&&(n.touchSidestepRight=i.sidestepRight)}setTouchButton(t,e,i){const n=this.players[t];i&&!n.touchButtons[e]&&(n.pendingTouchPress[e]=!0),n.touchButtons[e]=i}triggerTouchMacro(t,e){const i=this.players[t];i.pendingTouchPress.kick=!0,i.pendingTouchMacro=e}preserveBuffersDuringHitstop(){for(const t of this.players){for(const e of Oa)t.bufferedUntilFrame[e]>=0&&(t.bufferedUntilFrame[e]+=1);t.dashForwardUntilFrame>=0&&(t.dashForwardUntilFrame+=1),t.dashBackUntilFrame>=0&&(t.dashBackUntilFrame+=1)}}triggerTouchDash(t,e){this.players[t].pendingTouchDash=e}clearTouchInputs(t){const e=this.players[t];e.touchMoveX=0,e.touchUp=!1,e.touchDown=!1,e.touchSidestepLeft=!1,e.touchSidestepRight=!1,e.pendingTouchDash=0,e.pendingTouchMacro=null;for(const i of Oa)e.touchButtons[i]=!1,e.pendingTouchPress[i]=!1}consumeButton(t,e){this.players[t].bufferedUntilFrame[e]=-100}consumeDash(t){this.players[t].dashForwardUntilFrame=-100,this.players[t].dashBackUntilFrame=-100}readGamepad(t){var b,y,x,C,E,A,L,w,M,D,B,k;const e={x:0,up:!1,down:!1,sidestepLeft:!1,sidestepRight:!1,buttons:yi(!1)};if(typeof navigator>"u"||typeof navigator.getGamepads!="function")return e;const i=navigator.getGamepads(),n=i==null?void 0:i[t];if(!n||!n.connected)return e;const a=.28,r=n.axes[0]??0,o=n.axes[1]??0,l=((b=n.buttons[12])==null?void 0:b.pressed)??!1,c=((y=n.buttons[13])==null?void 0:y.pressed)??!1,h=((x=n.buttons[14])==null?void 0:x.pressed)??!1,u=((C=n.buttons[15])==null?void 0:C.pressed)??!1;let d=Math.abs(r)>a?r:0;h&&(d=-1),u&&(d=1);const f=l||o<-.55,g=c||o>.55,v=(((E=n.buttons[6])==null?void 0:E.pressed)??!1)||(n.axes[3]??0)<-.6,m=(((A=n.buttons[7])==null?void 0:A.pressed)??!1)||(n.axes[3]??0)>.6,p={punch:((L=n.buttons[2])==null?void 0:L.pressed)??!1,kick:((w=n.buttons[0])==null?void 0:w.pressed)??!1,beast:((M=n.buttons[1])==null?void 0:M.pressed)??!1,throw:((D=n.buttons[3])==null?void 0:D.pressed)??!1,guard:((B=n.buttons[4])==null?void 0:B.pressed)??!1,beast_drive:((k=n.buttons[5])==null?void 0:k.pressed)??!1};return{x:d,up:f,down:g,sidestepLeft:v,sidestepRight:m,buttons:p}}sampleFrame(t,e,i=t===0?1:-1){const n=this.players[t],a=this.keysDown,r=this.mode!=="versus2p";let o=0,l=!1,c=!1,h=!1,u=!1;const d=yi(!1);t===0?((a.has("KeyA")||r&&a.has("ArrowLeft"))&&(o-=1),(a.has("KeyD")||r&&a.has("ArrowRight"))&&(o+=1),l=a.has("KeyW")||r&&a.has("ArrowUp"),c=a.has("KeyS")||r&&a.has("ArrowDown"),h=a.has("KeyQ"),u=a.has("KeyE"),d.punch=a.has("KeyJ"),d.kick=a.has("KeyK"),d.beast=a.has("KeyL"),d.guard=a.has("KeyI"),d.throw=a.has("KeyU"),d.beast_drive=a.has("KeyO")):(a.has("ArrowLeft")&&(o-=1),a.has("ArrowRight")&&(o+=1),l=a.has("ArrowUp"),c=a.has("ArrowDown"),h=a.has("Numpad7")||a.has("BracketLeft"),u=a.has("Numpad9")||a.has("BracketRight"),d.punch=a.has("Numpad1")||a.has("KeyN"),d.kick=a.has("Numpad2")||a.has("KeyM"),d.beast=a.has("Numpad3")||a.has("Comma"),d.guard=a.has("Numpad5")||a.has("Period"),d.throw=a.has("Numpad4")||a.has("KeyH"),d.beast_drive=a.has("Numpad6")||a.has("KeyY"));const f=this.readGamepad(t);Math.abs(f.x)>Math.abs(o)&&(o=f.x),l=l||f.up,c=c||f.down,h=h||f.sidestepLeft,u=u||f.sidestepRight;for(const A of Oa)d[A]=d[A]||f.buttons[A]||n.touchButtons[A];Math.abs(n.touchMoveX)>Math.abs(o)&&(o=n.touchMoveX),l=l||n.touchUp,c=c||n.touchDown,h=h||n.touchSidestepLeft,u=u||n.touchSidestepRight,o=Math.max(-1,Math.min(1,o));const g=i>=0?1:-1,v=o*g;let m=v>.3,p=v<-.3;const b=n.pendingTouchMacro;n.pendingTouchMacro=null,b==="sweep"?(c=!0,l=!1):b==="launcher"&&(m=!0,p=!1,c=!1,l=!1),n.pendingTouchDash!==0&&(n.pendingTouchDash*g>0?n.dashForwardUntilFrame=e+this.bufferFrames:n.dashBackUntilFrame=e+this.bufferFrames,n.pendingTouchDash=0);const y=n.tap;m?!y.wasForward&&y.releasedSinceForwardPress&&(e-y.lastForwardPressFrame<=this.doubleTapWindowFrames?(n.dashForwardUntilFrame=e+this.bufferFrames,y.lastForwardPressFrame=-100):y.lastForwardPressFrame=e,y.releasedSinceForwardPress=!1):y.releasedSinceForwardPress=!0,y.wasForward=m,p?!y.wasBack&&y.releasedSinceBackPress&&(e-y.lastBackPressFrame<=this.doubleTapWindowFrames?(n.dashBackUntilFrame=e+this.bufferFrames,y.lastBackPressFrame=-100):y.lastBackPressFrame=e,y.releasedSinceBackPress=!1):y.releasedSinceBackPress=!0,y.wasBack=p;const x=yi(!1),C=yi(!1);for(const A of Oa){const L=n.pendingTouchPress[A];n.pendingTouchPress[A]=!1;const w=d[A]&&!n.prevHeld[A]||L;x[A]=w,w&&(n.bufferedUntilFrame[A]=e+this.bufferFrames),C[A]=e<=n.bufferedUntilFrame[A],n.prevHeld[A]=d[A]}return{frame:e,dir:{forward:m,back:p,up:l,down:c,sidestepLeft:h,sidestepRight:u,rawX:o,rawZ:0},held:d,pressed:x,buffered:C,dashForwardTriggered:e<=n.dashForwardUntilFrame,dashBackTriggered:e<=n.dashBackUntilFrame}}}function Cb(s=0){return{frame:s,dir:{forward:!1,back:!1,up:!1,down:!1,sidestepLeft:!1,sidestepRight:!1,rawX:0,rawZ:0},held:yi(!1),pressed:yi(!1),buffered:yi(!1),dashForwardTriggered:!1,dashBackTriggered:!1}}function Fs(){return{guardFramesRemaining:0,sidestepFramesRemaining:0,sidestepDir:"left",queuedCombo:[],comboPaceCooldown:0,retreatFramesRemaining:0}}const Pb={easy:{reactionGuardChance:.18,crouchGuardLowChance:.1,sidestepChance:.015,aggressionRate:.055,comboLengthMax:2,throwChanceVsGuard:.08,beastDriveChance:.25,whiffPunishChance:.2},normal:{reactionGuardChance:.52,crouchGuardLowChance:.45,sidestepChance:.04,aggressionRate:.11,comboLengthMax:3,throwChanceVsGuard:.28,beastDriveChance:.65,whiffPunishChance:.55},hard:{reactionGuardChance:.84,crouchGuardLowChance:.78,sidestepChance:.085,aggressionRate:.18,comboLengthMax:3,throwChanceVsGuard:.52,beastDriveChance:.95,whiffPunishChance:.88}};class Lb{constructor(){_(this,"memory",[Fs(),Fs()])}reset(t){t===void 0?(this.memory[0]=Fs(),this.memory[1]=Fs()):this.memory[t]=Fs()}decide(t,e,i,n,a,r){const o=Cb(n),l=this.memory[t.slot],c=Pb[i],h=e.position[0]-t.position[0],u=e.position[2]-t.position[2],d=Math.hypot(h,u),f=e.action==="attack"||e.action==="beast_attack"||e.action==="beast_drive",g=e.action==="guard_high"||e.action==="guard_mid"||e.action==="guard_low"||e.action==="blockstun",v=e.action==="hitstun"||e.action==="launch"||e.action==="juggle"||e.action==="guard_break"||e.action==="wall_splat";if(l.guardFramesRemaining>0&&(l.guardFramesRemaining-=1),l.sidestepFramesRemaining>0&&(l.sidestepFramesRemaining-=1),l.comboPaceCooldown>0&&(l.comboPaceCooldown-=1),l.retreatFramesRemaining>0&&(l.retreatFramesRemaining-=1),l.queuedCombo.length>0&&l.comboPaceCooldown<=0)if(t.action==="attack"||t.action==="beast_attack"){if(t.actionFrame>=6&&d<=2.35){const m=l.queuedCombo.shift();return o.held[m]=!0,o.pressed[m]=!0,o.buffered[m]=!0,l.comboPaceCooldown=4,o}}else(t.action==="idle"||t.action==="walk_fwd")&&(l.queuedCombo.length=0);if(f&&d<2.55&&l.guardFramesRemaining<=0&&(a()<c.reactionGuardChance?l.guardFramesRemaining=i==="easy"?10:16:a()<c.sidestepChance*2.5&&(l.sidestepFramesRemaining=14,l.sidestepDir=a()<.5?"left":"right")),l.guardFramesRemaining>0)return o.held.guard=!0,o.buffered.guard=!0,e.isCrouching&&a()<c.crouchGuardLowChance&&(o.dir.down=!0),o;if(t.beastGauge>=100&&d<=2.4&&!e.isInvulnerable&&a()<c.beastDriveChance)return o.held.beast_drive=!0,o.pressed.beast_drive=!0,o.buffered.beast_drive=!0,o;if(!t.isBeast&&t.beastGauge>=60&&d>1.75&&t.transformCooldownFrames<=0&&a()<(i==="easy"?.04:.14))return o.held.beast=!0,o.pressed.beast=!0,o.buffered.beast=!0,o;if(l.sidestepFramesRemaining>0)return l.sidestepDir==="left"?o.dir.sidestepLeft=!0:o.dir.sidestepRight=!0,o;if(l.retreatFramesRemaining>0)return o.dir.back=!0,o.dir.rawX=-r,o;if(d<=1.95){if(g&&d<=1.48&&a()<c.throwChanceVsGuard)return o.held.throw=!0,o.pressed.throw=!0,o.buffered.throw=!0,o;if(v?a()<c.whiffPunishChance:a()<c.aggressionRate){const b=a();return t.isBeast&&b<.55?(o.held.beast=!0,o.pressed.beast=!0,o.buffered.beast=!0,l.queuedCombo=c.comboLengthMax>=3?["beast","beast"]:["beast"],l.comboPaceCooldown=5):b<.48?(o.held.punch=!0,o.pressed.punch=!0,o.buffered.punch=!0,c.comboLengthMax>=3?l.queuedCombo=a()<.5?["punch","punch"]:["punch","kick"]:l.queuedCombo=["punch"],l.comboPaceCooldown=5):b<.72?(o.held.kick=!0,o.pressed.kick=!0,o.buffered.kick=!0,l.queuedCombo=["kick"],l.comboPaceCooldown=6):b<.88?(o.dir.forward=!0,o.dir.rawX=r,o.held.kick=!0,o.pressed.kick=!0,o.buffered.kick=!0):(o.dir.down=!0,o.held.kick=!0,o.pressed.kick=!0,o.buffered.kick=!0),o}const p=a();return p<c.sidestepChance?(l.sidestepFramesRemaining=12,l.sidestepDir=a()<.5?"left":"right"):d<1.05&&p<.25?l.retreatFramesRemaining=10:d>1.58&&(o.dir.forward=!0,o.dir.rawX=r),o}return d>3.2&&a()<(i==="hard"?.14:.05)&&(o.dashForwardTriggered=!0),o.dir.forward=!0,o.dir.rawX=r,o}}const Db=100;function Ib(s,t){const e=t.center[0]-s.center[0],i=t.center[1]-s.center[1],n=t.center[2]-s.center[2],a=e*e+i*i+n*n,r=s.radius+t.radius;if(a>r*r)return{hit:!1,point:[0,0,0],normal:[0,1,0]};const o=Math.sqrt(a),l=o>1e-4?e/o:0,c=o>1e-4?i/o:1,h=o>1e-4?n/o:0,u=s.radius/Math.max(1e-4,r),d=s.center[0]+e*u,f=s.center[1]+i*u,g=s.center[2]+n*u;return{hit:!0,point:[d,f,g],normal:[l,c,h]}}function he(s){const[t,e,i]=s.position;if(s.action==="knockdown"||s.action==="ko")return[{center:[t,e+.32,i],radius:.42,boneId:3,boneName:"J_HIP",label:"ground_hurt"}];const n=s.isCrouching?.34:0,a=Math.sin(s.facingYaw),r=Math.cos(s.facingYaw);return[{center:[t,e+.48-n*.25,i],radius:.34,boneId:16,boneName:"J_LLEGR",label:"low_hurt"},{center:[t+a*.05,e+1.02-n*.6,i+r*.05],radius:.38,boneId:5,boneName:"J_BREAST",label:"mid_hurt"},{center:[t+a*.08,e+1.48-n*.85,i+r*.08],radius:.28,boneId:6,boneName:"J_HEAD",label:"high_hurt"}]}function Fb(s,t){if(!t)return[];if(s.action!=="attack"&&s.action!=="beast_attack"&&s.action!=="beast_drive"&&s.action!=="throw_startup")return[];const e=t.startupFrames,i=e+t.activeFrames;if(s.actionFrame<e||s.actionFrame>=i)return[];const n=Math.sin(s.facingYaw),a=Math.cos(s.facingYaw),[r,o,l]=s.position;let c=1.15;t.hitLevel==="high"?c=1.42:t.hitLevel==="low"?c=.42:t.hitLevel==="throw"&&(c=1.08);const h=t.range*.62;return[{center:[r+n*h,o+c,l+a*h],radius:t.hitboxRadius,boneId:t.hitBoneTag,label:t.id}]}function kb(s,t){return t==="unblockable"||t==="throw"||s.isAirborne||!(s.isBlocking||s.action==="guard_high"||s.action==="guard_mid"||s.action==="guard_low"||s.action==="blockstun")?!1:t==="low"?s.isCrouching||s.action==="guard_low":t==="mid"?!s.isCrouching:!0}function Dh(s,t,e,i){const n=[];if(s.hasHitCurrentMove||t.isInvulnerable||t.action==="ko")return{hitstopFrames:0,events:n};if(t.action==="knockdown"||t.action==="wakeup"||t.action==="throw_victim")return{hitstopFrames:0,events:n};let a=null,r=[0,1,0];for(const x of s.activeHitboxes){for(const C of t.hurtboxes){if(e.hitLevel==="high"&&t.isCrouching&&!t.isBlocking&&t.action==="crouch")continue;const E=Ib(x,C);if(E.hit){a=E.point,r=E.normal;break}}if(a)break}if(!a)return{hitstopFrames:0,events:n};s.hasHitCurrentMove=!0;const o=t.position[0]-s.position[0],l=t.position[2]-s.position[2],c=Math.hypot(o,l),h=c>1e-4?o/c:Math.sin(s.facingYaw),u=c>1e-4?l/c:Math.cos(s.facingYaw);if(e.hitLevel==="throw"){if(t.isAirborne)return{hitstopFrames:0,events:n};s.action="throw_exec",s.actionFrame=0,s.actionDuration=28,s.beastGauge=Math.min(s.maxBeastGauge,s.beastGauge+(e.beastGaugeGainOnHit??10));const x=Math.round(e.damage*(s.isBeast?1.15:1));return t.hp=Math.max(0,t.hp-x),t.redHp=Math.max(t.hp,t.redHp-x*.45),t.beastGauge=Math.min(t.maxBeastGauge,t.beastGauge+7),t.action="throw_victim",t.actionFrame=0,t.actionDuration=28,t.knockdownFrames=42,t.velocity[0]=h*e.knockback,t.velocity[1]=4.2,t.velocity[2]=u*e.knockback,t.isAirborne=!0,t.isBlocking=!1,t.comboCount=0,n.push({type:"throw",attacker:s.slot,defender:t.slot,point:a,damage:x}),{hitstopFrames:5,events:n}}if(kb(t,e.hitLevel)){const x=s.isBeast?1.25:1,C=Math.round(e.guardDamage*x),E=Math.round(e.chipDamage*x);if(t.guardMeter=Math.max(0,t.guardMeter-C),E>0){const A=e.category==="beast_drive"?0:1;t.hp=Math.max(A,t.hp-E),t.redHp=Math.max(t.hp,t.redHp)}return t.velocity[0]=h*e.knockback*.5,t.velocity[2]=u*e.knockback*.5,s.beastGauge=Math.min(s.maxBeastGauge,s.beastGauge+3),t.beastGauge=Math.min(t.maxBeastGauge,t.beastGauge+4),t.guardMeter<=0?(t.action="guard_break",t.actionFrame=0,t.actionDuration=38,t.hitstunFrames=38,t.guardMeter=Db,t.isBlocking=!1,n.push({type:"guard_break",attacker:s.slot,defender:t.slot,point:a}),{hitstopFrames:7,events:n}):(t.action="blockstun",t.actionFrame=0,t.actionDuration=e.blockstunFrames,t.blockstunFrames=e.blockstunFrames,n.push({type:"block",attacker:s.slot,defender:t.slot,point:a,guardDamage:C,chipDamage:E,hitLevel:e.hitLevel,guardRemaining:t.guardMeter}),{hitstopFrames:3,events:n})}const d=t.counterHitActive||t.action==="attack"||t.action==="beast_attack"||t.action==="throw_startup",f=s.isBeast?(i==null?void 0:i.beastAttackBonus)??1.2:1,g=d?1.25:1,v=t.comboCount+1,m=Math.max(.45,1-(v-1)*.08),p=Math.max(1,Math.round(e.damage*f*g*m));t.hp=Math.max(0,t.hp-p),t.redHp=Math.max(t.hp,t.redHp-p*.42),t.comboCount=v,t.comboDamage+=p,t.isBlocking=!1,!s.isBeast&&e.category!=="beast_drive"&&(s.beastGauge=Math.min(s.maxBeastGauge,s.beastGauge+(e.beastGaugeGainOnHit??7))),t.beastGauge=Math.min(t.maxBeastGauge,t.beastGauge+5);const b=Math.min(8,Math.max(3,(e.hitstopFrames??4)+(d?2:0)+(s.isBeast?1:0))),y=e.launchVelocityY??(d&&e.damage>=14?7.2:0);if(y>0||t.isAirborne){const x=y>0?y:Math.max(4.8,6.2-t.juggleCount*.7);t.action=t.isAirborne?"juggle":"launch",t.actionFrame=0,t.actionDuration=34,t.hitstunFrames=34,t.juggleCount+=1,t.isAirborne=!0,t.velocity[0]=h*Math.max(2,e.knockback*.7),t.velocity[1]=x,t.velocity[2]=u*Math.max(2,e.knockback*.7),n.push({type:"launch",attacker:s.slot,defender:t.slot,point:a})}else if(e.causesKnockdown||e.causesSweep||t.hp<=0)t.action="knockdown",t.actionFrame=0,t.actionDuration=40,t.knockdownFrames=40,t.hitstunFrames=40,t.velocity[0]=h*e.knockback,t.velocity[1]=e.causesSweep?2.4:3.2,t.velocity[2]=u*e.knockback,t.isAirborne=!0,n.push({type:"knockdown",defender:t.slot,point:a,isSweep:!!e.causesSweep});else{const x=e.hitstunFrames+(d?4:0);t.action="hitstun",t.actionFrame=0,t.actionDuration=x,t.hitstunFrames=x,t.velocity[0]=h*e.knockback,t.velocity[2]=u*e.knockback}return n.push({type:"hit",attacker:s.slot,defender:t.slot,point:a,normal:r,damage:p,hitLevel:e.hitLevel,isCounterHit:d,isBeast:s.isBeast||e.category==="beast"||e.category==="beast_drive",isHeavy:e.damage>=14||!!e.causesKnockdown||e.category==="beast_drive",hitstopFrames:b,moveName:e.name,comboCount:t.comboCount}),{hitstopFrames:b,events:n}}const Nb=22,Ub=180,Bb=.42;function Ih(s,t,e,i,n,a){const r=t.maxHp??Ub,o=i[0]-e[0],l=i[2]-e[2],c=Math.atan2(o,l),h={slot:s,fighterId:t.id,displayName:t.name,beastName:t.beastName,isHumanControlled:n,aiDifficulty:a,position:[e[0],e[1],e[2]],velocity:[0,0,0],facingYaw:c,hp:r,maxHp:r,redHp:r,beastGauge:0,maxBeastGauge:100,isBeast:!1,beastFormTime:0,guardMeter:100,maxGuardMeter:100,action:"idle",actionFrame:0,actionDuration:80,moveId:0,moveCatalogId:null,moveName:null,moveCategory:null,comboCount:0,comboDamage:0,comboStep:0,isAirborne:!1,isCrouching:!1,isBlocking:!1,isInvulnerable:!1,hitstunFrames:0,blockstunFrames:0,knockdownFrames:0,juggleCount:0,counterHitActive:!1,pushRadius:t.pushRadius??Bb,hurtboxes:[],activeHitboxes:[],animTimeSec:0,animBlendAlpha:1,transformCooldownFrames:0,hasHitCurrentMove:!1};return h.hurtboxes=he(h),h}function Zi(s,t,e,i){s.action=t.category==="beast_drive"?"beast_drive":t.category==="beast"?"beast_attack":t.category==="throw"?"throw_startup":"attack",s.actionFrame=0,s.actionDuration=t.startupFrames+t.activeFrames+t.recoveryFrames,s.moveId=t.motId,s.moveCatalogId=t.id,s.moveName=t.name,s.moveCategory=t.category,s.comboStep=e,s.hasHitCurrentMove=!1,s.isBlocking=!1,s.isCrouching=t.causesSweep??!1,s.counterHitActive=!0,s.isInvulnerable=t.category==="beast_drive",s.animTimeSec=0,i.push({type:"swing",slot:s.slot,position:[s.position[0],s.position[1]+1,s.position[2]],isBeast:s.isBeast||t.category==="beast"||t.category==="beast_drive",isHeavy:t.damage>=14||t.category==="beast_drive",category:t.category,moveName:t.name})}function Ob(s,t,e){const i=s.cancelRoutes;if(!i||i.length===0)return null;if(e&&t.buffered.beast){const n=i.find(a=>a.startsWith("b"));if(n)return n}if(t.buffered.kick){if(t.dir.down&&i.includes("k2_sweep"))return"k2_sweep";const n=i.find(a=>a.startsWith("k")||a==="pk_roundhouse");if(n)return n}if(t.buffered.punch){const n=i.find(a=>a.startsWith("p"));if(n)return n}return t.buffered.throw&&i.includes("throw_basic")?"throw_basic":null}function Fh(s,t,e,i,n){if(s.isAirborne||!s.beastGauge||s.beastGauge<100)return!1;const a=e.get("beast_drive_super");return a?(i("beast_drive"),s.beastGauge=0,s.isBeast||(s.isBeast=!0,n.push({type:"beast_transform",slot:s.slot,fighterId:s.fighterId,position:[...s.position],toBeast:!0})),n.push({type:"beast_drive",slot:s.slot,fighterId:s.fighterId,position:[...s.position],targetPosition:[...t.position]}),Zi(s,a,1,n),s.hurtboxes=he(s),!0):!1}function kh(s,t,e){return s.isAirborne||s.isBeast||s.beastGauge<50||s.transformCooldownFrames>0?!1:(t("beast"),s.isBeast=!0,s.beastFormTime=0,s.action="transform",s.actionFrame=0,s.actionDuration=18,s.isInvulnerable=!0,s.isBlocking=!1,s.isCrouching=!1,s.transformCooldownFrames=24,e.push({type:"beast_transform",slot:s.slot,fighterId:s.fighterId,position:[...s.position],toBeast:!0}),s.hurtboxes=he(s),!0)}function $n(s,t){const e=Hb(s,t);if(s.isBeast&&s.action!=="ko"&&s.action!=="victory"&&s.action!=="beast_drive"?(s.beastFormTime+=t.dt,s.beastGauge=Math.max(0,s.beastGauge-2.2*t.dt),s.hp>0&&s.hp<s.redHp&&(s.hp=Math.min(s.redHp,s.hp+4.5*t.dt)),s.beastGauge<=0&&(s.action==="idle"||s.action==="walk_fwd"||s.action==="walk_back"||s.action==="crouch"||s.action==="guard_high"||s.action==="guard_low")&&(s.isBeast=!1,e.push({type:"beast_transform",slot:s.slot,fighterId:s.fighterId,position:[...s.position],toBeast:!1}))):(s.action==="idle"||s.action==="walk_fwd"||s.action==="walk_back")&&(s.guardMeter=Math.min(s.maxGuardMeter,s.guardMeter+8*t.dt)),s.moveCatalogId===null){const i=t.moves.getActionMotId(s.action);i!==null&&(s.moveId=i)}return e}function Hb(s,t){const e=[],{dt:i,config:n,opponent:a,input:r,moves:o,allowControl:l}=t;s.animTimeSec+=i,s.transformCooldownFrames>0&&(s.transformCooldownFrames-=1);const c=a.position[0]-s.position[0],h=a.position[2]-s.position[2],u=Math.hypot(c,h),d=u>1e-4?c/u:Math.sin(s.facingYaw),f=u>1e-4?h/u:Math.cos(s.facingYaw),g=f,v=-d;if((s.isAirborne||s.velocity[1]!==0)&&(s.velocity[1]-=Nb*i),s.action==="ko"||s.action==="victory")return s.actionFrame+=1,s.activeHitboxes=[],s.isBlocking=!1,s.counterHitActive=!1,s.velocity[0]*=.85,s.velocity[2]*=.85,s.position[0]+=s.velocity[0]*i,s.position[1]+=s.velocity[1]*i,s.position[2]+=s.velocity[2]*i,s.hurtboxes=he(s),e;if(s.action==="transform")return s.actionFrame+=1,s.activeHitboxes=[],s.velocity[0]*=.8,s.velocity[2]*=.8,s.actionFrame>=s.actionDuration&&(s.action="idle",s.actionFrame=0,s.moveId=0,s.isInvulnerable=!1),s.hurtboxes=he(s),e;if(s.action==="throw_exec"||s.action==="throw_victim")return s.actionFrame+=1,s.activeHitboxes=[],s.isBlocking=!1,s.velocity[0]*=.9,s.velocity[2]*=.9,s.position[0]+=s.velocity[0]*i,s.position[1]+=s.velocity[1]*i,s.position[2]+=s.velocity[2]*i,s.actionFrame>=s.actionDuration&&(s.action==="throw_victim"?(s.action="knockdown",s.actionFrame=0,s.actionDuration=28,s.knockdownFrames=28):(s.action="idle",s.actionFrame=0,s.moveId=0,s.moveCatalogId=null)),s.hurtboxes=he(s),e;if(s.action==="hitstun"||s.action==="blockstun"||s.action==="guard_break"||s.action==="wall_splat"||s.action==="launch"||s.action==="juggle"||s.action==="knockdown"||s.action==="wakeup")return s.actionFrame+=1,s.activeHitboxes=[],s.counterHitActive=!1,s.action!=="launch"&&s.action!=="juggle"?(s.velocity[0]*=.84,s.velocity[2]*=.84):(s.velocity[0]*=.96,s.velocity[2]*=.96),s.position[0]+=s.velocity[0]*i,s.position[1]+=s.velocity[1]*i,s.position[2]+=s.velocity[2]*i,s.action==="launch"||s.action==="juggle"?!s.isAirborne&&s.actionFrame>3&&s.velocity[1]<=0&&(s.action="knockdown",s.actionFrame=0,s.actionDuration=34,s.knockdownFrames=34,s.juggleCount=0,e.push({type:"knockdown",defender:s.slot,point:[s.position[0],s.position[1]+.3,s.position[2]],isSweep:!1})):s.action==="knockdown"?s.actionFrame>=s.actionDuration&&!s.isAirborne&&(s.hp<=0?(s.action="ko",s.actionFrame=0):(s.action="wakeup",s.actionFrame=0,s.actionDuration=12,s.isInvulnerable=!0,s.comboCount=0,s.comboDamage=0,s.juggleCount=0)):s.action==="wall_splat"?s.actionFrame>=s.actionDuration&&(s.action="knockdown",s.actionFrame=0,s.actionDuration=28,s.knockdownFrames=28):s.action==="wakeup"?s.actionFrame>=s.actionDuration&&(s.action="idle",s.actionFrame=0,s.moveId=0,s.isInvulnerable=!1):s.action==="blockstun"?(s.blockstunFrames=Math.max(0,s.blockstunFrames-1),s.blockstunFrames<=0&&(s.action=l&&r.held.guard?r.dir.down?"guard_low":"guard_high":"idle",s.actionFrame=0,s.moveId=0,s.isBlocking=s.action==="guard_low"||s.action==="guard_high")):(s.hitstunFrames=Math.max(0,s.hitstunFrames-1),s.hitstunFrames<=0&&(s.action="idle",s.actionFrame=0,s.moveId=0,s.comboCount=0,s.comboDamage=0,s.juggleCount=0)),s.hurtboxes=he(s),e;if(s.action==="attack"||s.action==="beast_attack"||s.action==="beast_drive"||s.action==="throw_startup"){s.actionFrame+=1;const p=o.get(s.moveCatalogId);if(p){if(s.counterHitActive=s.actionFrame<p.startupFrames+p.activeFrames,s.action==="beast_drive"&&s.actionFrame>10&&(s.isInvulnerable=!1),s.actionFrame<=p.startupFrames+2&&p.forwardStepSpeed){const y=p.forwardStepSpeed;s.velocity[0]=d*y,s.velocity[2]=f*y}else s.velocity[0]*=.8,s.velocity[2]*=.8;s.position[0]+=s.velocity[0]*i,s.position[1]+=s.velocity[1]*i,s.position[2]+=s.velocity[2]*i,s.activeHitboxes=Fb(s,p);const b=p.cancelWindowStart??p.startupFrames+1;if(l&&s.actionFrame>=b){if(s.action!=="beast_drive"&&(r.buffered.beast_drive&&Fh(s,a,o,t.consumeButton,e)||r.buffered.beast&&kh(s,t.consumeButton,e)))return e;const y=Ob(p,r,s.isBeast),x=o.get(y);if(x&&(!x.beastOnly||s.isBeast))return x.category==="punch"?t.consumeButton("punch"):x.category==="kick"?t.consumeButton("kick"):x.category==="beast"?t.consumeButton("beast"):x.category==="throw"&&t.consumeButton("throw"),Zi(s,x,s.comboStep+1,e),s.hurtboxes=he(s),e}s.actionFrame>=s.actionDuration&&(s.action="idle",s.actionFrame=0,s.moveId=0,s.moveCatalogId=null,s.moveName=null,s.moveCategory=null,s.comboStep=0,s.counterHitActive=!1,s.isInvulnerable=!1,s.isCrouching=!1,s.activeHitboxes=[])}else s.action="idle",s.actionFrame=0,s.activeHitboxes=[];return s.hurtboxes=he(s),e}if(s.action==="dash_fwd"||s.action==="dash_back"){if(s.actionFrame+=1,s.activeHitboxes=[],s.facingYaw=Math.atan2(d,f),s.position[0]+=s.velocity[0]*i,s.position[1]+=s.velocity[1]*i,s.position[2]+=s.velocity[2]*i,l&&s.actionFrame>=3){if(r.dir.up&&!s.isAirborne)return s.isAirborne=!0,s.isCrouching=!1,s.action="jump",s.actionFrame=0,s.actionDuration=36,s.moveId=4,s.velocity[1]=8.4,e.push({type:"jump",slot:s.slot,position:[...s.position]}),s.hurtboxes=he(s),e;if(r.buffered.punch){t.consumeButton("punch");const p=o.get("p1_jab");if(p)return Zi(s,p,1,e),s.hurtboxes=he(s),e}if(r.buffered.kick){t.consumeButton("kick");const p=o.get(s.action==="dash_fwd"?"k6_launcher":"k1_high");if(p)return Zi(s,p,1,e),s.hurtboxes=he(s),e}}return s.actionFrame>=s.actionDuration&&(s.action="idle",s.actionFrame=0,s.moveId=0,s.velocity[0]=0,s.velocity[2]=0),s.hurtboxes=he(s),e}if(s.facingYaw=Math.atan2(d,f),s.activeHitboxes=[],s.counterHitActive=!1,s.isInvulnerable=!1,!l)return s.velocity[0]*=.78,s.velocity[2]*=.78,s.position[0]+=s.velocity[0]*i,s.position[1]+=s.velocity[1]*i,s.position[2]+=s.velocity[2]*i,s.isAirborne||(s.action="idle",s.moveId=0),s.hurtboxes=he(s),e;if(r.buffered.beast_drive&&Fh(s,a,o,t.consumeButton,e)||r.buffered.beast&&kh(s,t.consumeButton,e))return e;if(!s.isAirborne&&r.buffered.throw){t.consumeButton("throw");const p=o.get("throw_basic");if(p)return Zi(s,p,1,e),s.hurtboxes=he(s),e}if(r.buffered.beast){t.consumeButton("beast");const p=s.isBeast?o.get("b1_claw"):o.get("p2_cross");if(p)return Zi(s,p,1,e),s.hurtboxes=he(s),e}if(r.buffered.kick){t.consumeButton("kick");const p=r.dir.down?"k2_sweep":r.dir.forward?"k6_launcher":"k1_high",b=o.get(p);if(b)return Zi(s,b,1,e),s.hurtboxes=he(s),e}if(r.buffered.punch){t.consumeButton("punch");const p=o.get("p1_jab");if(p)return Zi(s,p,1,e),s.hurtboxes=he(s),e}if(!s.isAirborne&&r.held.guard)return s.isBlocking=!0,s.isCrouching=r.dir.down,s.action=r.dir.down?"guard_low":"guard_high",s.moveId=r.dir.down?2:0,s.velocity[0]*=.65,s.velocity[2]*=.65,s.position[0]+=s.velocity[0]*i,s.position[2]+=s.velocity[2]*i,s.hurtboxes=he(s),e;if(s.isBlocking=!1,!s.isAirborne&&r.dir.up){s.isAirborne=!0,s.isCrouching=!1,s.action="jump",s.actionFrame=0,s.actionDuration=36,s.moveId=4,s.velocity[1]=8.4;const p=r.dir.forward?3.2:r.dir.back?-2.8:0;return s.velocity[0]=d*p,s.velocity[2]=f*p,e.push({type:"jump",slot:s.slot,position:[...s.position]}),s.position[0]+=s.velocity[0]*i,s.position[1]+=s.velocity[1]*i,s.position[2]+=s.velocity[2]*i,s.hurtboxes=he(s),e}if(s.isAirborne)return s.action="jump",s.position[0]+=s.velocity[0]*i,s.position[1]+=s.velocity[1]*i,s.position[2]+=s.velocity[2]*i,s.hurtboxes=he(s),e;if(r.dashForwardTriggered||r.dashBackTriggered){const p=r.dashForwardTriggered;t.consumeDash();const b=(n.dashSpeed??8.2)*(s.isBeast?1.15:1)*(p?1:-.9);return s.action=p?"dash_fwd":"dash_back",s.actionFrame=0,s.actionDuration=14,s.moveId=p?1:2,s.velocity[0]=d*b,s.velocity[2]=f*b,s.isCrouching=!1,e.push({type:"dash",slot:s.slot,position:[...s.position],direction:p?"forward":"back"}),s.position[0]+=s.velocity[0]*i,s.position[2]+=s.velocity[2]*i,s.hurtboxes=he(s),e}if(r.dir.sidestepLeft!==r.dir.sidestepRight){const p=r.dir.sidestepLeft,b=(n.sidestepSpeed??4.8)*(s.isBeast?1.15:1)*(p?1:-1),y=s.action;return s.action=p?"sidestep_left":"sidestep_right",s.moveId=1,s.isCrouching=!1,s.velocity[0]=g*b,s.velocity[2]=v*b,y!==s.action&&e.push({type:"sidestep",slot:s.slot,position:[...s.position],direction:p?"left":"right"}),s.position[0]+=s.velocity[0]*i,s.position[2]+=s.velocity[2]*i,s.hurtboxes=he(s),e}if(r.dir.down)return s.isCrouching=!0,s.action="crouch",s.moveId=2,s.velocity[0]*=.7,s.velocity[2]*=.7,s.position[0]+=s.velocity[0]*i,s.position[2]+=s.velocity[2]*i,s.hurtboxes=he(s),e;s.isCrouching=!1;const m=(n.walkSpeed??3.6)*(s.isBeast?1.15:1);return r.dir.forward?(s.action="walk_fwd",s.moveId=1,s.velocity[0]=d*m,s.velocity[2]=f*m):r.dir.back?(s.action="walk_back",s.moveId=2,s.velocity[0]=-d*(m*.78),s.velocity[2]=-f*(m*.78)):(s.action="idle",s.moveId=0,s.velocity[0]*=.68,s.velocity[2]*=.68),s.position[0]+=s.velocity[0]*i,s.position[1]+=s.velocity[1]*i,s.position[2]+=s.velocity[2]*i,s.hurtboxes=he(s),e}const zb=[{id:"p1_jab",motId:144,name:"Quick Jab",category:"punch",command:"P",startupFrames:5,activeFrames:3,recoveryFrames:10,damage:7,chipDamage:0,guardDamage:10,hitLevel:"high",hitstunFrames:14,blockstunFrames:9,knockback:2.2,range:1.55,hitboxRadius:.36,hitBoneTag:14,beastGaugeGainOnHit:6,hitstopFrames:3,forwardStepSpeed:1.8,cancelWindowStart:6,cancelRoutes:["p2_cross","k1_high","b1_claw","throw_basic"]},{id:"p2_cross",motId:145,name:"Straight Cross",category:"punch",command:"P-P",startupFrames:6,activeFrames:4,recoveryFrames:13,damage:10,chipDamage:1,guardDamage:14,hitLevel:"mid",hitstunFrames:16,blockstunFrames:11,knockback:2.6,range:1.65,hitboxRadius:.38,hitBoneTag:10,beastGaugeGainOnHit:7,hitstopFrames:4,forwardStepSpeed:2.4,cancelWindowStart:8,cancelRoutes:["p3_backfist","pk_roundhouse","k2_sweep","b1_claw"]},{id:"p3_backfist",motId:146,name:"Spinning Backfist",category:"punch",command:"P-P-P",startupFrames:8,activeFrames:4,recoveryFrames:18,damage:15,chipDamage:2,guardDamage:22,hitLevel:"mid",hitstunFrames:22,blockstunFrames:14,knockback:6.4,causesKnockdown:!0,causesWallBounce:!0,range:1.75,hitboxRadius:.44,hitBoneTag:10,beastGaugeGainOnHit:10,hitstopFrames:6,forwardStepSpeed:3.1},{id:"pk_roundhouse",motId:162,name:"Flash High Kick",category:"kick",command:"P-P-K",startupFrames:8,activeFrames:4,recoveryFrames:19,damage:16,chipDamage:2,guardDamage:24,hitLevel:"high",hitstunFrames:24,blockstunFrames:14,knockback:7.2,causesKnockdown:!0,causesWallBounce:!0,range:1.88,hitboxRadius:.46,hitBoneTag:17,beastGaugeGainOnHit:11,hitstopFrames:6,forwardStepSpeed:2.8},{id:"k1_high",motId:160,name:"Snap Kick",category:"kick",command:"K",startupFrames:7,activeFrames:4,recoveryFrames:13,damage:10,chipDamage:1,guardDamage:15,hitLevel:"mid",hitstunFrames:16,blockstunFrames:11,knockback:2.9,range:1.78,hitboxRadius:.42,hitBoneTag:17,beastGaugeGainOnHit:7,hitstopFrames:4,forwardStepSpeed:2.2,cancelWindowStart:8,cancelRoutes:["k2_double","p3_backfist","b1_claw"]},{id:"k2_double",motId:162,name:"Twin Thrust Kick",category:"kick",command:"K-K",startupFrames:9,activeFrames:5,recoveryFrames:18,damage:16,chipDamage:2,guardDamage:25,hitLevel:"mid",hitstunFrames:22,blockstunFrames:14,knockback:6.8,causesKnockdown:!0,causesWallBounce:!0,range:1.9,hitboxRadius:.46,hitBoneTag:20,beastGaugeGainOnHit:11,hitstopFrames:6,forwardStepSpeed:3},{id:"k2_sweep",motId:166,name:"Low Leg Sweep",category:"kick",command:"2K",startupFrames:9,activeFrames:4,recoveryFrames:21,damage:12,chipDamage:1,guardDamage:16,hitLevel:"low",hitstunFrames:24,blockstunFrames:15,knockback:3.6,causesKnockdown:!0,causesSweep:!0,range:1.82,hitboxRadius:.45,hitBoneTag:17,beastGaugeGainOnHit:8,hitstopFrames:5,forwardStepSpeed:1.8},{id:"k6_launcher",motId:167,name:"Rising Heel Launcher",category:"kick",command:"6K",startupFrames:10,activeFrames:4,recoveryFrames:20,damage:14,chipDamage:2,guardDamage:20,hitLevel:"mid",hitstunFrames:28,blockstunFrames:14,knockback:2.2,launchVelocityY:8.6,range:1.72,hitboxRadius:.44,hitBoneTag:17,beastGaugeGainOnHit:9,hitstopFrames:6,forwardStepSpeed:2.5},{id:"b1_claw",motId:480,name:"Beast Fang Slash",category:"beast",command:"B",startupFrames:6,activeFrames:4,recoveryFrames:13,damage:13,chipDamage:2,guardDamage:24,hitLevel:"mid",hitstunFrames:18,blockstunFrames:13,knockback:3,range:1.82,hitboxRadius:.48,hitBoneTag:10,beastOnly:!0,beastGaugeGainOnHit:3,hitstopFrames:5,forwardStepSpeed:3.4,cancelWindowStart:7,cancelRoutes:["b2_rend","k6_launcher"]},{id:"b2_rend",motId:481,name:"Crimson Rend",category:"beast",command:"B-B",startupFrames:7,activeFrames:5,recoveryFrames:15,damage:16,chipDamage:3,guardDamage:30,hitLevel:"mid",hitstunFrames:20,blockstunFrames:14,knockback:3.4,range:1.9,hitboxRadius:.52,hitBoneTag:14,beastOnly:!0,beastGaugeGainOnHit:3,hitstopFrames:6,forwardStepSpeed:3.6,cancelWindowStart:9,cancelRoutes:["b3_maul"]},{id:"b3_maul",motId:481,name:"Feral Hurricane Maul",category:"beast",command:"B-B-B",startupFrames:9,activeFrames:5,recoveryFrames:21,damage:22,chipDamage:4,guardDamage:38,hitLevel:"mid",hitstunFrames:26,blockstunFrames:16,knockback:7.8,causesKnockdown:!0,causesWallBounce:!0,range:2.02,hitboxRadius:.55,hitBoneTag:10,beastOnly:!0,beastGaugeGainOnHit:4,hitstopFrames:8,forwardStepSpeed:4},{id:"throw_basic",motId:252,name:"Grapple Throw",category:"throw",command:"T",startupFrames:5,activeFrames:3,recoveryFrames:18,damage:18,chipDamage:0,guardDamage:0,hitLevel:"throw",hitstunFrames:34,blockstunFrames:0,knockback:5.5,causesKnockdown:!0,range:1.45,hitboxRadius:.52,hitBoneTag:10,beastGaugeGainOnHit:12,hitstopFrames:5,forwardStepSpeed:1.5},{id:"beast_drive_super",motId:352,name:"Beast Drive: Wild Surge",category:"beast_drive",command:"BD",startupFrames:8,activeFrames:6,recoveryFrames:24,damage:42,chipDamage:8,guardDamage:55,hitLevel:"unblockable",hitstunFrames:36,blockstunFrames:20,knockback:9.2,causesKnockdown:!0,causesWallBounce:!0,range:2.35,hitboxRadius:.68,hitBoneTag:5,requiresBeastGauge:100,beastGaugeGainOnHit:0,hitstopFrames:8,forwardStepSpeed:6.5}],Gb={p1_jab:"punch_1",p2_cross:"punch_2",p3_backfist:"punch_3",pk_roundhouse:"kick_2",k1_high:"kick_1",k2_double:"kick_2",k2_sweep:"sweep",k6_launcher:"launcher",b1_claw:"beast_slash_1",b2_rend:"beast_slash_2",b3_maul:"beast_slash_2",throw_basic:"throw",beast_drive_super:"beast_drive"},Vb={idle:"idle",walk_fwd:"walk_fwd",walk_back:"walk_back",dash_fwd:"walk_fwd",dash_back:"walk_back",sidestep_left:"walk_fwd",sidestep_right:"walk_back",crouch:"crouch",jump:"jump",guard_high:"guard_stand",guard_mid:"guard_stand",guard_low:"crouch",guard_break:"hitstun",hitstun:"hitstun",blockstun:"blockstun",launch:"hitstun",juggle:"hitstun",knockdown:"knockdown",wall_splat:"hitstun",wakeup:"getup",transform:"beast_transform",ko:"knockdown",victory:"victory"},Wb={idle:0,walk_fwd:1,walk_back:2,dash_fwd:1,dash_back:2,sidestep_left:1,sidestep_right:2,crouch:9,jump:16,guard_high:48,guard_mid:48,guard_low:9,hitstun:208,blockstun:49,knockdown:50,ko:50,wakeup:51,victory:242,transform:240};class fl{constructor(t,e,i){_(this,"byId",new Map);_(this,"actionMotIds",new Map);var a,r;const n=i?(r=(a=e==null?void 0:e.fighters)==null?void 0:a[i])==null?void 0:r.actions:void 0;if(n)for(const[o,l]of Object.entries(n))l&&typeof l.moveId=="number"&&this.actionMotIds.set(o,l.moveId);for(const o of zb){const l=Gb[o.id],c=l?this.actionMotIds.get(l):void 0;this.byId.set(o.id,c!==void 0?{...o,motId:c}:o)}if(t)for(const o of t)this.byId.set(o.id,o)}get(t){return t?this.byId.get(t)??null:null}getActionMotId(t){const e=Vb[t];if(e){const i=this.actionMotIds.get(e);if(i!==void 0)return i}return Wb[t]??null}all(){return Array.from(this.byId.values())}}function Xb(s,t,e){if(Math.abs(s.position[1]-t.position[1])>1.25)return{separated:!1};let n=t.position[0]-s.position[0],a=t.position[2]-s.position[2],r=n*n+a*a;const o=s.pushRadius+t.pushRadius;if(r>=o*o)return{separated:!1};let l=Math.sqrt(r);l<1e-4&&(n=Math.sin(s.facingYaw),a=Math.cos(s.facingYaw),l=Math.hypot(n,a)||1);const c=n/l,h=a/l,d=(o-l)*.5;s.position[0]-=c*d,s.position[2]-=h*d,t.position[0]+=c*d,t.position[2]+=h*d;const f=Bs(s,e),g=Bs(t,e);if(f||g){const v=t.position[0]-s.position[0],m=t.position[2]-s.position[2],p=Math.hypot(v,m);if(p<o&&p>1e-4){const b=v/p,y=m/p,x=o-p,C=Math.hypot(s.position[0],s.position[2]);Math.hypot(t.position[0],t.position[2])>=C?(s.position[0]-=b*x,s.position[2]-=y*x):(t.position[0]+=b*x,t.position[2]+=y*x),Bs(s,e),Bs(t,e)}}return{separated:!0}}function Bs(s,t){const e=Math.max(.5,t-s.pushRadius),i=s.position[0]*s.position[0]+s.position[2]*s.position[2];if(i<=e*e)return!1;const n=Math.sqrt(i),a=e/n;return s.position[0]*=a,s.position[2]*=a,!0}function za(s,t,e){let i=!1;s.position[1]<=e?(s.isAirborne&&s.velocity[1]<0&&(i=!0),s.position[1]=e,s.velocity[1]<0&&(s.velocity[1]=0),s.isAirborne=!1):s.position[1]>e+.01&&(s.isAirborne=!0);const n=Math.max(.5,t-s.pushRadius),a=s.position[0],r=s.position[2],o=Math.hypot(a,r);if(o>=n-.02&&o>1e-4){const l=-a/o,c=-r/o,h=-(s.velocity[0]*l+s.velocity[2]*c),u=Bs(s,t);return h>0&&(s.velocity[0]+=l*h,s.velocity[2]+=c*h),{hitWall:u||o>=n-.01,wallNormal:[l,0,c],contactPoint:[s.position[0],s.position[1]+1,s.position[2]],impactSpeed:Math.max(0,h),landed:i}}return{hitWall:!1,wallNormal:[0,0,0],contactPoint:[s.position[0],s.position[1],s.position[2]],impactSpeed:0,landed:i}}const Ii=1/60,$b=4;function qb(s){let t=s>>>0;return()=>{t=t+1831565813>>>0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Nh(s){return{...s,position:[s.position[0],s.position[1],s.position[2]],velocity:[s.velocity[0],s.velocity[1],s.velocity[2]],hurtboxes:s.hurtboxes.map(t=>({...t,center:[t.center[0],t.center[1],t.center[2]]})),activeHitboxes:s.activeHitboxes.map(t=>({...t,center:[t.center[0],t.center[1],t.center[2]]}))}}class Yb{constructor(t,e){_(this,"config");_(this,"inputManager");_(this,"ai",new Lb);_(this,"nextRandom");_(this,"moveLibs");_(this,"fighters");_(this,"phase","fight");_(this,"frame",0);_(this,"phaseFrames",0);_(this,"roundNumber",1);_(this,"roundsToWin");_(this,"roundTimeSec");_(this,"timeRemainingSec");_(this,"p1Rounds",0);_(this,"p2Rounds",0);_(this,"hitstopFrames",0);_(this,"winnerSlot",null);_(this,"announcerText","ROUND 1 - FIGHT!");_(this,"bannerFramesRemaining",65);_(this,"accumulatorSec",0);_(this,"trainingNeutralFrames",0);_(this,"cameraRightXZ",null);_(this,"lastP1RightSign",1);_(this,"pendingEvents",[]);var i,n;this.config=t,this.inputManager=e??new Xu({mode:t.mode}),this.inputManager.setMode(t.mode),this.nextRandom=qb(t.seed??1112683521),this.roundsToWin=t.roundsToWin??2,this.roundTimeSec=t.roundTimeSec??99,this.timeRemainingSec=this.roundTimeSec,this.moveLibs=[new fl((i=t.moveCatalog)==null?void 0:i[t.fighters[0].id],t.rawMoveCatalog,t.fighters[0].id),new fl((n=t.moveCatalog)==null?void 0:n[t.fighters[1].id],t.rawMoveCatalog,t.fighters[1].id)],this.fighters=this.spawnFighters(!1),this.pendingEvents.push({type:"round_start",roundNumber:1})}getSpawns(){const t=this.config.stage.floorY,e=Math.max(2,this.config.stage.arenaRadius-1.2),i=this.config.stage.p1Spawn?[Math.max(-e,Math.min(e,this.config.stage.p1Spawn[0])),t,Math.max(-e,Math.min(e,this.config.stage.p1Spawn[2]))]:[-2.1,t,0],n=this.config.stage.p2Spawn?[Math.max(-e,Math.min(e,this.config.stage.p2Spawn[0])),t,Math.max(-e,Math.min(e,this.config.stage.p2Spawn[2]))]:[2.1,t,0];return[i,n]}spawnFighters(t){const[e,i]=this.getSpawns(),n=t&&this.fighters?this.fighters[0].beastGauge:0,a=t&&this.fighters?this.fighters[1].beastGauge:0,r=this.config.mode==="versus2p",o=Ih(0,this.config.fighters[0],e,i,!0),l=Ih(1,this.config.fighters[1],i,e,r,r?void 0:this.config.difficulty);return o.beastGauge=n,l.beastGauge=a,o.moveId=this.moveLibs[0].getActionMotId("idle")??0,l.moveId=this.moveLibs[1].getActionMotId("idle")??0,[o,l]}setCameraRightXZ(t,e){if(!Number.isFinite(t)||!Number.isFinite(e))return;const i=Math.hypot(t,e);i>1e-4&&(this.cameraRightXZ=[t/i,e/i])}getP1ScreenRightSign(){const[t,e]=this.fighters;if(this.cameraRightXZ){const i=(e.position[0]-t.position[0])*this.cameraRightXZ[0]+(e.position[2]-t.position[2])*this.cameraRightXZ[1];return Math.abs(i)>.001&&(this.lastP1RightSign=i>=0?1:-1),this.lastP1RightSign}return this.lastP1RightSign=e.position[0]>=t.position[0]?1:-1,this.lastP1RightSign}step(t){const e=Number.isFinite(t)&&t>0?Math.min(.1,t):0;this.accumulatorSec+=e;const i=[];this.pendingEvents.length>0&&i.push(...this.pendingEvents.splice(0,this.pendingEvents.length));let n=0;for(;this.accumulatorSec>=Ii-1e-7&&n<$b;)this.accumulatorSec-=Ii,i.push(...this.stepFixedFrame()),n+=1;return i}stepFixedFrame(t){const e=[];if(this.pendingEvents.length>0&&e.push(...this.pendingEvents.splice(0,this.pendingEvents.length)),this.frame+=1,this.phaseFrames+=1,this.bannerFramesRemaining>0&&(this.bannerFramesRemaining-=1,this.bannerFramesRemaining===0&&this.phase==="fight"&&(this.announcerText=null)),this.hitstopFrames>0){if(this.inputManager.preserveBuffersDuringHitstop(),this.phase==="fight"){const p=this.getP1ScreenRightSign();t!=null&&t[0]||this.inputManager.sampleFrame(0,this.frame,p),!(t!=null&&t[1])&&(this.config.mode==="versus2p"||this.config.mode==="training")&&this.inputManager.sampleFrame(1,this.frame,-p)}return this.hitstopFrames-=1,e}const[i,n]=this.fighters;if(this.phase==="ko_slowmo"){if(this.phaseFrames%4===0){const p=this.inputManager.sampleFrame(0,this.frame,1),b=this.inputManager.sampleFrame(1,this.frame,-1);$n(i,{dt:Ii,config:this.config.fighters[0],opponent:n,input:p,moves:this.moveLibs[0],allowControl:!1,consumeButton:()=>{},consumeDash:()=>{}}),$n(n,{dt:Ii,config:this.config.fighters[1],opponent:i,input:b,moves:this.moveLibs[1],allowControl:!1,consumeButton:()=>{},consumeDash:()=>{}}),za(i,this.config.stage.arenaRadius,this.config.stage.floorY),za(n,this.config.stage.arenaRadius,this.config.stage.floorY)}return this.phaseFrames>=72&&(this.phase="round_end",this.phaseFrames=0,(this.p1Rounds>=this.roundsToWin||this.p2Rounds>=this.roundsToWin)&&(this.phase="match_end",this.winnerSlot=this.p1Rounds>this.p2Rounds?0:1,this.announcerText=`${this.fighters[this.winnerSlot].displayName.toUpperCase()} WINS!`,e.push({type:"match_end",winnerSlot:this.winnerSlot,p1Rounds:this.p1Rounds,p2Rounds:this.p2Rounds}))),e}if(this.phase==="round_end")return this.phaseFrames>=60&&(this.roundNumber+=1,this.resetRound(!0),e.push({type:"round_start",roundNumber:this.roundNumber})),e;if(this.phase==="match_end"){const p=this.inputManager.sampleFrame(0,this.frame,1),b=this.inputManager.sampleFrame(1,this.frame,-1);return $n(i,{dt:Ii,config:this.config.fighters[0],opponent:n,input:p,moves:this.moveLibs[0],allowControl:!1,consumeButton:()=>{},consumeDash:()=>{}}),$n(n,{dt:Ii,config:this.config.fighters[1],opponent:i,input:b,moves:this.moveLibs[1],allowControl:!1,consumeButton:()=>{},consumeDash:()=>{}}),e}const a=this.phase==="fight";if(a&&this.config.mode!=="training"&&(this.timeRemainingSec=Math.max(0,this.timeRemainingSec-Ii),this.timeRemainingSec<=0))return this.resolveTimeOver(e),e;const r=this.getP1ScreenRightSign(),o=-r,l=(t==null?void 0:t[0])??this.inputManager.sampleFrame(0,this.frame,r);let c;t!=null&&t[1]?c=t[1]:this.config.mode==="versus2p"?c=this.inputManager.sampleFrame(1,this.frame,o):this.config.mode==="training"?c=this.inputManager.sampleFrame(1,this.frame,o):c=this.ai.decide(n,i,this.config.difficulty,this.frame,this.nextRandom,o);const h=$n(i,{dt:Ii,config:this.config.fighters[0],opponent:n,input:l,moves:this.moveLibs[0],allowControl:a,consumeButton:p=>this.inputManager.consumeButton(0,p),consumeDash:()=>this.inputManager.consumeDash(0)}),u=$n(n,{dt:Ii,config:this.config.fighters[1],opponent:i,input:c,moves:this.moveLibs[1],allowControl:a,consumeButton:p=>this.inputManager.consumeButton(1,p),consumeDash:()=>this.inputManager.consumeDash(1)});e.push(...h,...u);for(const p of[...h,...u])if(p.type==="beast_transform"&&p.toBeast){const b=p.slot===0?i:n,y=p.slot===0?n:i,x=y.position[0]-b.position[0],C=y.position[2]-b.position[2],E=Math.hypot(x,C);if(E>1e-4&&E<2.4&&y.action!=="ko"){const A=x/E,L=C/E;y.velocity[0]=A*5.4,y.velocity[2]=L*5.4,!y.isBlocking&&y.action!=="knockdown"&&(y.action="hitstun",y.actionFrame=0,y.actionDuration=12,y.hitstunFrames=12)}}Xb(i,n,this.config.stage.arenaRadius);const d=za(i,this.config.stage.arenaRadius,this.config.stage.floorY),f=za(n,this.config.stage.arenaRadius,this.config.stage.floorY);d.landed&&e.push({type:"land",slot:0,position:[...i.position]}),f.landed&&e.push({type:"land",slot:1,position:[...n.position]}),this.evaluateWallSplat(i,n,d,e),this.evaluateWallSplat(n,i,f,e);const g=this.moveLibs[0].get(i.moveCatalogId),v=this.moveLibs[1].get(n.moveCatalogId);let m=0;if(g&&i.activeHitboxes.length>0){const p=Dh(i,n,g,this.config.fighters[0]);e.push(...p.events),m=Math.max(m,p.hitstopFrames)}if(v&&n.activeHitboxes.length>0){const p=Dh(n,i,v,this.config.fighters[1]);e.push(...p.events),m=Math.max(m,p.hitstopFrames)}return m>0&&(this.hitstopFrames=m),this.config.mode==="training"?(n.hp<=0?(n.hp=n.maxHp,n.redHp=n.maxHp,n.action="idle"):n.comboCount===0&&n.action==="idle"?(this.trainingNeutralFrames+=1,this.trainingNeutralFrames>90&&n.hp<n.maxHp&&(n.hp=Math.min(n.maxHp,n.hp+4),n.redHp=n.maxHp)):this.trainingNeutralFrames=0,i.beastGauge=Math.max(i.beastGauge,50)):(i.hp<=0||n.hp<=0)&&this.triggerKO(e),e}evaluateWallSplat(t,e,i,n){if(!i.hitWall||i.impactSpeed<1.8||t.action!=="hitstun"&&t.action!=="launch"&&t.action!=="juggle"||t.hp<=0)return;const a=10;t.hp=Math.max(1,t.hp-a),t.redHp=Math.max(t.hp,t.redHp-a*.5),t.action="wall_splat",t.actionFrame=0,t.actionDuration=32,t.hitstunFrames=32,t.juggleCount=0,t.velocity[0]=i.wallNormal[0]*1.4,t.velocity[1]=2.4,t.velocity[2]=i.wallNormal[2]*1.4,n.push({type:"wall_splat",attacker:e.slot,defender:t.slot,point:i.contactPoint,normal:i.wallNormal,bonusDamage:a})}setTerminalAction(t,e){const i=this.fighters[t];i.action=e,i.actionFrame=0,i.actionDuration=e==="ko"?60:90,i.moveCatalogId=null,i.moveName=null,i.moveCategory=null,i.activeHitboxes=[],i.isBlocking=!1,i.counterHitActive=!1,i.animTimeSec=0;const n=e==="ko"?"knockdown":"victory";i.moveId=this.moveLibs[t].getActionMotId(n)??0}triggerKO(t){const[e,i]=this.fighters,n=e.hp<=0&&i.hp<=0;let a=null,r=null;n?(this.setTerminalAction(0,"ko"),this.setTerminalAction(1,"ko")):(a=e.hp>i.hp?0:1,r=a===0?1:0,a===0?this.p1Rounds+=1:this.p2Rounds+=1,this.setTerminalAction(r,"ko"),this.setTerminalAction(a,"victory")),this.phase="ko_slowmo",this.phaseFrames=0,this.hitstopFrames=6,this.announcerText=n?"DOUBLE K.O.!":"K.O.!",t.push({type:"round_ko",winnerSlot:a,loserSlot:r,slowMoFrames:72,isDoubleKo:n})}resolveTimeOver(t){const[e,i]=this.fighters,n=e.hp/e.maxHp,a=i.hp/i.maxHp;let r=null;Math.abs(n-a)>1e-4&&(r=n>a?0:1,r===0?this.p1Rounds+=1:this.p2Rounds+=1,this.setTerminalAction(r,"victory")),this.phase="round_end",this.phaseFrames=0,this.announcerText="TIME OVER",t.push({type:"round_timeout",winnerSlot:r}),(this.p1Rounds>=this.roundsToWin||this.p2Rounds>=this.roundsToWin)&&(this.phase="match_end",this.winnerSlot=this.p1Rounds>this.p2Rounds?0:1,this.announcerText=`${this.fighters[this.winnerSlot].displayName.toUpperCase()} WINS!`,t.push({type:"match_end",winnerSlot:this.winnerSlot,p1Rounds:this.p1Rounds,p2Rounds:this.p2Rounds}))}resetRound(t=!0){this.phase="fight",this.phaseFrames=0,this.hitstopFrames=0,this.timeRemainingSec=this.roundTimeSec,this.announcerText=`ROUND ${this.roundNumber} - FIGHT!`,this.bannerFramesRemaining=65,this.ai.reset(),this.inputManager.resetBuffers(),this.lastP1RightSign=1,this.fighters=this.spawnFighters(t)}rematch(){this.roundNumber=1,this.p1Rounds=0,this.p2Rounds=0,this.winnerSlot=null,this.frame=0,this.accumulatorSec=0,this.resetRound(!1),this.pendingEvents.push({type:"round_start",roundNumber:1})}getSnapshot(){const t=this.hitstopFrames>0?0:this.phase==="ko_slowmo"?.25:1;return{frame:this.frame,timeRemainingSec:this.timeRemainingSec,roundNumber:this.roundNumber,roundsToWin:this.roundsToWin,p1Rounds:this.p1Rounds,p2Rounds:this.p2Rounds,phase:this.phase,mode:this.config.mode,stageId:this.config.stage.id,arenaRadius:this.config.stage.arenaRadius,hitstopFrames:this.hitstopFrames,timeScale:t,fighters:[Nh(this.fighters[0]),Nh(this.fighters[1])],winnerSlot:this.winnerSlot,announcerText:this.announcerText}}patchFighterState(t,e){Object.assign(this.fighters[t],e)}}class jb{constructor(){_(this,"element");_(this,"fsBtn");_(this,"dismissBtn");_(this,"dismissedInPortrait",!1);_(this,"wasPortrait",!1);_(this,"onResizeOrOrient",()=>{this.syncVisibility()});_(this,"onFullscreenChange",()=>{this.syncFullscreenLabel()});var e;this.element=document.createElement("div"),this.element.className="br4-mobile-banner",this.element.setAttribute("role","region"),this.element.setAttribute("aria-label","Orientation Prompt"),this.element.hidden=!0,this.element.innerHTML=`
      <div class="mobile-banner-msg">
        <span class="mobile-banner-icon" aria-hidden="true">⟳</span>
        <span>Rotate to Landscape for best 3D combat</span>
      </div>
      <div class="mobile-banner-actions">
        <button type="button" class="mobile-banner-btn mobile-banner-fs" id="btn-banner-fullscreen" hidden>FULLSCREEN</button>
        <button type="button" class="mobile-banner-btn mobile-banner-dismiss" id="btn-play-portrait">Play Portrait</button>
      </div>
    `,this.fsBtn=this.element.querySelector("#btn-banner-fullscreen"),this.dismissBtn=this.element.querySelector("#btn-play-portrait");const t=typeof document<"u"&&typeof((e=document.documentElement)==null?void 0:e.requestFullscreen)=="function";this.fsBtn.hidden=!t,this.dismissBtn.addEventListener("click",()=>{this.dismissedInPortrait=!0,this.syncVisibility()}),this.fsBtn.addEventListener("click",()=>{$u().finally(()=>this.syncFullscreenLabel())}),typeof window<"u"&&(window.addEventListener("resize",this.onResizeOrOrient,{passive:!0}),window.addEventListener("orientationchange",this.onResizeOrOrient,{passive:!0})),typeof document<"u"&&document.addEventListener("fullscreenchange",this.onFullscreenChange),this.syncFullscreenLabel(),this.syncVisibility()}isCoarsePortrait(){var i,n;if(typeof window>"u")return!1;const t=window.innerHeight>window.innerWidth,e=((n=(i=window.matchMedia)==null?void 0:i.call(window,"(pointer: coarse)"))==null?void 0:n.matches)||typeof navigator<"u"&&(navigator.maxTouchPoints??0)>0||/iPhone|iPad|iPod|Android/i.test(navigator.userAgent??"");return t&&e}syncFullscreenLabel(){if(typeof document>"u")return;const t=!!document.fullscreenElement;this.fsBtn.textContent=t?"EXIT FS":"FULLSCREEN",this.fsBtn.classList.toggle("active",t)}syncVisibility(){const t=this.isCoarsePortrait();t?this.wasPortrait||(this.dismissedInPortrait=!1):this.dismissedInPortrait=!1,this.wasPortrait=t,this.element.hidden=!t||this.dismissedInPortrait}dispose(){typeof window<"u"&&(window.removeEventListener("resize",this.onResizeOrOrient),window.removeEventListener("orientationchange",this.onResizeOrOrient)),typeof document<"u"&&document.removeEventListener("fullscreenchange",this.onFullscreenChange)}}async function $u(){var s;if(!(typeof document>"u"))try{if(document.fullscreenElement)typeof document.exitFullscreen=="function"&&await document.exitFullscreen();else if(typeof((s=document.documentElement)==null?void 0:s.requestFullscreen)=="function"){await document.documentElement.requestFullscreen();const t=screen.orientation;t&&typeof t.lock=="function"&&await t.lock("landscape").catch(()=>{})}}catch{}}var Hh,zh;class Kb{constructor(t){_(this,"element");_(this,"callbacks");_(this,"p1");_(this,"p2");_(this,"timerEl");_(this,"roundEl");_(this,"modeBadgeEl");_(this,"calloutEl");_(this,"calloutTextEl");_(this,"matchEndBarEl");_(this,"matchEndWinnerEl");_(this,"trainingStripEl");_(this,"frameMoveEl");_(this,"frameActionEl");_(this,"frameStunEl");_(this,"cheatSheetEl");_(this,"muteBtn");_(this,"hitboxBtn");_(this,"touchBtn");_(this,"p1TrailPct",100);_(this,"p2TrailPct",100);_(this,"calloutTimer",0);_(this,"activeCallout","");_(this,"hitboxesEnabled",!1);_(this,"touchEnabled",!1);_(this,"touchPromptMode",typeof window<"u"&&!!((zh=(Hh=window.matchMedia)==null?void 0:Hh.call(window,"(pointer: coarse)"))!=null&&zh.matches||typeof navigator<"u"&&(navigator.maxTouchPoints??0)>0));_(this,"cheatSheetOpen",!1);_(this,"lastRoundShown",0);_(this,"lastWinnerAnnounced",!1);this.callbacks=t,this.element=document.createElement("div"),this.element.className="br4-battle-hud",this.element.hidden=!0,this.element.innerHTML=`
      <div class="hud-top-bar">
        <div class="hud-fighter hud-p1">
          <div class="hud-fighter-meta">
            <div class="hud-name-wrap">
              <span class="hud-slot-tag">P1</span>
              <span class="hud-fighter-name" data-ref="p1-name">ALICE</span>
              <span class="hud-form-badge" data-ref="p1-form">HUMAN</span>
            </div>
            <div class="hud-round-gems" data-ref="p1-gems"></div>
          </div>
          <div class="hud-hp-frame hud-hp-p1">
            <div class="hud-hp-trail" data-ref="p1-trail"></div>
            <div class="hud-hp-recoverable" data-ref="p1-rec"></div>
            <div class="hud-hp-fill" data-ref="p1-hp"></div>
            <span class="hud-hp-num" data-ref="p1-hp-txt">1000</span>
          </div>
          <div class="hud-sub-meters">
            <div class="hud-guard-track" title="Guard Gauge"><div class="hud-guard-fill" data-ref="p1-guard"></div></div>
            <div class="hud-beast-wrap">
              <div class="hud-beast-track">
                <div class="hud-beast-fill" data-ref="p1-beast"></div>
              </div>
              <span class="hud-beast-pct" data-ref="p1-beast-pct">0%</span>
            </div>
          </div>
          <div class="hud-beast-prompt" data-ref="p1-prompt" hidden>PRESS L — BEASTORIZE!</div>
          <div class="hud-combo hud-combo-p1" data-ref="p1-combo" hidden>
            <span class="combo-num" data-ref="p1-combo-num">2</span>
            <span class="combo-lbl">HITS</span>
            <span class="combo-dmg" data-ref="p1-combo-dmg">0 DMG</span>
          </div>
        </div>

        <div class="hud-center-cluster">
          <div class="hud-round-pill" data-ref="round-lbl">ROUND 1</div>
          <div class="hud-timer" data-ref="timer">99</div>
          <div class="hud-mode-tag" data-ref="mode-lbl">ARCADE</div>
          <div class="hud-utility-btns">
            <button type="button" class="hud-icon-btn" id="hud-btn-help" title="Controls Cheat-Sheet">?</button>
            <button type="button" class="hud-icon-btn" id="hud-btn-mute" title="Mute / Unmute">SFX</button>
            <button type="button" class="hud-icon-btn" id="hud-btn-touch" title="Toggle On-Screen Controls">PAD</button>
            <button type="button" class="hud-icon-btn" id="hud-btn-ps2" title="PS2 DualShock Pad Setup">PS2</button>
            <button type="button" class="hud-icon-btn" id="hud-btn-fullscreen" title="Toggle Fullscreen" hidden>FS</button>
            <button type="button" class="hud-icon-btn" id="hud-btn-pause" title="Pause (ESC)">II</button>
          </div>
        </div>

        <div class="hud-fighter hud-p2">
          <div class="hud-fighter-meta">
            <div class="hud-round-gems" data-ref="p2-gems"></div>
            <div class="hud-name-wrap">
              <span class="hud-form-badge" data-ref="p2-form">HUMAN</span>
              <span class="hud-fighter-name" data-ref="p2-name">YUGO</span>
              <span class="hud-slot-tag">P2</span>
            </div>
          </div>
          <div class="hud-hp-frame hud-hp-p2">
            <div class="hud-hp-trail" data-ref="p2-trail"></div>
            <div class="hud-hp-recoverable" data-ref="p2-rec"></div>
            <div class="hud-hp-fill" data-ref="p2-hp"></div>
            <span class="hud-hp-num" data-ref="p2-hp-txt">1000</span>
          </div>
          <div class="hud-sub-meters">
            <div class="hud-beast-wrap">
              <span class="hud-beast-pct" data-ref="p2-beast-pct">0%</span>
              <div class="hud-beast-track">
                <div class="hud-beast-fill" data-ref="p2-beast"></div>
              </div>
            </div>
            <div class="hud-guard-track" title="Guard Gauge"><div class="hud-guard-fill" data-ref="p2-guard"></div></div>
          </div>
          <div class="hud-beast-prompt" data-ref="p2-prompt" hidden>BEAST READY!</div>
          <div class="hud-combo hud-combo-p2" data-ref="p2-combo" hidden>
            <span class="combo-num" data-ref="p2-combo-num">2</span>
            <span class="combo-lbl">HITS</span>
            <span class="combo-dmg" data-ref="p2-combo-dmg">0 DMG</span>
          </div>
        </div>
      </div>

      <div class="hud-center-callout" data-ref="callout" hidden>
        <div class="callout-banner" data-ref="callout-text">FIGHT!</div>
      </div>

      <div class="hud-match-end" data-ref="match-end" hidden>
        <div class="match-end-card">
          <div class="match-end-winner" data-ref="match-end-winner">PLAYER 1 WINS</div>
          <div class="match-end-actions">
            <button type="button" class="br4-btn br4-btn-primary" id="hud-btn-rematch">REMATCH</button>
            <button type="button" class="br4-btn" id="hud-btn-select">FIGHTER SELECT</button>
            <button type="button" class="br4-btn br4-btn-ghost" id="hud-btn-title">TITLE SCREEN</button>
          </div>
        </div>
      </div>

      <div class="hud-training-strip" data-ref="training-strip" hidden>
        <div class="train-cell"><span class="train-k">MOVE</span><span class="train-v" data-ref="tr-move">Idle</span></div>
        <div class="train-cell"><span class="train-k">ACTION</span><span class="train-v" data-ref="tr-action">idle · f0</span></div>
        <div class="train-cell"><span class="train-k">STUN / STATUS</span><span class="train-v" data-ref="tr-stun">Neutral</span></div>
        <button type="button" class="hud-train-toggle" id="hud-btn-hitboxes">HITBOXES: OFF</button>
      </div>

      <div class="hud-cheatsheet" data-ref="cheatsheet" hidden>
        <div class="cheat-hdr">
          <span>COMBAT CONTROLS</span>
          <button type="button" class="hud-icon-btn" id="hud-btn-help-close">✕</button>
        </div>
        <div class="cheat-rows">
          <div><kbd>W A S D</kbd> Move / Jump / Crouch</div>
          <div><kbd>Q / E · L2 / R2</kbd> 3D Sidestep</div>
          <div><kbd>J / K · □ / ×</kbd> Punch / Kick</div>
          <div><kbd>L · ○</kbd> Beast Claw / Transform (≥50%)</div>
          <div><kbd>I · L1</kbd> Guard (Hold) · <kbd>↓+L1</kbd> Low Guard</div>
          <div><kbd>U · △</kbd> Throw (Beats Guard)</div>
          <div><kbd>O · R1</kbd> Beast Drive Super (100%)</div>
          <div><kbd>ESC</kbd> Pause &amp; Move List</div>
        </div>
      </div>
    `,this.cacheRefs(),this.bindEvents()}ref(t){const e=this.element.querySelector(`[data-ref="${t}"]`);if(!e)throw new Error(`Missing HUD ref: ${t}`);return e}cacheRefs(){const t=e=>({name:this.ref(`${e}-name`),formBadge:this.ref(`${e}-form`),gems:this.ref(`${e}-gems`),hpTrail:this.ref(`${e}-trail`),hpRecoverable:this.ref(`${e}-rec`),hpFill:this.ref(`${e}-hp`),hpText:this.ref(`${e}-hp-txt`),guardFill:this.ref(`${e}-guard`),beastFill:this.ref(`${e}-beast`),beastPct:this.ref(`${e}-beast-pct`),beastPrompt:this.ref(`${e}-prompt`),comboBox:this.ref(`${e}-combo`),comboCount:this.ref(`${e}-combo-num`),comboDamage:this.ref(`${e}-combo-dmg`)});this.p1=t("p1"),this.p2=t("p2"),this.timerEl=this.ref("timer"),this.roundEl=this.ref("round-lbl"),this.modeBadgeEl=this.ref("mode-lbl"),this.calloutEl=this.ref("callout"),this.calloutTextEl=this.ref("callout-text"),this.matchEndBarEl=this.ref("match-end"),this.matchEndWinnerEl=this.ref("match-end-winner"),this.trainingStripEl=this.ref("training-strip"),this.frameMoveEl=this.ref("tr-move"),this.frameActionEl=this.ref("tr-action"),this.frameStunEl=this.ref("tr-stun"),this.cheatSheetEl=this.ref("cheatsheet"),this.muteBtn=this.element.querySelector("#hud-btn-mute"),this.hitboxBtn=this.element.querySelector("#hud-btn-hitboxes"),this.touchBtn=this.element.querySelector("#hud-btn-touch")}bindEvents(){var e,i,n,a,r,o,l,c;(e=this.element.querySelector("#hud-btn-pause"))==null||e.addEventListener("click",()=>{this.callbacks.onTogglePause()}),this.muteBtn.addEventListener("click",()=>{const h=this.callbacks.onToggleMute();this.setMutedState(h)}),(i=this.element.querySelector("#hud-btn-help"))==null||i.addEventListener("click",()=>{this.cheatSheetOpen=!this.cheatSheetOpen,this.cheatSheetEl.hidden=!this.cheatSheetOpen}),(n=this.element.querySelector("#hud-btn-help-close"))==null||n.addEventListener("click",()=>{this.cheatSheetOpen=!1,this.cheatSheetEl.hidden=!0}),this.hitboxBtn.addEventListener("click",()=>{this.hitboxesEnabled=!this.hitboxesEnabled,this.hitboxBtn.textContent=`HITBOXES: ${this.hitboxesEnabled?"ON":"OFF"}`,this.hitboxBtn.classList.toggle("active",this.hitboxesEnabled),this.callbacks.onToggleHitboxes(this.hitboxesEnabled)}),this.touchBtn.addEventListener("click",()=>{this.touchEnabled=!this.touchEnabled,this.touchBtn.classList.toggle("active",this.touchEnabled),this.callbacks.onToggleTouchControls(this.touchEnabled)}),(a=this.element.querySelector("#hud-btn-ps2"))==null||a.addEventListener("click",()=>{var h,u;(u=(h=this.callbacks).onOpenPadCustomizer)==null||u.call(h)});const t=this.element.querySelector("#hud-btn-fullscreen");t&&typeof document<"u"&&typeof((r=document.documentElement)==null?void 0:r.requestFullscreen)=="function"&&(t.hidden=!1,t.addEventListener("click",()=>{$u().finally(()=>{t.classList.toggle("active",!!document.fullscreenElement)})})),(o=this.element.querySelector("#hud-btn-rematch"))==null||o.addEventListener("click",()=>{this.callbacks.onRematch()}),(l=this.element.querySelector("#hud-btn-select"))==null||l.addEventListener("click",()=>{this.callbacks.onFighterSelect()}),(c=this.element.querySelector("#hud-btn-title"))==null||c.addEventListener("click",()=>{this.callbacks.onTitleScreen()})}setMutedState(t){this.muteBtn.textContent=t?"MUTE":"SFX",this.muteBtn.classList.toggle("muted",t)}setTouchPromptMode(t){this.touchPromptMode=t}setTouchToggleState(t){this.touchEnabled=t,this.touchBtn.classList.toggle("active",t)}show(){this.element.hidden=!1}hide(){this.element.hidden=!0,this.cheatSheetOpen=!1,this.cheatSheetEl.hidden=!0}resetForMatch(t=!1){this.p1TrailPct=100,this.p2TrailPct=100,this.calloutTimer=0,this.activeCallout="",this.calloutEl.hidden=!0,this.matchEndBarEl.hidden=!0,this.lastRoundShown=0,this.lastWinnerAnnounced=!1,this.hitboxesEnabled=t,this.hitboxBtn.textContent=`HITBOXES: ${t?"ON":"OFF"}`,this.hitboxBtn.classList.toggle("active",t)}triggerCallout(t,e=1.25,i="default"){this.activeCallout=t,this.calloutTimer=e,this.calloutTextEl.textContent=t,this.calloutTextEl.className=`callout-banner callout-${i} pop`,this.calloutEl.hidden=!1}processEvents(t,e){for(const i of t)switch(i.type){case"round_start":this.triggerCallout(`ROUND ${i.roundNumber}`,1.1,"default");break;case"hit":i.isCounterHit&&this.triggerCallout("COUNTER!",.9,"gold");break;case"guard_break":this.triggerCallout("GUARD BREAK!",1.2,"crimson");break;case"beast_transform":i.toBeast&&this.triggerCallout("BEASTORIZE!",1.1,"crimson");break;case"beast_drive":this.triggerCallout("BEAST DRIVE!",1.35,"gold");break;case"wall_splat":this.triggerCallout("WALL SPLAT!",.9,"gold");break;case"round_ko":this.triggerCallout(i.isDoubleKo?"DOUBLE K.O.!":"K.O.!",1.8,"crimson");break;case"round_timeout":this.triggerCallout("TIME OVER!",1.6,"default");break;case"match_end":{const n=i.winnerSlot===null?"DRAW GAME":`${e.fighters[i.winnerSlot].displayName.toUpperCase()} WINS!`;this.triggerCallout(n,3,"gold");break}}}update(t,e){const[i,n]=t.fighters;this.timerEl.textContent=t.mode==="training"?"∞":String(Math.max(0,Math.ceil(t.timeRemainingSec))).padStart(2,"0"),this.timerEl.classList.toggle("timer-low",t.mode!=="training"&&t.timeRemainingSec<=15&&t.phase==="fight"),this.roundEl.textContent=t.mode==="training"?"TRAINING":`ROUND ${t.roundNumber}`,this.modeBadgeEl.textContent=t.mode==="arcade"?"ARCADE":t.mode==="versus2p"?"VS 2P":"TRAINING",t.announcerText&&t.announcerText!==this.activeCallout&&t.phase==="fight"&&this.lastRoundShown!==t.roundNumber&&(this.lastRoundShown=t.roundNumber,this.triggerCallout(t.announcerText,.95,"gold")),this.calloutTimer>0&&(this.calloutTimer-=e,this.calloutTimer<=0&&(this.calloutEl.hidden=!0,this.activeCallout="")),this.p1TrailPct=this.updatePlayerSide(this.p1,i,t.p1Rounds,t.roundsToWin,this.p1TrailPct,e,!0),this.p2TrailPct=this.updatePlayerSide(this.p2,n,t.p2Rounds,t.roundsToWin,this.p2TrailPct,e,!1);const a=t.phase==="match_end";if(this.matchEndBarEl.hidden=!a,a&&!this.lastWinnerAnnounced)if(this.lastWinnerAnnounced=!0,t.winnerSlot===null)this.matchEndWinnerEl.textContent="DRAW GAME";else{const o=t.fighters[t.winnerSlot];this.matchEndWinnerEl.textContent=`P${t.winnerSlot+1} · ${o.displayName.toUpperCase()} WINS!`}else a||(this.lastWinnerAnnounced=!1);const r=t.mode==="training";this.trainingStripEl.hidden=!r,r&&(this.frameMoveEl.textContent=i.moveName??"Neutral",this.frameActionEl.textContent=`${i.action} · f${i.actionFrame}/${i.actionDuration}`,this.frameStunEl.textContent=n.hitstunFrames>0?`P2 Hitstun ${n.hitstunFrames}f`:n.blockstunFrames>0?`P2 Blockstun ${n.blockstunFrames}f`:n.knockdownFrames>0?`P2 Knockdown ${n.knockdownFrames}f`:"Neutral")}updatePlayerSide(t,e,i,n,a,r,o){t.name.textContent=e.displayName.toUpperCase(),t.formBadge.textContent=e.isBeast?e.beastName.toUpperCase():"HUMAN",t.formBadge.classList.toggle("beast-active",e.isBeast);let l="";for(let g=0;g<n;g++)l+=`<span class="round-gem ${g<i?"won":""}"></span>`;t.gems.dataset.state!==`${i}/${n}`&&(t.gems.dataset.state=`${i}/${n}`,t.gems.innerHTML=l);const c=Math.max(0,Math.min(100,e.hp/Math.max(1,e.maxHp)*100)),h=Math.max(c,Math.min(100,e.redHp/Math.max(1,e.maxHp)*100));let u=a;c>=u?u=c:u=Math.max(c,u-r*28),t.hpFill.style.width=`${c.toFixed(2)}%`,t.hpFill.classList.toggle("hp-danger",c<=25),t.hpRecoverable.style.width=`${h.toFixed(2)}%`,t.hpTrail.style.width=`${u.toFixed(2)}%`,t.hpText.textContent=String(Math.max(0,Math.ceil(e.hp)));const d=Math.max(0,Math.min(100,e.guardMeter/Math.max(1,e.maxGuardMeter)*100));t.guardFill.style.width=`${d.toFixed(2)}%`;const f=Math.max(0,Math.min(100,e.beastGauge/Math.max(1,e.maxBeastGauge)*100));return t.beastFill.style.width=`${f.toFixed(2)}%`,t.beastFill.classList.toggle("beast-ready",f>=50),t.beastFill.classList.toggle("beast-max",f>=100),t.beastPct.textContent=`${Math.floor(f)}%`,o?f>=100?(t.beastPrompt.hidden=!1,t.beastPrompt.textContent=this.touchPromptMode?e.isBeast?"TAP R1 — BEAST DRIVE!":"TAP ○ — BEAST! / R1 — DRIVE":e.isBeast?"PRESS O — BEAST DRIVE!":"PRESS L — BEASTORIZE! / O — DRIVE",t.beastPrompt.classList.add("prompt-super")):!e.isBeast&&f>=50?(t.beastPrompt.hidden=!1,t.beastPrompt.textContent=this.touchPromptMode?"TAP ○ — BEASTORIZE!":"PRESS L — BEASTORIZE!",t.beastPrompt.classList.remove("prompt-super")):t.beastPrompt.hidden=!0:f>=100?(t.beastPrompt.hidden=!1,t.beastPrompt.textContent="BEAST DRIVE READY!",t.beastPrompt.classList.add("prompt-super")):!e.isBeast&&f>=50?(t.beastPrompt.hidden=!1,t.beastPrompt.textContent="BEAST READY!",t.beastPrompt.classList.remove("prompt-super")):t.beastPrompt.hidden=!0,e.comboCount>=2?(t.comboBox.hidden=!1,t.comboCount.textContent=String(e.comboCount),t.comboDamage.textContent=`${Math.round(e.comboDamage)} DMG`):t.comboBox.hidden=!0,u}}function Ze(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}class Zb{constructor(t){_(this,"element");_(this,"callbacks");_(this,"fighters",[]);_(this,"stages",[]);_(this,"state",{mode:"arcade",p1Index:0,p2Index:1,stageIndex:0,difficulty:"normal",previewSlot:0,previewBeast:!1});this.callbacks=t,this.element=document.createElement("div"),this.element.className="br4-fighter-select",this.element.hidden=!0}setCatalog(t,e){if(this.fighters=t,this.stages=e,this.fighters.length>0){const i=this.fighters.findIndex(a=>a.id==="ali"),n=this.fighters.findIndex(a=>a.id==="yug");this.state.p1Index=i>=0?i:0,this.state.p2Index=n>=0?n:Math.min(1,this.fighters.length-1)}this.state.stageIndex=0,this.element.hidden||this.render()}show(t){this.state.mode=t,this.state.previewSlot=0,this.element.hidden=!1,this.render(),this.emitPreview()}hide(){this.element.hidden=!0}emitPreview(){if(this.fighters.length===0)return;const t=this.state.previewSlot===0?this.state.p1Index:this.state.p2Index,e=this.fighters[t]??this.fighters[0];e&&this.callbacks.onPreviewFighter(e,this.state.previewBeast)}render(){var a;const t=this.fighters[this.state.p1Index]??this.fighters[0],e=this.fighters[this.state.p2Index]??this.fighters[0],i=this.stages[this.state.stageIndex]??this.stages[0],n=this.state.mode==="arcade"?"ARCADE · VS CPU":this.state.mode==="versus2p"?"VERSUS · 2P LOCAL":"TRAINING MODE";this.element.innerHTML=`
      <div class="select-topbar">
        <button type="button" class="br4-btn br4-btn-ghost" id="sel-btn-back">◀ BACK</button>
        <div class="select-heading">
          <span class="select-mode-kicker">${n}</span>
          <h2>CHARACTER &amp; STAGE SELECT</h2>
        </div>
        <div class="select-preview-toggles">
          <div class="seg-group" role="group" aria-label="Active Slot">
            <button type="button" class="seg-btn ${this.state.previewSlot===0?"active p1":""}" id="sel-slot-p1">PICK P1</button>
            <button type="button" class="seg-btn ${this.state.previewSlot===1?"active p2":""}" id="sel-slot-p2">PICK P2</button>
          </div>
          <div class="seg-group" role="group" aria-label="Preview Form">
            <button type="button" class="seg-btn ${this.state.previewBeast?"":"active"}" id="sel-form-human">HUMAN</button>
            <button type="button" class="seg-btn ${this.state.previewBeast?"active beast":""}" id="sel-form-beast">BEAST</button>
          </div>
        </div>
      </div>

      <div class="select-middle">
        <div class="select-left-rail">
          <div class="slot-card slot-p1 ${this.state.previewSlot===0?"editing":""}" id="card-p1">
            <div class="slot-hdr">
              <span class="slot-badge p1">P1</span>
              <span class="slot-role">HUMAN</span>
            </div>
            <div class="slot-name">${Ze(t?t.name.toUpperCase():"—")}</div>
            <div class="slot-beast">${Ze(t?t.beastName:"")}</div>
          </div>

          <div class="roster-grid" role="listbox" aria-label="Fighters">
            ${this.fighters.map((r,o)=>{const l=o===this.state.p1Index,c=o===this.state.p2Index;return`
                  <button type="button" class="${["roster-cell",l?"selected-p1":"",c?"selected-p2":""].filter(Boolean).join(" ")}" data-fighter-idx="${o}" title="${Ze(r.name)} (${Ze(r.beastName)})">
                    <span class="cell-code">${Ze(r.id.toUpperCase())}</span>
                    <span class="cell-name">${Ze(r.name)}</span>
                    <span class="cell-beast">${Ze(r.beastName)}</span>
                    ${l?'<span class="cell-tag p1">1P</span>':""}
                    ${c?'<span class="cell-tag p2">2P</span>':""}
                  </button>`}).join("")}
          </div>
        </div>

        <div class="select-center-stage" aria-hidden="true">
          <div class="preview-caption">
            <span class="preview-form-pill ${this.state.previewBeast?"beast":""}">
              ${this.state.previewBeast?"BEAST FORM":"HUMAN FORM"}
            </span>
            <span class="preview-char-name">
              ${Ze(((a=this.state.previewSlot===0?t:e)==null?void 0:a.name.toUpperCase())??"")}
            </span>
          </div>
        </div>

        <div class="select-right-rail">
          <div class="slot-card slot-p2 ${this.state.previewSlot===1?"editing":""}" id="card-p2">
            <div class="slot-hdr">
              <span class="slot-badge p2">P2</span>
              <span class="slot-role">${this.state.mode==="arcade"?"CPU":this.state.mode==="training"?"DUMMY":"PLAYER 2"}</span>
            </div>
            <div class="slot-name">${Ze(e?e.name.toUpperCase():"—")}</div>
            <div class="slot-beast">${Ze(e?e.beastName:"")}</div>
          </div>

          <div class="difficulty-box" ${this.state.mode!=="arcade"?'data-inactive="true"':""}>
            <div class="diff-label">CPU DIFFICULTY</div>
            <div class="diff-btns">
              ${["easy","normal","hard"].map(r=>`<button type="button" class="diff-btn ${this.state.difficulty===r?"active":""}" data-diff="${r}">${r.toUpperCase()}</button>`).join("")}
            </div>
          </div>

          <div class="select-stage-info">
            <div class="diff-label">SELECTED ARENA</div>
            <div class="stage-info-name">${Ze(i?i.name:"Loading stages…")}</div>
            ${i?`<div class="stage-info-meta">Radius ${i.arenaRadius.toFixed(1)}m</div>`:""}
          </div>
        </div>
      </div>

      <div class="select-bottom-bar">
        <div class="stage-strip" role="listbox" aria-label="Stages">
          ${this.stages.map((r,o)=>`
              <button type="button" class="stage-pill ${o===this.state.stageIndex?"active":""}" data-stage-idx="${o}">
                <span class="st-id">STG ${Ze(r.id.toUpperCase())}</span>
                <span class="st-name">${Ze(r.name)}</span>
              </button>`).join("")}
        </div>

        <div class="select-cta-group">
          <button type="button" class="br4-btn" id="sel-btn-random">RANDOM</button>
          <button type="button" class="br4-btn br4-btn-fight" id="sel-btn-fight">FIGHT!</button>
        </div>
      </div>
    `,this.bindEvents()}bindEvents(){var t,e,i,n,a,r,o,l,c;(t=this.element.querySelector("#sel-btn-back"))==null||t.addEventListener("click",()=>{this.callbacks.onBack()}),(e=this.element.querySelector("#sel-slot-p1"))==null||e.addEventListener("click",()=>{this.state.previewSlot=0,this.render(),this.emitPreview()}),(i=this.element.querySelector("#sel-slot-p2"))==null||i.addEventListener("click",()=>{this.state.previewSlot=1,this.render(),this.emitPreview()}),(n=this.element.querySelector("#card-p1"))==null||n.addEventListener("click",()=>{this.state.previewSlot=0,this.render(),this.emitPreview()}),(a=this.element.querySelector("#card-p2"))==null||a.addEventListener("click",()=>{this.state.previewSlot=1,this.render(),this.emitPreview()}),(r=this.element.querySelector("#sel-form-human"))==null||r.addEventListener("click",()=>{this.state.previewBeast=!1,this.render(),this.emitPreview()}),(o=this.element.querySelector("#sel-form-beast"))==null||o.addEventListener("click",()=>{this.state.previewBeast=!0,this.render(),this.emitPreview()}),this.element.querySelectorAll("[data-fighter-idx]").forEach(h=>{h.addEventListener("click",()=>{const u=Number(h.dataset.fighterIdx);Number.isFinite(u)&&(this.state.previewSlot===0?this.state.p1Index=u:this.state.p2Index=u,this.render(),this.emitPreview())})}),this.element.querySelectorAll("[data-diff]").forEach(h=>{h.addEventListener("click",()=>{this.state.difficulty=h.dataset.diff,this.render()})}),this.element.querySelectorAll("[data-stage-idx]").forEach(h=>{h.addEventListener("click",()=>{const u=Number(h.dataset.stageIdx);Number.isFinite(u)&&(this.state.stageIndex=u,this.render())})}),(l=this.element.querySelector("#sel-btn-random"))==null||l.addEventListener("click",()=>{this.fighters.length>0&&(this.state.p1Index=Math.floor(Math.random()*this.fighters.length),this.state.p2Index=Math.floor(Math.random()*this.fighters.length),this.fighters.length>1&&this.state.p2Index===this.state.p1Index&&(this.state.p2Index=(this.state.p1Index+1)%this.fighters.length)),this.stages.length>0&&(this.state.stageIndex=Math.floor(Math.random()*this.stages.length)),this.render(),this.emitPreview()}),(c=this.element.querySelector("#sel-btn-fight"))==null||c.addEventListener("click",()=>{const h=this.fighters[this.state.p1Index]??this.fighters[0],u=this.fighters[this.state.p2Index]??this.fighters[0],d=this.stages[this.state.stageIndex]??this.stages[0];!h||!u||!d||this.callbacks.onStartMatch({mode:this.state.mode,p1:h,p2:u,stage:d,difficulty:this.state.difficulty})})}}function go(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}class Jb{constructor(t){_(this,"element");_(this,"callbacks");_(this,"showingCommandList",!1);_(this,"fighterName","Fighter");_(this,"fighterMoves",[]);_(this,"inspectorEnabled",!0);_(this,"renderQuality","auto");_(this,"activeProfile","desktop");this.callbacks=t,this.element=document.createElement("div"),this.element.className="br4-pause-overlay",this.element.hidden=!0,this.render()}setInspectorEnabled(t){this.inspectorEnabled=t,!this.element.hidden&&!this.showingCommandList&&this.render()}setRenderQualityState(t,e){this.renderQuality=t,this.activeProfile=e,!this.element.hidden&&!this.showingCommandList&&this.render()}setMoveList(t,e){this.fighterName=t,this.fighterMoves=e,!this.element.hidden&&this.showingCommandList&&this.render()}show(){this.showingCommandList=!1,this.callbacks.getRenderQuality&&(this.renderQuality=this.callbacks.getRenderQuality()),this.callbacks.getActiveRenderProfile&&(this.activeProfile=this.callbacks.getActiveRenderProfile()),this.element.hidden=!1,this.render()}hide(){this.showingCommandList=!1,this.element.hidden=!0}isOpen(){return!this.element.hidden}render(){var i,n,a,r,o,l,c,h,u;if(this.showingCommandList){const d=this.fighterMoves.length>0?this.fighterMoves.map(f=>`
              <tr>
                <td class="cmd-name">${go(f.name)}${f.beastOnly?' <span class="tag-beast">BEAST</span>':""}</td>
                <td class="cmd-input">${go(f.command)}</td>
                <td class="cmd-frames">${f.startupFrames} / ${f.activeFrames} / ${f.recoveryFrames}f</td>
                <td class="cmd-dmg">${f.damage}</td>
              </tr>`).join(""):'<tr><td colspan="4" class="cmd-empty">P · P · P · K · ↓+K (Sweep) · →+K (Launcher) · L (Beast) · O (Beast Drive)</td></tr>';this.element.innerHTML=`
        <div class="pause-panel pause-panel-wide" role="dialog" aria-label="Move List and Controls">
          <div class="pause-header">
            <span class="pause-kicker">COMMAND LIST &amp; CONTROLS</span>
            <h2>${go(this.fighterName.toUpperCase())}</h2>
          </div>

          <div class="pause-controls-grid">
            <div class="ctrl-box">
              <h4>PLAYER 1</h4>
              <div class="ctrl-row"><span>Move / Crouch / Jump</span><kbd>W A S D</kbd></div>
              <div class="ctrl-row"><span>3D Sidestep</span><kbd>Q / E</kbd></div>
              <div class="ctrl-row"><span>Punch / Kick</span><kbd>J / K</kbd></div>
              <div class="ctrl-row"><span>Beast Claw / Transform</span><kbd>L</kbd></div>
              <div class="ctrl-row"><span>Guard / Throw</span><kbd>I / U</kbd></div>
              <div class="ctrl-row"><span>Beast Drive (100%)</span><kbd>O</kbd></div>
            </div>
            <div class="ctrl-box">
              <h4>PLAYER 2 (LOCAL VS)</h4>
              <div class="ctrl-row"><span>Move / Crouch / Jump</span><kbd>← ↑ ↓ →</kbd></div>
              <div class="ctrl-row"><span>Punch / Kick</span><kbd>Num1 / Num2</kbd> <kbd>N / M</kbd></div>
              <div class="ctrl-row"><span>Beast Claw / Transform</span><kbd>Num3</kbd> <kbd>,</kbd></div>
              <div class="ctrl-row"><span>Guard / Throw</span><kbd>Num5 / Num4</kbd> <kbd>. / H</kbd></div>
              <div class="ctrl-row"><span>Beast Drive (100%)</span><kbd>Num6</kbd> <kbd>Y</kbd></div>
              <div class="ctrl-row"><span>Gamepad</span><kbd>Auto-Detected</kbd></div>
            </div>
            <div class="ctrl-box ctrl-box-span">
              <h4>PS2 DUALSHOCK 2 (TOUCH &amp; CONTROLLER)</h4>
              <div class="ctrl-row"><span>□ / × / ○ / △</span><kbd>Punch / Kick / Beast / Throw</kbd></div>
              <div class="ctrl-row"><span>L1 / R1 / L2 / R2</span><kbd>Guard / Super / Sidestep</kbd></div>
              <div class="ctrl-row"><span>1-Tap Macros</span><kbd>2K Sweep · 6K Launcher</kbd></div>
            </div>
          </div>

          <div class="cmd-table-wrap">
            <table class="cmd-table">
              <thead>
                <tr><th>Move</th><th>Command</th><th>S / A / R</th><th>Dmg</th></tr>
              </thead>
              <tbody>${d}</tbody>
            </table>
          </div>

          <div class="pause-actions-row">
            <button type="button" class="br4-btn br4-btn-primary" id="pause-cmd-back">BACK TO PAUSE</button>
            <button type="button" class="br4-btn" id="pause-cmd-resume">RESUME FIGHT</button>
          </div>
        </div>
      `,(i=this.element.querySelector("#pause-cmd-back"))==null||i.addEventListener("click",()=>{this.showingCommandList=!1,this.render()}),(n=this.element.querySelector("#pause-cmd-resume"))==null||n.addEventListener("click",()=>{this.callbacks.onResume()});return}const t=this.renderQuality,e=this.activeProfile==="mobile"?"MOBILE":"HIGH";this.element.innerHTML=`
      <div class="pause-panel" role="dialog" aria-label="Match Paused">
        <div class="pause-header">
          <span class="pause-kicker">MATCH PAUSED</span>
          <h2>BLOODY ROAR 4</h2>
        </div>

        <div class="pause-menu">
          <button type="button" class="br4-btn br4-btn-primary" id="pause-resume">RESUME</button>
          <button type="button" class="br4-btn" id="pause-movelist">MOVE LIST &amp; CONTROLS</button>
          <button type="button" class="br4-btn" id="pause-pad-setup">PS2 PAD SETUP</button>
          <button type="button" class="br4-btn" id="pause-restart">RESTART MATCH</button>
          <button type="button" class="br4-btn" id="pause-select">FIGHTER SELECT</button>
          <button type="button" class="br4-btn" id="pause-title">TITLE SCREEN</button>
          ${this.inspectorEnabled?'<button type="button" class="br4-btn br4-btn-ghost" id="pause-inspector">RE INSPECTOR</button>':""}
        </div>

        <div class="pause-gfx-row" role="group" aria-label="Graphics Quality">
          <span class="pause-gfx-label">GFX: <strong id="pause-gfx-active">${e}</strong></span>
          <div class="seg-group pause-gfx-btns">
            <button type="button" class="seg-btn ${t==="auto"?"active":""}" data-gfx="auto">AUTO</button>
            <button type="button" class="seg-btn ${t==="mobile"?"active":""}" data-gfx="mobile">MOBILE</button>
            <button type="button" class="seg-btn ${t==="desktop"?"active":""}" data-gfx="desktop">HIGH</button>
          </div>
        </div>

        <div class="pause-footer">Press <kbd>ESC</kbd> to resume</div>
      </div>
    `,(a=this.element.querySelector("#pause-resume"))==null||a.addEventListener("click",()=>this.callbacks.onResume()),(r=this.element.querySelector("#pause-movelist"))==null||r.addEventListener("click",()=>{this.showingCommandList=!0,this.render()}),(o=this.element.querySelector("#pause-pad-setup"))==null||o.addEventListener("click",()=>{var d,f;(f=(d=this.callbacks).onOpenPadCustomizer)==null||f.call(d)}),(l=this.element.querySelector("#pause-restart"))==null||l.addEventListener("click",()=>this.callbacks.onRestart()),(c=this.element.querySelector("#pause-select"))==null||c.addEventListener("click",()=>this.callbacks.onFighterSelect()),(h=this.element.querySelector("#pause-title"))==null||h.addEventListener("click",()=>this.callbacks.onTitleScreen()),(u=this.element.querySelector("#pause-inspector"))==null||u.addEventListener("click",()=>this.callbacks.onInspector()),this.element.querySelectorAll("[data-gfx]").forEach(d=>{d.addEventListener("click",()=>{var g,v;const f=d.dataset.gfx;this.renderQuality=f,(v=(g=this.callbacks).onSetRenderQuality)==null||v.call(g,f),this.callbacks.getActiveRenderProfile?this.activeProfile=this.callbacks.getActiveRenderProfile():f!=="auto"&&(this.activeProfile=f),this.render()})})}}class Qb{constructor(t){_(this,"element");_(this,"callbacks");_(this,"dragMode",!1);this.callbacks=t,this.element=document.createElement("div"),this.element.className="br4-ps2-customizer",this.element.hidden=!0,this.render()}show(){this.dragMode=!1,this.callbacks.onToggleDragMode(!1),this.element.hidden=!1,this.element.classList.remove("drag-bar-mode"),this.render()}hide(){this.dragMode&&(this.dragMode=!1,this.callbacks.onToggleDragMode(!1)),this.element.classList.remove("drag-bar-mode"),this.element.hidden=!0}isOpen(){return!this.element.hidden}render(){var l,c,h,u,d,f,g,v;const t=this.callbacks.getConfig();if(this.dragMode){this.element.classList.add("drag-bar-mode"),this.element.innerHTML=`
        <div class="ps2-drag-bar" role="dialog" aria-label="Reposition PS2 Pads">
          <span>Drag Left / Right PS2 pads to reposition</span>
          <div class="ps2-drag-bar-actions">
            <button type="button" class="br4-btn" id="pad-drag-reset">RESET</button>
            <button type="button" class="br4-btn br4-btn-primary" id="pad-drag-done">DONE</button>
          </div>
        </div>
      `,(l=this.element.querySelector("#pad-drag-reset"))==null||l.addEventListener("click",()=>{this.callbacks.onResetConfig()}),(c=this.element.querySelector("#pad-drag-done"))==null||c.addEventListener("click",()=>{this.dragMode=!1,this.callbacks.onToggleDragMode(!1),this.element.classList.remove("drag-bar-mode"),this.render()});return}this.element.classList.remove("drag-bar-mode");const e=Math.round(t.scale*100),i=Math.round(t.opacity*100);this.element.innerHTML=`
      <div class="ps2-customizer-panel" role="dialog" aria-label="PS2 DualShock 2 Setup">
        <div class="pause-header">
          <span class="pause-kicker">MOBILE DUALSHOCK 2</span>
          <h2>PS2 PAD SETUP</h2>
        </div>

        <div class="ps2-opt-list">
          <div class="ps2-opt-row">
            <span class="ps2-opt-lbl">Left Stick Mode</span>
            <div class="seg-group">
              <button type="button" class="seg-btn ${t.leftMode==="analog"?"active":""}" data-pad-left="analog">ANALOG</button>
              <button type="button" class="seg-btn ${t.leftMode==="dpad"?"active":""}" data-pad-left="dpad">D-PAD</button>
            </div>
          </div>

          <div class="ps2-opt-row">
            <span class="ps2-opt-lbl">Button Size: <strong id="pad-scale-val">${e}%</strong></span>
            <input id="pad-scale-slider" class="ps2-slider" type="range" min="80" max="130" step="5" value="${e}" />
          </div>

          <div class="ps2-opt-row">
            <span class="ps2-opt-lbl">Opacity: <strong id="pad-opacity-val">${i}%</strong></span>
            <input id="pad-opacity-slider" class="ps2-slider" type="range" min="35" max="100" step="5" value="${i}" />
          </div>

          <div class="ps2-opt-row">
            <span class="ps2-opt-lbl">Floating Analog Stick</span>
            <button type="button" class="seg-btn ${t.floatingStick?"active":""}" id="pad-toggle-floating">${t.floatingStick?"ON":"OFF"}</button>
          </div>

          <div class="ps2-opt-row">
            <span class="ps2-opt-lbl">1-Tap Combo Macros (2K / 6K)</span>
            <button type="button" class="seg-btn ${t.showMacros?"active":""}" id="pad-toggle-macros">${t.showMacros?"ON":"OFF"}</button>
          </div>

          <div class="ps2-opt-row">
            <span class="ps2-opt-lbl">Vibration / Haptics (Android)</span>
            <button type="button" class="seg-btn ${t.haptics?"active":""}" id="pad-toggle-haptics">${t.haptics?"ON":"OFF"}</button>
          </div>
        </div>

        <div class="ps2-legend-mini">
          <span><strong>□</strong> Punch</span>
          <span><strong>×</strong> Kick</span>
          <span><strong>○</strong> Beast</span>
          <span><strong>△</strong> Throw</span>
          <span><strong>L1</strong> Guard</span>
          <span><strong>R1</strong> Super</span>
          <span><strong>L2/R2</strong> Sidestep</span>
        </div>

        <div class="ps2-customizer-actions">
          <button type="button" class="br4-btn" id="pad-toggle-drag">MOVE PADS</button>
          <button type="button" class="br4-btn br4-btn-ghost" id="pad-btn-reset">RESET</button>
          <button type="button" class="br4-btn br4-btn-primary" id="pad-btn-done">DONE</button>
        </div>
      </div>
    `,this.element.querySelectorAll("[data-pad-left]").forEach(m=>{m.addEventListener("click",()=>{const p=m.dataset.padLeft;this.callbacks.onUpdateConfig({leftMode:p}),this.render()})});const n=this.element.querySelector("#pad-scale-slider"),a=this.element.querySelector("#pad-scale-val");n==null||n.addEventListener("input",()=>{const m=Number(n.value);a&&(a.textContent=`${m}%`),this.callbacks.onUpdateConfig({scale:m/100})});const r=this.element.querySelector("#pad-opacity-slider"),o=this.element.querySelector("#pad-opacity-val");r==null||r.addEventListener("input",()=>{const m=Number(r.value);o&&(o.textContent=`${m}%`),this.callbacks.onUpdateConfig({opacity:m/100})}),(h=this.element.querySelector("#pad-toggle-floating"))==null||h.addEventListener("click",()=>{const m=this.callbacks.getConfig();this.callbacks.onUpdateConfig({floatingStick:!m.floatingStick}),this.render()}),(u=this.element.querySelector("#pad-toggle-macros"))==null||u.addEventListener("click",()=>{const m=this.callbacks.getConfig();this.callbacks.onUpdateConfig({showMacros:!m.showMacros}),this.render()}),(d=this.element.querySelector("#pad-toggle-haptics"))==null||d.addEventListener("click",()=>{const m=this.callbacks.getConfig();this.callbacks.onUpdateConfig({haptics:!m.haptics}),this.render()}),(f=this.element.querySelector("#pad-toggle-drag"))==null||f.addEventListener("click",()=>{this.dragMode=!0,this.callbacks.onToggleDragMode(!0),this.render()}),(g=this.element.querySelector("#pad-btn-reset"))==null||g.addEventListener("click",()=>{this.callbacks.onResetConfig(),this.render()}),(v=this.element.querySelector("#pad-btn-done"))==null||v.addEventListener("click",()=>{this.hide(),this.callbacks.onClose()})}}class tx{constructor(){_(this,"ctx",null);_(this,"source",null);_(this,"gainNode",null);_(this,"currentBuffer",null);_(this,"volume",.8);_(this,"loop",!1);_(this,"playing",!1)}ensureContext(){if(!this.ctx){const t=window.AudioContext||window.webkitAudioContext;this.ctx=new t,this.gainNode=this.ctx.createGain(),this.gainNode.gain.value=this.volume,this.gainNode.connect(this.ctx.destination)}return this.ctx.state==="suspended"&&this.ctx.resume(),this.ctx}async loadWav(t){this.stop();const e=await fetch(t);if(!e.ok)throw new Error(`Failed to fetch WAV ${t}: HTTP ${e.status}`);const i=new Uint8Array(await e.arrayBuffer()),n=Wu(i),a=this.ensureContext(),r=Math.floor(n.samples.length/Math.max(1,n.channels)),o=a.createBuffer(n.channels,r,n.sampleRate);for(let l=0;l<n.channels;l++){const c=o.getChannelData(l);for(let h=0;h<r;h++)c[h]=n.samples[h*n.channels+l]/32768}return this.currentBuffer=o,{info:n,durationSec:r/n.sampleRate,byteLength:i.byteLength}}play(t){if(!this.currentBuffer)return;this.stop();const e=this.ensureContext();if(!this.gainNode)return;const i=e.createBufferSource();i.buffer=this.currentBuffer,i.loop=this.loop,i.connect(this.gainNode),i.onended=()=>{this.source===i&&(this.playing=!1,this.source=null,t==null||t())},i.start(0),this.source=i,this.playing=!0}stop(){if(this.source){try{this.source.stop()}catch{}this.source.disconnect(),this.source=null}this.playing=!1}setVolume(t){this.volume=Math.max(0,Math.min(1,t)),this.gainNode&&(this.gainNode.gain.value=this.volume)}setLoop(t){this.loop=t,this.source&&(this.source.loop=t)}isPlaying(){return this.playing}drawWaveform(t,e){const i=t.getContext("2d");if(!i)return;const n=t.width,a=t.height;if(i.fillStyle="#090c11",i.fillRect(0,0,n,a),i.strokeStyle="#1f2937",i.beginPath(),i.moveTo(0,a/2),i.lineTo(n,a/2),i.stroke(),e.length===0)return;const r=Math.max(1,Math.floor(e.length/n));i.strokeStyle="#38bdf8",i.lineWidth=1,i.beginPath();for(let o=0;o<n;o++){const l=o*r,c=Math.min(e.length,l+r);let h=0,u=0;for(let g=l;g<c;g++){const v=e[g]/32768;v<h&&(h=v),v>u&&(u=v)}const d=(1-u)*.5*a,f=(1-h)*.5*a;i.moveTo(o,d),i.lineTo(o,Math.max(d+1,f))}i.stroke()}}function Bt(s){return s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;").replace(/'/g,"&#39;")}class ex{constructor(t,e){_(this,"root");_(this,"player");_(this,"tracks",[]);_(this,"selectedId",null);_(this,"statusText","Select a track to decode & inspect RIFF PCM16 waveform.");_(this,"lastStats",null);this.root=t,this.player=e}setTracks(t){this.tracks=t,t.length>0&&!this.selectedId&&(this.selectedId=t[0].id),this.render()}async loadSelected(t){const e=this.tracks.find(i=>i.id===this.selectedId);if(e){this.statusText=`Loading ${e.label}…`,this.render();try{const i=await this.player.loadWav(e.path);this.lastStats={sampleRate:i.info.sampleRate,channels:i.info.channels,samples:i.info.samples.length,durationSec:i.durationSec,peakAbs:i.info.peakAbs,rms:i.info.rms,byteLength:i.byteLength},this.statusText=`Loaded ${e.label} (${i.info.sampleRate} Hz, ${i.durationSec.toFixed(2)}s)`,this.render();const n=this.root.querySelector("#audio-waveform");n&&this.player.drawWaveform(n,i.info.samples),t&&(this.player.play(()=>this.render()),this.render())}catch(i){this.statusText=`Error: ${i instanceof Error?i.message:String(i)}`,this.render()}}}render(){var e,i,n,a;const t=this.tracks.find(r=>r.id===this.selectedId)??null;this.root.innerHTML=`
      <div class="card">
        <h3>
          <span>SPU2 ADPCM → PCM16 WAV Player</span>
          <span class="mono" style="color:var(--text-muted)">${this.tracks.length} tracks</span>
        </h3>
        <div class="row-actions" style="margin-bottom:8px;">
          <button id="audio-play-btn" class="primary-btn" type="button">
            ${this.player.isPlaying()?"Playing…":"Play"}
          </button>
          <button id="audio-stop-btn" type="button">Stop</button>
          <label>
            <input id="audio-loop-chk" type="checkbox" /> Loop
          </label>
          <label>
            Vol
            <input id="audio-vol-rng" type="range" min="0" max="1" step="0.05" value="0.8" style="width:80px;" />
          </label>
        </div>
        <canvas id="audio-waveform" class="waveform-canvas" width="480" height="76"></canvas>
        <div class="mono" style="margin-top:6px;font-size:11px;color:var(--text-muted);">${Bt(this.statusText)}</div>
        ${this.lastStats?`<div class="kv-grid" style="margin-top:8px;">
                <div class="kv"><span class="k">Sample Rate</span><span class="v">${this.lastStats.sampleRate} Hz</span></div>
                <div class="kv"><span class="k">Channels</span><span class="v">${this.lastStats.channels}</span></div>
                <div class="kv"><span class="k">Samples</span><span class="v">${this.lastStats.samples.toLocaleString()}</span></div>
                <div class="kv"><span class="k">Peak / RMS</span><span class="v">${this.lastStats.peakAbs} / ${this.lastStats.rms.toFixed(1)}</span></div>
              </div>`:""}
      </div>
      <div class="card">
        <h3>Curated Audio Clips (.wfp / .afp / .pfp)</h3>
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>Category</th><th>Track</th><th>Sample Rate</th></tr>
            </thead>
            <tbody>
              ${this.tracks.map(r=>`<tr class="clickable ${r.id===(t==null?void 0:t.id)?"selected":""}" data-audio-id="${Bt(r.id)}">
                    <td class="mono">${Bt(r.category.toUpperCase())}</td>
                    <td>${Bt(r.label)}</td>
                    <td class="mono">${r.sampleRate?`${r.sampleRate} Hz`:"PCM16"}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `,this.root.querySelectorAll("tr[data-audio-id]").forEach(r=>{r.addEventListener("click",()=>{this.selectedId=r.dataset.audioId??null,this.loadSelected(!0)})}),(e=this.root.querySelector("#audio-play-btn"))==null||e.addEventListener("click",()=>{this.lastStats?(this.player.play(()=>this.render()),this.render()):this.loadSelected(!0)}),(i=this.root.querySelector("#audio-stop-btn"))==null||i.addEventListener("click",()=>{this.player.stop(),this.render()}),(n=this.root.querySelector("#audio-loop-chk"))==null||n.addEventListener("change",r=>{this.player.setLoop(r.target.checked)}),(a=this.root.querySelector("#audio-vol-rng"))==null||a.addEventListener("input",r=>{this.player.setVolume(Number(r.target.value))})}}const ix=-.3,nr=.453;function Ga(s,t,e){return s<t?t:s>e?e:s}function Va(s){const t=s.x*s.x+s.y*s.y+s.z*s.z;if(t<=1e-12)return{x:0,y:-1,z:0};const e=1/Math.sqrt(t);return{x:s.x*e,y:s.y*e,z:s.z*e}}function nx(s,t){const e=s*.5,i=t*.5,n=Math.sin(e),a=Math.cos(e),r=Math.sin(i),o=Math.cos(i);return{x:o*n,y:-r*n,z:r*a,w:o*a}}function Wa(s,t){const e=2*(s.y*t.z-s.z*t.y),i=2*(s.z*t.x-s.x*t.z),n=2*(s.x*t.y-s.y*t.x);return{x:t.x+s.w*e+(s.y*n-s.z*i),y:t.y+s.w*i+(s.z*e-s.x*n),z:t.z+s.w*n+(s.x*i-s.y*e)}}class sx{constructor(t,e={x:0,y:1.2,z:0},i={x:0,y:-1,z:0}){if(this.gravity={x:0,y:ix,z:0},this.wind={x:0,y:0,z:0},t.length===0)throw new Error("PendulumChain requires at least 1 node");const n=Va(i);let a=e.x,r=e.y,o=e.z;this.configs=t.map(l=>({...l,length:l.length>1e-4?l.length:.15,damping:l.damping>0?l.damping:nr})),this.states=this.configs.map(l=>{a+=n.x*l.length,r+=n.y*l.length,o+=n.z*l.length;const c={x:a,y:r,z:o};return{worldPos:{...c},prevWorldPos:{...c},velocity:{x:0,y:0,z:0},localDir:{...n},angleX:0,angleZ:0,localRot:{x:0,y:0,z:0,w:1}}})}step(t,e={x:0,y:0,z:0,w:1},i=1/60){if(i<=0)return this.states;const n={x:-e.x,y:-e.y,z:-e.z,w:e.w};let a={...t};for(let r=0;r<this.configs.length;r++){const o=this.configs[r],l=this.states[r],c=Ga(o.damping,0,.99),h=Ga(o.stiffness,0,1),u=(l.worldPos.x-l.prevWorldPos.x)*(1-c),d=(l.worldPos.y-l.prevWorldPos.y)*(1-c),f=(l.worldPos.z-l.prevWorldPos.z)*(1-c),g=Wa(e,l.localDir),v=l.worldPos.x+u*i+(this.gravity.x+this.wind.x)*i+(a.x+g.x*o.length-l.worldPos.x)*h*i,m=l.worldPos.y+d*i+(this.gravity.y+this.wind.y)*i+(a.y+g.y*o.length-l.worldPos.y)*h*i,p=l.worldPos.z+f*i+(this.gravity.z+this.wind.z)*i+(a.z+g.z*o.length-l.worldPos.z)*h*i,b={x:v-a.x,y:m-a.y,z:p-a.z},y=Va(Wa(n,b)),x=Ga(Math.atan2(y.z,-y.y),o.minAngleX,o.maxAngleX),C=Ga(Math.atan2(-y.x,-y.y),o.minAngleZ,o.maxAngleZ),E=nx(x,C),A=Va(Wa(E,{x:0,y:-1,z:0})),L=Va(Wa(e,A));l.prevWorldPos={...l.worldPos},l.worldPos={x:a.x+L.x*o.length,y:a.y+L.y*o.length,z:a.z+L.z*o.length},l.velocity={x:l.worldPos.x-l.prevWorldPos.x,y:l.worldPos.y-l.prevWorldPos.y,z:l.worldPos.z-l.prevWorldPos.z},l.angleX=x,l.angleZ=C,l.localRot=E,a=l.worldPos}return this.states}}function ax(){return new sx([{boneId:40,name:"tail_0",length:.18,minAngleX:-.9,maxAngleX:.9,minAngleZ:-.7,maxAngleZ:.7,stiffness:.28,damping:nr},{boneId:41,name:"tail_1",length:.16,minAngleX:-.7,maxAngleX:.7,minAngleZ:-.6,maxAngleZ:.6,stiffness:.22,damping:nr},{boneId:42,name:"tail_2",length:.14,minAngleX:-.5,maxAngleX:.5,minAngleZ:-.5,maxAngleZ:.5,stiffness:.18,damping:nr}])}class rx{constructor(t){_(this,"root");_(this,"fighter",null);_(this,"stage",null);_(this,"fighterStats",null);_(this,"stageStats",null);_(this,"rosterEntry",null);_(this,"chain",ax());_(this,"simTimer",0);_(this,"windX",.08);_(this,"timerId",null);this.root=t}setContext(t){this.fighter=t.fighter,this.stage=t.stage,this.fighterStats=t.fighterStats,this.stageStats=t.stageStats,this.rosterEntry=t.rosterEntry,this.render()}startPhysicsPreview(){this.timerId===null&&(this.timerId=window.setInterval(()=>{const t=this.root.querySelector("#pendulum-canvas");if(!t)return;this.simTimer+=.05,this.chain.wind={x:Math.sin(this.simTimer)*this.windX,y:0,z:0};const e={x:Math.sin(this.simTimer*.7)*.08,y:1.15,z:0},i=this.chain.step(e,{x:0,y:0,z:0,w:1},1/30);this.drawChain(t,e,i)},33))}drawChain(t,e,i){const n=t.getContext("2d");if(!n)return;const a=t.width,r=t.height;n.fillStyle="#090c11",n.fillRect(0,0,a,r);const o=(d,f)=>[a*.5+d*180,r*.22+(1.15-f)*180];let[l,c]=o(e.x,e.y);n.strokeStyle="#38bdf8",n.lineWidth=2.5,n.beginPath(),n.moveTo(l,c);for(const d of i){const[f,g]=o(d.worldPos.x,d.worldPos.y);n.lineTo(f,g),l=f,c=g}n.stroke();const[h,u]=o(e.x,e.y);n.fillStyle="#f05a28",n.beginPath(),n.arc(h,u,5,0,Math.PI*2),n.fill(),n.fillStyle="#e6ecf5";for(const d of i){const[f,g]=o(d.worldPos.x,d.worldPos.y);n.beginPath(),n.arc(f,g,4,0,Math.PI*2),n.fill()}}render(){var a,r,o;const t=this.fighter,e=this.fighterStats,i=this.stageStats,n=this.rosterEntry?Object.entries(this.rosterEntry).filter(([,l])=>typeof l!="object"||l===null).slice(0,8):[];this.root.innerHTML=`
      <div class="card">
        <h3>
          <span>Active Fighter: ${Bt((t==null?void 0:t.name)??"None")}</span>
          <span class="mono">${Bt((t==null?void 0:t.id)??"")}</span>
        </h3>
        ${e?`<div class="kv-grid">
                <div class="kv"><span class="k">Meshes</span><span class="v">${e.meshes}</span></div>
                <div class="kv"><span class="k">Bones</span><span class="v">${e.bones}</span></div>
                <div class="kv"><span class="k">Vertices</span><span class="v">${e.vertices.toLocaleString()}</span></div>
                <div class="kv"><span class="k">Triangles</span><span class="v">${e.triangles.toLocaleString()}</span></div>
                <div class="kv"><span class="k">BBox (m)</span><span class="v">${e.bboxSize.join(" × ")}</span></div>
                <div class="kv"><span class="k">Clips</span><span class="v">${e.clipNames.length}</span></div>
              </div>`:'<div class="mono" style="color:var(--text-muted)">No fighter model loaded yet.</div>'}
        ${n.length>0?`<div class="kv-grid" style="margin-top:8px;">
                ${n.map(([l,c])=>`<div class="kv"><span class="k">${Bt(l)}</span><span class="v">${Bt(String(c))}</span></div>`).join("")}
              </div>`:""}
      </div>

      <div class="card">
        <h3>
          <span>Active Stage: ${Bt(((a=this.stage)==null?void 0:a.name)??"None")}</span>
          <span class="mono">${Bt(((r=this.stage)==null?void 0:r.id)??"")}</span>
        </h3>
        ${i?`<div class="kv-grid">
                <div class="kv"><span class="k">Meshes</span><span class="v">${i.meshes}</span></div>
                <div class="kv"><span class="k">Triangles</span><span class="v">${i.triangles.toLocaleString()}</span></div>
                <div class="kv"><span class="k">Vertices</span><span class="v">${i.vertices.toLocaleString()}</span></div>
                <div class="kv"><span class="k">BBox</span><span class="v">${i.bboxSize.join(" × ")}</span></div>
              </div>`:'<div class="mono" style="color:var(--text-muted)">No stage loaded yet.</div>'}
      </div>

      <div class="card">
        <h3>
          <span>Decoded PS2 Textures (.txd → PNG)</span>
          <span class="mono">${(t==null?void 0:t.textures.length)??0}</span>
        </h3>
        <div class="texture-strip">
          ${((t==null?void 0:t.textures)??[]).slice(0,10).map(l=>{const c=l.split("/").pop()??l;return`<div class="texture-thumb" title="${Bt(c)}">
                <img src="${Bt(l)}" alt="${Bt(c)}" loading="lazy" />
                <div class="mono">${Bt(c.slice(0,10))}</div>
              </div>`}).join("")}
        </div>
      </div>

      <div class="card">
        <h3>
          <span>Pendulum Physics Solver (t_*.c / sub_001C7B18)</span>
          <label>Wind <input id="pendulum-wind" type="range" min="0" max="0.4" step="0.02" value="${this.windX}" style="width:80px;" /></label>
        </h3>
        <canvas id="pendulum-canvas" width="460" height="120" class="waveform-canvas" style="height:120px;"></canvas>
        <div class="mono" style="margin-top:6px;font-size:11px;color:var(--text-muted);">
          Gravity=(0, -0.3, 0) | Damping=0.453 | Clamp=[-0.9..0.9]..[-0.5..0.5] rad
        </div>
      </div>
    `,(o=this.root.querySelector("#pendulum-wind"))==null||o.addEventListener("input",l=>{this.windX=Number(l.target.value)}),this.startPhysicsPreview()}}const ox={3:[0,.92,0],5:[0,1.18,0],6:[0,1.56,.02],10:[.28,1.24,.45],14:[-.28,1.24,.42],17:[.18,.36,.48],20:[-.18,.36,.48]};function lx(s,t){var i;const e=new Map;for(const n of((i=s.chr_seq_moves)==null?void 0:i.scripts)??[])e.set(n.slot_id,n);return s.mot.moves.map(n=>{const a=Math.max(4,Math.round((n.duration_sec||.25)*60)),r=e.get(n.move_id),o=(r==null?void 0:r.attack_cmds.length)??0,l=(r==null?void 0:r.cancel_checks.length)??0,c=o>0,h=c?Math.max(3,Math.min(18,Math.floor(a*.25))):0,u=c?Math.max(2,Math.min(12,Math.floor(a*.22))):0,d=Math.max(1,a-h-u),f=[],g=n.subtracks.filter(b=>b.bone_id>=3&&b.bone_id<=20);if(c){const b=g.find(E=>E.bone_id===10||E.bone_id===17)??g.find(E=>E.bone_id===14||E.bone_id===20)??g[0],y=(b==null?void 0:b.bone_id)??10,x=ox[y]??[.22,1.15,.45],C=t&&t[y]>0?t[y]:.24;f.push({boneId:y,boneName:(b==null?void 0:b.bone_name)??`BONE_${y}`,kind:"hit",x:x[0],y:x[1],z:x[2],radius:Math.max(.14,Math.min(.45,C)),startFrame:h,endFrame:h+u})}f.push({boneId:5,boneName:"J_BREAST",kind:"hurt",x:0,y:1.12,z:0,radius:t&&t[5]>0?Math.min(.42,t[5]):.28,startFrame:0,endFrame:a});const v=c?Math.min(280,35+o*12):0,m=[];l>0&&m.push(n.move_id+1,n.move_id+2);const p=c?"ATK":"ACT";return{moveId:n.move_id,name:`${s.character.toUpperCase()}_${p}_${String(n.move_id).padStart(3,"0")}`,durationSec:n.duration_sec,totalFrames:a,startupFrames:h,activeFrames:u,recoveryFrames:d,damage:v,hitstun:c?Math.max(10,Math.min(24,8+Math.floor(v/15))):0,blockstun:c?Math.max(6,Math.min(16,5+Math.floor(v/25))):0,hasAttackCmds:c,cancelCount:l,subtrackCount:n.subtrack_count,entryPc:(r==null?void 0:r.entry_pc)??null,hitboxes:f,cancelTargets:m}})}class Uh{constructor(t,e){this.movesById=new Map,this.moves=e;for(const i of e)this.movesById.set(i.moveId,i);this.p1=this.createState(t),this.p2=this.createState("dummy")}createState(t){return{fighterCode:t,form:"human",phase:"idle",hp:1e3,maxHp:1e3,beastGauge:500,currentMove:null,frame:0,stunRemaining:0,actionFlags:0,totalHitsLanded:0}}reset(t=this.p1.fighterCode){this.p1=this.createState(t),this.p2=this.createState("dummy")}toggleBeastForm(){return this.p1.form==="human"?this.p1.beastGauge<250?!1:(this.p1.form="beast",!0):(this.p1.form="human",!0)}canCancelInto(t){if(this.p1.phase==="idle")return!0;if(this.p1.phase==="hitstun"||this.p1.phase==="blockstun")return!1;const e=this.p1.currentMove;return e?this.p1.phase==="active"||this.p1.phase==="recovery"?e.cancelCount>0||e.cancelTargets.includes(t):!1:!0}triggerMove(t){const e=this.movesById.get(t);return!e||!this.canCancelInto(t)?!1:(this.p1.currentMove=e,this.p1.frame=0,this.p1.phase=e.startupFrames>0?"startup":e.activeFrames>0?"active":"recovery",!0)}stepFrame(t=!1){let e=!1,i=0;(this.p2.phase==="hitstun"||this.p2.phase==="blockstun")&&(this.p2.stunRemaining=Math.max(0,this.p2.stunRemaining-1),this.p2.stunRemaining===0&&(this.p2.phase="idle"));const n=this.p1.currentMove;return!n||this.p1.phase==="idle"?(this.p1.form!=="human"&&this.p1.beastGauge<1e3&&(this.p1.beastGauge=Math.min(1e3,this.p1.beastGauge+1)),{hitConnected:e,damageDealt:i}):(this.p1.frame++,this.p1.frame<=n.startupFrames?this.p1.phase="startup":this.p1.frame<=n.startupFrames+n.activeFrames?(this.p1.phase="active",this.p1.frame===n.startupFrames+1&&n.damage>0&&(e=!0,i=t?Math.max(1,Math.floor(n.damage/6)):n.damage,this.p2.hp=Math.max(0,this.p2.hp-i),this.p2.phase=t?"blockstun":"hitstun",this.p2.stunRemaining=t?n.blockstun:n.hitstun,this.p1.beastGauge=Math.min(1e3,this.p1.beastGauge+(t?25:60)),this.p1.totalHitsLanded++)):this.p1.frame<n.totalFrames?this.p1.phase="recovery":(this.p1.phase="idle",this.p1.frame=0,this.p1.currentMove=null),{hitConnected:e,damageDealt:i})}}const vo=16,qn=63,cx=64,hx=128,_o=63;function ux(s){const t=s.split(/\r?\n/);let e="";const i={maxTasks:1,numGlobals:64,stackWords:64,unk0x0c:0},n=[],a=[],r=new Map,o=new Map;let l;for(const c of t){const h=c.trim();if(!h)continue;if(h.startsWith(";")){const f=h.match(/^;\s*Bloody Roar 4 Sequence Script:\s*(.+)$/);f&&(e=f[1].trim());const g=h.match(/max_tasks=(\d+)\s+num_globals=(\d+)\s+stack_words=(\d+)\s+unk_0x0c=(\d+)/);g&&(i.maxTasks=Number(g[1]),i.numGlobals=Number(g[2]),i.stackWords=Number(g[3]),i.unk0x0c=Number(g[4]));const v=h.match(/^;\s*chr_tbl\[\s*(\d+)\]\s*->\s*0x([0-9A-Fa-f]+)/);v&&n.push({slot:Number(v[1]),targetPc:parseInt(v[2],16)});continue}const u=h.match(/^([A-Za-z0-9_]+):$/);if(u){l=u[1];continue}const d=h.match(/^0x([0-9A-Fa-f]+):\s+([^\s;(]+)(?:\(([^)]*)\))?\s*(?:;\s*([0-9A-Fa-f.]+))?/);if(d){const f=parseInt(d[1],16),g=d[2],v=d[3]??"",m=v?v.split(",").map(y=>y.trim()).filter(Boolean):[],p=(d[4]??"").replace(/\.+$/,""),b=a.length;r.set(f,b),l&&o.set(l,f),a.push({pc:f,label:l,mnemonic:g,args:m,rawHex:p}),l=void 0}}return{path:e,header:i,chrTbl:n,instructions:a,pcToIndex:r,labels:o}}class dx{constructor(){this.code=null,this.codeView=null,this.scratch=new Uint8Array(4096),this.scratchView=new DataView(this.scratch.buffer),this.script=null,this.state=this.createInitialState(vo,256)}createInitialState(t,e){return{pc:t,waitFrames:0,cmpFlag:0,localRegs:new Int32Array(24),globals:new Int32Array(Math.max(64,Math.min(4096,e))),specialRegs:new Int32Array(16),callStack:[],chrFlags:0,lastMotionId:0,stepsExecuted:0,halted:!1,lastTrace:"Initialized"}}loadBinary(t,e=vo){if(t.length<16)throw new Error(`SEQ binary too small (${t.length} bytes)`);this.code=t,this.codeView=new DataView(t.buffer,t.byteOffset,t.byteLength),this.script=null,this.scratch.fill(0);const i={maxTasks:this.codeView.getUint32(0,!0),numGlobals:this.codeView.getUint32(4,!0),stackWords:this.codeView.getUint32(8,!0),unk0x0c:this.codeView.getUint32(12,!0)};return this.state=this.createInitialState(e,i.numGlobals),i}loadDecompiledScript(t,e){var n;this.script=t,this.code=null,this.codeView=null,this.scratch.fill(0);const i=e??((n=t.instructions[0])==null?void 0:n.pc)??vo;this.state=this.createInitialState(i,t.header.numGlobals)}jumpToPc(t){this.state.pc=t,this.state.halted=!1,this.state.waitFrames=0,this.state.lastTrace=`PC -> 0x${t.toString(16).toUpperCase()}`}readReg(t){const e=t&_o;if(e<=23)return this.state.localRegs[e];if(e<=47){const n=e-24;return n<this.state.globals.length?this.state.globals[n]:0}const i=e-48;return i<this.state.specialRegs.length?this.state.specialRegs[i]:0}writeReg(t,e){const i=t&_o,n=e|0;if(i<=23)this.state.localRegs[i]=n;else if(i<=47){const a=i-24;a<this.state.globals.length&&(this.state.globals[a]=n)}else{const a=i-48;a<this.state.specialRegs.length&&(this.state.specialRegs[a]=n)}}decodeOperand(t,e){if(!this.code||!this.codeView)return{val:0,next:e,addr:-1};const i=t&_o;if((t&cx)!==0){let n,a;if(i===qn){if(e+8>this.code.length)return{val:0,next:this.code.length,addr:-1};n=this.codeView.getUint32(e,!0)+this.codeView.getInt32(e+4,!0)>>>0,a=e+8}else{if(e+4>this.code.length)return{val:0,next:this.code.length,addr:-1};n=(this.readReg(i)>>>0)+this.codeView.getInt32(e,!0)>>>0,a=e+4}return{val:n+4<=this.scratch.length?this.scratchView.getInt32(n,!0):0,next:a,addr:n}}if((t&hx)!==0){let n,a;if(i===qn){if(e+8>this.code.length)return{val:0,next:this.code.length,addr:-1};const o=this.code[e+4],l=this.codeView.getInt16(e+6,!0);n=this.codeView.getUint32(e,!0)+this.readReg(o)+l>>>0,a=e+8}else{if(e+4>this.code.length)return{val:0,next:this.code.length,addr:-1};const o=this.code[e],l=this.codeView.getInt16(e+2,!0);n=this.readReg(i)+this.readReg(o)+l>>>0,a=e+4}return{val:n+4<=this.scratch.length?this.scratchView.getInt32(n,!0):0,next:a,addr:n}}return t===qn?e+4>this.code.length?{val:0,next:this.code.length,addr:-1}:{val:this.codeView.getInt32(e,!0),next:e+4,addr:-1}:{val:this.readReg(i),next:e,addr:-1}}step(){return this.state.halted?!1:this.state.waitFrames>0?(this.state.waitFrames--,this.state.lastTrace=`WAIT (${this.state.waitFrames} frames left)`,!0):this.code&&this.codeView?this.stepBinary():this.script?this.stepDecompiled():(this.state.halted=!0,!1)}stepBinary(){const t=this.code,e=this.codeView,i=this.state.pc;if(i+4>t.length)return this.state.halted=!0,this.state.lastTrace=`EOF at 0x${i.toString(16)}`,!1;const n=t[i],a=t[i+1];if(this.state.stepsExecuted++,n===0)return a===0||a===1?(this.state.halted=!0,this.state.lastTrace=`SYS.0x${a.toString(16).padStart(2,"0")} -> HALT`,!1):(this.state.pc=i+4,this.state.lastTrace=`SYS.0x${a.toString(16)}`,!0);if(n===1){if(a===0){const r=this.decodeOperand(t[i+3],i+4);return this.state.waitFrames=Math.max(0,r.val),this.state.pc=r.next,this.state.lastTrace=`FLOW.WAIT(${this.state.waitFrames})`,!0}if(a>=50&&a<=56){if(i+8>t.length)return this.state.halted=!0,!1;const r=e.getUint32(i+4,!0),o=this.state.cmpFlag,l=a===50||a===51&&o===0||a===52&&o!==0||a===53&&o>0||a===54&&o>=0||a===55&&o<0||a===56&&o<=0;return this.state.pc=l?r:i+8,this.state.lastTrace=`FLOW.BR(0x${a.toString(16)}) -> ${l?"0x"+r.toString(16):"fallthrough"}`,!0}if(a===60||a===61||a===62){if(i+8>t.length)return this.state.halted=!0,!1;const r=e.getUint32(i+4,!0),o=this.state.cmpFlag;return(a===60||a===61&&o===0||a===62&&o!==0)&&this.state.callStack.length<64?(this.state.callStack.push(i+8),this.state.pc=r):this.state.pc=i+8,this.state.lastTrace=`FLOW.CALL -> 0x${this.state.pc.toString(16)}`,!0}if(a===69||a===70||a===71){const r=this.state.cmpFlag;if(a===69||a===70&&r===0||a===71&&r!==0){const l=this.state.callStack.pop();if(l===void 0)return this.state.halted=!0,this.state.lastTrace="FLOW.RET (empty stack -> halt)",!1;this.state.pc=l}else this.state.pc=i+4;return this.state.lastTrace=`FLOW.RET -> 0x${this.state.pc.toString(16)}`,!0}return this.state.pc=i+4,this.state.lastTrace=`FLOW.0x${a.toString(16)}`,!0}if(n>=4&&n<=8){const r=t[i+2],o=t[i+3];let l=i+4,c,h;if((r&192)!==0||r===qn){c=this.decodeOperand(r,l),l=c.next;const u=l<t.length?t[l]:0;h=l+4<=t.length?this.decodeOperand(u,l+4):{val:0,next:t.length,addr:-1},l=h.next}else c=this.decodeOperand(r,l),h=this.decodeOperand(o,c.next),l=h.next;if(n===6||n===7)this.state.cmpFlag=c.val<h.val?-1:c.val>h.val?1:0;else if(n===4)(r&192)===0&&r!==qn?this.writeReg(r,h.val):c.addr>=0&&c.addr+4<=this.scratch.length&&this.scratchView.setInt32(c.addr,h.val,!0),this.state.cmpFlag=h.val;else if(n===5){const u=a===0?c.val+h.val:a===1?c.val-h.val:c.val^h.val;(r&192)===0&&r!==qn&&this.writeReg(r,u),this.state.cmpFlag=u}else this.state.cmpFlag=c.val&h.val;return this.state.pc=l,this.state.lastTrace=`OP_0x${n.toString(16)}(${c.val}, ${h.val}) cmp=${this.state.cmpFlag}`,!0}if(n===52){if(a===21&&i+8<=t.length)return this.state.lastMotionId=e.getUint16(i+4,!0),this.state.pc=i+8,this.state.lastTrace=`CHR_CMD2.SET_MOTION(${this.state.lastMotionId})`,!0;if(a===26&&i+8<=t.length){const r=e.getUint32(i+4,!0);return this.state.chrFlags=(this.state.chrFlags^r)>>>0,this.state.pc=i+8,this.state.lastTrace=`CHR_CMD2.FLAG_MOD(0x${r.toString(16)})`,!0}if((a===12||a===17||a===18||a===23)&&i+8<=t.length)return this.state.pc=i+8,this.state.lastTrace=`CHR_CMD2.0x${a.toString(16)}`,!0}return this.state.pc=i+4,this.state.lastTrace=`OP_0x${n.toString(16)}.0x${a.toString(16)}`,!0}parseRegOrImm(t){const e=t.trim();if(/^-?\d+$/.test(e))return Number(e)|0;if(/^0x[0-9A-Fa-f]+$/i.test(e))return parseInt(e,16)|0;const i=e.match(/^L(\d+)$/);if(i)return this.state.localRegs[Number(i[1])]??0;const n=e.match(/^G(\d+)$/);return n?this.state.globals[Number(n[1])]??0:0}writeNamedReg(t,e){const i=t.trim(),n=i.match(/^L(\d+)$/);if(n){const r=Number(n[1]);r<this.state.localRegs.length&&(this.state.localRegs[r]=e|0);return}const a=i.match(/^G(\d+)$/);if(a){const r=Number(a[1]);r<this.state.globals.length&&(this.state.globals[r]=e|0)}}stepDecompiled(){const t=this.script,e=t.pcToIndex.get(this.state.pc);if(e===void 0)return this.state.halted=!0,this.state.lastTrace=`No instruction at 0x${this.state.pc.toString(16).toUpperCase()}`,!1;const i=t.instructions[e],n=t.instructions[e+1];this.state.stepsExecuted++;const a=i.mnemonic,r=i.args;if(a==="SYS.0x00"||a==="SYS.0x01")return this.state.halted=!0,this.state.lastTrace=`${a} -> HALT`,!1;if(a==="FLOW.JMP"&&r[0]){const o=t.labels.get(r[0]);if(o!==void 0)return this.state.pc=o,this.state.lastTrace=`FLOW.JMP -> ${r[0]} (0x${o.toString(16)})`,!0}if((a==="FLOW.JZ"||a==="FLOW.JNZ")&&r[0]){const o=t.labels.get(r[0]);if((a==="FLOW.JZ"?this.state.cmpFlag===0:this.state.cmpFlag!==0)&&o!==void 0)return this.state.pc=o,this.state.lastTrace=`${a} taken -> ${r[0]}`,!0}if(a==="FLOW.CALL"&&r[0]){const o=t.labels.get(r[0]);if(o!==void 0&&n)return this.state.callStack.push(n.pc),this.state.pc=o,this.state.lastTrace=`FLOW.CALL -> ${r[0]}`,!0}if(a==="FLOW.RET"){const o=this.state.callStack.pop();return o===void 0?(this.state.halted=!0,this.state.lastTrace="FLOW.RET -> end of script",!1):(this.state.pc=o,this.state.lastTrace=`FLOW.RET -> 0x${o.toString(16)}`,!0)}if(a==="FLOW.WAIT"&&r[0])this.state.waitFrames=Math.max(0,this.parseRegOrImm(r[0]));else if(a.startsWith("MOV.")&&r.length>=2){const o=this.parseRegOrImm(r[1]);this.writeNamedReg(r[0],o),this.state.cmpFlag=o}else if(a.startsWith("CMP.")&&r.length>=2){const o=this.parseRegOrImm(r[0]),l=this.parseRegOrImm(r[1]);this.state.cmpFlag=o<l?-1:o>l?1:0}else if(a==="CHR_CMD2.FLAG_MOD"&&r[2]){const o=this.parseRegOrImm(r[2]);this.state.chrFlags=(this.state.chrFlags^o)>>>0}else a==="CHR_CMD2.SET_MOTION"&&r[2]&&(this.state.lastMotionId=this.parseRegOrImm(r[2])&65535);return n?(this.state.pc=n.pc,this.state.lastTrace=`${a}(${r.join(", ")})`,!0):(this.state.halted=!0,this.state.lastTrace=`${a} -> EOF`,!1)}run(t=256){let e=0;for(;e<t&&!this.state.halted;){const i=this.step();if(e++,!i)break}return e}}class fx{constructor(t,e){_(this,"root");_(this,"moves",[]);_(this,"sim",new Uh("ali",[]));_(this,"selectedMoveId",null);_(this,"filterText","");_(this,"attacksOnly",!0);_(this,"defenderGuarding",!1);_(this,"lastDuelEvent","Select a move and click Trigger Move or Step 1f.");_(this,"onHitboxesChange");this.root=t,this.onHitboxesChange=e}setMoveset(t,e,i){this.moves=lx(e,i),this.sim=new Uh(t,this.moves);const n=this.moves.find(a=>a.hasAttackCmds)??this.moves[0];this.selectedMoveId=(n==null?void 0:n.moveId)??null,this.lastDuelEvent=`Loaded ${this.moves.length} active moves for ${t.toUpperCase()}.`,this.emitSelectedHitboxes(),this.render()}emitSelectedHitboxes(){const t=this.moves.find(e=>e.moveId===this.selectedMoveId);if(!t){this.onHitboxesChange([]);return}this.onHitboxesChange(t.hitboxes.map(e=>({bone:e.boneName,x:e.x,y:e.y,z:e.z,radius:e.radius,kind:e.kind,startFrame:e.startFrame,endFrame:e.endFrame})))}render(){var h,u,d,f,g,v,m,p;const t=this.filterText.trim().toLowerCase(),e=this.moves.filter(b=>this.attacksOnly&&!b.hasAttackCmds?!1:t?b.name.toLowerCase().includes(t)||String(b.moveId).includes(t):!0),i=this.moves.find(b=>b.moveId===this.selectedMoveId)??null,n=this.sim.p1,a=this.sim.p2,r=i?Math.round(i.startupFrames/i.totalFrames*100):0,o=i?Math.round(i.activeFrames/i.totalFrames*100):0,l=Math.max(0,100-r-o);this.root.innerHTML=`
      <div class="card">
        <h3>
          <span>CombatSim State Machine</span>
          <span class="mono">${Bt(n.fighterCode.toUpperCase())} [${Bt(n.form.toUpperCase())}]</span>
        </h3>
        <div class="kv-grid" style="margin-bottom:8px;">
          <div class="kv"><span class="k">P1 Phase / Frame</span><span class="v">${n.phase} (${n.frame})</span></div>
          <div class="kv"><span class="k">P1 Beast Gauge</span><span class="v">${n.beastGauge} / 1000</span></div>
          <div class="kv"><span class="k">P2 HP / Phase</span><span class="v">${a.hp} (${a.phase}${a.stunRemaining?" "+a.stunRemaining+"f":""})</span></div>
          <div class="kv"><span class="k">Hits Landed</span><span class="v">${n.totalHitsLanded}</span></div>
        </div>
        <div class="row-actions" style="margin-bottom:6px;">
          <button id="sim-trigger-btn" class="primary-btn" type="button">Trigger Move</button>
          <button id="sim-step1-btn" type="button">Step 1f</button>
          <button id="sim-step5-btn" type="button">Step 5f</button>
          <button id="sim-beast-btn" type="button">Toggle Beast</button>
          <label><input id="sim-guard-chk" type="checkbox" ${this.defenderGuarding?"checked":""} /> P2 Guard</label>
          <button id="sim-reset-btn" type="button">Reset</button>
        </div>
        <div class="mono" style="font-size:11px;color:var(--text-muted);">${Bt(this.lastDuelEvent)}</div>
      </div>

      ${i?`<div class="card">
              <h3>
                <span>Frame Data: ${Bt(i.name)}</span>
                <span class="mono">${i.totalFrames}f (${i.durationSec.toFixed(2)}s)</span>
              </h3>
              <div class="timeline-bar" title="Startup / Active / Recovery">
                <div class="timeline-seg-startup" style="width:${r}%"></div>
                <div class="timeline-seg-active" style="width:${o}%"></div>
                <div class="timeline-seg-recovery" style="width:${l}%"></div>
              </div>
              <div class="kv-grid" style="margin-top:8px;">
                <div class="kv"><span class="k">Startup / Active / Rec</span><span class="v">${i.startupFrames}f / ${i.activeFrames}f / ${i.recoveryFrames}f</span></div>
                <div class="kv"><span class="k">Damage</span><span class="v">${i.damage}</span></div>
                <div class="kv"><span class="k">Hitstun / Blockstun</span><span class="v">${i.hitstun}f / ${i.blockstun}f</span></div>
                <div class="kv"><span class="k">Cancel Checks / Subtracks</span><span class="v">${i.cancelCount} / ${i.subtrackCount}</span></div>
              </div>
              <div style="margin-top:6px;font-size:11px;color:var(--text-muted);" class="mono">
                Hitboxes: ${i.hitboxes.map(b=>`${b.kind.toUpperCase()}[${b.boneName} r=${b.radius.toFixed(2)} f${b.startFrame}-${b.endFrame}]`).join(" · ")}
              </div>
            </div>`:""}

      <div class="card">
        <h3>
          <span>.mot Moveset &amp; .seq Frame Browser</span>
          <span class="mono">${e.length} / ${this.moves.length}</span>
        </h3>
        <div class="row-actions" style="margin-bottom:8px;">
          <input id="move-search" type="search" placeholder="Filter move ID or name…" value="${Bt(this.filterText)}" style="flex:1;" />
          <label><input id="move-atk-only" type="checkbox" ${this.attacksOnly?"checked":""} /> Attacks only</label>
        </div>
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>ID</th><th>Move</th><th>S / A / R</th><th>Dmg</th><th>Cancels</th></tr>
            </thead>
            <tbody>
              ${e.slice(0,200).map(b=>`<tr class="clickable ${b.moveId===this.selectedMoveId?"selected":""}" data-move-id="${b.moveId}">
                    <td class="mono">${b.moveId}</td>
                    <td class="mono">${Bt(b.name)}</td>
                    <td class="mono">${b.startupFrames}/${b.activeFrames}/${b.recoveryFrames}</td>
                    <td class="mono">${b.damage}</td>
                    <td class="mono">${b.cancelCount}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `,this.root.querySelectorAll("tr[data-move-id]").forEach(b=>{b.addEventListener("click",()=>{this.selectedMoveId=Number(b.dataset.moveId),this.emitSelectedHitboxes(),this.render()})}),(h=this.root.querySelector("#sim-trigger-btn"))==null||h.addEventListener("click",()=>{if(this.selectedMoveId===null)return;const b=this.sim.triggerMove(this.selectedMoveId);this.lastDuelEvent=b?`Triggered move ${this.selectedMoveId} (${this.sim.p1.phase}).`:`Cannot trigger move ${this.selectedMoveId} from ${this.sim.p1.phase}.`,this.render()});const c=b=>{let y=`Stepped ${b}f -> P1 ${this.sim.p1.phase}(${this.sim.p1.frame})`;for(let x=0;x<b;x++){const C=this.sim.stepFrame(this.defenderGuarding);C.hitConnected&&(y=`${this.defenderGuarding?"GUARDED":"HIT"} for ${C.damageDealt} dmg!`)}this.lastDuelEvent=y,this.render()};(u=this.root.querySelector("#sim-step1-btn"))==null||u.addEventListener("click",()=>c(1)),(d=this.root.querySelector("#sim-step5-btn"))==null||d.addEventListener("click",()=>c(5)),(f=this.root.querySelector("#sim-beast-btn"))==null||f.addEventListener("click",()=>{const b=this.sim.toggleBeastForm();this.lastDuelEvent=b?`Switched form -> ${this.sim.p1.form.toUpperCase()}`:"Need >= 250 Beast Gauge to transform.",this.render()}),(g=this.root.querySelector("#sim-guard-chk"))==null||g.addEventListener("change",b=>{this.defenderGuarding=b.target.checked}),(v=this.root.querySelector("#sim-reset-btn"))==null||v.addEventListener("click",()=>{this.sim.reset(),this.lastDuelEvent="Reset duel state (HP 1000, Beast 500).",this.render()}),(m=this.root.querySelector("#move-search"))==null||m.addEventListener("input",b=>{this.filterText=b.target.value,this.render();const y=this.root.querySelector("#move-search");y&&(y.focus(),y.setSelectionRange(y.value.length,y.value.length))}),(p=this.root.querySelector("#move-atk-only"))==null||p.addEventListener("change",b=>{this.attacksOnly=b.target.checked,this.render()})}}class px{constructor(t){_(this,"root");_(this,"scripts",[]);_(this,"selectedId",null);_(this,"parsed",null);_(this,"vm",new dx);this.root=t}setScripts(t){this.scripts=t,t.length>0&&!this.selectedId?(this.selectedId=t[0].id,this.loadScript(t[0])):this.render()}async loadScript(t){try{const e=await fetch(t.path);if(!e.ok)throw new Error(`HTTP ${e.status}`);const i=await e.text();this.parsed=ux(i),this.vm.loadDecompiledScript(this.parsed)}catch(e){this.parsed=null,this.vm.state.lastTrace=`Load error: ${e instanceof Error?e.message:String(e)}`}this.render()}render(){var o,l,c,h,u;const t=this.parsed,e=this.vm.state,i=t?t.pcToIndex.get(e.pc)??0:0,n=Math.max(0,i-6),a=t?Math.min(t.instructions.length,n+40):0,r=t?t.instructions.slice(n,a):[];this.root.innerHTML=`
      <div class="card">
        <h3>
          <span>Sequence VM (.seq) Stepper</span>
          <select id="seq-script-select">
            ${this.scripts.map(d=>`<option value="${Bt(d.id)}" ${d.id===this.selectedId?"selected":""}>${Bt(d.label)}</option>`).join("")}
          </select>
        </h3>
        <div class="row-actions" style="margin-bottom:8px;">
          <button id="seq-step-btn" class="primary-btn" type="button">Step</button>
          <button id="seq-run-btn" type="button">Run 20</button>
          <button id="seq-reset-btn" type="button">Reset</button>
          ${t&&t.chrTbl.length>0?`<select id="seq-chrtbl-select">
                  <option value="">Jump to chr_tbl…</option>
                  ${t.chrTbl.slice(0,60).map(d=>`<option value="${d.targetPc}">slot ${d.slot} → 0x${d.targetPc.toString(16).toUpperCase()}</option>`).join("")}
                </select>`:""}
        </div>
        <div class="kv-grid">
          <div class="kv"><span class="k">PC</span><span class="v">0x${e.pc.toString(16).toUpperCase().padStart(5,"0")}</span></div>
          <div class="kv"><span class="k">Steps / Halted</span><span class="v">${e.stepsExecuted} / ${e.halted?"YES":"NO"}</span></div>
          <div class="kv"><span class="k">cmpFlag / Wait</span><span class="v">${e.cmpFlag} / ${e.waitFrames}f</span></div>
          <div class="kv"><span class="k">Motion / Flags</span><span class="v">${e.lastMotionId} / 0x${(e.chrFlags>>>0).toString(16).toUpperCase()}</span></div>
        </div>
        <div class="mono" style="margin-top:6px;font-size:11px;color:var(--accent-2);">${Bt(e.lastTrace)}</div>
        <div class="mono" style="margin-top:4px;font-size:11px;color:var(--text-muted);">
          L0..L5: [${Array.from(e.localRegs.slice(0,6)).join(", ")}] | Stack: [${e.callStack.map(d=>"0x"+d.toString(16)).join(", ")}]
        </div>
      </div>

      <div class="card">
        <h3>
          <span>Bytecode Window (${t?t.instructions.length.toLocaleString():0} insns)</span>
          <span class="mono">${t?`globals=${t.header.numGlobals} tasks=${t.header.maxTasks}`:""}</span>
        </h3>
        <div class="table-scroll" style="max-height:320px;">
          <table>
            <thead>
              <tr><th>PC</th><th>Label</th><th>Instruction</th><th>Hex</th></tr>
            </thead>
            <tbody>
              ${r.map(d=>{const f=d.pc===e.pc,g=d.args.length?`${d.mnemonic}(${d.args.join(", ")})`:d.mnemonic;return`<tr class="clickable ${f?"selected":""}" data-seq-pc="${d.pc}">
                    <td class="mono">0x${d.pc.toString(16).toUpperCase().padStart(5,"0")}</td>
                    <td class="mono" style="color:var(--warn)">${Bt(d.label??"")}</td>
                    <td class="mono">${Bt(g)}</td>
                    <td class="mono" style="color:var(--text-muted);font-size:10.5px;">${Bt(d.rawHex.slice(0,16))}</td>
                  </tr>`}).join("")}
            </tbody>
          </table>
        </div>
      </div>
    `,(o=this.root.querySelector("#seq-script-select"))==null||o.addEventListener("change",d=>{const f=d.target.value;this.selectedId=f;const g=this.scripts.find(v=>v.id===f);g&&this.loadScript(g)}),(l=this.root.querySelector("#seq-step-btn"))==null||l.addEventListener("click",()=>{this.vm.step(),this.render()}),(c=this.root.querySelector("#seq-run-btn"))==null||c.addEventListener("click",()=>{this.vm.run(20),this.render()}),(h=this.root.querySelector("#seq-reset-btn"))==null||h.addEventListener("click",()=>{this.parsed&&this.vm.loadDecompiledScript(this.parsed),this.render()}),(u=this.root.querySelector("#seq-chrtbl-select"))==null||u.addEventListener("change",d=>{const f=Number(d.target.value);Number.isFinite(f)&&f>0&&(this.vm.jumpToPc(f),this.render())}),this.root.querySelectorAll("tr[data-seq-pc]").forEach(d=>{d.addEventListener("click",()=>{const f=Number(d.dataset.seqPc);Number.isFinite(f)&&(this.vm.jumpToPc(f),this.render())})})}}class mx{constructor(t){_(this,"root");_(this,"symbolsData",null);_(this,"sources",[]);_(this,"selectedSourceId",null);_(this,"sourceText","// Select a reversed or clean C/TS source file to inspect.");_(this,"tuFilter","");_(this,"tuTypeFilter","all");this.root=t}setData(t,e){this.symbolsData=t,this.sources=e,e.length>0&&!this.selectedSourceId&&(this.selectedSourceId=e[0].id,this.loadSource(e[0].path)),this.render()}async loadSource(t){try{const e=await fetch(t);if(!e.ok)throw new Error(`HTTP ${e.status}`);this.sourceText=await e.text()}catch(e){this.sourceText=`// Failed to load ${t}: ${e instanceof Error?e.message:String(e)}`}this.render()}render(){var r,o,l,c,h,u;const t=(r=this.symbolsData)==null?void 0:r.binary,e=((o=this.symbolsData)==null?void 0:o.translation_units)??[],i=this.tuFilter.trim().toLowerCase(),n=e.filter(d=>this.tuTypeFilter!=="all"&&d.type!==this.tuTypeFilter?!1:i?d.filename.toLowerCase().includes(i)||d.raw_id.toLowerCase().includes(i)||d.vaddr.toLowerCase().includes(i):!0),a=((l=this.symbolsData)==null?void 0:l.functions)??[];this.root.innerHTML=`
      <div class="card">
        <h3>
          <span>SLUS_207.95 Binary &amp; 216-TU Symbol Browser</span>
          <span class="mono">${e.length} TUs / ${a.length} funcs</span>
        </h3>
        ${t?`<div class="kv-grid" style="margin-bottom:8px;">
                <div class="kv"><span class="k">Entry</span><span class="v">${Bt(t.entry??"-")}</span></div>
                <div class="kv"><span class="k">.text Insns</span><span class="v">${(t.total_text_insns??0).toLocaleString()}</span></div>
                <div class="kv"><span class="k">Functions</span><span class="v">${(t.total_functions??0).toLocaleString()}</span></div>
                <div class="kv"><span class="k">SHA-256</span><span class="v">${Bt((t.sha256??"").slice(0,16))}…</span></div>
              </div>`:""}
        <div class="row-actions" style="margin-bottom:8px;">
          <input id="tu-search" type="search" placeholder="Filter $Id: TU or VA…" value="${Bt(this.tuFilter)}" style="flex:1;" />
          <select id="tu-type">
            <option value="all" ${this.tuTypeFilter==="all"?"selected":""}>All (${e.length})</option>
            <option value="game" ${this.tuTypeFilter==="game"?"selected":""}>Game</option>
            <option value="renderware" ${this.tuTypeFilter==="renderware"?"selected":""}>RenderWare 3.5</option>
          </select>
        </div>
        <div class="table-scroll">
          <table>
            <thead>
              <tr><th>#</th><th>File</th><th>Type</th><th>VA</th><th>$Id:</th></tr>
            </thead>
            <tbody>
              ${n.slice(0,220).map(d=>`<tr>
                    <td class="mono">${d.index}</td>
                    <td class="mono">${Bt(d.filename)}</td>
                    <td>${Bt(d.type)}</td>
                    <td class="mono">${Bt(d.vaddr)}</td>
                    <td class="mono" style="font-size:10.5px;color:var(--text-muted);">${Bt(d.raw_id)}</td>
                  </tr>`).join("")}
            </tbody>
          </table>
        </div>
      </div>

      <div class="card">
        <h3>
          <span>Reversed &amp; Clean Source Browser</span>
          <select id="source-select">
            ${this.sources.map(d=>`<option value="${Bt(d.id)}" ${d.id===this.selectedSourceId?"selected":""}>[${Bt(d.group)}] ${Bt(d.label)}</option>`).join("")}
          </select>
        </h3>
        <pre class="code-view">${Bt(this.sourceText)}</pre>
      </div>
    `,(c=this.root.querySelector("#tu-search"))==null||c.addEventListener("input",d=>{this.tuFilter=d.target.value,this.render();const f=this.root.querySelector("#tu-search");f&&(f.focus(),f.setSelectionRange(f.value.length,f.value.length))}),(h=this.root.querySelector("#tu-type"))==null||h.addEventListener("change",d=>{this.tuTypeFilter=d.target.value,this.render()}),(u=this.root.querySelector("#source-select"))==null||u.addEventListener("change",d=>{const f=d.target.value;this.selectedSourceId=f;const g=this.sources.find(v=>v.id===f);g&&this.loadSource(g.path)})}}const Bh={type:"change"},Vl={type:"start"},qu={type:"end"},Xa=new Zs,Oh=new Ji,gx=Math.cos(70*fi.DEG2RAD),ye=new R,$e=2*Math.PI,se={NONE:-1,ROTATE:0,DOLLY:1,PAN:2,TOUCH_ROTATE:3,TOUCH_PAN:4,TOUCH_DOLLY_PAN:5,TOUCH_DOLLY_ROTATE:6},bo=1e-6;class vx extends wp{constructor(t,e=null){super(t,e),this.state=se.NONE,this.target=new R,this.cursor=new R,this.minDistance=0,this.maxDistance=1/0,this.minZoom=0,this.maxZoom=1/0,this.minTargetRadius=0,this.maxTargetRadius=1/0,this.minPolarAngle=0,this.maxPolarAngle=Math.PI,this.minAzimuthAngle=-1/0,this.maxAzimuthAngle=1/0,this.enableDamping=!1,this.dampingFactor=.05,this.enableZoom=!0,this.zoomSpeed=1,this.enableRotate=!0,this.rotateSpeed=1,this.keyRotateSpeed=1,this.enablePan=!0,this.panSpeed=1,this.screenSpacePanning=!0,this.keyPanSpeed=7,this.zoomToCursor=!1,this.autoRotate=!1,this.autoRotateSpeed=2,this.keys={LEFT:"ArrowLeft",UP:"ArrowUp",RIGHT:"ArrowRight",BOTTOM:"ArrowDown"},this.mouseButtons={LEFT:is.ROTATE,MIDDLE:is.DOLLY,RIGHT:is.PAN},this.touches={ONE:Kn.ROTATE,TWO:Kn.DOLLY_PAN},this.target0=this.target.clone(),this.position0=this.object.position.clone(),this.zoom0=this.object.zoom,this._domElementKeyEvents=null,this._lastPosition=new R,this._lastQuaternion=new De,this._lastTargetPosition=new R,this._quat=new De().setFromUnitVectors(t.up,new R(0,1,0)),this._quatInverse=this._quat.clone().invert(),this._spherical=new Gc,this._sphericalDelta=new Gc,this._scale=1,this._panOffset=new R,this._rotateStart=new nt,this._rotateEnd=new nt,this._rotateDelta=new nt,this._panStart=new nt,this._panEnd=new nt,this._panDelta=new nt,this._dollyStart=new nt,this._dollyEnd=new nt,this._dollyDelta=new nt,this._dollyDirection=new R,this._mouse=new nt,this._performCursorZoom=!1,this._pointers=[],this._pointerPositions={},this._controlActive=!1,this._onPointerMove=bx.bind(this),this._onPointerDown=_x.bind(this),this._onPointerUp=xx.bind(this),this._onContextMenu=Ax.bind(this),this._onMouseWheel=Sx.bind(this),this._onKeyDown=wx.bind(this),this._onTouchStart=Tx.bind(this),this._onTouchMove=Ex.bind(this),this._onMouseDown=yx.bind(this),this._onMouseMove=Mx.bind(this),this._interceptControlDown=Rx.bind(this),this._interceptControlUp=Cx.bind(this),this.domElement!==null&&this.connect(this.domElement),this.update()}connect(t){super.connect(t),this.domElement.addEventListener("pointerdown",this._onPointerDown),this.domElement.addEventListener("pointercancel",this._onPointerUp),this.domElement.addEventListener("contextmenu",this._onContextMenu),this.domElement.addEventListener("wheel",this._onMouseWheel,{passive:!1}),this.domElement.getRootNode().addEventListener("keydown",this._interceptControlDown,{passive:!0,capture:!0}),this.domElement.style.touchAction="none"}disconnect(){this.domElement.removeEventListener("pointerdown",this._onPointerDown),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.domElement.removeEventListener("pointercancel",this._onPointerUp),this.domElement.removeEventListener("wheel",this._onMouseWheel),this.domElement.removeEventListener("contextmenu",this._onContextMenu),this.stopListenToKeyEvents(),this.domElement.getRootNode().removeEventListener("keydown",this._interceptControlDown,{capture:!0}),this.domElement.style.touchAction="auto"}dispose(){this.disconnect()}getPolarAngle(){return this._spherical.phi}getAzimuthalAngle(){return this._spherical.theta}getDistance(){return this.object.position.distanceTo(this.target)}listenToKeyEvents(t){t.addEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=t}stopListenToKeyEvents(){this._domElementKeyEvents!==null&&(this._domElementKeyEvents.removeEventListener("keydown",this._onKeyDown),this._domElementKeyEvents=null)}saveState(){this.target0.copy(this.target),this.position0.copy(this.object.position),this.zoom0=this.object.zoom}reset(){this.target.copy(this.target0),this.object.position.copy(this.position0),this.object.zoom=this.zoom0,this.object.updateProjectionMatrix(),this.dispatchEvent(Bh),this.update(),this.state=se.NONE}update(t=null){const e=this.object.position;ye.copy(e).sub(this.target),ye.applyQuaternion(this._quat),this._spherical.setFromVector3(ye),this.autoRotate&&this.state===se.NONE&&this._rotateLeft(this._getAutoRotationAngle(t)),this.enableDamping?(this._spherical.theta+=this._sphericalDelta.theta*this.dampingFactor,this._spherical.phi+=this._sphericalDelta.phi*this.dampingFactor):(this._spherical.theta+=this._sphericalDelta.theta,this._spherical.phi+=this._sphericalDelta.phi);let i=this.minAzimuthAngle,n=this.maxAzimuthAngle;isFinite(i)&&isFinite(n)&&(i<-Math.PI?i+=$e:i>Math.PI&&(i-=$e),n<-Math.PI?n+=$e:n>Math.PI&&(n-=$e),i<=n?this._spherical.theta=Math.max(i,Math.min(n,this._spherical.theta)):this._spherical.theta=this._spherical.theta>(i+n)/2?Math.max(i,this._spherical.theta):Math.min(n,this._spherical.theta)),this._spherical.phi=Math.max(this.minPolarAngle,Math.min(this.maxPolarAngle,this._spherical.phi)),this._spherical.makeSafe(),this.enableDamping===!0?this.target.addScaledVector(this._panOffset,this.dampingFactor):this.target.add(this._panOffset),this.target.sub(this.cursor),this.target.clampLength(this.minTargetRadius,this.maxTargetRadius),this.target.add(this.cursor);let a=!1;if(this.zoomToCursor&&this._performCursorZoom||this.object.isOrthographicCamera)this._spherical.radius=this._clampDistance(this._spherical.radius);else{const r=this._spherical.radius;this._spherical.radius=this._clampDistance(this._spherical.radius*this._scale),a=r!=this._spherical.radius}if(ye.setFromSpherical(this._spherical),ye.applyQuaternion(this._quatInverse),e.copy(this.target).add(ye),this.object.lookAt(this.target),this.enableDamping===!0?(this._sphericalDelta.theta*=1-this.dampingFactor,this._sphericalDelta.phi*=1-this.dampingFactor,this._panOffset.multiplyScalar(1-this.dampingFactor)):(this._sphericalDelta.set(0,0,0),this._panOffset.set(0,0,0)),this.zoomToCursor&&this._performCursorZoom){let r=null;if(this.object.isPerspectiveCamera){const o=ye.length();r=this._clampDistance(o*this._scale);const l=o-r;this.object.position.addScaledVector(this._dollyDirection,l),this.object.updateMatrixWorld(),a=!!l}else if(this.object.isOrthographicCamera){const o=new R(this._mouse.x,this._mouse.y,0);o.unproject(this.object);const l=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),this.object.updateProjectionMatrix(),a=l!==this.object.zoom;const c=new R(this._mouse.x,this._mouse.y,0);c.unproject(this.object),this.object.position.sub(c).add(o),this.object.updateMatrixWorld(),r=ye.length()}else console.warn("WARNING: OrbitControls.js encountered an unknown camera type - zoom to cursor disabled."),this.zoomToCursor=!1;r!==null&&(this.screenSpacePanning?this.target.set(0,0,-1).transformDirection(this.object.matrix).multiplyScalar(r).add(this.object.position):(Xa.origin.copy(this.object.position),Xa.direction.set(0,0,-1).transformDirection(this.object.matrix),Math.abs(this.object.up.dot(Xa.direction))<gx?this.object.lookAt(this.target):(Oh.setFromNormalAndCoplanarPoint(this.object.up,this.target),Xa.intersectPlane(Oh,this.target))))}else if(this.object.isOrthographicCamera){const r=this.object.zoom;this.object.zoom=Math.max(this.minZoom,Math.min(this.maxZoom,this.object.zoom/this._scale)),r!==this.object.zoom&&(this.object.updateProjectionMatrix(),a=!0)}return this._scale=1,this._performCursorZoom=!1,a||this._lastPosition.distanceToSquared(this.object.position)>bo||8*(1-this._lastQuaternion.dot(this.object.quaternion))>bo||this._lastTargetPosition.distanceToSquared(this.target)>bo?(this.dispatchEvent(Bh),this._lastPosition.copy(this.object.position),this._lastQuaternion.copy(this.object.quaternion),this._lastTargetPosition.copy(this.target),!0):!1}_getAutoRotationAngle(t){return t!==null?$e/60*this.autoRotateSpeed*t:$e/60/60*this.autoRotateSpeed}_getZoomScale(t){const e=Math.abs(t*.01);return Math.pow(.95,this.zoomSpeed*e)}_rotateLeft(t){this._sphericalDelta.theta-=t}_rotateUp(t){this._sphericalDelta.phi-=t}_panLeft(t,e){ye.setFromMatrixColumn(e,0),ye.multiplyScalar(-t),this._panOffset.add(ye)}_panUp(t,e){this.screenSpacePanning===!0?ye.setFromMatrixColumn(e,1):(ye.setFromMatrixColumn(e,0),ye.crossVectors(this.object.up,ye)),ye.multiplyScalar(t),this._panOffset.add(ye)}_pan(t,e){const i=this.domElement;if(this.object.isPerspectiveCamera){const n=this.object.position;ye.copy(n).sub(this.target);let a=ye.length();a*=Math.tan(this.object.fov/2*Math.PI/180),this._panLeft(2*t*a/i.clientHeight,this.object.matrix),this._panUp(2*e*a/i.clientHeight,this.object.matrix)}else this.object.isOrthographicCamera?(this._panLeft(t*(this.object.right-this.object.left)/this.object.zoom/i.clientWidth,this.object.matrix),this._panUp(e*(this.object.top-this.object.bottom)/this.object.zoom/i.clientHeight,this.object.matrix)):(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - pan disabled."),this.enablePan=!1)}_dollyOut(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale/=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_dollyIn(t){this.object.isPerspectiveCamera||this.object.isOrthographicCamera?this._scale*=t:(console.warn("WARNING: OrbitControls.js encountered an unknown camera type - dolly/zoom disabled."),this.enableZoom=!1)}_updateZoomParameters(t,e){if(!this.zoomToCursor)return;this._performCursorZoom=!0;const i=this.domElement.getBoundingClientRect(),n=t-i.left,a=e-i.top,r=i.width,o=i.height;this._mouse.x=n/r*2-1,this._mouse.y=-(a/o)*2+1,this._dollyDirection.set(this._mouse.x,this._mouse.y,1).unproject(this.object).sub(this.object.position).normalize()}_clampDistance(t){return Math.max(this.minDistance,Math.min(this.maxDistance,t))}_handleMouseDownRotate(t){this._rotateStart.set(t.clientX,t.clientY)}_handleMouseDownDolly(t){this._updateZoomParameters(t.clientX,t.clientX),this._dollyStart.set(t.clientX,t.clientY)}_handleMouseDownPan(t){this._panStart.set(t.clientX,t.clientY)}_handleMouseMoveRotate(t){this._rotateEnd.set(t.clientX,t.clientY),this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd),this.update()}_handleMouseMoveDolly(t){this._dollyEnd.set(t.clientX,t.clientY),this._dollyDelta.subVectors(this._dollyEnd,this._dollyStart),this._dollyDelta.y>0?this._dollyOut(this._getZoomScale(this._dollyDelta.y)):this._dollyDelta.y<0&&this._dollyIn(this._getZoomScale(this._dollyDelta.y)),this._dollyStart.copy(this._dollyEnd),this.update()}_handleMouseMovePan(t){this._panEnd.set(t.clientX,t.clientY),this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd),this.update()}_handleMouseWheel(t){this._updateZoomParameters(t.clientX,t.clientY),t.deltaY<0?this._dollyIn(this._getZoomScale(t.deltaY)):t.deltaY>0&&this._dollyOut(this._getZoomScale(t.deltaY)),this.update()}_handleKeyDown(t){let e=!1;switch(t.code){case this.keys.UP:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp($e*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,this.keyPanSpeed),e=!0;break;case this.keys.BOTTOM:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateUp(-$e*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(0,-this.keyPanSpeed),e=!0;break;case this.keys.LEFT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft($e*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(this.keyPanSpeed,0),e=!0;break;case this.keys.RIGHT:t.ctrlKey||t.metaKey||t.shiftKey?this.enableRotate&&this._rotateLeft(-$e*this.keyRotateSpeed/this.domElement.clientHeight):this.enablePan&&this._pan(-this.keyPanSpeed,0),e=!0;break}e&&(t.preventDefault(),this.update())}_handleTouchStartRotate(t){if(this._pointers.length===1)this._rotateStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._rotateStart.set(i,n)}}_handleTouchStartPan(t){if(this._pointers.length===1)this._panStart.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panStart.set(i,n)}}_handleTouchStartDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyStart.set(0,a)}_handleTouchStartDollyPan(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enablePan&&this._handleTouchStartPan(t)}_handleTouchStartDollyRotate(t){this.enableZoom&&this._handleTouchStartDolly(t),this.enableRotate&&this._handleTouchStartRotate(t)}_handleTouchMoveRotate(t){if(this._pointers.length==1)this._rotateEnd.set(t.pageX,t.pageY);else{const i=this._getSecondPointerPosition(t),n=.5*(t.pageX+i.x),a=.5*(t.pageY+i.y);this._rotateEnd.set(n,a)}this._rotateDelta.subVectors(this._rotateEnd,this._rotateStart).multiplyScalar(this.rotateSpeed);const e=this.domElement;this._rotateLeft($e*this._rotateDelta.x/e.clientHeight),this._rotateUp($e*this._rotateDelta.y/e.clientHeight),this._rotateStart.copy(this._rotateEnd)}_handleTouchMovePan(t){if(this._pointers.length===1)this._panEnd.set(t.pageX,t.pageY);else{const e=this._getSecondPointerPosition(t),i=.5*(t.pageX+e.x),n=.5*(t.pageY+e.y);this._panEnd.set(i,n)}this._panDelta.subVectors(this._panEnd,this._panStart).multiplyScalar(this.panSpeed),this._pan(this._panDelta.x,this._panDelta.y),this._panStart.copy(this._panEnd)}_handleTouchMoveDolly(t){const e=this._getSecondPointerPosition(t),i=t.pageX-e.x,n=t.pageY-e.y,a=Math.sqrt(i*i+n*n);this._dollyEnd.set(0,a),this._dollyDelta.set(0,Math.pow(this._dollyEnd.y/this._dollyStart.y,this.zoomSpeed)),this._dollyOut(this._dollyDelta.y),this._dollyStart.copy(this._dollyEnd);const r=(t.pageX+e.x)*.5,o=(t.pageY+e.y)*.5;this._updateZoomParameters(r,o)}_handleTouchMoveDollyPan(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enablePan&&this._handleTouchMovePan(t)}_handleTouchMoveDollyRotate(t){this.enableZoom&&this._handleTouchMoveDolly(t),this.enableRotate&&this._handleTouchMoveRotate(t)}_addPointer(t){this._pointers.push(t.pointerId)}_removePointer(t){delete this._pointerPositions[t.pointerId];for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId){this._pointers.splice(e,1);return}}_isTrackingPointer(t){for(let e=0;e<this._pointers.length;e++)if(this._pointers[e]==t.pointerId)return!0;return!1}_trackPointer(t){let e=this._pointerPositions[t.pointerId];e===void 0&&(e=new nt,this._pointerPositions[t.pointerId]=e),e.set(t.pageX,t.pageY)}_getSecondPointerPosition(t){const e=t.pointerId===this._pointers[0]?this._pointers[1]:this._pointers[0];return this._pointerPositions[e]}_customWheelEvent(t){const e=t.deltaMode,i={clientX:t.clientX,clientY:t.clientY,deltaY:t.deltaY};switch(e){case 1:i.deltaY*=16;break;case 2:i.deltaY*=100;break}return t.ctrlKey&&!this._controlActive&&(i.deltaY*=10),i}}function _x(s){this.enabled!==!1&&(this._pointers.length===0&&(this.domElement.setPointerCapture(s.pointerId),this.domElement.addEventListener("pointermove",this._onPointerMove),this.domElement.addEventListener("pointerup",this._onPointerUp)),!this._isTrackingPointer(s)&&(this._addPointer(s),s.pointerType==="touch"?this._onTouchStart(s):this._onMouseDown(s)))}function bx(s){this.enabled!==!1&&(s.pointerType==="touch"?this._onTouchMove(s):this._onMouseMove(s))}function xx(s){switch(this._removePointer(s),this._pointers.length){case 0:this.domElement.releasePointerCapture(s.pointerId),this.domElement.removeEventListener("pointermove",this._onPointerMove),this.domElement.removeEventListener("pointerup",this._onPointerUp),this.dispatchEvent(qu),this.state=se.NONE;break;case 1:const t=this._pointers[0],e=this._pointerPositions[t];this._onTouchStart({pointerId:t,pageX:e.x,pageY:e.y});break}}function yx(s){let t;switch(s.button){case 0:t=this.mouseButtons.LEFT;break;case 1:t=this.mouseButtons.MIDDLE;break;case 2:t=this.mouseButtons.RIGHT;break;default:t=-1}switch(t){case is.DOLLY:if(this.enableZoom===!1)return;this._handleMouseDownDolly(s),this.state=se.DOLLY;break;case is.ROTATE:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=se.PAN}else{if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=se.ROTATE}break;case is.PAN:if(s.ctrlKey||s.metaKey||s.shiftKey){if(this.enableRotate===!1)return;this._handleMouseDownRotate(s),this.state=se.ROTATE}else{if(this.enablePan===!1)return;this._handleMouseDownPan(s),this.state=se.PAN}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(Vl)}function Mx(s){switch(this.state){case se.ROTATE:if(this.enableRotate===!1)return;this._handleMouseMoveRotate(s);break;case se.DOLLY:if(this.enableZoom===!1)return;this._handleMouseMoveDolly(s);break;case se.PAN:if(this.enablePan===!1)return;this._handleMouseMovePan(s);break}}function Sx(s){this.enabled===!1||this.enableZoom===!1||this.state!==se.NONE||(s.preventDefault(),this.dispatchEvent(Vl),this._handleMouseWheel(this._customWheelEvent(s)),this.dispatchEvent(qu))}function wx(s){this.enabled!==!1&&this._handleKeyDown(s)}function Tx(s){switch(this._trackPointer(s),this._pointers.length){case 1:switch(this.touches.ONE){case Kn.ROTATE:if(this.enableRotate===!1)return;this._handleTouchStartRotate(s),this.state=se.TOUCH_ROTATE;break;case Kn.PAN:if(this.enablePan===!1)return;this._handleTouchStartPan(s),this.state=se.TOUCH_PAN;break;default:this.state=se.NONE}break;case 2:switch(this.touches.TWO){case Kn.DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchStartDollyPan(s),this.state=se.TOUCH_DOLLY_PAN;break;case Kn.DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchStartDollyRotate(s),this.state=se.TOUCH_DOLLY_ROTATE;break;default:this.state=se.NONE}break;default:this.state=se.NONE}this.state!==se.NONE&&this.dispatchEvent(Vl)}function Ex(s){switch(this._trackPointer(s),this.state){case se.TOUCH_ROTATE:if(this.enableRotate===!1)return;this._handleTouchMoveRotate(s),this.update();break;case se.TOUCH_PAN:if(this.enablePan===!1)return;this._handleTouchMovePan(s),this.update();break;case se.TOUCH_DOLLY_PAN:if(this.enableZoom===!1&&this.enablePan===!1)return;this._handleTouchMoveDollyPan(s),this.update();break;case se.TOUCH_DOLLY_ROTATE:if(this.enableZoom===!1&&this.enableRotate===!1)return;this._handleTouchMoveDollyRotate(s),this.update();break;default:this.state=se.NONE}}function Ax(s){this.enabled!==!1&&s.preventDefault()}function Rx(s){s.key==="Control"&&(this._controlActive=!0,this.domElement.getRootNode().addEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Cx(s){s.key==="Control"&&(this._controlActive=!1,this.domElement.getRootNode().removeEventListener("keyup",this._interceptControlUp,{passive:!0,capture:!0}))}function Yn(s){s.traverse(t=>{var e,i,n,a,r;if(t.isMesh){const o=t;(e=o.geometry)==null||e.dispose();const l=Array.isArray(o.material)?o.material:[o.material];for(const c of l){if(!c)continue;const h=c;(i=h.map)==null||i.dispose(),(n=h.normalMap)==null||n.dispose(),(a=h.roughnessMap)==null||a.dispose(),(r=h.metalnessMap)==null||r.dispose(),c.dispose()}}})}class Px{constructor(t,e){_(this,"container");_(this,"renderer");_(this,"scene");_(this,"camera");_(this,"controls");_(this,"loader");_(this,"stageGroup",new Pe);_(this,"fighterGroup",new Pe);_(this,"hitboxGroup",new Pe);_(this,"skeletonHelper",null);_(this,"gridHelper");_(this,"hemiLight");_(this,"keyLight");_(this,"rimLight");_(this,"mixer",null);_(this,"clips",[]);_(this,"activeAction",null);_(this,"activeClipIndex",0);_(this,"playing",!0);_(this,"animSpeed",1);_(this,"wireframe",!1);_(this,"showSkeleton",!1);_(this,"showHitboxes",!0);_(this,"rafId",0);_(this,"lastTs",0);_(this,"resizeObserver");_(this,"onFrameUpdate");this.container=t,this.onFrameUpdate=e,this.scene=new bu,this.scene.background=new et(856602),this.scene.fog=new as(856602,.012);const i=Math.max(t.clientWidth,320),n=Math.max(t.clientHeight,240);this.camera=new Ne(45,i/n,.05,500),this.camera.position.set(2.4,1.8,3.6),this.renderer=new Nu({antialias:!0,powerPreference:"high-performance"}),this.renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2)),this.renderer.setSize(i,n),this.renderer.toneMapping=mr,this.renderer.toneMappingExposure=1.15,this.renderer.shadowMap.enabled=!0,this.renderer.shadowMap.type=ml,t.appendChild(this.renderer.domElement),this.controls=new vx(this.camera,this.renderer.domElement),this.controls.enableDamping=!0,this.controls.target.set(0,.9,0),this.controls.update(),this.loader=new Gl,this.hemiLight=new Cu(10864895,2366488,.85),this.keyLight=new yn(16773596,2.1),this.keyLight.position.set(4,7,5),this.keyLight.castShadow=!0,this.keyLight.shadow.mapSize.set(1024,1024),this.rimLight=new yn(3718648,1.1),this.rimLight.position.set(-4,4,-5),this.scene.add(this.hemiLight,this.keyLight,this.rimLight),this.gridHelper=new Sp(16,32,3359061,1976635),this.scene.add(this.gridHelper),this.scene.add(this.stageGroup,this.fighterGroup,this.hitboxGroup),this.resizeObserver=new ResizeObserver(()=>this.handleResize()),this.resizeObserver.observe(t),this.setLightingPreset("arena"),this.startLoop()}handleResize(){const t=Math.max(this.container.clientWidth,1),e=Math.max(this.container.clientHeight,1);this.camera.aspect=t/e,this.camera.updateProjectionMatrix(),this.renderer.setSize(t,e)}startLoop(){this.lastTs=performance.now();const t=e=>{const i=Math.min((e-this.lastTs)/1e3,.1);this.lastTs=e,this.mixer&&this.playing&&this.mixer.update(i*this.animSpeed),this.emitAnimInfo(),this.controls.update(),this.renderer.render(this.scene,this.camera),this.rafId=requestAnimationFrame(t)};this.rafId=requestAnimationFrame(t)}emitAnimInfo(){if(!this.onFrameUpdate)return;const t=this.clips[this.activeClipIndex];if(!t||!this.activeAction){this.onFrameUpdate({clipName:"None",currentTime:0,duration:0,currentFrame:0,totalFrames:0,playing:this.playing});return}const e=60,i=Math.max(1,Math.round(t.duration*e)),n=this.activeAction.time%Math.max(t.duration,1e-4),a=Math.min(i,Math.floor(n*e));this.onFrameUpdate({clipName:t.name||`Clip_${this.activeClipIndex}`,currentTime:n,duration:t.duration,currentFrame:a,totalFrames:i,playing:this.playing})}setLightingPreset(t){t==="arena"?(this.scene.background=new et(856602),this.hemiLight.color.setHex(10208511),this.hemiLight.groundColor.setHex(2628628),this.hemiLight.intensity=.9,this.keyLight.color.setHex(16771535),this.keyLight.intensity=2.1,this.rimLight.color.setHex(3718648),this.rimLight.intensity=1.1):t==="studio"?(this.scene.background=new et(1448740),this.hemiLight.color.setHex(16777215),this.hemiLight.groundColor.setHex(4674921),this.hemiLight.intensity=1.25,this.keyLight.color.setHex(16777215),this.keyLight.intensity=1.85,this.rimLight.color.setHex(14870768),this.rimLight.intensity=.9):(this.scene.background=new et(460813),this.hemiLight.color.setHex(3900150),this.hemiLight.groundColor.setHex(1575177),this.hemiLight.intensity=.45,this.keyLight.color.setHex(16347926),this.keyLight.intensity=2.8,this.rimLight.color.setHex(2282478),this.rimLight.intensity=1.9)}setWireframe(t){this.wireframe=t;const e=i=>{i.traverse(n=>{if(n.isMesh){const a=n,r=Array.isArray(a.material)?a.material:[a.material];for(const o of r)o&&"wireframe"in o&&(o.wireframe=t)}})};e(this.fighterGroup),e(this.stageGroup)}setShowSkeleton(t){this.showSkeleton=t,this.skeletonHelper&&(this.skeletonHelper.visible=t)}setShowHitboxes(t){this.showHitboxes=t,this.hitboxGroup.visible=t}setHitboxes(t){Yn(this.hitboxGroup),this.hitboxGroup.clear();for(const e of t){const i=e.kind==="hit"?15680580:e.kind==="grab"?16096779:3718648,n=new ta(Math.max(.05,e.radius),16,12),a=new Ue({color:i,wireframe:!0,transparent:!0,opacity:.72}),r=new ae(n,a);r.position.set(e.x,e.y,e.z),this.hitboxGroup.add(r)}this.hitboxGroup.visible=this.showHitboxes}setPlaying(t){this.playing=t,this.emitAnimInfo()}setAnimSpeed(t){this.animSpeed=t}selectClip(t){!this.mixer||t<0||t>=this.clips.length||(this.activeClipIndex=t,this.mixer.stopAllAction(),this.activeAction=this.mixer.clipAction(this.clips[t]),this.activeAction.reset().play(),this.emitAnimInfo())}scrubNormalized(t){if(!this.mixer||!this.activeAction)return;const e=this.clips[this.activeClipIndex];if(!e)return;const i=Math.max(0,Math.min(1,t))*e.duration;this.activeAction.time=i,this.mixer.update(0),this.emitAnimInfo()}getOrderedBones(){const t=[];return this.fighterGroup.traverse(e=>{var i;if(e.isSkinnedMesh&&t.length===0){const n=e.skeleton;(i=n==null?void 0:n.bones)!=null&&i.length&&t.push(...n.bones)}}),t.length===0&&this.fighterGroup.traverse(e=>{e.isBone&&t.push(e)}),t}addExternalAnimationJson(t,e,i=!1){var l,c;if(!this.mixer||!((l=e.tracks)!=null&&l.length))return null;const n=this.getOrderedBones();if(n.length===0)return null;const a=[];for(const h of e.tracks){const u=n[h.bone_index];if(!u||!((c=h.keyframes)!=null&&c.length))continue;const d=[],f=[],g=[];let v=!1;for(const m of h.keyframes)d.push(m.t),f.push(m.q[0],m.q[1],m.q[2],m.q[3]),m.p&&(v=!0,g.push(m.p[0],m.p[1],m.p[2]));a.push(new Sn(`${u.uuid}.quaternion`,d,f)),v&&h.bone_index<=2&&a.push(new wn(`${u.uuid}.position`,d,g))}if(a.length===0)return null;const r=new fr(t,e.duration??-1,a),o=this.clips.findIndex(h=>h.name===t);if(o>=0?this.clips[o]=r:this.clips.push(r),i||!this.activeAction){const h=this.clips.indexOf(r);this.selectClip(h)}return r}setExternalClips(t){if(!this.mixer)return;const e=this.clips.filter(i=>!i.name.startsWith("anm:"));this.clips=[...e,...t],this.clips.length>0&&!this.activeAction&&this.selectClip(0)}getClipNames(){return this.clips.map((t,e)=>t.name||`Clip_${e}`)}resetCamera(){this.camera.position.set(2.4,1.8,3.6),this.controls.target.set(0,.9,0),this.controls.update()}async loadStage(t){Yn(this.stageGroup),this.stageGroup.clear();const e=await this.loadGltf(t),i=e.scene,n=new qe().setFromObject(i),a=new R,r=new R;n.getSize(a),n.getCenter(r);const o=Math.max(a.x,a.y,a.z,1e-4),l=o>80?24/o:o<2?8/o:1;i.scale.setScalar(l),i.updateMatrixWorld(!0);const c=new qe().setFromObject(i),h=new R;return c.getCenter(h),i.position.x-=h.x,i.position.z-=h.z,i.position.y-=c.min.y,i.traverse(u=>{if(u.isMesh){const d=u;d.receiveShadow=!0;const f=Array.isArray(d.material)?d.material:[d.material];for(const g of f)g&&"wireframe"in g&&(g.wireframe=this.wireframe)}}),this.stageGroup.add(i),this.collectStats(i,e.animations)}async loadFighter(t){this.skeletonHelper&&(this.scene.remove(this.skeletonHelper),this.skeletonHelper.dispose(),this.skeletonHelper=null),this.mixer&&(this.mixer.stopAllAction(),this.mixer=null),this.clips=[],this.activeAction=null,Yn(this.fighterGroup),this.fighterGroup.clear();const e=await this.loadGltf(t),i=e.scene,n=new qe().setFromObject(i),a=new R;n.getSize(a);const r=Math.max(a.y,1e-4),l=r>10||r<.5?1.75/r:1;i.scale.setScalar(l),i.updateMatrixWorld(!0);const c=new qe().setFromObject(i),h=new R;return c.getCenter(h),i.position.x-=h.x,i.position.z-=h.z,i.position.y-=c.min.y,i.traverse(u=>{if(u.isMesh){const d=u;d.castShadow=!0,d.receiveShadow=!0;const f=Array.isArray(d.material)?d.material:[d.material];for(const g of f)g&&"wireframe"in g&&(g.wireframe=this.wireframe),g&&"side"in g&&(g.side=Ce)}}),this.fighterGroup.add(i),this.skeletonHelper=new Mp(i),this.skeletonHelper.visible=this.showSkeleton,this.scene.add(this.skeletonHelper),this.mixer=new yp(i),this.clips=[...e.animations],this.clips.length>0?this.selectClip(0):this.emitAnimInfo(),this.collectStats(i,this.clips)}loadGltf(t){return new Promise((e,i)=>{this.loader.load(t,e,void 0,i)})}collectStats(t,e){let i=0,n=0,a=0,r=0;t.traverse(c=>{if(c.isBone&&r++,c.isMesh){i++;const h=c.geometry,u=h.getAttribute("position");u&&(n+=u.count),h.index?a+=Math.floor(h.index.count/3):u&&(a+=Math.floor(u.count/3))}});const o=new qe().setFromObject(t),l=new R;return o.getSize(l),{meshes:i,vertices:n,triangles:a,bones:r,clipNames:e.map((c,h)=>c.name||`Clip_${h}`),bboxSize:[Number(l.x.toFixed(3)),Number(l.y.toFixed(3)),Number(l.z.toFixed(3))]}}dispose(){cancelAnimationFrame(this.rafId),this.resizeObserver.disconnect(),this.controls.dispose(),Yn(this.stageGroup),Yn(this.fighterGroup),Yn(this.hitboxGroup),this.renderer.dispose()}}async function ks(s){const t=await fetch(s);if(!t.ok)throw new Error(`HTTP ${t.status} fetching ${s}`);return await t.json()}class Lx{constructor(t,e){_(this,"rootEl");_(this,"onBackToGame");_(this,"manifest",null);_(this,"roster",{});_(this,"viewer",null);_(this,"audioPlayer",new tx);_(this,"fighterPanel",null);_(this,"movesetPanel",null);_(this,"seqPanel",null);_(this,"audioPanel",null);_(this,"symbolsPanel",null);_(this,"activeFighter",null);_(this,"activeForm","human");_(this,"activeStage",null);_(this,"fighterStats",null);_(this,"stageStats",null);_(this,"playing",!0);_(this,"wireframe",!1);_(this,"skeleton",!1);_(this,"hitboxes",!0);_(this,"uiBound",!1);_(this,"dataInitialized",!1);this.rootEl=t,this.onBackToGame=e}async mount(t){if(this.rootEl.hidden=!1,t&&(this.manifest=t),this.uiBound||(this.fighterPanel=new rx(document.getElementById("panel-fighter")),this.movesetPanel=new fx(document.getElementById("panel-moveset"),e=>{var i;(i=this.viewer)==null||i.setHitboxes(e)}),this.seqPanel=new px(document.getElementById("panel-seq")),this.audioPanel=new ex(document.getElementById("panel-audio"),this.audioPlayer),this.symbolsPanel=new mx(document.getElementById("panel-symbols")),this.bindUi(),this.uiBound=!0),!this.viewer){const e=document.getElementById("canvas-container");this.viewer=new Px(e,i=>{const n=document.getElementById("anim-scrubber"),a=document.getElementById("anim-frame-label"),r=document.getElementById("btn-anim-play");n&&i.duration>0&&(n.value=String(Math.round(i.currentTime/i.duration*100))),a&&(a.textContent=`${i.currentFrame} / ${i.totalFrames}`),r&&(r.textContent=i.playing?"Pause":"Play")}),this.viewer.setWireframe(this.wireframe),this.viewer.setShowSkeleton(this.skeleton),this.viewer.setShowHitboxes(this.hitboxes)}this.dataInitialized?(this.activeStage&&await this.selectStage(this.activeStage),this.activeFighter&&await this.selectFighter(this.activeFighter)):(await this.initData(),this.dataInitialized=!0)}unmount(){if(this.audioPlayer.stop(),this.viewer){this.viewer.dispose(),this.viewer=null;const t=document.getElementById("canvas-container");t&&(t.innerHTML="")}this.rootEl.hidden=!0}isOpen(){return!this.rootEl.hidden}bindUi(){var t,e,i,n,a,r,o,l,c,h,u,d,f,g;(t=document.getElementById("btn-back-to-game"))==null||t.addEventListener("click",()=>{this.onBackToGame()}),document.querySelectorAll(".tab-btn").forEach(v=>{v.addEventListener("click",()=>{var p;const m=v.dataset.tab;document.querySelectorAll(".tab-btn").forEach(b=>b.classList.remove("active")),document.querySelectorAll(".tab-panel").forEach(b=>b.classList.remove("active")),v.classList.add("active"),m&&((p=document.getElementById(`panel-${m}`))==null||p.classList.add("active"))})}),(e=document.getElementById("select-fighter"))==null||e.addEventListener("change",v=>{if(!this.manifest)return;const m=v.target.value,p=this.manifest.fighters.find(b=>b.id===m)??null;p&&this.selectFighter(p)}),(i=document.getElementById("btn-form-human"))==null||i.addEventListener("click",()=>{this.activeForm="human",this.updateFormButtons(),this.activeFighter&&this.loadFighterModel(this.activeFighter)}),(n=document.getElementById("btn-form-beast"))==null||n.addEventListener("click",()=>{this.activeForm="beast",this.updateFormButtons(),this.activeFighter&&this.loadFighterModel(this.activeFighter)}),(a=document.getElementById("select-stage"))==null||a.addEventListener("change",v=>{if(!this.manifest)return;const m=v.target.value,p=this.manifest.stages.find(b=>b.id===m)??null;p&&this.selectStage(p)}),(r=document.getElementById("toggle-wireframe"))==null||r.addEventListener("click",v=>{var m;this.wireframe=!this.wireframe,v.currentTarget.classList.toggle("active",this.wireframe),(m=this.viewer)==null||m.setWireframe(this.wireframe)}),(o=document.getElementById("toggle-skeleton"))==null||o.addEventListener("click",v=>{var m;this.skeleton=!this.skeleton,v.currentTarget.classList.toggle("active",this.skeleton),(m=this.viewer)==null||m.setShowSkeleton(this.skeleton)}),(l=document.getElementById("toggle-hitboxes"))==null||l.addEventListener("click",v=>{var m;this.hitboxes=!this.hitboxes,v.currentTarget.classList.toggle("active",this.hitboxes),(m=this.viewer)==null||m.setShowHitboxes(this.hitboxes)}),(c=document.getElementById("select-lighting"))==null||c.addEventListener("change",v=>{var m;(m=this.viewer)==null||m.setLightingPreset(v.target.value)}),(h=document.getElementById("btn-reset-cam"))==null||h.addEventListener("click",()=>{var v;(v=this.viewer)==null||v.resetCamera()}),(u=document.getElementById("btn-anim-play"))==null||u.addEventListener("click",()=>{var v;this.playing=!this.playing,(v=this.viewer)==null||v.setPlaying(this.playing)}),(d=document.getElementById("select-anim"))==null||d.addEventListener("change",v=>{var p;const m=Number(v.target.value);Number.isFinite(m)&&((p=this.viewer)==null||p.selectClip(m))}),(f=document.getElementById("anim-scrubber"))==null||f.addEventListener("input",v=>{var p,b;const m=Number(v.target.value);this.playing=!1,(p=this.viewer)==null||p.setPlaying(!1),(b=this.viewer)==null||b.scrubNormalized(m/100)}),(g=document.getElementById("select-anim-speed"))==null||g.addEventListener("change",v=>{var m;(m=this.viewer)==null||m.setAnimSpeed(Number(v.target.value))})}updateFormButtons(){var t,e;(t=document.getElementById("btn-form-human"))==null||t.classList.toggle("active",this.activeForm==="human"),(e=document.getElementById("btn-form-beast"))==null||e.classList.toggle("active",this.activeForm==="beast")}updateViewportMeta(t){const e=document.getElementById("viewport-meta");if(!e)return;const i=this.activeFighter?`${this.activeFighter.name} (${this.activeForm})`:"No fighter",n=this.fighterStats?`${this.fighterStats.triangles.toLocaleString()} tris`:"moveset-only",a=this.activeStage?this.activeStage.name:"No stage";e.textContent=t?`${i} [${n}] · ${a} · ${t}`:`${i} [${n}] · ${a}`}refreshClipSelect(){var i;const t=document.getElementById("select-anim");if(!t)return;const e=((i=this.viewer)==null?void 0:i.getClipNames())??[];t.innerHTML=e.length>0?e.map((n,a)=>`<option value="${a}">${n}</option>`).join(""):'<option value="0">Bind Pose</option>'}async loadFighterModel(t){var a;if(!this.viewer)return;const e=this.activeForm==="beast"?t.beastGlb:t.humanGlb,i=t.humanGlb??t.beastGlb,n=e??i;if(!n){this.fighterStats=null,this.refreshClipSelect(),this.updateViewportMeta("No GLB in curated set; moveset loaded"),this.updateOverviewPanel();return}this.updateViewportMeta(`Loading ${n.split("/").pop()}…`);try{this.fighterStats=await this.viewer.loadFighter(n);for(const r of t.animJsons)try{const o=await ks(r),l=`anm:${((a=r.split("/").pop())==null?void 0:a.replace(".json",""))??"clip"}`;this.viewer.addExternalAnimationJson(l,o,!1)}catch{}this.refreshClipSelect(),this.updateViewportMeta()}catch(r){this.fighterStats=null,this.updateViewportMeta(`Model error: ${r instanceof Error?r.message:String(r)}`)}this.updateOverviewPanel()}async selectFighter(t){var e,i;this.activeFighter=t,await this.loadFighterModel(t);try{const n=await ks(t.movesetJson);(i=this.movesetPanel)==null||i.setMoveset(t.id,n,(e=this.roster.elf_fighter_tables)==null?void 0:e.bone_hit_radii)}catch{}}async selectStage(t){if(this.viewer){this.activeStage=t;try{this.stageStats=await this.viewer.loadStage(t.glb),this.updateViewportMeta()}catch(e){this.stageStats=null,this.updateViewportMeta(`Stage error: ${e instanceof Error?e.message:String(e)}`)}this.updateOverviewPanel()}}updateOverviewPanel(){var i,n;const e=(((i=this.roster.elf_fighter_tables)==null?void 0:i.fighter_slots)??[]).find(a=>{var r;return String(a.dir_code_1100??"").toLowerCase()===((r=this.activeFighter)==null?void 0:r.id)})??null;(n=this.fighterPanel)==null||n.setContext({fighter:this.activeFighter,stage:this.activeStage,fighterStats:this.fighterStats,stageStats:this.stageStats,rosterEntry:e})}async initData(){var l,c;this.manifest||(this.manifest=await ks("./assets/manifest.json"));const t=this.manifest,e=t.stats,i=document.getElementById("topbar-stats");i&&(i.innerHTML=[`${e.totalFpkArchives} FPK (${e.totalFpkEntries.toLocaleString()} files)`,`${e.totalTextInsns.toLocaleString()} MIPS insns`,`${e.totalTranslationUnits} TUs`,`${e.totalDffModels} DFF / ${e.totalBspStages} BSP`,`${e.totalMovesets} .mot`,`${e.totalSequences} .seq`].map(h=>`<span class="stat-pill">${h}</span>`).join(""));const n=document.getElementById("select-fighter");n.innerHTML=t.fighters.map(h=>{const u=h.humanGlb?"3D+MOT":"MOT";return`<option value="${h.id}">${h.name} (${h.id.toUpperCase()}) [${u}]</option>`}).join("");const a=document.getElementById("select-stage");a.innerHTML=t.stages.map(h=>`<option value="${h.id}">${h.name}</option>`).join("");try{this.roster=await ks(t.rosterPath)}catch{this.roster={}}(l=this.audioPanel)==null||l.setTracks(t.audio),(c=this.seqPanel)==null||c.setScripts(t.sequences),ks(t.symbolsPath).then(h=>{var u;return(u=this.symbolsPanel)==null?void 0:u.setData(h,t.sources)}).catch(()=>{var h;return(h=this.symbolsPanel)==null?void 0:h.setData(null,t.sources)});const r=t.fighters.find(h=>h.humanGlb!==null)??t.fighters[0],o=t.stages[0];o&&(a.value=o.id,await this.selectStage(o)),r&&(n.value=r.id,await this.selectFighter(r))}}class Dx{constructor(t){_(this,"element");_(this,"callbacks");_(this,"inspectorEnabled",!0);this.callbacks=t,this.element=document.createElement("div"),this.element.className="br4-title-screen",this.element.hidden=!0,this.element.innerHTML=`
      <div class="title-vignette"></div>
      <div class="title-layout">
        <div class="title-hero">
          <div class="title-eyebrow">
            <span class="title-slash"></span>
            <span>SLUS_207.95 · PS2 FIGHTING ENGINE RE</span>
          </div>
          <h1 class="title-logo">
            <span class="title-logo-bloody">BLOODY ROAR</span>
            <span class="title-logo-4">4</span>
          </h1>
          <p class="title-tagline">UNLEASH THE BEAST WITHIN · 18 ZOANTHROPES · 3D ARENA COMBAT</p>

          <nav class="title-menu" aria-label="Game Modes">
            <button type="button" class="title-mode-btn primary" id="btn-mode-arcade" data-mode="arcade">
              <span class="mode-title">ARCADE (VS CPU)</span>
              <span class="mode-sub">Single Player · Difficulty Select</span>
            </button>
            <button type="button" class="title-mode-btn" id="btn-mode-versus" data-mode="versus2p">
              <span class="mode-title">VS 2P LOCAL</span>
              <span class="mode-sub">Two-Player Keyboard &amp; Gamepad</span>
            </button>
            <button type="button" class="title-mode-btn" id="btn-mode-training" data-mode="training">
              <span class="mode-title">TRAINING MODE</span>
              <span class="mode-sub">Frame Data · Hitboxes · Infinite Beast</span>
            </button>
            <button type="button" class="title-mode-btn secondary" id="btn-title-inspector">
              <span class="mode-title">RE INSPECTOR</span>
              <span class="mode-sub">3D Assets · .mot / .seq VM · SPU2 Audio · C99/MIPS</span>
            </button>
          </nav>
        </div>

        <aside class="title-controls-card" aria-label="Quick Controls">
          <div class="title-card-hdr">QUICK CONTROLS</div>
          <div class="quick-keys-grid">
            <div class="qk-item"><kbd>W A S D</kbd><span>Move / Jump / Crouch</span></div>
            <div class="qk-item"><kbd>Q / E</kbd><span>3D Sidestep</span></div>
            <div class="qk-item"><kbd>J</kbd><span>Punch</span></div>
            <div class="qk-item"><kbd>K</kbd><span>Kick</span></div>
            <div class="qk-item"><kbd>L</kbd><span>Beast Claw / Transform</span></div>
            <div class="qk-item"><kbd>I</kbd><span>Guard (Hold)</span></div>
            <div class="qk-item"><kbd>U</kbd><span>Throw (Beats Guard)</span></div>
            <div class="qk-item"><kbd>O</kbd><span>Beast Drive (100%)</span></div>
          </div>
          <div class="title-card-foot">
            <span>2P: Arrows + Num1-6 / N M , . H Y</span>
            <span>ESC: Pause</span>
          </div>
        </aside>
      </div>
    `,this.bindEvents()}bindEvents(){var t;this.element.querySelectorAll("[data-mode]").forEach(e=>{e.addEventListener("click",()=>{const i=e.dataset.mode;this.callbacks.onSelectMode(i)})}),(t=this.element.querySelector("#btn-title-inspector"))==null||t.addEventListener("click",()=>{this.callbacks.onOpenInspector()})}setInspectorEnabled(t){this.inspectorEnabled=t;const e=this.element.querySelector("#btn-title-inspector");e&&(e.hidden=!t)}show(){this.element.hidden=!1,this.setInspectorEnabled(this.inspectorEnabled)}hide(){this.element.hidden=!0}}const sr=.18,Ix=.55,Fx=.25,kx=280,Yu="br4_ps2_pad_config_v1",xi={scale:1,opacity:.9,leftMode:"analog",floatingStick:!1,showMacros:!0,haptics:!0,leftOffsetX:0,leftOffsetY:0,rightOffsetX:0,rightOffsetY:0};function jn(s,t,e,i){return typeof s!="number"||!Number.isFinite(s)?i:Math.max(t,Math.min(e,s))}function pr(s){return!s||typeof s!="object"?{...xi}:{scale:Number(jn(s.scale,.8,1.3,xi.scale).toFixed(2)),opacity:Number(jn(s.opacity,.35,1,xi.opacity).toFixed(2)),leftMode:s.leftMode==="dpad"?"dpad":"analog",floatingStick:typeof s.floatingStick=="boolean"?s.floatingStick:xi.floatingStick,showMacros:typeof s.showMacros=="boolean"?s.showMacros:xi.showMacros,haptics:typeof s.haptics=="boolean"?s.haptics:xi.haptics,leftOffsetX:Math.round(jn(s.leftOffsetX,-80,80,0)),leftOffsetY:Math.round(jn(s.leftOffsetY,-80,80,0)),rightOffsetX:Math.round(jn(s.rightOffsetX,-80,80,0)),rightOffsetY:Math.round(jn(s.rightOffsetY,-80,80,0))}}function Nx(){try{if(typeof localStorage>"u")return{...xi};const s=localStorage.getItem(Yu);return s?pr(JSON.parse(s)):{...xi}}catch{return{...xi}}}function xo(s){try{if(typeof localStorage>"u")return;localStorage.setItem(Yu,JSON.stringify(pr(s)))}catch{}}function Os(s,t,e=sr){const i=Number.isFinite(s)?s:0,n=Number.isFinite(t)?t:0,a=Math.hypot(i,n),r=a>1?i/a:i,o=a>1?n/a:n,l=Math.min(1,a);if(l<e||l<=1e-6)return{dx:0,dy:0,rawDx:r,rawDy:o,magnitude:0,active:!1,left:!1,right:!1,up:!1,down:!1};const c=Math.min(1,(l-e)/Math.max(1e-6,1-e)),h=r/l,u=o/l,d=h*c,f=u*c,g=Math.atan2(f,d)*180/Math.PI;let v=!1,m=!1,p=!1,b=!1;return Math.abs(g)<=30?m=!0:Math.abs(g)>=150?v=!0:g>=65&&g<=115?b=!0:g<=-65&&g>=-115?p=!0:g>30&&g<65?(b=!0,m=!0):g>115&&g<150?(b=!0,v=!0):g<-30&&g>-65?(p=!0,m=!0):(p=!0,v=!0),{dx:d,dy:f,rawDx:r,rawDy:o,magnitude:c,active:!0,left:v,right:m,up:p,down:b}}function Ux(s,t){const e=Os(s,t,.2);if(!e.active)return e;const i=e.right?1:e.left?-1:0,n=e.down?1:e.up?-1:0;return{...e,dx:i,dy:n,magnitude:1}}class Bx{constructor(t=Ix,e=Fx,i=kx){_(this,"lastFlickDir",0);_(this,"lastFlickMs",-1e9);_(this,"wasEngagedDir",0);_(this,"releasedSinceLastFlick",!0);this.threshold=t,this.releaseThreshold=e,this.windowMs=i}update(t,e){if(Math.abs(t)<=this.releaseThreshold)return this.releasedSinceLastFlick=!0,this.wasEngagedDir=0,null;const i=t>=this.threshold?1:t<=-this.threshold?-1:0;if(i!==0&&i!==this.wasEngagedDir){if(this.lastFlickDir===i&&this.releasedSinceLastFlick&&e-this.lastFlickMs<=this.windowMs)return this.lastFlickDir=0,this.lastFlickMs=-1e9,this.releasedSinceLastFlick=!1,this.wasEngagedDir=i,i===1?"right":"left";this.lastFlickDir=i,this.lastFlickMs=e,this.releasedSinceLastFlick=!1,this.wasEngagedDir=i}return null}reset(){this.lastFlickDir=0,this.lastFlickMs=-1e9,this.wasEngagedDir=0,this.releasedSinceLastFlick=!0}}const Ox={tap:10,hit:18,heavy:[22,18,28],beast:[30,20,45],ko:[55,30,65]};class Hx{constructor(t,e){_(this,"element");_(this,"callbacks");_(this,"config");_(this,"editMode",!1);_(this,"dragState",null);_(this,"leftClusterEl",null);_(this,"rightClusterEl",null);_(this,"stickBaseEl",null);_(this,"stickKnobEl",null);_(this,"dpadBaseEl",null);_(this,"macroRowEl",null);_(this,"beastBtnEl",null);_(this,"superBtnEl",null);_(this,"dirButtons",[]);_(this,"actionButtons",[]);_(this,"faceButtons",[]);_(this,"macroButtons",[]);_(this,"stickToken",null);_(this,"stickOrigin",null);_(this,"stickEval",Os(0,0));_(this,"flickDetector",new Bx);_(this,"hasNativeTouch",typeof window<"u"&&("ontouchstart"in window||typeof navigator<"u"&&(navigator.maxTouchPoints??0)>0));_(this,"touchPathActive",!1);_(this,"activeSidesteps",new Map);_(this,"activeButtons",new Map);_(this,"activeMacros",new Map);_(this,"dirState",{dx:0,dy:0,up:!1,down:!1,left:!1,right:!1,sidestepLeft:!1,sidestepRight:!1});_(this,"sidestepCounts",{sidestepLeft:0,sidestepRight:0});_(this,"buttonCounts",{punch:0,kick:0,beast:0,guard:0,throw:0,beast_drive:0});_(this,"macroCounts",{sweep:0,launcher:0});_(this,"forceVisible",!1);_(this,"userHidden",!1);_(this,"onWindowBlur",()=>{this.releaseAll()});_(this,"onVisibilityChange",()=>{typeof document<"u"&&document.hidden&&this.releaseAll()});_(this,"onWindowPointerMove",t=>{if(this.dragState&&this.dragState.pointerId===t.pointerId){this.updateClusterDrag(t.clientX,t.clientY);return}if(this.shouldSkipTouchPointer(t))return;const e=`p:${t.pointerId}`;if(this.stickToken===e){this.updateStickFromPoint(t.clientX,t.clientY,this.getEventTimestamp(t));return}const i=this.activeButtons.get(e);i!=null&&i.isFace&&this.handleFaceThumbRoll(e,t.clientX,t.clientY)});_(this,"onWindowPointerEnd",t=>{if(this.dragState&&this.dragState.pointerId===t.pointerId){this.endClusterDrag();return}this.shouldSkipTouchPointer(t)||this.releaseContact(`p:${t.pointerId}`)});_(this,"onTouchStart",t=>{if(this.editMode||this.element.hidden||this.userHidden)return;this.touchPathActive=!0;const e=t.changedTouches;if(!e)return;let i=!1;const n=this.getEventTimestamp(t);for(let a=0;a<e.length;a++){const r=e[a];if(!r)continue;const o=this.resolveTouchTarget(r.clientX,r.clientY,r.target);o&&(i=!0,this.claimResolvedTarget(`t:${r.identifier}`,o,r.clientX,r.clientY,n))}i&&t.preventDefault()});_(this,"onWindowFloatingTouchStart",t=>{if(this.editMode||this.element.hidden||this.userHidden||!this.config.floatingStick||this.config.leftMode!=="analog"||this.stickToken!==null)return;const e=t.changedTouches;if(!e)return;const i=typeof window<"u"&&window.innerWidth>0?window.innerWidth:900,n=this.getEventTimestamp(t);for(let a=0;a<e.length;a++){const r=e[a];if(!r||r.clientX>=i*.48||r.clientY<88)continue;const o=r.target;if(!(o&&typeof o.closest=="function"&&o.closest(".br4-touch-controls, button, input, select, .hud-utility-btns, .br4-pause-overlay, .br4-ps2-customizer, .br4-mobile-banner"))&&(this.touchPathActive=!0,this.pressFloatingStick(`t:${r.identifier}`,r.clientX,r.clientY,n))){t.preventDefault();break}}});_(this,"onTouchMove",t=>{var n;if(this.editMode||this.element.hidden||this.userHidden||!this.hasActiveTouchToken())return;t.preventDefault();const e=t.changedTouches;if(!e)return;const i=this.getEventTimestamp(t);for(let a=0;a<e.length;a++){const r=e[a];if(!r)continue;const o=`t:${r.identifier}`;this.stickToken===o?this.updateStickFromPoint(r.clientX,r.clientY,i):(n=this.activeButtons.get(o))!=null&&n.isFace&&this.handleFaceThumbRoll(o,r.clientX,r.clientY)}});_(this,"onTouchEndOrCancel",t=>{const e=t.changedTouches;if(e)for(let i=0;i<e.length;i++){const n=e[i];n&&this.releaseContact(`t:${n.identifier}`)}t.touches&&this.reconcileTouchList(t.touches)});this.callbacks=t,this.config=e?pr(e):Nx(),this.element=document.createElement("div"),this.element.className="br4-touch-controls ps2-dualshock",this.element.setAttribute("aria-label","PS2 DualShock Touch Controls"),this.element.hidden=!0,this.element.innerHTML=`
      <div class="ps2-cluster ps2-left-cluster" data-cluster="left">
        <div class="ps2-drag-badge" aria-hidden="true">DRAG LEFT PAD</div>
        <div class="ps2-shoulders ps2-shoulders-left">
          <button type="button" class="touch-btn ps2-bumper ps2-l2" data-dir="sidestepLeft" aria-label="L2 Sidestep Up">
            <strong>L2</strong><span>SS ▲</span>
          </button>
          <button type="button" class="touch-btn ps2-bumper ps2-l1" data-btn="guard" aria-label="L1 Guard">
            <strong>L1</strong><span>GUARD</span>
          </button>
        </div>

        <div class="ps2-dir-slot">
          <div class="touch-stick-base ps2-analog-base" role="application" aria-label="PS2 Left Analog Stick" data-stick="base">
            <div class="touch-stick-ring"></div>
            <div class="touch-stick-crosshair"></div>
            <div class="touch-stick-knob" data-stick="knob"></div>
            <span class="ps2-stick-tag">ANALOG</span>
          </div>

          <div class="ps2-dpad-base" role="application" aria-label="PS2 Directional Pad" data-dpad="base" hidden>
            <div class="ps2-dpad-arm dpad-arm-up" aria-hidden="true">▲</div>
            <div class="ps2-dpad-arm dpad-arm-left" aria-hidden="true">◀</div>
            <div class="ps2-dpad-center" aria-hidden="true"></div>
            <div class="ps2-dpad-arm dpad-arm-right" aria-hidden="true">▶</div>
            <div class="ps2-dpad-arm dpad-arm-down" aria-hidden="true">▼</div>
          </div>
        </div>
      </div>

      <div class="ps2-cluster ps2-right-cluster" data-cluster="right">
        <div class="ps2-drag-badge" aria-hidden="true">DRAG RIGHT PAD</div>
        <div class="ps2-shoulders ps2-shoulders-right">
          <button type="button" class="touch-btn ps2-bumper ps2-r1 touch-super" data-btn="beast_drive" aria-label="R1 Beast Drive">
            <strong>R1</strong><span>SUPER</span>
          </button>
          <button type="button" class="touch-btn ps2-bumper ps2-r2" data-dir="sidestepRight" aria-label="R2 Sidestep Down">
            <strong>R2</strong><span>SS ▼</span>
          </button>
        </div>

        <div class="ps2-macro-row" data-macro-row="true">
          <button type="button" class="touch-btn ps2-macro-btn" data-macro="sweep" aria-label="Macro 2K Sweep">
            <strong>2K</strong><span>SWEEP</span>
          </button>
          <button type="button" class="touch-btn ps2-macro-btn" data-macro="launcher" aria-label="Macro 6K Launcher">
            <strong>6K</strong><span>LAUNCH</span>
          </button>
        </div>

        <div class="ps2-diamond" role="group" aria-label="PS2 Face Buttons">
          <button type="button" class="touch-btn ps2-face-btn ps2-triangle" data-btn="throw" aria-label="Triangle Throw">
            <svg viewBox="0 0 24 24" class="ps2-sym" aria-hidden="true"><polygon points="12,4 21,19 3,19" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linejoin="round"/></svg>
            <span>T</span>
          </button>
          <button type="button" class="touch-btn ps2-face-btn ps2-square" data-btn="punch" aria-label="Square Punch">
            <svg viewBox="0 0 24 24" class="ps2-sym" aria-hidden="true"><rect x="5" y="5" width="14" height="14" rx="1.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>
            <span>P</span>
          </button>
          <button type="button" class="touch-btn ps2-face-btn ps2-circle touch-b" data-btn="beast" aria-label="Circle Beast">
            <svg viewBox="0 0 24 24" class="ps2-sym" aria-hidden="true"><circle cx="12" cy="12" r="7.5" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>
            <span>B</span>
          </button>
          <button type="button" class="touch-btn ps2-face-btn ps2-cross" data-btn="kick" aria-label="Cross Kick">
            <svg viewBox="0 0 24 24" class="ps2-sym" aria-hidden="true"><path d="M6 6 L18 18 M18 6 L6 18" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round"/></svg>
            <span>K</span>
          </button>
        </div>
      </div>
    `,this.leftClusterEl=this.element.querySelector('[data-cluster="left"]'),this.rightClusterEl=this.element.querySelector('[data-cluster="right"]'),this.stickBaseEl=this.element.querySelector('[data-stick="base"]'),this.stickKnobEl=this.element.querySelector('[data-stick="knob"]'),this.dpadBaseEl=this.element.querySelector('[data-dpad="base"]'),this.macroRowEl=this.element.querySelector('[data-macro-row="true"]'),this.beastBtnEl=this.element.querySelector('[data-btn="beast"]'),this.superBtnEl=this.element.querySelector('[data-btn="beast_drive"]'),this.dirButtons=Array.from(this.element.querySelectorAll("[data-dir]")),this.actionButtons=Array.from(this.element.querySelectorAll("[data-btn]")),this.faceButtons=this.actionButtons.filter(i=>this.isFaceButtonEl(i)),this.macroButtons=Array.from(this.element.querySelectorAll("[data-macro]")),this.bindEvents(),this.syncConfigToDom()}isFaceButtonEl(t){var i,n,a;if((n=(i=t.classList)==null?void 0:i.contains)!=null&&n.call(i,"ps2-face-btn"))return!0;const e=(a=t.dataset)==null?void 0:a.btn;return e==="punch"||e==="kick"||e==="beast"||e==="throw"}getEventTimestamp(t){return typeof t.timeStamp=="number"&&Number.isFinite(t.timeStamp)&&t.timeStamp>0?t.timeStamp:typeof performance<"u"?performance.now():Date.now()}shouldSkipTouchPointer(t){return t.pointerType==="touch"&&(this.hasNativeTouch||this.touchPathActive)}hasActiveTouchToken(){var t;if((t=this.stickToken)!=null&&t.startsWith("t:"))return!0;for(const e of this.activeSidesteps.keys())if(e.startsWith("t:"))return!0;for(const e of this.activeButtons.keys())if(e.startsWith("t:"))return!0;for(const e of this.activeMacros.keys())if(e.startsWith("t:"))return!0;return!1}isControlVisible(t){if(!t||t.hidden)return!1;const e=t.getBoundingClientRect();return e.width>0&&e.height>0}resolveTouchTarget(t,e,i){var l,c;const n=i;if(n&&typeof n.closest=="function"){const h=n.closest("[data-btn]");if(h&&h.dataset.btn&&!h.hidden)return{kind:"btn",logical:h.dataset.btn,el:h,isFace:this.isFaceButtonEl(h)};const u=n.closest("[data-dir]");if(u&&u.dataset.dir&&!u.hidden)return{kind:"dir",dir:u.dataset.dir,el:u};const d=n.closest("[data-macro]");if(d&&d.dataset.macro&&!d.hidden&&!((l=this.macroRowEl)!=null&&l.hidden))return{kind:"macro",macro:d.dataset.macro,el:d};const f=n.closest('[data-stick="base"]');if(f&&!f.hidden)return{kind:"stick",el:f,mode:"analog"};const g=n.closest('[data-dpad="base"]');if(g&&!g.hidden)return{kind:"stick",el:g,mode:"dpad"}}let a=null,r=1/0;for(const h of this.actionButtons){if(!this.isControlVisible(h))continue;const u=h.getBoundingClientRect(),d=u.left+u.width*.5,f=u.top+u.height*.5,g=this.isFaceButtonEl(h);let v=!1;if(g?v=Math.hypot(t-d,e-f)<=u.width*.5+12:v=t>=u.left-8&&t<=u.right+8&&e>=u.top-8&&e<=u.bottom+8,v){const m=Math.hypot(t-d,e-f);m<r&&(r=m,a={kind:"btn",logical:h.dataset.btn,el:h,isFace:g})}}for(const h of this.dirButtons){if(!this.isControlVisible(h))continue;const u=h.getBoundingClientRect();if(t>=u.left-8&&t<=u.right+8&&e>=u.top-8&&e<=u.bottom+8){const d=Math.hypot(t-(u.left+u.width*.5),e-(u.top+u.height*.5));d<r&&(r=d,a={kind:"dir",dir:h.dataset.dir,el:h})}}if(!((c=this.macroRowEl)!=null&&c.hidden))for(const h of this.macroButtons){if(!this.isControlVisible(h))continue;const u=h.getBoundingClientRect();if(t>=u.left-8&&t<=u.right+8&&e>=u.top-8&&e<=u.bottom+8){const d=Math.hypot(t-(u.left+u.width*.5),e-(u.top+u.height*.5));d<r&&(r=d,a={kind:"macro",macro:h.dataset.macro,el:h})}}if(a)return a;const o=this.config.leftMode==="dpad"?this.dpadBaseEl:this.stickBaseEl;if(this.stickToken===null&&this.isControlVisible(o)){const h=o.getBoundingClientRect(),u=h.left+h.width*.5,d=h.top+h.height*.5;if(Math.hypot(t-u,e-d)<=h.width*.5+18)return{kind:"stick",el:o,mode:this.config.leftMode}}return null}resolveFaceButtonAtPoint(t,e){let i=null,n=1/0;for(const a of this.faceButtons){if(!this.isControlVisible(a))continue;const r=a.getBoundingClientRect(),o=r.left+r.width*.5,l=r.top+r.height*.5,c=Math.hypot(t-o,e-l);c<=r.width*.5+4&&c<n&&(n=c,i=a)}return i}handleFaceThumbRoll(t,e,i){const n=this.activeButtons.get(t);if(!n||!n.isFace)return;const a=this.resolveFaceButtonAtPoint(e,i);if(!a||a===n.el)return;const r=a.dataset.btn;!r||r===n.logical||(this.releaseContact(t),this.pressButton(t,r,a,!0))}claimResolvedTarget(t,e,i,n,a){switch(e.kind){case"stick":this.pressDirectional(t,e.el,e.mode,i,n,a);break;case"dir":this.pressSidestep(t,e.dir,e.el);break;case"btn":this.pressButton(t,e.logical,e.el,e.isFace);break;case"macro":this.pressMacro(t,e.macro,e.el);break}}pressDirectional(t,e,i,n,a,r){if(this.stickToken!==null)return;this.stickToken=t;const o=e.getBoundingClientRect(),l=o.width>0&&o.height>0,c=l?Math.max(24,o.width*.4):50,h=l?o.left+o.width/2:n,u=l?o.top+o.height/2:a;this.stickOrigin={cx:h,cy:u,maxRadius:c,mode:i},e.classList.add("active"),this.updateStickFromPoint(n,a,r)}pressFloatingStick(t,e,i,n){var g,v,m,p;const a=this.stickBaseEl;if(!a||a.hidden||this.stickToken!==null)return!1;this.stickToken=t;const r=a.getBoundingClientRect(),o=r.width>0&&r.height>0,l=o?Math.max(24,r.width*.4):50,c=o?r.left+r.width/2:e,h=o?r.top+r.height/2:i,u=Math.max(.5,this.config.scale),d=(e-c)/u,f=(i-h)/u;return(v=(g=a.style).setProperty)==null||v.call(g,"--float-x",`${d.toFixed(1)}px`),(p=(m=a.style).setProperty)==null||p.call(m,"--float-y",`${f.toFixed(1)}px`),a.classList.add("floating-engaged","active"),this.stickOrigin={cx:e,cy:i,maxRadius:l,mode:"analog"},this.updateStickFromPoint(e,i,n),!0}pressSidestep(t,e,i){this.activeSidesteps.has(t)||(this.activeSidesteps.set(t,{dir:e,el:i}),this.sidestepCounts[e]+=1,i.classList.add("pressed"),this.sidestepCounts[e]===1&&(this.triggerHaptic("tap"),this.emitDirectionState()))}pressButton(t,e,i,n){this.activeButtons.has(t)||(this.activeButtons.set(t,{logical:e,el:i,isFace:n}),this.buttonCounts[e]+=1,i.classList.add("pressed"),this.buttonCounts[e]===1&&(this.triggerHaptic("tap"),this.callbacks.onButtonChange(e,!0)))}pressMacro(t,e,i){var n,a;this.activeMacros.has(t)||(this.activeMacros.set(t,{macro:e,el:i}),this.macroCounts[e]+=1,i.classList.add("pressed"),this.macroCounts[e]===1&&(this.triggerHaptic("tap"),(a=(n=this.callbacks).onMacroChange)==null||a.call(n,e,!0)))}releaseContact(t){var a,r;this.stickToken===t&&this.releaseStick();const e=this.activeSidesteps.get(t);e&&(this.activeSidesteps.delete(t),this.sidestepCounts[e.dir]=Math.max(0,this.sidestepCounts[e.dir]-1),this.sidestepCounts[e.dir]===0&&e.el.classList.remove("pressed"),this.emitDirectionState());const i=this.activeButtons.get(t);i&&(this.activeButtons.delete(t),this.buttonCounts[i.logical]=Math.max(0,this.buttonCounts[i.logical]-1),this.buttonCounts[i.logical]===0&&(i.el.classList.remove("pressed"),this.callbacks.onButtonChange(i.logical,!1)));const n=this.activeMacros.get(t);n&&(this.activeMacros.delete(t),this.macroCounts[n.macro]=Math.max(0,this.macroCounts[n.macro]-1),this.macroCounts[n.macro]===0&&(n.el.classList.remove("pressed"),(r=(a=this.callbacks).onMacroChange)==null||r.call(a,n.macro,!1)))}reconcileTouchList(t){var n;const e=new Set;for(let a=0;a<t.length;a++){const r=t[a];r&&e.add(`t:${r.identifier}`)}const i=[];(n=this.stickToken)!=null&&n.startsWith("t:")&&!e.has(this.stickToken)&&i.push(this.stickToken);for(const a of this.activeSidesteps.keys())a.startsWith("t:")&&!e.has(a)&&i.push(a);for(const a of this.activeButtons.keys())a.startsWith("t:")&&!e.has(a)&&i.push(a);for(const a of this.activeMacros.keys())a.startsWith("t:")&&!e.has(a)&&i.push(a);for(const a of i)this.releaseContact(a)}bindDirectionalSurface(t,e){if(!t)return;t.addEventListener("pointerdown",n=>{this.editMode||this.shouldSkipTouchPointer(n)||(n.preventDefault(),this.pressDirectional(`p:${n.pointerId}`,t,e,n.clientX,n.clientY,this.getEventTimestamp(n)))}),t.addEventListener("pointermove",n=>{if(this.editMode||this.shouldSkipTouchPointer(n))return;const a=`p:${n.pointerId}`;this.stickToken===a&&(n.preventDefault(),this.updateStickFromPoint(n.clientX,n.clientY,this.getEventTimestamp(n)))});const i=n=>{if(this.shouldSkipTouchPointer(n))return;const a=`p:${n.pointerId}`;this.stickToken===a&&this.releaseStick()};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}bindClusterDrag(t,e){if(!t)return;t.addEventListener("pointerdown",n=>{var a;if(this.editMode){n.preventDefault(),n.stopPropagation();try{(a=t.setPointerCapture)==null||a.call(t,n.pointerId)}catch{}this.dragState={cluster:e,pointerId:n.pointerId,startX:n.clientX,startY:n.clientY,baseOffsetX:e==="left"?this.config.leftOffsetX:this.config.rightOffsetX,baseOffsetY:e==="left"?this.config.leftOffsetY:this.config.rightOffsetY}}}),t.addEventListener("pointermove",n=>{!this.editMode||!this.dragState||this.dragState.pointerId!==n.pointerId||(n.preventDefault(),this.updateClusterDrag(n.clientX,n.clientY))});const i=n=>{this.dragState&&this.dragState.pointerId===n.pointerId&&this.endClusterDrag()};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i),t.addEventListener("lostpointercapture",i)}updateClusterDrag(t,e){if(!this.dragState)return;const i=Math.round(t-this.dragState.startX),n=Math.round(e-this.dragState.startY);this.dragState.cluster==="left"?this.applyConfig({leftOffsetX:this.dragState.baseOffsetX+i,leftOffsetY:this.dragState.baseOffsetY+n},!1):this.applyConfig({rightOffsetX:this.dragState.baseOffsetX+i,rightOffsetY:this.dragState.baseOffsetY+n},!1)}endClusterDrag(){var t,e;this.dragState&&(this.dragState=null,xo(this.config),(e=(t=this.callbacks).onConfigChange)==null||e.call(t,{...this.config}))}bindEvents(){this.bindDirectionalSurface(this.stickBaseEl,"analog"),this.bindDirectionalSurface(this.dpadBaseEl,"dpad"),this.bindClusterDrag(this.leftClusterEl,"left"),this.bindClusterDrag(this.rightClusterEl,"right"),this.element.addEventListener("touchstart",this.onTouchStart,{passive:!1}),this.element.addEventListener("touchmove",this.onTouchMove,{passive:!1}),this.element.addEventListener("touchend",this.onTouchEndOrCancel),this.element.addEventListener("touchcancel",this.onTouchEndOrCancel);for(const t of this.dirButtons){const e=t.dataset.dir;t.addEventListener("pointerdown",n=>{this.editMode||this.shouldSkipTouchPointer(n)||(n.preventDefault(),this.pressSidestep(`p:${n.pointerId}`,e,t))});const i=n=>{var r;if(this.shouldSkipTouchPointer(n))return;const a=`p:${n.pointerId}`;((r=this.activeSidesteps.get(a))==null?void 0:r.dir)===e&&this.releaseContact(a)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}for(const t of this.actionButtons){const e=t.dataset.btn,i=this.isFaceButtonEl(t);t.addEventListener("pointerdown",a=>{this.editMode||this.shouldSkipTouchPointer(a)||(a.preventDefault(),this.pressButton(`p:${a.pointerId}`,e,t,i))});const n=a=>{var o;if(this.shouldSkipTouchPointer(a))return;const r=`p:${a.pointerId}`;((o=this.activeButtons.get(r))==null?void 0:o.logical)===e&&this.releaseContact(r)};t.addEventListener("pointerup",n),t.addEventListener("pointercancel",n)}for(const t of this.macroButtons){const e=t.dataset.macro;t.addEventListener("pointerdown",n=>{this.editMode||this.shouldSkipTouchPointer(n)||(n.preventDefault(),this.pressMacro(`p:${n.pointerId}`,e,t))});const i=n=>{var r;if(this.shouldSkipTouchPointer(n))return;const a=`p:${n.pointerId}`;((r=this.activeMacros.get(a))==null?void 0:r.macro)===e&&this.releaseContact(a)};t.addEventListener("pointerup",i),t.addEventListener("pointercancel",i)}typeof window<"u"&&(window.addEventListener("blur",this.onWindowBlur),window.addEventListener("pointermove",this.onWindowPointerMove),window.addEventListener("pointerup",this.onWindowPointerEnd),window.addEventListener("pointercancel",this.onWindowPointerEnd),window.addEventListener("touchstart",this.onWindowFloatingTouchStart,{passive:!1}),window.addEventListener("touchmove",this.onTouchMove,{passive:!1}),window.addEventListener("touchend",this.onTouchEndOrCancel),window.addEventListener("touchcancel",this.onTouchEndOrCancel)),typeof document<"u"&&document.addEventListener("visibilitychange",this.onVisibilityChange)}updateStickFromPoint(t,e,i){var d,f;if(!this.stickOrigin)return;const{cx:n,cy:a,maxRadius:r,mode:o}=this.stickOrigin,l=(t-n)/r,c=(e-a)/r,h=o==="dpad"?Ux(l,c):Os(l,c,sr);if(this.stickKnobEl&&o==="analog"){const g=r/Math.max(.5,this.config.scale),v=h.rawDx*g,m=h.rawDy*g;this.stickKnobEl.style.transform=`translate3d(${v.toFixed(1)}px, ${m.toFixed(1)}px, 0)`}this.updateDirSurfaceVisual(this.stickBaseEl,h),this.updateDirSurfaceVisual(this.dpadBaseEl,h);const u=this.flickDetector.update(h.dx,i);this.stickEval=h,this.emitDirectionState(),u&&(this.triggerHaptic("tap"),(f=(d=this.callbacks).onDashFlick)==null||f.call(d,u))}updateDirSurfaceVisual(t,e){t&&(t.classList.toggle("dir-up",e.up),t.classList.toggle("dir-down",e.down),t.classList.toggle("dir-left",e.left),t.classList.toggle("dir-right",e.right))}resetFloatingStickVisual(){var t,e,i,n;this.stickBaseEl&&(this.stickBaseEl.classList.remove("floating-engaged"),(e=(t=this.stickBaseEl.style).setProperty)==null||e.call(t,"--float-x","0px"),(n=(i=this.stickBaseEl.style).setProperty)==null||n.call(i,"--float-y","0px"))}releaseStick(){var e,i;this.stickToken=null,this.stickOrigin=null,this.resetFloatingStickVisual(),(e=this.stickBaseEl)==null||e.classList.remove("active","dir-up","dir-down","dir-left","dir-right"),(i=this.dpadBaseEl)==null||i.classList.remove("active","dir-up","dir-down","dir-left","dir-right"),this.stickKnobEl&&(this.stickKnobEl.style.transform="translate3d(0px, 0px, 0px)");const t=typeof performance<"u"?performance.now():Date.now();this.flickDetector.update(0,t),this.stickEval=Os(0,0,sr),this.emitDirectionState()}emitDirectionState(){const t=this.sidestepCounts.sidestepLeft>0,e=this.sidestepCounts.sidestepRight>0,i={dx:this.stickEval.dx,dy:this.stickEval.dy,up:this.stickEval.up,down:this.stickEval.down,left:this.stickEval.left,right:this.stickEval.right,sidestepLeft:t,sidestepRight:e};(Math.abs(i.dx-this.dirState.dx)>1e-4||Math.abs(i.dy-this.dirState.dy)>1e-4||i.up!==this.dirState.up||i.down!==this.dirState.down||i.left!==this.dirState.left||i.right!==this.dirState.right||i.sidestepLeft!==this.dirState.sidestepLeft||i.sidestepRight!==this.dirState.sidestepRight)&&(this.dirState=i,this.callbacks.onDirectionChange({...i}))}syncConfigToDom(){const t=this.config;typeof this.element.style.setProperty=="function"&&(this.element.style.setProperty("--ps2-scale",String(t.scale)),this.element.style.setProperty("--ps2-opacity",String(t.opacity)),this.element.style.setProperty("--ps2-left-x",`${t.leftOffsetX}px`),this.element.style.setProperty("--ps2-left-y",`${t.leftOffsetY}px`),this.element.style.setProperty("--ps2-right-x",`${t.rightOffsetX}px`),this.element.style.setProperty("--ps2-right-y",`${t.rightOffsetY}px`)),this.stickBaseEl&&(this.stickBaseEl.hidden=t.leftMode!=="analog"),this.dpadBaseEl&&(this.dpadBaseEl.hidden=t.leftMode!=="dpad"),this.macroRowEl&&(this.macroRowEl.hidden=!t.showMacros),this.element.classList.toggle("ps2-dpad-mode",t.leftMode==="dpad"),this.element.classList.toggle("floating-stick-active",t.floatingStick&&t.leftMode==="analog")}applyConfig(t,e=!0){var n,a;const i=this.config.leftMode;return this.config=pr({...this.config,...t}),i!==this.config.leftMode&&this.releaseStick(),this.syncConfigToDom(),e&&(xo(this.config),(a=(n=this.callbacks).onConfigChange)==null||a.call(n,{...this.config})),{...this.config}}getConfig(){return{...this.config}}resetConfig(){var t,e;return this.releaseAll(),this.config={...xi},this.syncConfigToDom(),xo(this.config),(e=(t=this.callbacks).onConfigChange)==null||e.call(t,{...this.config}),{...this.config}}setEditMode(t){this.editMode!==t&&(this.editMode=t,this.dragState=null,this.releaseAll(),this.element.classList.toggle("edit-mode",t))}triggerHaptic(t){if(this.config.haptics)try{typeof navigator<"u"&&typeof navigator.vibrate=="function"&&navigator.vibrate(Ox[t])}catch{}}setBeastStatus(t,e){var i,n,a;(i=this.beastBtnEl)==null||i.classList.toggle("beast-ready",!e&&t>=50),(n=this.beastBtnEl)==null||n.classList.toggle("beast-active",e),(a=this.superBtnEl)==null||a.classList.toggle("super-ready",t>=100)}setBattleVisible(t){this.element.hidden=!t,this.element.classList.toggle("force-visible",this.forceVisible&&t),t||(this.setEditMode(!1),this.releaseAll())}setForceVisible(t){this.forceVisible=t,this.element.classList.toggle("force-visible",t&&!this.element.hidden&&!this.userHidden)}setUserHidden(t){this.userHidden!==t&&(this.userHidden=t,this.element.classList.toggle("user-hidden",t),t?this.releaseAll():this.element.classList.toggle("force-visible",this.forceVisible&&!this.element.hidden))}isUserHidden(){return this.userHidden}releaseAll(){var e,i;this.stickToken=null,this.stickOrigin=null,this.resetFloatingStickVisual(),(e=this.stickBaseEl)==null||e.classList.remove("active","dir-up","dir-down","dir-left","dir-right"),(i=this.dpadBaseEl)==null||i.classList.remove("active","dir-up","dir-down","dir-left","dir-right"),this.stickKnobEl&&(this.stickKnobEl.style.transform="translate3d(0px, 0px, 0px)"),this.stickEval=Os(0,0,sr),this.flickDetector.reset(),this.activeSidesteps.clear(),this.activeButtons.clear(),this.activeMacros.clear(),this.sidestepCounts.sidestepLeft=0,this.sidestepCounts.sidestepRight=0,this.element.querySelectorAll(".pressed").forEach(n=>n.classList.remove("pressed")),(Math.abs(this.dirState.dx)>1e-4||Math.abs(this.dirState.dy)>1e-4||this.dirState.up||this.dirState.down||this.dirState.left||this.dirState.right||this.dirState.sidestepLeft||this.dirState.sidestepRight)&&(this.dirState={dx:0,dy:0,up:!1,down:!1,left:!1,right:!1,sidestepLeft:!1,sidestepRight:!1},this.callbacks.onDirectionChange({...this.dirState})),Object.keys(this.buttonCounts).forEach(n=>{this.buttonCounts[n]>0&&(this.buttonCounts[n]=0,this.callbacks.onButtonChange(n,!1))}),Object.keys(this.macroCounts).forEach(n=>{var a,r;this.macroCounts[n]>0&&(this.macroCounts[n]=0,(r=(a=this.callbacks).onMacroChange)==null||r.call(a,n,!1))})}dispose(){this.setEditMode(!1),this.releaseAll(),typeof window<"u"&&(window.removeEventListener("blur",this.onWindowBlur),window.removeEventListener("pointermove",this.onWindowPointerMove),window.removeEventListener("pointerup",this.onWindowPointerEnd),window.removeEventListener("pointercancel",this.onWindowPointerEnd),window.removeEventListener("touchstart",this.onWindowFloatingTouchStart),window.removeEventListener("touchmove",this.onTouchMove),window.removeEventListener("touchend",this.onTouchEndOrCancel),window.removeEventListener("touchcancel",this.onTouchEndOrCancel)),typeof document<"u"&&document.removeEventListener("visibilitychange",this.onVisibilityChange)}}async function $a(s){const t=await fetch(s);if(!t.ok)throw new Error(`HTTP ${t.status} fetching ${s}`);return await t.json()}class zx{constructor(){_(this,"gameRootEl");_(this,"canvasHostEl");_(this,"uiHostEl");_(this,"inspectorRootEl");_(this,"arenaRenderer");_(this,"battleAudio",new Eb);_(this,"inputManager",new Xu({mode:"arcade"}));_(this,"titleScreen");_(this,"fighterSelect");_(this,"battleHud");_(this,"pauseOverlay");_(this,"touchControls");_(this,"padCustomizer");_(this,"mobileBanner");_(this,"inspectorView");_(this,"manifest",null);_(this,"fighters",[]);_(this,"stages",[]);_(this,"rawMoveCatalog");_(this,"screen","title");_(this,"returnScreenFromInspector","title");_(this,"currentMatchConfig",null);_(this,"matchEngine",null);_(this,"paused",!1);_(this,"loadingMatch",!1);_(this,"padCustomizerReturnToPause",!1);_(this,"touchKickHeld",!1);_(this,"effectiveTouchKickHeld",!1);_(this,"lastMatchEndHiddenPad",!1);_(this,"lastOpponentSide",1);_(this,"lastTouchDir",{dx:0,dy:0,up:!1,down:!1,left:!1,right:!1,sidestepLeft:!1,sidestepRight:!1});_(this,"activeMacros",new Set);_(this,"rafId",0);_(this,"lastTickTs",0);_(this,"disposed",!1);_(this,"onWindowKeyDown",t=>{this.battleAudio.unlock(),t.code==="Escape"&&this.screen==="battle"&&!this.loadingMatch&&(t.preventDefault(),this.togglePause())});this.gameRootEl=document.getElementById("game-root"),this.canvasHostEl=document.getElementById("arena-canvas-host"),this.uiHostEl=document.getElementById("ui-overlay-host"),this.inspectorRootEl=document.getElementById("inspector-root"),this.arenaRenderer=new Tb(this.canvasHostEl),this.titleScreen=new Dx({onSelectMode:t=>{this.battleAudio.unlock(),this.battleAudio.playSfx("menuClick",.75),this.battleAudio.playBgmByIndex(0),this.openFighterSelect(t)},onOpenInspector:()=>{this.battleAudio.unlock(),this.battleAudio.playSfx("menuClick",.75),this.openInspector("title")}}),this.fighterSelect=new Zb({onPreviewFighter:(t,e)=>{this.battleAudio.unlock(),this.battleAudio.playSfx("menuClick",.65),this.arenaRenderer.loadPreviewFighter(t,e)},onStartMatch:t=>{this.battleAudio.unlock(),this.battleAudio.playSfx("menuClick",.9),this.startMatch(t.mode,t.p1,t.p2,t.stage,t.difficulty)},onBack:()=>{this.battleAudio.unlock(),this.battleAudio.playSfx("menuClick",.65),this.showTitleScreen()}}),this.battleHud=new Kb({onTogglePause:()=>this.togglePause(),onToggleMute:()=>this.battleAudio.toggleMute(),onToggleHitboxes:t=>{this.arenaRenderer.setDebugHitboxes(t)},onToggleTouchControls:t=>{this.touchControls.setUserHidden(!t),this.touchControls.setForceVisible(t),this.battleHud.setTouchToggleState(t),this.battleHud.setTouchPromptMode(t),this.arenaRenderer.setTouchControlsActive(t)},onOpenPadCustomizer:()=>{this.openPadCustomizer(!1)},onRematch:()=>{this.battleAudio.playSfx("menuClick",.8),this.rematch()},onFighterSelect:()=>{var e;this.battleAudio.playSfx("menuClick",.75);const t=((e=this.currentMatchConfig)==null?void 0:e.mode)??"arcade";this.openFighterSelect(t)},onTitleScreen:()=>{this.battleAudio.playSfx("menuClick",.75),this.showTitleScreen()}}),this.pauseOverlay=new Jb({onResume:()=>this.setPaused(!1),onRestart:()=>{this.setPaused(!1),this.rematch()},onFighterSelect:()=>{var e;this.setPaused(!1);const t=((e=this.currentMatchConfig)==null?void 0:e.mode)??"arcade";this.openFighterSelect(t)},onTitleScreen:()=>{this.setPaused(!1),this.showTitleScreen()},onInspector:()=>{this.openInspector("battle")},onOpenPadCustomizer:()=>{this.openPadCustomizer(!0)},onSetRenderQuality:t=>{this.arenaRenderer.setRenderQuality(t)},getRenderQuality:()=>this.arenaRenderer.getRenderQuality(),getActiveRenderProfile:()=>this.arenaRenderer.getActiveRenderProfile()}),this.touchControls=new Hx({onDirectionChange:t=>{this.lastTouchDir=t,this.syncTouchAndMacros()},onButtonChange:(t,e)=>{if(e&&this.battleAudio.unlock(),t==="kick"){this.touchKickHeld=e,this.syncKickButtonState();return}this.inputManager.setTouchButton(0,t,e)},onDashFlick:t=>{this.inputManager.triggerTouchDash(0,t==="right"?1:-1)},onMacroChange:(t,e)=>{e?(this.battleAudio.unlock(),this.activeMacros.add(t),this.inputManager.triggerTouchMacro(0,t)):this.activeMacros.delete(t),this.syncTouchAndMacros()}}),this.padCustomizer=new Qb({getConfig:()=>this.touchControls.getConfig(),onUpdateConfig:t=>this.touchControls.applyConfig(t,!0),onResetConfig:()=>this.touchControls.resetConfig(),onToggleDragMode:t=>this.touchControls.setEditMode(t),onClose:()=>{this.padCustomizerReturnToPause&&this.screen==="battle"?this.pauseOverlay.show():this.setPaused(!1)}}),this.mobileBanner=new jb,this.inspectorView=new Lx(this.inspectorRootEl,()=>{this.closeInspector()}),this.uiHostEl.append(this.titleScreen.element,this.fighterSelect.element,this.battleHud.element,this.touchControls.element,this.mobileBanner.element,this.pauseOverlay.element,this.padCustomizer.element),window.addEventListener("keydown",this.onWindowKeyDown)}async start(){var r;this.manifest=await $a("./assets/manifest.json");const t=this.manifest.deployMode==="mobile-lite";this.titleScreen.setInspectorEnabled(!t),this.pauseOverlay.setInspectorEnabled(!t);const e=this.manifest.battleAudioMp3??this.manifest.battleAudio;e&&(this.battleAudio.init(e,this.manifest.battleAudio),this.battleAudio.preloadCommon());const[i,n,a]=await Promise.all([$a(this.manifest.stagesPlayablePath??"./assets/stages_playable.json").catch(()=>null),$a(this.manifest.bonesPath??"./assets/bones.json").catch(()=>null),$a(this.manifest.moveCatalogPath??"./assets/move_catalog.json").catch(()=>{})]);this.rawMoveCatalog=a,this.fighters=this.manifest.fighters.filter(o=>!!(o.humanGlb&&o.beastGlb)).map(o=>{var c;const l=(c=n==null?void 0:n.fighters)==null?void 0:c[o.id];return{id:o.id,name:o.name,beastName:o.beastName??"Beast",humanModelUrl:o.humanGlb,beastModelUrl:o.beastGlb,movesetUrl:o.movesetJson,humanScale:(l==null?void 0:l.scaleNormal)??1,beastScale:(l==null?void 0:l.scaleBeast)??1.15,portraitLabel:o.id.toUpperCase()}}),(r=i==null?void 0:i.stages)!=null&&r.length?this.stages=i.stages.map(o=>({id:o.id,name:o.name,glbUrl:o.glb,arenaRadius:o.arenaRadius,floorY:o.floorY,p1Spawn:[-2.1,o.floorY,0],p2Spawn:[2.1,o.floorY,0],skyTopColor:o.skyTop,skyBottomColor:o.skyBottom,fogColor:o.fogColor})):this.stages=this.manifest.stages.map(o=>({id:o.id,name:o.name,glbUrl:o.glb,arenaRadius:7,floorY:0,p1Spawn:[-2.1,0,0],p2Spawn:[2.1,0,0]})),this.fighterSelect.setCatalog(this.fighters,this.stages),await this.showTitleScreen(),this.startLoop()}async showTitleScreen(){this.screen="title",this.paused=!1,this.matchEngine=null,this.arenaRenderer.setRenderPaused(!1),this.inputManager.detach(),this.pauseOverlay.hide(),this.padCustomizer.hide(),this.battleHud.hide(),this.touchControls.setBattleVisible(!1),this.fighterSelect.hide(),this.titleScreen.show();const t=this.stages[0];t?await this.arenaRenderer.loadTitleBackdrop(t):this.arenaRenderer.setScreen("title")}openFighterSelect(t){this.screen="select",this.paused=!1,this.matchEngine=null,this.arenaRenderer.setRenderPaused(!1),this.inputManager.detach(),this.titleScreen.hide(),this.battleHud.hide(),this.pauseOverlay.hide(),this.padCustomizer.hide(),this.touchControls.setBattleVisible(!1),this.arenaRenderer.setScreen("select"),this.fighterSelect.show(t)}async startMatch(t,e,i,n,a){if(!this.loadingMatch){this.loadingMatch=!0;try{this.screen="battle",this.paused=!1,this.titleScreen.hide(),this.fighterSelect.hide(),this.pauseOverlay.hide(),this.padCustomizer.hide(),this.activeMacros.clear(),this.touchKickHeld=!1,this.effectiveTouchKickHeld=!1,this.lastMatchEndHiddenPad=!1,this.lastOpponentSide=1,this.arenaRenderer.setRenderPaused(!1);const r={mode:t,difficulty:a,fighters:[e,i],stage:n,roundsToWin:2,roundTimeSec:99,seed:(Date.now()^4346420)>>>0,rawMoveCatalog:this.rawMoveCatalog};this.currentMatchConfig=r,this.inputManager.setMode(t),this.inputManager.resetBuffers(),this.inputManager.attach(),this.matchEngine=new Yb(r,this.inputManager);const o=new fl(void 0,this.rawMoveCatalog,e.id);this.pauseOverlay.setMoveList(`${e.name} (${e.beastName})`,o.all());const l=t==="training",c=this.arenaRenderer.getActiveRenderProfile()==="mobile";this.battleHud.resetForMatch(l),this.battleHud.setMutedState(this.battleAudio.isMuted()),this.battleHud.setTouchToggleState(c),this.battleHud.setTouchPromptMode(c),this.battleHud.show(),this.battleHud.triggerCallout("LOADING ARENA...",6,"default"),this.touchControls.setUserHidden(!1),this.touchControls.setBeastStatus(0,!1),this.touchControls.setBattleVisible(!0),this.battleAudio.playBgmForStage(n.id),this.battleAudio.preloadFighterVoices([e.id,i.id]),await this.arenaRenderer.loadMatch([e,i],n),this.arenaRenderer.setDebugHitboxes(l);const h=this.matchEngine.getSnapshot();this.arenaRenderer.syncSnapshot(h,0);const[u,d]=this.arenaRenderer.getCameraRightXZ();this.matchEngine.setCameraRightXZ(u,d),this.lastOpponentSide=this.matchEngine.getP1ScreenRightSign(),this.battleHud.update(h,0),this.battleHud.triggerCallout("ROUND 1 - FIGHT!",1.15,"gold")}finally{this.loadingMatch=!1}}}rematch(){if(!this.matchEngine||!this.currentMatchConfig)return;this.setPaused(!1),this.lastMatchEndHiddenPad=!1,this.touchControls.setBattleVisible(!0),this.inputManager.resetBuffers(),this.matchEngine.rematch();const t=this.currentMatchConfig.mode==="training";this.battleHud.resetForMatch(t),this.arenaRenderer.setDebugHitboxes(t),this.touchControls.setBeastStatus(0,!1);const e=this.matchEngine.getSnapshot();this.arenaRenderer.syncSnapshot(e,0);const[i,n]=this.arenaRenderer.getCameraRightXZ();this.matchEngine.setCameraRightXZ(i,n),this.lastOpponentSide=this.matchEngine.getP1ScreenRightSign(),this.battleHud.update(e,0),this.battleHud.triggerCallout("ROUND 1",1.15,"gold")}togglePause(){if(this.padCustomizer.isOpen()){this.padCustomizer.hide(),this.setPaused(!1);return}this.setPaused(!this.paused)}openPadCustomizer(t){this.screen==="battle"&&(this.padCustomizerReturnToPause=t,this.paused=!0,this.inputManager.resetBuffers(),this.activeMacros.clear(),this.touchKickHeld=!1,this.effectiveTouchKickHeld=!1,this.touchControls.releaseAll(),this.touchControls.setUserHidden(!1),this.touchControls.setForceVisible(!0),this.touchControls.setBattleVisible(!0),this.battleHud.setTouchToggleState(!0),this.battleHud.setTouchPromptMode(!0),this.arenaRenderer.setTouchControlsActive(!0),this.arenaRenderer.setRenderPaused(!0),this.pauseOverlay.hide(),this.padCustomizer.show())}syncKickButtonState(){const t=this.touchKickHeld||this.activeMacros.size>0;t!==this.effectiveTouchKickHeld&&(this.effectiveTouchKickHeld=t,this.inputManager.setTouchButton(0,"kick",t))}syncTouchAndMacros(){const t=this.lastTouchDir;let e=t.right?Math.max(.45,t.dx):t.left?Math.min(-.45,t.dx):0,i=t.up,n=t.down;this.activeMacros.has("sweep")&&(n=!0,i=!1),this.activeMacros.has("launcher")&&(e=this.lastOpponentSide,n=!1,i=!1),this.inputManager.setTouchDirection(0,e,{up:i,down:n,sidestepLeft:t.sidestepLeft,sidestepRight:t.sidestepRight}),this.syncKickButtonState()}setPaused(t){this.screen==="battle"&&(this.paused=t,this.arenaRenderer.setRenderPaused(t),t?(this.inputManager.resetBuffers(),this.activeMacros.clear(),this.touchKickHeld=!1,this.effectiveTouchKickHeld=!1,this.touchControls.releaseAll(),this.pauseOverlay.show()):(this.padCustomizer.hide(),this.pauseOverlay.hide()))}async openInspector(t){var e;((e=this.manifest)==null?void 0:e.deployMode)!=="mobile-lite"&&(this.returnScreenFromInspector=t,t==="battle"&&this.setPaused(!0),this.screen="inspector",this.inputManager.detach(),this.touchControls.releaseAll(),this.battleAudio.stopBgm(),this.arenaRenderer.setScreen("inspector"),this.gameRootEl.hidden=!0,await this.inspectorView.mount(this.manifest??void 0))}closeInspector(){this.inspectorView.unmount(),this.gameRootEl.hidden=!1,this.returnScreenFromInspector==="battle"&&this.matchEngine?(this.screen="battle",this.arenaRenderer.setScreen("battle"),this.inputManager.attach(),this.setPaused(!0),this.currentMatchConfig&&this.battleAudio.playBgmForStage(this.currentMatchConfig.stage.id)):this.showTitleScreen()}startLoop(){this.lastTickTs=performance.now();const t=e=>{if(this.disposed)return;const i=Math.min(Math.max((e-this.lastTickTs)/1e3,0),.05);if(this.lastTickTs=e,this.screen==="battle"&&this.matchEngine&&!this.paused&&!this.loadingMatch){const[n,a]=this.arenaRenderer.getCameraRightXZ();this.matchEngine.setCameraRightXZ(n,a);const r=this.matchEngine.step(i),o=this.matchEngine.getSnapshot();if(this.arenaRenderer.syncSnapshot(o,i),this.lastOpponentSide=this.matchEngine.getP1ScreenRightSign(),r.length>0){this.arenaRenderer.triggerEvents(r),this.battleAudio.playCombatEvents(r,o.fighters),this.battleHud.processEvents(r,o);for(const h of r)h.type==="hit"?this.touchControls.triggerHaptic(h.isCounterHit?"heavy":"hit"):h.type==="guard_break"||h.type==="wall_splat"?this.touchControls.triggerHaptic("heavy"):h.type==="beast_transform"&&h.toBeast?this.touchControls.triggerHaptic("beast"):h.type==="beast_drive"?this.touchControls.triggerHaptic("beast"):h.type==="round_ko"&&this.touchControls.triggerHaptic("ko")}this.battleHud.update(o,i),o.phase==="match_end"&&!this.lastMatchEndHiddenPad&&(this.lastMatchEndHiddenPad=!0,this.touchControls.setBattleVisible(!1));const l=o.fighters[0],c=Math.max(0,Math.min(100,l.beastGauge/Math.max(1,l.maxBeastGauge)*100));this.touchControls.setBeastStatus(c,l.isBeast)}this.rafId=requestAnimationFrame(t)};this.rafId=requestAnimationFrame(t)}dispose(){this.disposed||(this.disposed=!0,cancelAnimationFrame(this.rafId),window.removeEventListener("keydown",this.onWindowKeyDown),this.inputManager.detach(),this.touchControls.dispose(),this.mobileBanner.dispose(),this.battleAudio.dispose(),this.inspectorView.unmount(),this.arenaRenderer.dispose())}}const Gx=new zx;Gx.start();typeof window<"u"&&"serviceWorker"in navigator&&(window.location.protocol==="https:"||window.location.hostname==="localhost"||window.location.hostname==="127.0.0.1")&&window.addEventListener("load",()=>{navigator.serviceWorker.register("./sw.js").catch(()=>{})});
//# sourceMappingURL=index-Da91ejz9.js.map
