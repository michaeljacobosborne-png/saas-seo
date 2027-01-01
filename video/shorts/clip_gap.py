"""Open a quiet gap after beat 1 for the clip slot. Usage: python clip_gap.py <short folder> [seconds]"""
import json, os, sys
import numpy as np
sys.path.insert(0, os.environ['VOX_ENGINE'])
from audio_io import read_mono, write_wav
d, gap, SR = sys.argv[1], float(sys.argv[2]) if len(sys.argv) > 2 else 4.5, 24000
p = os.path.join(d, 'seg.json'); g = json.load(open(p, encoding='utf-8'))
if 'clip' not in g:
    v = read_mono(os.path.join(d, 'vo.wav'), SR); t = g['segs'][0][1] + .2; n = int(t * SR)
    write_wav(os.path.join(d, 'vo.wav'), np.concatenate([v[:n], np.zeros(int(gap * SR), np.float32), v[n:]]), SR)
    g['segs'][1:] = [[round(a + gap, 2), round(b + gap, 2)] for a, b in g['segs'][1:]]
    g['dur'] = round(g['dur'] + gap, 2); g['clip'] = [round(t, 2), round(t + gap, 2)]; json.dump(g, open(p, 'w'), indent=1)
