"""Contact sheet of the stills of an episode. Usage: python3 lib/sheet.py SLUG [cols] -> /tmp/s_N.jpg (2 rows per page)"""
import sys, glob, os
from PIL import Image
d = f"../out/motion3d/{sys.argv[1]}/stills/"; cols = int(sys.argv[2]) if len(sys.argv) > 2 else 6
fs = sorted(glob.glob(d + "*.jpg")); W = 2000 // cols; Hh = W * 16 // 9
for f in glob.glob("/tmp/s_*.jpg"): os.remove(f)
for n in range(0, len(fs), cols * 2):
    page = Image.new("RGB", (W * cols, Hh * 2))
    for i, f in enumerate(fs[n:n + cols * 2]): page.paste(Image.open(f).resize((W, Hh)), ((i % cols) * W, (i // cols) * Hh))
    page.save(f"/tmp/s_{n // (cols * 2) + 1}.jpg", quality=88); print(f"/tmp/s_{n // (cols * 2) + 1}.jpg", [os.path.basename(x)[:-4] for x in fs[n:n + cols * 2]])
