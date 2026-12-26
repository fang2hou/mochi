# /// script
# requires-python = ">=3.13"
# dependencies = ["brotli==1.2.1", "fonttools==4.69.1"]
# ///
"""Makes the files of Outfit and M PLUS and the two sheets that declare them, from the sources named here."""

import hashlib
import re
import shutil
import urllib.request
from concurrent.futures import ProcessPoolExecutor
from pathlib import Path

from fontTools.subset import Options, Subsetter
from fontTools.ttLib import TTFont
from fontTools.varLib.instancer import instantiateVariableFont

root = Path(__file__).resolve().parent.parent
cache = root / "node_modules/.cache/font-sources"
fonts = root / "preview/public/fonts"
sheets = root / "registry/ui"

google = "https://raw.githubusercontent.com/google/fonts"
outfit_at = f"{google}/c6f965a0afa8fa6ceb9909884fc9a6c035b5a29f/ofl/outfit"
mplus1_at = f"{google}/badb95c58fccad31fa1c5c29c5dcbced87d695ec/ofl/mplus1"
mplus1p_at = f"{google}/d714b17ce2379f06daf6295617f961df605dccb5/ofl/mplus1p"
slices_at = (
    "https://raw.githubusercontent.com/googlefonts/nam-files/"
    "533d55837754572ad40588fc1821c21adbf65b3e/slices/japanese_default.txt"
)
hashes = {
    "Outfit[wght].ttf": "fc7287273e66929776e2ba54f144fe699080bec29f61bf649d70d871468aeade",
    "MPLUS1[wght].ttf": "32dab296a06c3e87841ecd2bc9912434a964ad541e22ea19f764969dae93fced",
    "MPLUS1p-Regular.ttf": "2f294ad496432b1608f070d310e3aa2adcf1de4af429f4901df97ec4bd361ed1",
    "MPLUS1p-Medium.ttf": "28b2f52a40ae988064810b71d67e127df75a16e08d7df4e192d1006e4075394f",
    "MPLUS1p-Bold.ttf": "76eb077b0a31ca33ca40238e47da5a17e2786741607cec09678d7d2e5ab1afc1",
    "japanese_default.txt": "3032f27de94485ab2885c14b927b35d12e31a281ad4eb287b9ec28fe45b8509d",
}

styles = {"Regular": 400, "Medium": 500, "Bold": 700}
# Where the stem of the l, at the size the font is brought to, is as wide as in IBM Plex Sans Text, Medium and Bold: 1.30, 1.53 and 2.07 px at 14 px. The
# ideographs of a bold M PLUS are heavier than those of Plex already, so it stays at its own bold.
outfit_weights = {"Regular": 392, "Medium": 474, "Bold": 650}
mplus1_weights = {"Regular": 440, "Medium": 500, "Bold": 700}

# The line every font of the library keeps, in percent of the size. The browser scales it with `size-adjust`.
line = {"ascent-override": 107.5, "descent-override": 32, "line-gap-override": 9}
# How high the capitals of M PLUS and Plex are, in em. Those of Outfit are lower, and the less the bolder it is.
capitals = 0.73

# Signs that Chinese and Japanese write too, as wide as an ideograph: they come from the font of the script.
shared_signs = {0xB7, 0x2014, 0x2018, 0x2019, 0x201C, 0x201D, 0x2022, 0x2026, 0x2713}
shared_signs |= set(range(0x2190, 0x2200))

digits = "zero one two three four five six seven eight nine".split()

layer_order = "@layer theme, base, components, utilities;"


def source(address: str, name: str) -> Path:
    file = cache / name
    if not file.exists():
        cache.mkdir(parents=True, exist_ok=True)
        with urllib.request.urlopen(address) as answer:
            file.write_bytes(answer.read())
    found = hashlib.sha256(file.read_bytes()).hexdigest()
    if found != hashes[name]:
        file.unlink()
        raise SystemExit(f"{name} is not the file it was: {found}")
    return file


def licence(address: str, folder: Path) -> None:
    with urllib.request.urlopen(f"{address}/OFL.txt") as answer:
        text = answer.read().decode()
    if "with Reserved Font Name" in text:
        raise SystemExit(f"{address} reserves its name; a changed file needs another")
    lines = [each.rstrip() for each in text.splitlines()]
    (folder / "OFL.txt").write_text("\n".join(lines).rstrip() + "\n")


def instance(file: Path, weight: int, family: str, style: str) -> TTFont:
    font = instantiateVariableFont(
        TTFont(file, recalcTimestamp=False), {"wght": weight}
    )
    font["OS/2"].usWeightClass = styles[style]
    names = {
        1: f"{family} {style}",
        2: "Regular",
        3: f"{family} {style} (wght {weight})",
        4: f"{family} {style}",
        6: f"{family.replace(' ', '')}-{style}",
        16: family,
        17: style,
    }
    for number, name in names.items():
        font["name"].removeNames(nameID=number)
        font["name"].setName(name, number, 3, 1, 0x409)
    return font


def write(font: TTFont, letters: set[int], features: list[str], file: Path) -> None:
    options = Options()
    options.layout_features = features
    options.flavor = "woff2"
    options.name_IDs = ["*"]
    options.notdef_outline = True
    subsetter = Subsetter(options)
    subsetter.populate(unicodes=letters)
    subsetter.subset(font)
    font.flavor = "woff2"
    font.save(file)


