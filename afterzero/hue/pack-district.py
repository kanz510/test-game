"""Repack the 33 GLBs (plus 6 specials) with NumPy, SciPy and Pillow.
Run python pack-district.py /path/to/afterzero/asset-inbox (asset-inbox branch).
Append --specials to repack just the six special infected from asset-inbox.
Append --pbr to generate only the 29 normal and roughness WebP atlases under assets/.
The input manifest and original GLBs stay outside the game deployment.
"""
from pathlib import Path
import io
import json
import struct
import sys
import numpy as np
from PIL import Image


def _quat_to_mat(q):
    x, y, z, w = q
    return np.array([
        [1.0 - 2.0 * (y * y + z * z), 2.0 * (x * y - z * w), 2.0 * (x * z + y * w)],
        [2.0 * (x * y + z * w), 1.0 - 2.0 * (x * x + z * z), 2.0 * (y * z - x * w)],
        [2.0 * (x * z - y * w), 2.0 * (y * z + x * w), 1.0 - 2.0 * (x * x + y * y)],
    ], dtype=float)


class GLB:
    def __init__(self, i):
        b = inputs[i].read_bytes()
        n = struct.unpack_from('<I', b, 12)[0]
        self.j = j = json.loads(b[20:20 + n])
        self.buf = b[28 + n:]
        self.nodes = j['nodes']
        self.world = {}

        def walk(k, parent):
            node = self.nodes[k]
            m = np.eye(4)
            m[:3, :3] = _quat_to_mat(node.get('rotation', [0, 0, 0, 1])) @ np.diag(
                node.get('scale', [1] * 3)
            )
            m[:3, 3] = node.get('translation', [0] * 3)
            if 'matrix' in node:
                m = np.array(node['matrix']).reshape(4, 4).T
            self.world[k] = parent @ m
            for c in node.get('children', []):
                walk(c, self.world[k])

        for k in j['scenes'][0]['nodes']:
            walk(k, np.eye(4))

    def acc(self, i):
        a = self.j['accessors'][i]
        v = self.j['bufferViews'][a['bufferView']]
        dt = {5126: '<f4', 5125: '<u4', 5123: '<u2', 5121: 'u1'}[a['componentType']]
        n = dict(SCALAR=1, VEC3=3, VEC2=2, VEC4=4, MAT4=16)[a['type']]
        return np.ndarray(
            (a['count'], n),
            dt,
            self.buf,
            v.get('byteOffset', 0) + a.get('byteOffset', 0),
            strides=(v.get('byteStride', np.dtype(dt).itemsize * n), np.dtype(dt).itemsize),
        )

    def image(self, tex_info):
        image = self.j['images'][self.j['textures'][tex_info['index']]['source']]
        v = self.j['bufferViews'][image['bufferView']]
        o = v.get('byteOffset', 0)
        return Image.open(io.BytesIO(self.buf[o:o + v['byteLength']]))

    def meshes(self):
        for k, node in enumerate(self.nodes):
            if 'mesh' not in node:
                continue
            for p in self.j['meshes'][node['mesh']]['primitives']:
                a = {key: self.acc(v) for key, v in p['attributes'].items()}
                m = self.world[k]
                pos = a['POSITION'] @ m[:3, :3].T + m[:3, 3]
                norm = a['NORMAL'] @ np.linalg.inv(m[:3, :3])
                norm /= np.maximum(1.0e-6, np.linalg.norm(norm, axis=1, keepdims=True))
                yield pos, norm, a, self.acc(p['indices']).ravel(), p['material']


out = Path(__file__).resolve().parent
assets_out = out / 'assets'
root = Path(sys.argv[1])
manifest = json.loads((root / 'manifest.json').read_text(encoding='utf-8-sig'))
inputs = {a['order']: root / a['category'] / a['id'] / 'model.glb' for a in manifest['assets'] if a['order']}
common = 'Idle Walk Run Attack_01 Attack_02 Hit_Front Hit_Left Hit_Right Stagger Death_01 Death_02'.split()


def motion(g, names):
    from scipy.spatial.transform import Rotation
    skin = g.j['skins'][0]
    joints = skin['joints']
    inverse = g.acc(skin['inverseBindMatrices']).reshape(-1, 4, 4).transpose(0, 2, 1)
    assert len(joints) == 23
    parents = {c: k for k, n in enumerate(g.nodes) for c in n.get('children', [])}
    clips = []
    for name in names:
        clip = next(c for c in g.j['animations'] if c['name'] == name)
        tracks = {}
        for c in clip['channels']:
            t = c['target']
            sam = clip['samplers'][c['sampler']]
            ts = g.acc(sam['input']).ravel()
            values = g.acc(sam['output'])
            tracks[t['node'], t['path']] = np.stack(
                [np.interp(np.linspace(0, ts[-1], 16), ts, v) for v in values.T], 1
            )
        world = {}
        for k in g.world:
            if k not in joints:
                world[k] = g.world[k]
                continue
            m = np.tile(np.eye(4), (16, 1, 1))
            m[:, :3, :3] = Rotation.from_quat(tracks[k, 'rotation']).as_matrix() * tracks[k, 'scale'][:, None, :]
            m[:, :3, 3] = tracks[k, 'translation']
            world[k] = world[parents[k]] @ m
        mat = np.stack([world[k] for k in joints], axis=1) @ inverse
        clips.append(mat[:, :, :3, :])
    a = np.array(clips)
    assert np.isfinite(a).all() and abs(a).max() < 7.99
    return a


