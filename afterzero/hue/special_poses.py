"""Offline corrections for the six special infected. Runtime units are metres."""
import numpy as np
from scipy.spatial.transform import Rotation

# Keep this order in sync with special-motion.js. The 11 common clips come first.
extra = {
    34: ['Sprint', 'Leap'],
    35: ['Crouch', 'Pounce', 'Grab'],
    36: ['Spit_Windup', 'Spit', 'Recover'],
    37: ['Charge', 'Slam'],
    38: ['Scream_Windup', 'Scream', 'Recover'],
    39: ['Crawl', 'Crawl_Attack'],
}


def rotate(a, b):
    """Shortest rotation between two non-opposing bone directions."""
    axis = np.cross(a, b)
    size = np.linalg.norm(axis)
    return Rotation.from_rotvec(axis * np.arctan2(size, a @ b) / max(1e-9, size)).as_matrix()


def crawl(g, clips):
    # The exported crawl has both ankles above the skull. Preserve its spine
    # and lateral sway, then solve the limbs in model space at export time.
    joints = g.j['skins'][0]['joints']
    rest = np.array([g.world[j][:3, 3] for j in joints])
    assert [g.nodes[joints[j]]['name'] for j in [1, 6, 8, 15]] == ['Hips','Head','UpperArm_L','Thigh_L']
    distance = lambda a, b: np.linalg.norm(rest[a] - rest[b])
    pitch = lambda x: Rotation.from_euler('x', x).as_matrix()

    def frame(pose, t, attack=0, fall=0, side=1):
        turn = pitch(.05 - .37 * fall)
        old = np.einsum('ijk,ik->ij', pose[:, :, :3], rest) + pose[:, :, 3]
        hip = np.array([old[1,0], .361 + .009*np.cos(4*np.pi*t) - .239*fall, .465])
        hip[2] += old[1,2] - .71
        points = (old - old[1]) @ turn.T + hip
        rotations = turn @ pose[:, :, :3]
        rotations[6] = Rotation.from_euler('zyx',[side*fall*.7, 0, .46-.88*fall]).as_matrix() @ rotations[6]
        for s, arm, thigh in [(-1,8,15),(1,12,19)]:
            phase = 2*np.pi*t + (np.pi if s<0 else 0)
            swing = np.cos(phase)
            lift = max(0, np.sin(phase))
            hand = arm+2
            # Alternate the planted hand and opposite knee. The second hand
            # reaches out during the lunge. Elbows bend out and back.
            wrist = points[arm] + np.array([s*.101, 0, -.105+.171*swing])
            wrist[1] = .039+.079*lift
            if s>0:
                wrist = (1-attack)*wrist + attack*(points[arm]+[.043,-.097,-.448])
            wrist = (1-fall)*wrist + fall*(points[arm]+[s*.33,-.068,.276])
            v = wrist-points[arm]
            la, lb = distance(arm,arm+1), distance(arm+1,hand)
            length = min(la+lb-.002, np.linalg.norm(v))
            v /= np.linalg.norm(v)
            plane = np.array([s*.79, .1, .73])
            plane -= (plane @ v) * v
            plane /= np.linalg.norm(plane)
            along = (la**2-lb**2+length**2)/(2*length)
            points[arm+1] = points[arm]+along*v + np.sqrt(la**2-along**2)*plane
            points[hand] = points[arm]+length*v
            rotations[hand] = Rotation.from_euler('yxz', [s*1.57,1.34-.07*fall, -s*.09]).as_matrix()

            knee = thigh+1
            shin = thigh+2
            knee_height = .077 + .047 * max(0,-np.sin(phase)) * (1-fall)
            direction = np.array([s*.16,knee_height-points[thigh,1],.215*swing-.051])
            direction = (1-fall)*direction + fall*np.array([s*.09,-.05,.37])
            direction *= distance(thigh,knee)/np.linalg.norm(direction)
            points[knee] = points[thigh]+direction
            lower = np.array([-s*.086, .13-points[knee,1], .38])
            points[shin] = points[knee]+lower * (distance(knee,shin)/np.linalg.norm(lower))
            rotations[shin] = rotations[shin+1] = pitch(-2.29)
            points[shin+1] = points[shin] + rotations[shin] @ (rest[shin+1]-rest[shin])
            for k in (arm,arm+1,thigh,knee):
                rotations[k] = rotate(rest[k+1]-rest[k],points[k+1]-points[k])
        pose[:,:,:3] = rotations
        pose[:,:,3] = points - np.einsum('ijk,ik->ij',rotations,rest)

    for i,t in enumerate(np.linspace(0,1,len(clips[11]))):
        frame(clips[11,i],t)
        frame(clips[12,i],.25,attack=np.sin(np.pi*t)**3)
        for clip,s in [(9,-1),(10,1)]:
            clips[clip,i] = clips[11,0]
            frame(clips[clip,i],0,fall=np.sin(min(t*1.48,1)*np.pi/2)**2,side=s)


def bake(model, g, clips, vertices):
    if model == 39:
        crawl(g, clips)
    # Match the runtime quantisation before finding the exact support height.
    p = np.column_stack([np.rint(vertices[:,:3]*2048)/2048,np.ones(len(vertices))])
    j = vertices[:,8:12].astype(int)
    w = np.rint(vertices[:,12:]*255)
    w /= w.sum(axis=1, keepdims=True)
    y = np.array([np.einsum('nki,ni,nk->n',m[j,1],p,w)
                  for m in clips.reshape(-1,23,3,4)]).reshape(*clips.shape[:2],-1)
    floor = y.min(axis=2)
    if model != 39:
        # Keep the airborne part of a running stride, but ground both landings.
        for clip in [2]+([11] if model in (34,37) else []):
            floor[clip] = np.minimum(0, floor[clip])
        clips[:,:,:,1,3] -= floor[:,:,None]
        clips *= 1.797 / np.median(y[0].max(axis=1)-floor[0])
        if model==35:
            clips[12,:, :,1,3] += (.235*np.sin(np.linspace(0,np.pi,16))**2)[:,None]
    else:
        clips[:,:,:,1,3] -= floor[:,:,None]
        clips *= 1.095
    assert np.isfinite(clips).all() and np.max(np.abs(clips))<7.99
    return clips
