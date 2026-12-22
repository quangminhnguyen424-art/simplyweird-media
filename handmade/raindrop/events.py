import json, os, sys
d = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "timing.json"))); W, S = d["words"], d["scenes"] + [len(d["words"])]; log = json.load(open(sys.argv[1])); ev = []
def w(x, s, n=0): return [q[1] for q in W[S[s]:S[s + 1]] if "".join(c for c in q[0].lower() if c.isalnum()) == x][n]
for i, sc in log.items():
    if sc["start"] > 0: ev.append([sc["start"], "wipe", .5, .16])
    end = 0
    for t, l in sorted(sc["items"]):
        if t > .05 and l >= .2 and t > end - .05 and t + l > sc["start"]: ev.append([t, "marker", l, .09]); end = t + l
ev += [[w("parachute", 0) + .35, "tap", .2, .2], [w("cold", 2), "sad", .4, .05], [w("grab", 2) + .2, "bloop", .3, .2]]
for n in (0, 1): ev += [[w("bump", 3, n), "bonk", .35, .3], [w("merge", 3, n), "bloop", .4, .3]]
ev += [[w("heavy", 4), "rumble", .9, .14], [w("jump", 4), "fall", 1.0, .12], [w("this", 5) - .05, "tap", .2, .25], [w("hamburger", 5), "bloop", .3, .15], [w("blew", 6), "swell", 1.0, .15], [w("exploded", 6) + .12, "pop", .8, .42], [w("picks", 7), "ding", .8, .12], [w("lose", 7) + .3, "sad", .8, .12], [w("suns", 8), "ding", 1.0, .1], [w("evaporate", 8), "whoosh", 1.1, .14], [w("over", 9) + .15, "whoosh", .4, .16], [w("parachute", 9) + .2, "tap", .25, .28]]
ev += [[w("about", 9) + .1 + k * .13, "tap", .15, .13] for k in range(9)]
json.dump(sorted(ev), open(sys.argv[2], "w")); print(len(ev))
