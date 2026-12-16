"""Repack the 33 GLBs with NumPy, SciPy and Pillow.
Run python pack-district.py /path/to/afterzero/asset-inbox (asset-inbox branch).
Append --specials to repack just the six special infected from asset-inbox.
The input manifest and original GLBs stay outside the game deployment.
"""
from pathlib import Path
import sys
import numpy as np,json,struct,io
from PIL import Image
from scipy.spatial.transform import Rotation
class GLB:
 def __init__(self,i):
  b=inputs[i].read_bytes();n=struct.unpack_from('<I',b,12)[0];self.j=j=json.loads(b[20:20+n]);self.buf=b[28+n:];self.nodes=j['nodes'];self.world={}
  def walk(k,parent):
   node=self.nodes[k];m=np.eye(4);m[:3,:3]=Rotation.from_quat(node.get('rotation',[0,0,0,1])).as_matrix()@np.diag(node.get('scale',[1]*3));m[:3,3]=node.get('translation',[0]*3)
   if 'matrix' in node:m=np.array(node['matrix']).reshape(4,4).T
   self.world[k]=parent@m
   for c in node.get('children',[]):walk(c,self.world[k])
  for k in j['scenes'][0]['nodes']:walk(k,np.eye(4))
 def acc(self,i):
  a=self.j['accessors'][i];v=self.j['bufferViews'][a['bufferView']];dt={5126:'<f4',5125:'<u4',5123:'<u2',5121:'u1'}[a['componentType']];n=dict(SCALAR=1,VEC3=3,VEC2=2,VEC4=4,MAT4=16)[a['type']]
  return np.ndarray((a['count'],n),dt,self.buf,v.get('byteOffset',0)+a.get('byteOffset',0),strides=(v.get('byteStride',np.dtype(dt).itemsize*n),np.dtype(dt).itemsize))
 def meshes(self):
  for k,node in enumerate(self.nodes):
   if 'mesh' not in node:continue
   for p in self.j['meshes'][node['mesh']]['primitives']:
    a={key:self.acc(v) for key,v in p['attributes'].items()}
    m=self.world[k];pos=a['POSITION']@m[:3,:3].T+m[:3,3];norm=a['NORMAL']@np.linalg.inv(m[:3,:3]);norm/=np.maximum(1.e-6,np.linalg.norm(norm,axis=1,keepdims=True))
    yield pos,norm,a,self.acc(p['indices']).ravel(),p['material']

out=Path(__file__).resolve().parent
root=Path(sys.argv[1])
manifest=json.loads((root/'manifest.json').read_text(encoding='utf-8-sig'))
inputs={a['order']:root/a['category']/a['id']/'model.glb' for a in manifest['assets'] if a['order']}
common='Idle Walk Run Attack_01 Attack_02 Hit_Front Hit_Left Hit_Right Stagger Death_01 Death_02'.split()
def motion(g,names):
 skin=g.j['skins'][0]; joints=skin['joints']; inverse=g.acc(skin['inverseBindMatrices']).reshape(-1,4,4).transpose(0,2,1)
 assert len(joints)==23
 parents={c:k for k,n in enumerate(g.nodes) for c in n.get('children',[])}
 clips=[]
 for name in names:
  clip=next(c for c in g.j['animations'] if c['name']==name)
  tracks={}
  for c in clip['channels']:
   t=c['target'];sam=clip['samplers'][c['sampler']];ts=g.acc(sam['input']).ravel();values=g.acc(sam['output'])
   tracks[t['node'],t['path']]=np.stack([np.interp(np.linspace(0,ts[-1],16),ts,v) for v in values.T],1)
  world={}
  for k in g.world:
   if k not in joints:world[k]=g.world[k];continue
   m=np.tile(np.eye(4),(16,1,1));m[:,:3,:3]=Rotation.from_quat(tracks[k,'rotation']).as_matrix()*tracks[k,'scale'][:,None,:];m[:,:3,3]=tracks[k,'translation'];world[k]=world[parents[k]]@m
  mat=np.stack([world[k] for k in joints],axis=1)@inverse
  clips.append(mat[:,:,:3,:])
 a=np.array(clips);assert np.isfinite(a).all() and abs(a).max()<7.99
 return a
