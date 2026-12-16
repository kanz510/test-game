import numpy as np,struct,json
from scipy.spatial.transform import Rotation as R
import sys
from pathlib import Path
# Usage: python pack-fps-arms.py path/to/afterzero_fps_arms.glb
b=Path(sys.argv[1]).read_bytes(); l=struct.unpack_from('<I',b,12)[0];j=json.loads(b[20:20+l]); buf=b[28+l:]
def accessor(i):
 a=j['accessors'][i];v=j['bufferViews'][a['bufferView']]; dtype={5126:'<f4',5123:'<u2',5121:'u1',5125:'<u4',5122:'<i2'}[a['componentType']]; n={'SCALAR':1,'VEC2':2,'VEC3':3,'VEC4':4,'MAT4':16}[a['type']]; stride=v.get('byteStride',n*np.dtype(dtype).itemsize)
 return np.ndarray((a['count'],n),dtype,buffer=buf,offset=v.get('byteOffset',0)+a.get('byteOffset',0),strides=(stride,np.dtype(dtype).itemsize)).copy()
def local(n):
 node=j['nodes'][n]; m=np.eye(4); m[:3,:3]=R.from_quat(node.get('rotation',[0,0,0,1])).as_matrix()@np.diag(node.get('scale',[1,1,1]));m[:3,3]=node.get('translation',[0,0,0]);return m
world={}
def walk(n,m):
 world[n]=m@local(n)
 for k in j['nodes'][n].get('children',[]):walk(k,world[n])
for n in j['scenes'][0]['nodes']:walk(n,np.eye(4))

from PIL import Image
import io, pathlib
out=Path(__file__).resolve().parent
joints=j['skins'][0]['joints']
inv=accessor(j['skins'][0]['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1)
name={n['name']:i for i,n in enumerate(j['nodes'])}
parents={k:i for i,n in enumerate(j['nodes']) for k in n.get('children',[])}
def basis(x,y):
 y=np.array(y,dtype=float); y/=np.linalg.norm(y)
 x=np.array(x,dtype=float); x-=y*np.dot(x,y);x/=np.linalg.norm(x)
 return np.column_stack([x,y,np.cross(x,y)])
def mat(axes,point,scale=.87):
 m=np.eye(4);m[:3,:3]=axes*scale;m[:3,3]=point;return m
pose={36:world[36]}
for side,s in [('L',-1),('R',1)]:
 w=np.array([-.15,-.105,-.144] if s<0 else [.116,-.165,.191])
 el=np.array([-.235,-.25,.075] if s<0 else [.25,-.36,.385])
 sh=np.array([-.31,-.36,.28] if s<0 else [.30,-.48,.56])
 upper,fore,hand=[name[f'{n}_{side}'] for n in ['UpperArm','Forearm','Hand']]
 # Align each segment, preserving the roll relative to the palm.
 for idx,a,t in [(upper,sh,el),(fore,el,w)]:
  axes=basis([.91,.13,.4] if s<0 else [-0.1,-s,.05],t-a); length=np.linalg.norm(t-a); original=np.linalg.norm(world[fore if idx==upper else hand][:3,3]-world[idx][:3,3]);
  m=mat(axes,a,scale=.87*1.15);m[:3,1]=axes[:,1]*length/original;pose[idx]=m
 pose[hand]=mat(basis([.52,.52,.74],[.82,.23,-.61]) if s<0 else basis([0,-s,0],[-.78,-.07,-.62]),w,scale=.87*1.20)
 def descend(n):
  for k in j['nodes'][n].get('children',[]):
   m=local(k);key=j['nodes'][k]['name'];seg=int(key.split('_')[1]);a=(.65,.92,.6)[seg-1]
   if key.startswith("Thumb"): a=((.06,.21,.18) if s<0 else (.20,.35,.35))[seg-1]
   if s<0 and key.startswith(("Ring","Pinky")): a*=.87
   if key.startswith('Index') and side=='R': a*=.76
   m[:3,:3]=m[:3,:3]@R.from_rotvec([-a,0,0]).as_matrix()
   pose[k]=pose[n]@m;descend(k)
 descend(hand)
# image atlas. UV glTF uses top left, texture is configured flipY=false.
layout={0:(0,0,1024,1024),1:(1024,0,512,512),2:(1024,512,64,64),3:(1536,0,512,512)}
atlas=Image.new('RGB',(2048,1024),(55,53,46))
for i,m in enumerate(j['materials']):
 p=m['pbrMetallicRoughness'];x,y,w,h=layout[i]
 if 'baseColorTexture' in p:
  im=j['images'][j['textures'][p['baseColorTexture']['index']]['source']];v=j['bufferViews'][im['bufferView']]
  off=v.get('byteOffset',0);img=Image.open(io.BytesIO(buf[off:off+v['byteLength']])).convert('RGB').resize((w,h),Image.Resampling.LANCZOS)
 else:img=Image.new('RGB',(w,h),tuple(int(x**(1/2.2)*255) for x in p['baseColorFactor'][:3]))
 atlas.paste(img,(x,y))
atlas.save(out/'arms16.jpg',quality=88,optimize=True)
normatlas=Image.new('RGB',(2048,1024),(128,128,255))
for i,m in enumerate(j['materials']):
 if 'normalTexture' not in m:continue
 x,y,w,h=layout[i]
 im=j['images'][j['textures'][m['normalTexture']['index']]['source']];v=j['bufferViews'][im['bufferView']];off=v.get('byteOffset',0)
 img=Image.open(io.BytesIO(buf[off:off+v['byteLength']])).convert('RGB').resize((w,h),Image.Resampling.LANCZOS)
 normatlas.paste(img,(x,y))
normatlas.save(out/'armsnormal16.jpg',quality=87,optimize=True)
skin=np.array([pose[n]@inv[i] for i,n in enumerate(joints)])
parts=[[],[]]
for node in j['nodes']:
 if 'mesh' not in node:continue
 side=1 if node['name'].endswith('_R') else 0
 for prim in j['meshes'][node['mesh']]['primitives']:
  a=prim['attributes']; pos=accessor(a['POSITION']);norm=accessor(a['NORMAL']);uv=accessor(a['TEXCOORD_0']);ids=accessor(a['JOINTS_0']);weights=accessor(a['WEIGHTS_0']).astype(float);weights/=weights.sum(1,keepdims=True)
  p=np.einsum('nk,nkij,nj->ni',weights,skin[ids],np.column_stack([pos,np.ones(len(pos))]))[:,:3]
  normal=np.einsum('nk,nkij,nj->ni',weights,skin[ids][:,:,:3,:3],norm);normal/=np.linalg.norm(normal,axis=1,keepdims=True)
  x,y,w,h=layout[prim['material']]
  uv=(np.clip(uv,0,1)*[w-2,h-2]+[x+1,y+1])/[2048,1024]
  ix=accessor(prim['indices']).ravel()
  parts[side].append((p,normal,uv,ix))
with open(out/'arms17.bin','wb') as f:
 for group in parts:
  p,n,uv=(np.concatenate([a[i] for a in group]) for i in range(3));ix=np.concatenate([a[3]+sum(len(x[0]) for x in group[:k]) for k,a in enumerate(group)])
  print(len(p),len(ix)//3,p.min(0),p.max(0))
  f.write(struct.pack('<II',len(p),len(ix)))
  f.write(p.astype('<f4').tobytes());f.write(n.astype('<f4').tobytes());f.write(uv.astype('<f4').tobytes());f.write(ix.astype('<u2').tobytes())
