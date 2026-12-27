# Addresses

What the examples of `address-field` read. The component itself brings no addresses and calls no service. `mise run addresses` writes all of it anew.

| File                        | Holds                                                                                          | Written by                   | As of         |
| --------------------------- | ---------------------------------------------------------------------------------------------- | ---------------------------- | ------------- |
| `japan/index.json`          | Prefectures, cities, wards, towns and villages, and with which digits the codes of each begin  | `tooling/addresses.ts`       | November 2026 |
| `japan/01.json` … `47.json` | Every district of a prefecture with its reading and its postal code or codes                   | the same                     | November 2026 |
| `japan/01-special.json` …   | The codes of single buildings and offices: the place, the number and the building, but no name | the same                     | November 2026 |
| `china.json`                | All provinces, cities, districts and counties of mainland China with their pinyin              | `tooling/addresses-china.py` | see below     |

A page loads the index at the first touch of a field, then the one prefecture it needs; the special codes only when no district has the code.

## Sources

- Japan: the [postal codes of the districts](https://www.post.japanpost.jp/service/search/zipcode/download/utf-zip.html) and of [offices](https://www.post.japanpost.jp/zipcode/dl/jigyosyo/index-zip.html). Japan Post says of the first: 郵便番号データに限っては日本郵便株式会社は著作権を主張しません。自由に配布していただいて結構です。 ([使用・再配布・移植・改良について](https://www.post.japanpost.jp/service/search/zipcode/download/readme.html)), and of the second the same, without asking for permission ([readme](https://www.post.japanpost.jp/zipcode/dl/jigyosyo/readme.html)).
- China: the public names of the administrative divisions, from the open list [Administrative-divisions-of-China](https://github.com/modood/Administrative-divisions-of-China) at the commit named in the script. Nothing but names was taken; the pinyin is added by the script, with a table of corrections.
