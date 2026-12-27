# /// script
# requires-python = ">=3.11"
# dependencies = ["brotli==1.2.0", "fonttools==4.60.1", "uharfbuzz==0.51.1"]
# ///
"""Writes the outlines of the language names: uv run tooling/language-names.py <folder with the font files>"""

import io
import json
import sys
from dataclasses import dataclass
from pathlib import Path

import uharfbuzz as hb
from fontTools.misc.transform import Transform
from fontTools.pens.basePen import BasePen
from fontTools.pens.boundsPen import BoundsPen
from fontTools.pens.recordingPen import DecomposingRecordingPen, RecordingPen
from fontTools.pens.svgPathPen import SVGPathPen
from fontTools.pens.transformPen import TransformPen
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

EM = 1000
TARGET = Path(__file__).parent.parent / "preview/src/language-names.ts"


@dataclass(frozen=True)
class Name:
    """How a name is set. The numbers behind the font are corrections by eye, in shares of the em."""

    text: str
    first: int
    tag: str
    font: str
    size: float
    # What lies on the middle line of the row: of capitals half their height, of ideographs that of their body.
    middle: float
    tracking: float = 0
    weight: int | None = None
    # A second file of the family with the same points, and how far the outlines go towards it.
    heavier: tuple[str, float] | None = None


LATIN = {
    "font": "Outfit[wght].ttf",
    "weight": 455,
    "size": 1.05,
    "middle": 0.35,
    "tracking": -0.004,
}

SIMPLIFIED = {
    "first": 1,
    "tag": "zh-Hans",
    "font": "IBMPlexSansSC-Medium.otf",
    "size": 0.97,
    "middle": 0.38,
    "tracking": 0.03,
    "heavier": ("IBMPlexSansSC-SemiBold.otf", 0.5),
}

NAMES = {
    "ja": Name("日本語", 1, "ja", "MPLUS1p-Medium.ttf", size=1, middle=0.355, tracking=0.02),
    "zh": Name("中文", **SIMPLIFIED),
    # In the menu, beside 繁體中文.
    "zh-Hans": Name("简体中文", **SIMPLIFIED),
    "en": Name("English", 2, "en", **LATIN),
    "ko": Name(
        "한국어",
        1,
        "ko",
        "LINESeedKR-Rg.otf",
        size=1.04,
        middle=0.355,
        heavier=("LINESeedKR-Bd.otf", 0.4),
    ),
    "zh-Hant": Name(
        "繁體中文",
        1,
        "zh-Hant",
        "IBMPlexSansTC-Medium.woff2",
        size=0.97,
        middle=0.38,
        tracking=0.03,
    ),
    "fr": Name("Français", 2, "fr", **LATIN),
}


def loaded(path: Path, weight: int | None) -> TTFont:
    font = TTFont(path)
    if weight is not None:
        font = instantiateVariableFont(font, {"wght": weight})
    font.flavor = None
    return font


def placed_glyphs(font: TTFont, name: Name) -> list[tuple[str, float]]:
    data = io.BytesIO()
    font.save(data)
    buffer = hb.Buffer()
    buffer.add_str(name.text)
    buffer.guess_segment_properties()
    buffer.language = name.tag
    hb.shape(hb.Font(hb.Face(data.getvalue())), buffer)
    order = font.getGlyphOrder()
    unit = font["head"].unitsPerEm
    glyphs, at = [], 0.0
    for info, position in zip(buffer.glyph_infos, buffer.glyph_positions, strict=True):
        glyphs.append((order[info.codepoint], at))
        at += position.x_advance + name.tracking * unit
    return glyphs


def recorded(font: TTFont, glyph: str) -> RecordingPen:
    pen = DecomposingRecordingPen(font.getGlyphSet())
    font.getGlyphSet()[glyph].draw(pen)
    return pen


def outline(folder: Path, name: Name, font: TTFont, glyph: str) -> RecordingPen:
    pen = recorded(font, glyph)
    if name.heavier is None:
        return pen
    file, share = name.heavier
    other = recorded(loaded(folder / file, None), glyph)
    if [(each, len(points)) for each, points in pen.value] != [
        (each, len(points)) for each, points in other.value
    ]:
        sys.exit(f"{name.text}: the outlines of {file} have other points")
    between = RecordingPen()
    between.value = [
        (
            each,
            tuple(
                (x + (u - x) * share, y + (v - y) * share)
                for (x, y), (u, v) in zip(points, others, strict=True)
            ),
        )
        for (each, points), (_, others) in zip(pen.value, other.value, strict=True)
    ]
    return between


def drawn(folder: Path, name: Name) -> dict[str, object]:
    font = loaded(folder / name.font, name.weight)
    glyphs = placed_glyphs(font, name)
    if len(glyphs) != len(name.text):
        sys.exit(f"{name.text}: a letter is not one glyph")
    outlines = {glyph: outline(folder, name, font, glyph) for glyph, _ in glyphs}
    scale = name.size * EM / font["head"].unitsPerEm
    rise = EM / 2 + name.middle * name.size * EM

    def draw(pen: BasePen, part: list[tuple[str, float]], shift: float) -> None:
        for glyph, at in part:
            outlines[glyph].replay(
                TransformPen(pen, Transform(scale, 0, 0, -scale, at * scale - shift, rise))
            )

    def ends(part: list[tuple[str, float]], shift: float) -> tuple[float, float]:
        pen = BoundsPen(None)
        draw(pen, part, shift)
        return pen.bounds[0], pen.bounds[2]

    def path(part: list[tuple[str, float]], shift: float) -> str:
        pen = SVGPathPen(None, ntos=lambda value: str(round(value)))
        draw(pen, part, shift)
        return pen.getCommands()

    first, rest = glyphs[: name.first], glyphs[name.first :]
    left, _ = ends(first, 0)
    return {
        "name": name.text,
        "firstWidth": round(ends(first, left)[1]),
        "width": round(ends(glyphs, left)[1]),
        "first": path(first, left),
        "rest": path(rest, left),
    }


def main() -> None:
    folder = Path(sys.argv[1])
    names = {language: drawn(folder, name) for language, name in NAMES.items()}
    TARGET.write_text(
        "// Written by `tooling/language-names.py`, which holds the corrections by eye. The outlines lie in an em of 1000"
        " units,\n// begin at the ink of the first letter and have the middle line of the row at 500.\n"
        f"export const languageNames = {json.dumps(names, ensure_ascii=False, indent=2)} as const;\n",
        encoding="utf-8",
    )


main()
