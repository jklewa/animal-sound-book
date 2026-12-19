"""Fast pick: AST over windows of the clip length (hop = half a window, first 120 s of each file), then CLAP only on
the 6 best windows overall. Prints the best, with both scores."""
import sys, os, subprocess, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); import clap, astnet as A
from intents import ANIMAL, ANIMAL_EXTRA, AST_ANIMAL
cid, win = sys.argv[1], float(sys.argv[2]); files = sys.argv[3:]
want = ANIMAL[cid]; pool = list(ANIMAL.values()) + ANIMAL_EXTRA; labels = AST_ANIMAL.get(cid)
cands = []
for f in files:
    a = A.load(f, 0, 120); n = len(a) / 16000; d = min(win, n); t = 0.0
    while t + d <= n + .01:
        p = A.probs_wave(a[int(t * 16000): int((t + d) * 16000)])
        cands.append((A.score(p, labels) if labels else 0, f, t, d, A.top(p, 2)))
        t += d / 2
        if n <= win: break
cands.sort(key=lambda x: -x[0])
out = []
for ast, f, t, d, top in cands[:6]:
    e = clap.embed_wave(clap.load(f, t, d)); r = clap.rank(e, pool); cr = [x[0] for x in r].index(want) + 1
    out.append((ast, cr, f, t, d, top))
out.sort(key=lambda x: (x[1] > 2, -x[0]))
for ast, cr, f, t, d, top in out:
    print("%-20s at %5.1fs (%.1fs)  AST %.2f  CLAP rank %2d  | %s" % (os.path.basename(f), t, d, ast, cr, ", ".join("%s %.2f" % x for x in top)), flush=True)
