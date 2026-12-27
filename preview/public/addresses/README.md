# Sample addresses

What the examples of `address-field` read. The component itself brings no addresses and calls no service.

| File         | Holds                                                                                                                                | Source                                                                                                                                                                                                                                                            |
| ------------ | ------------------------------------------------------------------------------------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `japan.json` | All prefectures, cities, wards, towns and villages; districts with their postal codes for the 23 wards of Tokyo and nine more places | [Postal code data of Japan Post](https://www.post.japanpost.jp/service/search/zipcode/download/utf-zip.html), as of November 2026                                                                                                                                 |
| `service/`   | A small cut of the same, one file for each answer of a service                                                                       | The same                                                                                                                                                                                                                                                          |
| `china.json` | All provinces and their cities; districts and counties for eight of them                                                             | The public names of the administrative divisions, read from the open list [Administrative-divisions-of-China](https://github.com/modood/Administrative-divisions-of-China); nothing but names was taken, and the pinyin was added by script and corrected by hand |

Japan Post says of its data: 郵便番号データに限っては日本郵便株式会社は著作権を主張しません。自由に配布していただいて結構です。([使用・再配布・移植・改良について](https://www.post.japanpost.jp/service/search/zipcode/download/readme.html))

Floors of single buildings and codes for the rest of a city are left out. For an application take the whole and current data.
