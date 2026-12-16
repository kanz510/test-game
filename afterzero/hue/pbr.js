// Shared WebGL2 PBR helpers: Narkowicz ACES Filmic tone mapping, GGX microfacet specular,
// and derivative surface micro-bump without extra vertex attributes or texture lookups.
export const pbrGlsl = `
vec3 acesTone(vec3 x){
 return clamp((x*(2.51*x+.03))/(x*(2.43*x+.59)+.14),0.,1.);
}
vec3 filmicGrade(vec3 c,float exposure){
 vec3 lin=pow(max(c,0.),vec3(2.2));
 return pow(acesTone(lin*exposure),vec3(1./2.2));
}
float ggxSpec(vec3 N,vec3 V,vec3 L,float rough,float F0){
 vec3 H=normalize(V+L);
 float NdotL=max(dot(N,L),0.);
 float NdotV=max(dot(N,V),.001);
 float NdotH=max(dot(N,H),0.);
 float HdotV=max(dot(H,V),0.);
 float a=max(.04,rough*rough);
 float a2=a*a;
 float d=NdotH*NdotH*(a2-1.)+1.;
 float D=a2/(3.14159*d*d+1e-5);
 float k=(rough+1.); k=(k*k)*.125;
 float G=(NdotV/(NdotV*(1.-k)+k))*(NdotL/(NdotL*(1.-k)+k));
 float F=F0+(1.-F0)*pow(1.-HdotV,5.);
 return min(4.,(D*G*F)/(4.*NdotV*NdotL+.001)*NdotL);
}
vec3 bumpNormal(vec3 N,vec3 pos,float h,float strength){
 vec3 dpdx=dFdx(pos), dpdy=dFdy(pos);
 float dhdx=dFdx(h), dhdy=dFdy(h);
 vec3 r1=cross(dpdy,N), r2=cross(N,dpdx);
 float det=dot(dpdx,r1);
 if(abs(det)<1e-8)return N;
 vec3 surfGrad=sign(det)*(dhdx*r1+dhdy*r2);
 return normalize(abs(det)*N-strength*surfGrad);
}
`;
