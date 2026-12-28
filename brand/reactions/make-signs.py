# /// script
# requires-python = ">=3.11"
# dependencies = ["fonttools==4.60.1"]
# ///
"""Writes the signs of the reactions as outlines: uv run brand/reactions/make-signs.py <MPLUSRounded1c-Black.ttf>

The font is M PLUS Rounded 1c Black 1.060 under the SIL Open Font License 1.1, from ofl/mplusrounded1c in google/fonts.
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
SHA256 = "eedef669badebcf3b736253ea3d563e2a0ed97b82d39f0bded428d31f40dbf94"
TARGET = Path(__file__).parent / "signs.ts"

source = Path(sys.argv[1])
if hashlib.sha256(source.read_bytes()).hexdigest() != SHA256:
    sys.exit(f"{source} is another font or another version")
font = TTFont(source)
glyphs = font.getGlyphSet()
names = font.getBestCmap()


def drawn(sign: str) -> dict[str, object]:
    glyph = glyphs[names[ord(sign)]]
    bounds = BoundsPen(glyphs)
    glyph.draw(bounds)
    left, low, right, high = bounds.bounds
    path = SVGPathPen(glyphs, ntos=lambda value: f"{value:.0f}")
    glyph.draw(TransformPen(path, Transform(1, 0, 0, -1, -left, high)))
    return {"wide": right - left, "tall": high - low, "path": path.getCommands()}


body = "".join(
    f"  {sign}: {{\n    wide: {ink['wide']},\n    tall: {ink['tall']},\n    path: {json.dumps(ink['path'])},\n  }},\n"
    for sign in dict.fromkeys(SIGNS)
    for ink in [drawn(sign)]
)
TARGET.write_text(
    "// Written by make-signs.py: each sign by its ink, from its upper left corner.\n\n"
    f"export const signs = {{\n{body}}} as const;\n",
    encoding="utf-8",
)