def pack(ids,filename):
 global tile
 data=bytearray()
 for i in ids:
  g=GLB(i); mats=[]; animated=i<5 or i>=34
  for m in g.j['materials']:
   p=m['pbrMetallicRoughness'];t=p.get('baseColorTexture');factor=p.get('baseColorFactor',[1]*4)
   if t:
    image=g.j['images'][g.j['textures'][t['index']]['source']];v=g.j['bufferViews'][image['bufferView']];o=v.get('byteOffset',0);img=Image.open(io.BytesIO(g.buf[o:o+v['byteLength']])).convert('RGBA').resize((size,size),Image.Resampling.LANCZOS)
   else:img=Image.new('RGBA',(size,size),tuple(int(x**.4545*255) for x in factor[:3])+(255,))
   x=tile%cols*size;y=tile//cols*size;atlas.paste(img,(x,y));mats.append([x,y]);tile+=1
  rows=[];indices=[];start=0
  for pos,n,a,ix,material in g.meshes():
   uv=(np.clip(a.get('TEXCOORD_0',np.zeros((len(pos),2))),0,1)*(size-3)+1.5+mats[material])/atlas.size
   rows.append(np.column_stack([pos,n,uv]+([a['JOINTS_0'],a['WEIGHTS_0']] if animated else [])));indices.append(ix.astype(int)+start);start+=len(pos)
  a=np.vstack(rows);ix=np.concatenate(indices);p=a[:,:3]
  if not animated:
   p[:,[0,2]]-=(p.min(0)+p.max(0))[[0,2]]/2;p[:,1]-=p[:,1].min()
  assert abs(p).max()<15.99 and len(p)<65536 and ix.max()<len(p)
  data.extend(struct.pack('<III',i,len(p),len(ix)))
  for arr in (np.round(p*2048).astype('<i2'),np.round(a[:,6:8]*65535).astype('<u2'),np.round(a[:,3:6]*127).astype('i1')):
   data.extend(arr.tobytes())
  if len(data)%2:data.append(0)
  if animated:
   data.extend(a[:,8:12].astype('u1').tobytes())
   weights=np.rint(a[:,12:]*255)
   if i>=34:
    weights[np.arange(len(a)),weights.argmax(axis=1)]+=255-weights.sum(1)
    a[:,12:]=weights/255
    clips=bake(i,g,motion(g,common+extra[i]),a)
   else:clips=motion(g,common)
   data.extend(weights.astype('u1').tobytes())
   data.extend(np.rint(clips*4096).astype('<i2').tobytes())
  data.extend(ix.astype('<u2').tobytes())
  while len(data)%4:data.append(0)
 (out/(filename+'.bin')).write_bytes(data)
if '--specials' in sys.argv:
 from special_poses import bake,extra
 atlas=Image.new('RGBA',(2048,1536));tile=0;size=512;cols=4
 for i in extra:pack([i],'infected26-'+str(i))
 assert tile==12
 atlas.convert('RGB').save(out/'infected26.webp',quality=87,method=6)
 sys.exit(0)
atlas=Image.new('RGBA',(2048,1024));tile=0;size=512;cols=4
for i in range(1,5):pack([i],'infected18-'+str(i))
atlas.convert('RGB').save(out/'infected18.jpg',quality=90,optimize=True)
atlas=Image.new('RGBA',(2048,1536));tile=0;size=256;cols=8
for a,b,name in [(5,10,'traffic18'),(10,14,'garden18'),(14,24,'salon18'),(24,34,'objects18')]:pack(range(a,b),name)
atlas.save(out/'district18.webp',quality=90)

# Update floorOffset in district.js after changing fall animations.
import numpy as np,struct,json
offsets=[]
for i in range(1,5):
 b=(out/('infected18-%d.bin'%i)).read_bytes()
 _,n,k=struct.unpack_from('<III',b)
 p=np.column_stack([np.frombuffer(b,'<i2',n*3,12).reshape(-1,3)/2048,np.ones(n)])
 start=12+n*13+n%2
 j=np.frombuffer(b,'u1',n*4,start).reshape(-1,4);w=np.frombuffer(b,'u1',n*4,start+n*4).reshape(-1,4)/255
 mats=np.frombuffer(b,'<i2',11*16*23*12,start+n*8).reshape(-1,23,3,4)/4096
 y=np.array([np.einsum('nki,ni,nk->n',m[j,1],p,w).min() for m in mats])
 print(i,y.reshape(11,16).min(1).round(2),y[-32:].round(2))
 offsets.append(np.rint(y*1000).astype(int).tolist())
print('floorOffset =', json.dumps([v[-32:] for v in offsets]))
