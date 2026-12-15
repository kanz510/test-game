"""Render the original Trường Tiền score. Run with Python, NumPy, SciPy and ffmpeg.
All voices are synthesized here. The game blends the two cues at runtime.
"""
import subprocess
from pathlib import Path
import numpy as np
from scipy.signal import butter, sosfilt, fftconvolve

SR = 32000
TAU = np.pi * 2
BEAT = .75
rng = np.random.default_rng(1997)
out = Path(__file__).resolve().parent


def times(dur):
    return np.arange(round(dur * SR)) / SR


def band(data, lo, hi, n=2):
    return sosfilt(butter(n, [lo, hi], fs=SR, btype="band", output="sos"), data)


def noise(t, lo, hi):
    y = band(rng.normal(size=len(t)), lo, hi)
    return y / max(.001, y.std())


def frequency(key):
    return 440 * 2 ** ((key-69)/12)


def gate(t, attack, release):
    return np.sin(1.570796 * np.minimum(1, t/attack))**2 * np.minimum(1, (t[-1]-t)/release)**2


def add(bus, beat, signal, level, pan=0):
    # Wrap sustained notes into the beginning of the next phrase.
    start = round(beat * BEAT * SR) % len(bus)
    dry = signal[:, None] * level * np.sqrt([.5-.48*pan, .5+.48*pan])
    end = min(len(dry), len(bus)-start)
    bus[start:start+end] += dry[:end]
    if end < len(dry):
        bus[:len(dry)-end] += dry[end:]


def pluck(key, bend=0, soft=False):
    # A movable bridge, slightly inharmonic wire, and a damped wooden body.
    t = times(3.25)
    f = frequency(key)
    curve = bend * np.exp(-((t-.31)/.175)**2)
    curve += .095*np.sin(32*t)*np.minimum(1, t*4)*np.exp(-1.9*t) + .18*np.exp(-54*t)
    phase = TAU / SR * np.cumsum(f * 2**(curve/12))
    y = np.zeros_like(t)
    pick = rng.uniform(.13, .205)
    for j in range(1, 18):
        harmonic = j * np.sqrt(1+.000058*j*j)
        body = 1 + .25*np.exp(-((f*j-1130)/220)**2)
        amp = body*np.sin(np.pi*pick*j)/j**(.97 if soft else .81)
        y += amp * np.cos(harmonic*phase+rng.uniform(-.37,.37))*np.exp(-t*(1.42+j*.38+j*j*.068))
    y += .074 * noise(t, 1600, 7000) * np.exp(-92*t)
    y += .105 * np.sin(TAU*244*t) * np.exp(-28*t)
    return y*gate(t, .002, .24)


def flute(key, beats, glide=0):
    t = times(beats*BEAT + .12)
    # Breath, tonguing, a short grace note, and delayed vibrato.
    cents = glide*100*np.exp(-24*t) - 17*np.exp(-9*t)
    cents += np.sin(31*t + .7*np.sin(5*t))*14*np.clip((t-.15)*2.1, 0, 1)
    cents += noise(t, 2, 13)*2.6 - 18*np.maximum(0,t-(t[-1]-.21))*4
    p = np.cumsum(TAU*frequency(key)/SR * 2**(cents/1200))
    air = noise(t, 1400, 6000)
    y = np.sin(p) + .209*np.sin(2*p+.4) + .086*np.sin(3*p+.6) + .04*np.sin(4*p)
    y += air*(.026+.103*np.exp(-31*t))+.038*noise(t, 420, 1300)
    return y*gate(t, .084, .214) * (.89+.034*np.sin(31*t)+.068*np.sin(7*t))


def strings(key, beats, short=False):
    dur = beats*BEAT
    t = times(dur)
    y = np.zeros_like(t)
    for cents in [-8.7, .2, 6.7]:
        f = frequency(key)*2**(cents/1200)
        p = np.cumsum(TAU*f/SR*(1+.0039*np.sin(t*rng.uniform(27,33)+rng.uniform(0,6))))
        for j in range(1, 10 if short else 6):
            y += (1 if j%2 else .76)*np.sin(p*j+rng.uniform(0,6))/j**(1.09 if short else 1.62)
    if short:
        y += noise(t, 600,3600)*.095
        return y*gate(t,.024,.092)*np.exp(-3.4*t)*.46
    return y*gate(t,.81,.83)*(.42+.076*np.cos(t*3.01))


def drum(root, large=False):
    t = times(1.72 if large else .71)
    stretch = .031 if large else .018
    p = TAU*root*(t+.94*stretch*(1-np.exp(-t/stretch)))
    y = np.sin(p)*np.exp(-t*(3.35 if large else 7.9))
    for j,k in enumerate([1.595,2.138,2.88,3.65,4.09]):
        y += (.6/(j+1))*np.sin(k*p)*np.exp(-(6+3*j)*t)
    y += noise(t, 90, 520)*.34*np.exp(-t*12)
    y += noise(t, 510, 3560)*.17*np.exp(-t*40)
    return np.tanh(1.24*y)*gate(t,.002,.11)


def room(bus, wet):
    t = times(2.88)
    for ch in range(2):
        ir = noise(t, 104, 5600)*np.exp(-t*3.18)*(t>.033)
        ir /= np.linalg.norm(ir)
        for lag, gain in [(.04,.32),(.071,.26),(.121,.14),(.375,.29),(.75,.178)]:
            ir[int(SR*(lag+.008*ch))] += gain
        tail = fftconvolve(bus[:,ch],ir)
        tail[:len(ir)-1] += tail[len(bus):]
        bus[:,ch] += wet*tail[:len(bus)]


