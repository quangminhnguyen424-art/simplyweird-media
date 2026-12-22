import json, os, sys
d = json.load(open(os.path.join(os.path.dirname(os.path.abspath(__file__)), "timing.json"))); L = d["lines"]; ls = lambda i: L[i][1]
def w(x, i, n=0): return [q[1] for q in d["words"] if q[3] == i and "".join(c for c in q[0].lower() if c.isalnum()) == x][n]
ev = [[ls(i) - .08, "rustle", .4, .3] for i in (1, 3, 6, 7, 9, 14, 16)]
ev += [[w("crank", 0) + k * .07, "click", .06, .18] for k in range(8)] + [[w("crank", 18) + k * .06, "click", .06, .18] for k in range(8)]
ev += [[t, "tap", .2, .28] for t in (w("ninety", 2), w("more", 2), w("seventy", 2), w("math", 2) - .1, w("number", 4), ls(5), w("faster", 6), w("push", 6), w("gas", 7), w("brighter", 7) + .25, w("two", 9) - .1, w("two", 9) + .05, w("ninety", 9), w("seventy", 9), w("same", 11), w("jump", 15), w("thirtyone", 17), w("thirty", 16), w("more", 15), w("more", 15) + .22, w("more", 15) + .44)]
ev += [[w("on", 3), "click", .08, .35], [w("on", 3) + .05, "rumble", w("off", 3) - w("on", 3), .22], [w("off", 3), "click", .08, .35], [w("finish", 5) - .1, "whoosh", .4, .2], [ls(6), "rumble", 2.4, .2], [w("push", 6), "swell", .8, .12], [w("this", 7) - .1, "rustle", .3, .3], [w("light", 7), "click", .08, .35]]
ev += [[w("push", 7) + k * .449, "tap", .15, .18] for k in range(4)] + [[w("race", 9) - .15 + k * .06, "tap", .12, .22] for k in range(5)]
go = ls(10) + .5; b = w("seventy", 11); ev += [[go, "rumble", b - go, .12], [b, "ding", 1.1, .22], [w("winning", 13), "rustle", .8, .35], [w("backup", 15), "swell", .6, .2]] + [[w("expensive", 15) + k * .06, "tap", .1, .16] for k in range(7)] + [[w("wrong", 16), "sad", .8, .1], [w("hot", 18) - .1, "rustle", .3, .25], [w("fifty", 18) + .1, "ding", .8, .14]]
json.dump(sorted(ev), open(sys.argv[2] if len(sys.argv) > 2 else sys.argv[1], "w")); print(len(ev))