def normalize_tile(img, size, scale=1.0):
    resized = img.convert('RGB').resize((size, size), Image.Resampling.LANCZOS)
    vec = np.asarray(resized, dtype=np.float32) * (2.0 / 255.0) - 1.0
    if scale != 1.0:
        vec[:, :, :2] *= float(scale)
    mag = np.linalg.norm(vec, axis=2, keepdims=True)
    vec = np.where(mag > 1e-4, vec / np.maximum(mag, 1e-4), np.array([0.0, 0.0, 1.0], dtype=np.float32))
    rgb = np.clip(np.rint((vec * 0.5 + 0.5) * 255.0), 0, 255).astype(np.uint8)
    return Image.fromarray(rgb, 'RGB')


def roughness_tile(g, mat, size):
    p = mat['pbrMetallicRoughness']
    rf = float(p.get('roughnessFactor', 1.0))
    mr = p.get('metallicRoughnessTexture')
    if mr:
        img = g.image(mr).convert('RGB').resize((size, size), Image.Resampling.LANCZOS)
        ch_g = np.asarray(img, dtype=np.float32)[:, :, 1] * rf
        u8 = np.clip(np.rint(ch_g), 0, 255).astype(np.uint8)
        return Image.fromarray(np.stack([u8, u8, u8], axis=-1), 'RGB')
    val = int(np.clip(round(rf * 255.0), 0, 255))
    return Image.new('RGB', (size, size), (val, val, val))


