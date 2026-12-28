# /// script
# requires-python = ">=3.11"
# dependencies = ["fonttools==4.60.1"]
# ///
"""Writes the signs of the reactions as outlines: uv run brand/reactions/make-signs.py <MPLUSRounded1c-Medium.ttf>

The font is M PLUS Rounded 1c Medium under the SIL Open Font License 1.1, from ofl/mplusrounded1c in google/fonts.
"""

import hashlib
import json
import sys
from pathlib import Path

from fontTools.misc.transform import Transform
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont

SIGNS = "感謝対応中確認了解最高"
SHA256 = "8c4bf1b2b3ec7eb1956b0603197a95dafa5981e4b17053f7948d149ecc37972d"
TARGET = Path(__file__).parent / "signs.ts"

source = Path(sys.argv[1])
if hashlib.sha256(source.read_bytes()).hexdigest() != SHA256:
    sys.exit(f"{source} is another font or another version")
font = TTFont(source)
glyphs = font.getGlyphSet()
names = font.getBestCmap()


def drawn(sign: str) -> str:
    glyph = glyphs[names[ord(sign)]]
    bounds = BoundsPen(glyphs)
    glyph.draw(bounds)
    left, low, right, high = bounds.bounds
    wide, tall = 1000 / (right - left), 1000 / (high - low)
    path = SVGPathPen(glyphs, ntos=lambda value: f"{value:.0f}")
    glyph.draw(TransformPen(path, Transform(wide, 0, 0, tall, -left * wide, -low * tall)))
    return path.getCommands()


body = "".join(f"  {sign}: {json.dumps(drawn(sign))},\n" for sign in SIGNS)
TARGET.write_text(
    "// Written by make-signs.py: each sign by its ink in a square of 1000, from its lower left corner upwards.\n\n"
    f"export const signs = {{\n{body}}} as const;\n",
    encoding="utf-8",
)