def river():
    bus = np.zeros((36*SR,2))
    for bar, key in enumerate([38,38,36,41,43,38]):
        for i,interval in enumerate([0,7,12,19]):
            add(bus,bar*8-.76,strings(key+interval,9.45),[.081,.037,.058,.028][i],[-.09,.54,-.42,.23][i])
    # Three answers to the same falling motif. The flute leaves room for radio.
    for section, base in enumerate([0,16,32]):
        phrase = [
            (0,50,0),(.077,57,0),(.151,62,0),(.79,69,-.18),
            (1.5,67,.42),(2.03,65,.08),(3.49,62,.03),(4.04,57,0),
            (6.45,60,.13),(6.99,62,0),(7.39,65,.31),(8.06,55,0),
            (9.5,62,-.08),(11.03,57,0),(13.83,60,.29),(14.5,57,0)
        ]
        for j,(pos,key,bend) in enumerate(phrase):
            if section==1 and j in [3,5,8,14]:
                key += 5
            if section==2 and j in [3,4,12,13]:
                continue
            vol = [.16,.123,.21,.145,.11,.112,.125,.092][j%8]
            add(bus,base+pos+rng.uniform(-.012,.012),pluck(key,bend),vol,-.33+.12*np.sin(j*.7))
    for beat,key,dur,scoop in [
        (4.17,69,1.21,-1.8),(5.41,67,.65,.31),(6.12,65,1.8,-.1),
        (10.64,62,1.43,-.78),(12.12,65,.64,-1.5),(12.78,62,1.8,.25),
        (18.76,72,.63,-1.65),(19.51,74,1.87,-.74),(21.41,72,.4,.12),
        (21.87,69,2.44,.97),(26.15,67,1.33,-.81),(27.55,65,.52,.43),
        (28.09,62,1.4,.34),(32.91,67,1.7,-1.1),(34.66,69,1.15,-1.95),
        (35.91,65,1.49,.72),(37.49,62,2.1,.49),(44.21,57,2.13,.39)
    ]:
        add(bus,beat,flute(key,dur,scoop),.085,.29)
    for k in range(6):
        add(bus,8*k+.035,drum(73,True),.064)
        if k%2:
            for j,n in enumerate([50,55,57,60,62,65,67,69]):
                add(bus,8*k+6.69+j*.059,pluck(n,0,True),.028+.003*j,.47)
    room(bus,.42)
    return bus


def pursuit():
    bus = np.zeros((24*SR,2))
    for bar,root in enumerate([38,38,36,38,38,41,36,38]):
        origin = 4*bar
        add(bus,origin-.62,strings(root,5.62),.124)
        add(bus,origin-.31,strings(57,5.11),.047,.31)
        for j,offset in enumerate([0,.76,1.51,2,2.49,2.77,3.53]):
            if (bar+j)%5==4 and j:
                continue
            note=root+[0,12,7,0,12,7,12][j]
            add(bus,origin+offset,strings(note,.47,True),.204 if not j else .112,-.33)
            add(bus,origin+offset+.013,strings(note+12,.34,True),.062,.46)
        for j,offset in enumerate([0,.75,1.5,2.03,2.76,3.49]):
            add(bus,origin+offset,drum([63,106,91,68,123,95][j],j in (0,3)),[.39,.18,.2,.29,.146,.13][j],[-.1,.2,-.23,.04,.49,-.44][j])
        for j in range(16):
            if j%2==0 or (bar+j)%4==0:
                t=times(.102)
                tick=noise(t,1800,6900)*gate(t,.004,.044)*np.exp(-42*t)
                add(bus,origin+j*.25+.012,tick,.031 if j%4==2 else .012,.53*(-1)**(j//2))
        if bar in [1,3,6,7]:
            for i in range(4):
                add(bus,origin+3.5+i*.125,drum(141-i*7),.054+i*.029,.4-i*.26)
        if bar in [0,4,6]:
            for i,n in enumerate([69,67,65,62]):
                add(bus,origin+i*.49+.06,pluck(n,-.19),.104,.3)
        if bar in [1,3,5,7]:
            t=times(1.5)
            breath=noise(t,380,4500)*gate(t,.36,.052)*np.exp((t-1.5)*2.8)
            add(bus,origin+2,breath,.068,.4)
    room(bus,.283)
    return bus


def render(bus,name):
    for ch in range(2):
        c = np.tile(bus[:,ch],2)
        bus[:,ch]=band(c,41,12900)[len(bus):]
    bus*=.137/np.sqrt(np.mean(bus**2))
    bus=np.tanh(bus)*.91
    print(name, round(len(bus)/SR,3), 's', 'peak', round(np.max(np.abs(bus)),3),flush=True)
    subprocess.run(['ffmpeg','-loglevel','error','-y','-f','f32le','-ar',str(SR),'-ac','2','-i','-',
                    '-codec:a','libmp3lame','-b:a','112k','-map_metadata','-1',str(out/(name+'.mp3'))],
                   input=bus.astype('<f4').tobytes(),check=True)


if __name__=='__main__':
    render(river(),'song-huong')
    render(pursuit(),'vong-vay')