def pack_pbr_atlases(ids, cols, rows, size, prefix):
    assets_out.mkdir(parents=True, exist_ok=True)
    w, h = cols * size, rows * size
    nrm_atlas = Image.new('RGB', (w, h), (128, 128, 255))
    rgh_atlas = Image.new('RGB', (w, h), (158, 158, 158))
    cur = 0
    for i in ids:
        g = GLB(i)
        for m in g.j['materials']:
            assert cur < cols * rows, f'{prefix} tile overflow at {cur}'
            x = (cur % cols) * size
            y = (cur // cols) * size
            nt = m.get('normalTexture')
            if nt:
                nrm_atlas.paste(normalize_tile(g.image(nt), size, nt.get('scale', 1.0)), (x, y))
            else:
                nrm_atlas.paste(Image.new('RGB', (size, size), (128, 128, 255)), (x, y))
            rgh_atlas.paste(roughness_tile(g, m, size), (x, y))
            cur += 1
    nrm_atlas.save(assets_out / f'{prefix}-nrm.webp', quality=94, method=6)
    rgh_atlas.save(assets_out / f'{prefix}-rgh.webp', quality=88, method=6)


def pack(ids, filename):
    global tile
    data = bytearray()
    for i in ids:
        g = GLB(i)
        mats = []
        animated = i < 5 or i >= 34
        for m in g.j['materials']:
            p = m['pbrMetallicRoughness']
            t = p.get('baseColorTexture')
            factor = p.get('baseColorFactor', [1] * 4)
            if t:
                img = g.image(t).convert('RGBA').resize((size, size), Image.Resampling.LANCZOS)
            else:
                img = Image.new('RGBA', (size, size), tuple(int(x ** 0.4545 * 255) for x in factor[:3]) + (255,))
            x = tile % cols * size
            y = tile // cols * size
            atlas.paste(img, (x, y))
            mats.append([x, y])
            if nrm_atlas is not None:
                nt = m.get('normalTexture')
                if nt:
                    nrm_atlas.paste(normalize_tile(g.image(nt), size, nt.get('scale', 1.0)), (x, y))
                else:
                    nrm_atlas.paste(Image.new('RGB', (size, size), (128, 128, 255)), (x, y))
            if rgh_atlas is not None:
                rgh_atlas.paste(roughness_tile(g, m, size), (x, y))
            tile += 1
        rows = []
        indices = []
        start = 0
        for pos, n, a, ix, material in g.meshes():
            uv = (np.clip(a.get('TEXCOORD_0', np.zeros((len(pos), 2))), 0, 1) * (size - 3) + 1.5 + mats[material]) / atlas.size
            rows.append(np.column_stack([pos, n, uv] + ([a['JOINTS_0'], a['WEIGHTS_0']] if animated else [])))
            indices.append(ix.astype(int) + start)
            start += len(pos)
        a = np.vstack(rows)
        ix = np.concatenate(indices)
        p = a[:, :3]
        if not animated:
            p[:, [0, 2]] -= (p.min(0) + p.max(0))[[0, 2]] / 2
            p[:, 1] -= p[:, 1].min()
        assert abs(p).max() < 15.99 and len(p) < 65536 and ix.max() < len(p)
        data.extend(struct.pack('<III', i, len(p), len(ix)))
        for arr in (
            np.round(p * 2048).astype('<i2'),
            np.round(a[:, 6:8] * 65535).astype('<u2'),
            np.round(a[:, 3:6] * 127).astype('i1'),
        ):
            data.extend(arr.tobytes())
        if len(data) % 2:
            data.append(0)
        if animated:
            data.extend(a[:, 8:12].astype('u1').tobytes())
            weights = np.rint(a[:, 12:] * 255)
            if i >= 34:
                weights[np.arange(len(a)), weights.argmax(axis=1)] += 255 - weights.sum(1)
                a[:, 12:] = weights / 255
                clips = bake(i, g, motion(g, common + extra[i]), a)
            else:
                clips = motion(g, common)
            data.extend(weights.astype('u1').tobytes())
            data.extend(np.rint(clips * 4096).astype('<i2').tobytes())
        data.extend(ix.astype('<u2').tobytes())
        while len(data) % 4:
            data.append(0)
    (out / (filename + '.bin')).write_bytes(data)


if '--pbr' in sys.argv:
    pack_pbr_atlases(range(1, 5), 4, 2, 512, 'infected29')
    pack_pbr_atlases(range(5, 34), 8, 6, 256, 'district29')
    pack_pbr_atlases([34, 35, 36, 37, 38, 39], 4, 3, 512, 'special29')
    sys.exit(0)

if '--specials' in sys.argv:
    from special_poses import bake, extra
    assets_out.mkdir(parents=True, exist_ok=True)
    atlas = Image.new('RGBA', (2048, 1536))
    nrm_atlas = Image.new('RGB', (2048, 1536), (128, 128, 255))
    rgh_atlas = Image.new('RGB', (2048, 1536), (158, 158, 158))
    tile = 0
    size = 512
    cols = 4
    for i in extra:
        pack([i], 'infected26-' + str(i))
    assert tile == 12
    atlas.convert('RGB').save(out / 'infected26.webp', quality=87, method=6)
    nrm_atlas.save(assets_out / 'special29-nrm.webp', quality=94, method=6)
    rgh_atlas.save(assets_out / 'special29-rgh.webp', quality=88, method=6)
    sys.exit(0)

assets_out.mkdir(parents=True, exist_ok=True)
atlas = Image.new('RGBA', (2048, 1024))
nrm_atlas = Image.new('RGB', (2048, 1024), (128, 128, 255))
rgh_atlas = Image.new('RGB', (2048, 1024), (158, 158, 158))
tile = 0
size = 512
cols = 4
for i in range(1, 5):
    pack([i], 'infected18-' + str(i))
atlas.convert('RGB').save(out / 'infected18.jpg', quality=90, optimize=True)
nrm_atlas.save(assets_out / 'infected29-nrm.webp', quality=94, method=6)
rgh_atlas.save(assets_out / 'infected29-rgh.webp', quality=88, method=6)

atlas = Image.new('RGBA', (2048, 1536))
nrm_atlas = Image.new('RGB', (2048, 1536), (128, 128, 255))
rgh_atlas = Image.new('RGB', (2048, 1536), (158, 158, 158))
tile = 0
size = 256
cols = 8
for a, b, name in [(5, 10, 'traffic18'), (10, 14, 'garden18'), (14, 24, 'salon18'), (24, 34, 'objects18')]:
    pack(range(a, b), name)
atlas.save(out / 'district18.webp', quality=90)
nrm_atlas.save(assets_out / 'district29-nrm.webp', quality=94, method=6)
rgh_atlas.save(assets_out / 'district29-rgh.webp', quality=88, method=6)

# Update floorOffset in district.js after changing fall animations.
offsets = []
for i in range(1, 5):
    b = (out / ('infected18-%d.bin' % i)).read_bytes()
    _, n, k = struct.unpack_from('<III', b)
    p = np.column_stack([np.frombuffer(b, '<i2', n * 3, 12).reshape(-1, 3) / 2048, np.ones(n)])
    start = 12 + n * 13 + n % 2
    j = np.frombuffer(b, 'u1', n * 4, start).reshape(-1, 4)
    w = np.frombuffer(b, 'u1', n * 4, start + n * 4).reshape(-1, 4) / 255
    mats = np.frombuffer(b, '<i2', 11 * 16 * 23 * 12, start + n * 8).reshape(-1, 23, 3, 4) / 4096
    y = np.array([np.einsum('nki,ni,nk->n', m[j, 1], p, w).min() for m in mats])
    print(i, y.reshape(11, 16).min(1).round(2), y[-32:].round(2))
    offsets.append(np.rint(y * 1000).astype(int).tolist())
print('floorOffset =', json.dumps([v[-32:] for v in offsets]))
