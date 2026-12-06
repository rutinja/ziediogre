"""Temporary logo cut-outs from the JPG logo (until the client sends a vector file).

Writes assets/img/logo.png        transparent, original colours
       assets/img/logo-light.png  transparent, black wordmark turned white (for dark backgrounds)
       assets/img/logo-mark.png   tulips only (favicon / small spots)
"""
from pathlib import Path
from PIL import Image

ROOT = Path(__file__).resolve().parent.parent
src = Image.open(ROOT / "brand_assets/logo-2026.jpg").convert("RGB")
# the JPG has a thin grey line on its right edge: trim a few px all round
src = src.crop((8, 8, src.width - 8, src.height - 8))
w, h = src.size


def bbox(im):
    # ignore faint JPG noise when trimming
    return im.getchannel("A").point(lambda a: 255 if a > 60 else 0).getbbox()


def cutout(light=False):
    out = Image.new("RGBA", src.size)
    px, po = src.load(), out.load()
    for y in range(h):
        for x in range(w):
            r, g, b = px[x, y]
            # alpha: how far the pixel is from white (soft edge, removes JPG halo)
            a = max(0, min(255, int((255 - min(r, g, b)) * 1.6)))
            if a < 12:
                po[x, y] = (0, 0, 0, 0)
                continue
            # un-premultiply against white so edges keep their real colour
            k = a / 255
            c = [max(0, min(255, int((v - 255 * (1 - k)) / k))) for v in (r, g, b)]
            grey = max(c) - min(c) < 40 and max(c) < 120
            if light and grey:
                c = [255, 255, 255]
            po[x, y] = (*c, a)
    return out.crop(bbox(out))


OUT = ROOT / "assets/img"
OUT.mkdir(parents=True, exist_ok=True)
logo = cutout()
logo.save(OUT / "logo.png", optimize=True)
cutout(light=True).save(OUT / "logo-light.png", optimize=True)
# tulip mark = top part above the wordmark (wordmark starts ~ 61% down the trimmed logo)
lw, lh = logo.size
mark = logo.crop((0, 0, lw, int(lh * 0.52)))
mark = mark.crop(bbox(mark))
mark.save(OUT / "logo-mark.png", optimize=True)
print("logo", logo.size, "mark", mark.size)


# horizontal lock-up for the site header: tulips + wordmark side by side
def horizontal(src_logo, name):
    lw, lh = src_logo.size
    m = src_logo.crop((0, 0, lw, int(lh * 0.6)))
    m = m.crop(bbox(m))
    word = src_logo.crop((0, int(lh * 0.62), lw, lh))
    word = word.crop(bbox(word))
    mh = int(word.height * 1.9)
    m = m.resize((int(m.width * mh / m.height), mh), Image.LANCZOS)
    gap = int(word.height * 0.35)
    canvas = Image.new("RGBA", (m.width + gap + word.width, mh))
    canvas.paste(m, (0, 0), m)
    canvas.paste(word, (m.width + gap, mh - word.height - int(mh * 0.08)), word)
    canvas.save(OUT / name, optimize=True)
    return canvas.size


print("horizontal", horizontal(logo, "logo-horizontal.png"))
print("horizontal light", horizontal(Image.open(OUT / "logo-light.png"), "logo-horizontal-light.png"))
