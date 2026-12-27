# /// script
# requires-python = ">=3.13"
# dependencies = ["pypinyin==0.55.0"]
# ///
"""Writes the divisions of mainland China down to the districts, with their pinyin, for `addressList`."""

import json
import re
import urllib.request
from pathlib import Path

from pypinyin import lazy_pinyin

root = Path(__file__).resolve().parent.parent
target = root / "preview/public/addresses/china.json"

source = "https://raw.githubusercontent.com/modood/Administrative-divisions-of-China/c49d495b40ac73eb1a66f6eeae5f8fd10696f035/dist/pca-code.json"

kinds = {
    "直辖市": "北京市 天津市 上海市 重庆市",
    "省": "河北省 山西省 辽宁省 吉林省 黑龙江省 江苏省 浙江省 安徽省 福建省 江西省 山东省 河南省 湖北省 湖南省 广东省 海南省 四川省 贵州省 云南省 陕西省 甘肃省 青海省 台湾省",
    "自治区": "内蒙古自治区 广西壮族自治区 西藏自治区 宁夏回族自治区 新疆维吾尔自治区",
    "特别行政区": "香港特别行政区 澳门特别行政区",
}

# Rows that only hold the ones below together.
holders = {"市辖区", "县", "省直辖县级行政区划", "自治区直辖县级行政区划"}

# The dictionary reads these characters in their more usual way; in a name of a place they are said like this.
readings = {
    "长": "chang",
    "长子": "zhang zi",
    "都": "du",
    "什": "shi",
    "朝阳": "chao yang",
    "朝鲜": "chao xian",
    "勒": "le",
    "六合": "lu he",
    "六安": "lu an",
    "漯河": "luo he",
    "什邡": "shi fang",
    "荥经": "ying jing",
    "荥阳": "xing yang",
    "筠连": "jun lian",
    "繁峙": "fan shi",
    "洪洞": "hong tong",
    "马尾": "ma wei",
    "单县": "shan xian",
    "浚县": "xun xian",
    "南乐": "nan le",
    "民乐": "min le",
    "曾都": "zeng du",
    "涡阳": "guo yang",
    "塘厦": "tang xia",
    "大涌": "da chong",
    "犍为": "qian wei",
    "枞阳": "zong yang",
    "闵行": "min hang",
    "佛": "fo",
    "宕昌": "tan chang",
    "覃塘": "qin tang",
    "略": "lue",
}


def said(name: str) -> str:
    syllables = lazy_pinyin(name)
    for written, reading in readings.items():
        for found in re.finditer(written, name):
            syllables[found.start() : found.end()] = reading.split(" ")
    return " ".join(syllables)


# Zones that a statistical office counts and no division of the state.
def is_zone(row: dict) -> bool:
    return bool(
        re.search(r"开发区|工业园区|化工园区|产业园|示范区|实验区|管理区|创意园区|名胜区|食品区|新城$|生态园|行政委员会|滨海湾|松山湖|东莞港|热作学院", row["name"])
        or (row["name"].endswith("新区") and 71 <= int(row["code"][4:6]) < 80)
    )


def below(row: dict) -> list[dict]:
    places = []
    for child in row.get("children", []):
        if is_zone(child):
            continue
        if child["name"] in holders:
            places += below(child)
            continue
        place = {"name": child["name"], "reading": said(child["name"])}
        if children := below(child):
            place["children"] = children
        places.append(place)
    return places


def main() -> None:
    with urllib.request.urlopen(source) as answer:
        rows = {row["name"]: row for row in json.load(answer)}
    provinces = []
    for kind, names in kinds.items():
        for name in names.split(" "):
            place = {"name": name, "reading": said(name), "group": kind}
            if children := below(rows.get(name, {})):
                place["children"] = children
            provinces.append(place)
    lines = (json.dumps(place, ensure_ascii=False, separators=(",", ":")) for place in provinces)
    target.write_text("[\n" + ",\n".join(lines) + "\n]\n", encoding="utf-8")


main()
