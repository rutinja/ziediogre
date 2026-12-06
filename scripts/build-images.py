"""Make web-ready copies of source photos for the site.

Usage:  python3 scripts/build-images.py
Reads   content/source/images/...   (originals scraped from the old site)
Writes  assets/img/<name>.jpg       (max 1600px, for big slots)
        assets/img/<name>-sm.jpg    (max 700px, for cards and thumbnails)
Add new images to IMAGES below and re-run. Existing outputs are overwritten.

Every photo gets the same colour correction (grade): the white point is set from
the brightest 3% of the image, so grey studio backdrops turn clean white, then a
slight warm shift and +12% saturation. Names in NO_GRADE skip it.
"""
from pathlib import Path
from PIL import Image, ImageOps, ImageEnhance

ROOT = Path(__file__).resolve().parent.parent
SRC = ROOT / "content/source/images"
OUT = ROOT / "assets/img"

IMAGES = {
    # hero + brand moments
    "hero-roses": "2025/05/IMG_4576.jpg",
    "hero-sofie": "2026/10/ziedu_puskis_sofie-scaled.jpg",
    # categories
    "cat-puski": "2026/10/ziedu_puskis_maiga_noskana.jpg",
    "cat-kastites": "2025/10/flowerbox_milas_pieskariens.jpg",
    "cat-saldas": "2025/01/videjais-flowerbox-ar-5-makaruniem-scaled.jpg",
    "cat-baloni": "2024/11/img_2576-scaled.jpeg",
    "cat-kazas": "2024/11/IMG_2522.jpg",
    "cat-seru": "2025/06/IMG_4932.jpg",
    "cat-xxl": "2026/10/ziedu_puskis_sweet_peony.jpg",
    "cat-davanas": "2025/05/toppers_paldieskaesi.jpg",
    # best sellers (WooCommerce popularity order, Dec 2026)
    "p-ziedu-puskis-nr-4": "2024/11/img_2018-scaled.jpeg",
    "p-puskis-krasainai-dzivei": "2024/11/img_0383-1.jpeg",
    "p-puskis-ar-odzinu": "2021/10/ar-odzinu-2.jpg",
    "p-flowerbox-maigais-pieskariens": "2025/01/flowerbox-maigais-pieskariens.jpg",
    "p-ziedu-puskis-baltos-tonos": "2024/11/img_2054-scaled.jpeg",
    "p-sarkanais-ziedu-puskis-ar-laciti": "2025/01/sarkanais-ziedu-puskis-ar-laciti.jpg",
    "p-flower-box-mils-sveiciens": "2026/10/ziedu_somina_mils_sveiciens.jpg",
    "p-roza-ziedu-puskis-ar-laciti": "2025/10/roza_ziedu_puskis_ar_laciti.jpg",
    # weddings / sympathy
    "kazas-ligavas-puskis": "2022/08/LIGAVAS-PUSKIS-MAIGAIS.jpg",
    "seru-vainags": "2025/05/IMG_4561.jpg",
    # people holding flowers (real photos from ziediogre.lv)
    "people-hortenzija": "2025/01/ziedu-puskis-maigajas-debesis.jpg",
    "people-krasains": "2022/08/titulbilde-vasaras-puski.jpeg",
    "people-gipsene": "2025/06/IMG_4731.jpg",
    "people-milu-tevi": "2026/02/ziedu_puskis_milu_tevi.jpg",
    "people-elegance": "2025/10/ziedu_puskis_elegance-scaled.jpg",
    "people-lacitis": "2025/10/ziedu_puskis_lacisa_apskaviens.jpeg",
    "people-sirds-balons": "2025/01/ziedu-puskis-ar-sirds-balonu.jpg",
    # client photos ("brand:" = from brand_assets/)
    "automats": "brand:automats.jpg",
    # people + places
    "florists": "2023/11/kristine-ziediogre.jpg",
    "salons-interjers": "2022/09/telpas-4-1024x768-1.jpeg",
    "salons-ogre": "2023/11/skolas-iela.jpg",
    "salons-ikskile": "2024/05/rimi-1.jpg",
    # social feed placeholders
    "ig-1": "2026/08/ziedu_puskis_santini_mix-scaled.jpg",
    "ig-2": "2026/10/ziedu-puskis-rudenigais-scaled.jpg",
    "ig-3": "2026/08/ziedu_puskis_ar_saulespukem-scaled.jpg",
    "ig-4": "2026/08/ziedu-puskis-no-dalijam-scaled.jpg",
    "ig-5": "2025/01/puskis-zilas-hortenzijas-scaled.jpg",
    "ig-6": "2025/10/ziedu_puskis_elegance-scaled.jpg",
}


NO_GRADE = {"salons-ogre", "salons-ikskile", "salons-interjers", "automats"}


def _pct(hist, p):
    total, acc = sum(hist), 0
    for i, v in enumerate(hist):
        acc += v
        if acc >= total * p:
            return i
    return 255


def grade(im):
    hist = im.convert("L").histogram()
    white = max(_pct(hist, 0.97), 150)
    black = _pct(hist, 0.01) * 0.6

    def lut(gain):
        return [max(0, min(255, int(255 * (max(0.0, (i - black) / (white - black)) ** 0.92) * gain))) for i in range(256)]

    r, g, b = im.split()
    out = Image.merge("RGB", (r.point(lut(1.012)), g.point(lut(1.0)), b.point(lut(0.988))))
    return ImageEnhance.Color(out).enhance(1.12)


def save(im, path, max_px, quality):
    im = im.copy()
    im.thumbnail((max_px, max_px), Image.LANCZOS)
    im.save(path, "JPEG", quality=quality, optimize=True, progressive=True)
    return im.size


def main():
    OUT.mkdir(parents=True, exist_ok=True)
    for name, rel in IMAGES.items():
        src = (ROOT / "brand_assets" / rel[6:]) if rel.startswith("brand:") else SRC / rel
        if not src.exists():
            print(f"MISSING {name}: {rel}")
            continue
        im = ImageOps.exif_transpose(Image.open(src)).convert("RGB")
        if name not in NO_GRADE:
            im = grade(im)
        big = save(im, OUT / f"{name}.jpg", 1600, 78)
        save(im, OUT / f"{name}-sm.jpg", 700, 76)
        print(f"{name:38s} {im.size[0]}x{im.size[1]} -> {big[0]}x{big[1]}")


if __name__ == "__main__":
    main()
