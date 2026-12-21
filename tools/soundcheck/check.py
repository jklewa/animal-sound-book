"""Two-model check of every clip: does it sound like what the child is meant to hear?
AST (AudioSet labels) where a label exists; CLAP (sound vs written description) for all; both looked at over time."""
import sys, os, json, numpy as np
sys.path.insert(0, os.path.dirname(__file__)); import clap, astnet as A
HERE = os.path.dirname(os.path.abspath(__file__))
ANIMAL_DIR = os.environ.get("ANIMAL_DIR", os.path.join(HERE, "..", ".."))
MUSIC_DIR = os.environ.get("MUSIC_DIR", os.path.join(HERE, "..", "..", "..", "music-sound-book"))
from intents import ANIMAL, ANIMAL_EXTRA, MUSIC, INSTRUMENT, AST_ANIMAL, EAR_OK
# no AudioSet label of their own: elephant, monkey, seal, penguin, gull, woodpecker, parrot, peacock (CLAP decides; AST must not hear something else)
WRONG = ["Fart", "Burping, eructation", "Vehicle", "Car", "Speech", "Silence", "Insect", "Cricket", "Boing", "Whir", "Engine", "Traffic noise, roadway noise", "Music"]
AST_INST = {"piano": ["Piano"], "violin": ["Violin, fiddle", "String section", "Bowed string instrument"], "cello": ["Cello", "Bowed string instrument"],
 "flute": ["Flute", "Wind instrument, woodwind instrument"], "harp": ["Harp"], "trumpet": ["Trumpet", "Brass instrument", "French horn"],
 "drums": ["Timpani", "Drum", "Percussion", "Cymbal"], "celesta": ["Glockenspiel", "Vibraphone", "Marimba, xylophone", "Music box", "Chime"],
 "english horn": ["Wind instrument, woodwind instrument"], "orchestra": ["Orchestra"]}
rows = []
pool = list(ANIMAL.values()) + ANIMAL_EXTRA
for cid, want in ANIMAL.items():
    f = os.path.join(ANIMAL_DIR, "sounds", "%s.mp3") % cid
    if not os.path.exists(f): continue
    e, _ = clap.embed_audio(f); r = clap.rank(e, pool); crank = [x[0] for x in r].index(want) + 1
    p, ws = A.probs(f, win=10)
    pw = A.probs(f, win=1.5, hop=.5)[1]                        # over time: where is the animal?
    atop = A.top(p, 3)
    if cid in AST_ANIMAL:
        sc = A.score(p, AST_ANIMAL[cid]); verdict = "ok" if sc >= .3 else ("weak" if sc >= .1 else "WRONG")
        curve = [A.score(w[2], AST_ANIMAL[cid]) for w in pw]
        how = "AST %.2f" % sc
    else:
        bad = [(l, q) for l, q in atop if l in WRONG and q > .15]
        verdict = "ok" if crank <= 2 and not bad else ("weak" if crank <= 6 and not bad else "WRONG")
        curve = []; how = "CLAP rank %d%s" % (crank, (", AST hears " + bad[0][0]) if bad else "")
    first = next((i * .5 for i, v in enumerate(curve) if v >= .3), None) if curve else None
    dead = sum(1 for v in curve if v < .05) * .5 if curve else None
    rows.append({"app": "animal", "id": cid, "want": want, "verdict": verdict, "how": how, "clap_rank": crank, "ast_top": atop,
                 "starts_at": first, "quiet_secs": dead, "len": round(pw[-1][0] + pw[-1][1] - pw[0][0], 1) if pw else None})
mpool = [v[0] for v in MUSIC.values()]
for cid, (want, insts) in MUSIC.items():
    f = os.path.join(MUSIC_DIR, "sounds", "%s.mp3") % cid
    if not os.path.exists(f): continue
    e, _ = clap.embed_audio(f); crank = [x[0] for x in clap.rank(e, mpool)].index(want) + 1
    p, ws = A.probs(f, win=10, hop=5)
    per = {i: A.score(p, AST_INST[i]) for i in insts}
    early = {i: A.score(ws[0][2], AST_INST[i]) for i in insts}
    best = max(per.values()); verdict = "ok" if best >= .3 else ("weak" if best >= .1 else "WRONG")
    if insts == ["english horn"] or insts == ["celesta"]: verdict += " (no exact label)"
    rows.append({"app": "music", "id": cid, "want": want, "verdict": verdict, "how": "instrument " + ", ".join("%s %.2f (first 10 s %.2f)" % (i, per[i], early[i]) for i in insts),
                 "clap_rank": crank, "ast_top": A.top(p, 4)})
for r in rows:
    if r["id"] in EAR_OK.get(r["app"], ()) and not r["verdict"].startswith("ok"): r["verdict"] = "ok (by ear)"
json.dump(rows, open(sys.argv[1] if len(sys.argv) > 1 else "soundcheck.json", "w"), indent=1)
for r in rows:
    extra = ""
    if r["app"] == "animal" and r.get("starts_at") is not None: extra = "  starts %.1fs, %.1fs without it" % (r["starts_at"], r["quiet_secs"])
    print("%-6s %-13s %-22s %-40s | AST hears: %s%s" % (r["app"], r["id"], r["verdict"], r["how"][:40], ", ".join("%s %.2f" % t for t in r["ast_top"][:3]), extra), flush=True)
