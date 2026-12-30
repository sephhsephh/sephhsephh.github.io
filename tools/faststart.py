"""Move an MP4's index (moov) to the front so browsers can start playing at once. python faststart.py in.mp4 out.mp4"""
import sys, struct
d = open(sys.argv[1], 'rb').read()
def atoms(b, s, e):
    while s < e:
        n, t = struct.unpack('>I4s', b[s:s+8]); h = 8
        if n == 1: n = struct.unpack('>Q', b[s+8:s+16])[0]; h = 16
        elif n == 0: n = e - s
        yield t, s, n, h
        s += n
top = list(atoms(d, 0, len(d)))
print([(t.decode(), n) for t, s, n, h in top])
pos = {t: (s, n) for t, s, n, h in top}
if pos[b'moov'][0] < pos[b'mdat'][0]:
    out = d
else:
    ms, mn = pos[b'moov']; moov = bytearray(d[ms:ms+mn])
    def fix(s, e):
        for t, a, n, h in list(atoms(moov, s, e)):
            if t in (b'trak', b'mdia', b'minf', b'stbl'): fix(a+h, a+n)
            elif t in (b'stco', b'co64'):
                f, w = ('>I', 4) if t == b'stco' else ('>Q', 8)
                for i in range(struct.unpack('>I', moov[a+12:a+16])[0]):
                    o = a+16+i*w; moov[o:o+w] = struct.pack(f, struct.unpack(f, moov[o:o+w])[0] + mn)
    fix(8, mn)
    fs, fn = pos[b'ftyp']
    out = d[fs:fs+fn] + bytes(moov) + b''.join(d[s:s+n] for t, s, n, h in top if t not in (b'ftyp', b'moov'))
open(sys.argv[2], 'wb').write(out)