def ranges(letters: set[int]) -> str:
    runs: list[list[int]] = []
    for each in sorted(letters):
        if runs and each == runs[-1][1] + 1:
            runs[-1][1] = each
        else:
            runs.append([each, each])
    return ", ".join(
        f"U+{first:04X}" if first == last else f"U+{first:04X}-{last:04X}"
        for first, last in runs
    )


def face(
    family: str, style: str, address: str, letters: set[int], size: float = 1
) -> str:
    adjust = "" if size == 1 else f"  size-adjust: {size * 100:g}%;\n"
    metrics = "".join(
        f"  {name}: {round(value / size, 2):g}%;\n" for name, value in line.items()
    )
    return f"""@font-face {{
  font-family: "{family}";
  font-weight: {styles[style]};
  font-display: swap;
  src: url("/fonts/{address}") format("woff2");
{adjust}{metrics}  unicode-range: {ranges(letters)};
}}"""


def sheet(name: str, faces: list[str]) -> None:
    (sheets / name).write_text("\n\n".join([layer_order, *faces]) + "\n")


def empty(folder: Path) -> Path:
    shutil.rmtree(folder, ignore_errors=True)
    folder.mkdir(parents=True)
    return folder


def make_outfit() -> set[int]:
    file = source(f"{outfit_at}/Outfit%5Bwght%5D.ttf", "Outfit[wght].ttf")
    folder = empty(fonts / "outfit")
    letters: set[int] = set()
    sizes: dict[str, float] = {}
    faces: list[str] = []
    for style, weight in outfit_weights.items():
        font = instance(file, weight, "Outfit", style)
        tabular = {ord("0") + value: f"{name}.tf" for value, name in enumerate(digits)}
        # The digits of equal width are the ordinary ones: no kerning pulls at them, and their 1 has a foot.
        for table in font["cmap"].tables:
            table.cmap.update(tabular)
        top = font["glyf"][font.getBestCmap()[ord("H")]].yMax
        sizes[style] = round(capitals * font["head"].unitsPerEm / top, 3)
        letters = {each for each in font.getBestCmap() if each >= 0x20}
        # No ligatures: a word is as wide letter by letter as it is whole, and "outfit" is no logo.
        write(
            font,
            letters,
            ["ccmp", "kern", "mark", "mkmk", "pnum"],
            folder / f"Outfit-{style}.woff2",
        )
    signs = letters & shared_signs
    for family, own in (("Outfit", letters - signs), ("Outfit Punctuation", signs)):
        faces += [
            face(family, style, f"outfit/Outfit-{style}.woff2", own, sizes[style])
            for style in styles
        ]
    licence(outfit_at, folder)
    sheet("fonts.css", faces)
    return letters - signs


def japanese_slices() -> list[set[int]]:
    text = source(slices_at, "japanese_default.txt").read_text()
    # The last ones are the most frequent.
    return [
        {int(each) for each in re.findall(r"codepoints: (\d+)", block)}
        for block in text.split("subsets {")[1:]
    ]


mplus_features = ["ccmp", "kern", "locl", "mark", "mkmk", "vert", "vkna", "vrt2"]


def cut(file: Path, own: set[int], target: Path) -> None:
    font = TTFont(file, recalcTimestamp=False)
    write(font, own, mplus_features, target)


def cut_mplus1(style: str, file: Path, folder: Path, slices: list[set[int]]) -> None:
    whole = cache / f"MPLUS1-{style}.ttf"
    instance(file, mplus1_weights[style], "M PLUS 1", style).save(whole)
    for number, own in enumerate(slices):
        cut(whole, own, folder / f"MPLUS1-{style}-{number:03}.woff2")


def make_mplus(latin: set[int]) -> None:
    file = source(f"{mplus1_at}/MPLUS1%5Bwght%5D.ttf", "MPLUS1[wght].ttf")
    folder = empty(fonts / "m-plus-1")
    has = set(TTFont(file).getBestCmap()) - latin
    slices = [own for each in japanese_slices() if (own := each & has)]
    if rest := has.difference(*slices):
        slices.insert(0, rest)
    with ProcessPoolExecutor(len(styles)) as pool:
        for done in [
            pool.submit(cut_mplus1, style, file, folder, slices) for style in styles
        ]:
            done.result()
    faces = [
        face("M PLUS 1", style, f"m-plus-1/MPLUS1-{style}-{number:03}.woff2", own)
        for style in styles
        for number, own in enumerate(slices)
    ]
    licence(mplus1_at, folder)

    folder = empty(fonts / "m-plus-1p")
    for style in styles:
        name = f"MPLUS1p-{style}.ttf"
        file = source(f"{mplus1p_at}/{name}", name)
        lacking = {each for each in TTFont(file).getBestCmap() if each >= 0x20}
        lacking -= has | latin
        signs = {each for each in lacking if each >= 0x2000}
        for part, own in (("letters", lacking - signs), ("signs", signs)):
            name = f"MPLUS1p-{style}-{part}.woff2"
            cut(file, own, folder / name)
            faces.append(face("M PLUS 1p", style, f"m-plus-1p/{name}", own))
    licence(mplus1p_at, folder)
    sheet("fonts-ja.css", faces)


if __name__ == "__main__":
    make_mplus(make_outfit())
