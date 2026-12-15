#!/usr/bin/env python3
"""Regenerates public/og-image.png (1200x630, the Open Graph / social preview image).

Usage (from site/):  python3 scripts/og-image.py
Needs Pillow (pip install pillow) and the npm dependencies installed (fonts come from
node_modules/@fontsource, the same bundled fonts the website uses). Colours are the dark-theme
tokens from src/vendor/ui-tokens.css.
"""
from pathlib import Path

from PIL import Image, ImageDraw, ImageFont

ROOT = Path(__file__).resolve().parent.parent
FONTS = ROOT / "node_modules" / "@fontsource"
OUT = ROOT / "public" / "og-image.png"

W, H = 1200, 630
BG = (13, 16, 19)          # --kv-bg
TRACK = (20, 25, 30)       # faint tape tracks
ACCENT = (233, 180, 76)    # --kv-accent
TEXT = (232, 236, 240)     # --kv-text
MUTED = (157, 168, 180)    # --kv-text-muted


def font(rel: str, size: int) -> ImageFont.FreeTypeFont:
    return ImageFont.truetype(str(FONTS / rel), size)


def main() -> None:
    im = Image.new("RGB", (W, H), BG)
    d = ImageDraw.Draw(im)
    for y in range(0, H, 28):  # tape tracks, as behind the site's hero
        d.line([(0, y + 27), (W, y + 27)], fill=TRACK, width=1)

    brand = font("space-grotesk/files/space-grotesk-latin-600-normal.woff", 40)
    head = font("space-grotesk/files/space-grotesk-latin-600-normal.woff", 66)
    mono = font("jetbrains-mono/files/jetbrains-mono-latin-500-normal.woff", 24)
    body = font("inter/files/inter-latin-400-normal.woff", 30)

    # Vault mark (rect + dial), as in the app's title bar.
    x, y = 80, 80
    d.rounded_rectangle([x, y + 6, x + 54, y + 50], radius=7, outline=ACCENT, width=5)
    d.ellipse([x + 18, y + 19, x + 36, y + 37], outline=ACCENT, width=5)
    d.text((x + 76, y + 2), "ZeroBunker", font=brand, fill=TEXT)

    d.text((80, 230), "ZERO KNOWLEDGE COLD STORAGE", font=mono, fill=ACCENT)
    d.text((80, 270), "Cold storage on LTO tape,", font=head, fill=TEXT)
    d.text((80, 352), "with independent providers.", font=head, fill=TEXT)
    d.text((80, 498), "Encrypted on your device. Copies in different countries.", font=body, fill=MUTED)
    d.rectangle([0, H - 8, W, H], fill=ACCENT)

    im.save(OUT, optimize=True)
    print(f"wrote {OUT.relative_to(ROOT)} ({W}x{H})")


if __name__ == "__main__":
    main()
