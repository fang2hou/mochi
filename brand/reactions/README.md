# Reactions

The mochi as custom emoji for Slack: five meanings in five directions, to choose one from.

| Direction | Idea                                                                                   |
| --------- | -------------------------------------------------------------------------------------- |
| `family`  | The dumplings of the site, with their light and their face. What they mean they become |
| `letters` | The word itself, in puffy signs that are squeezed into a box                           |
| `sweets`  | Each meaning is a Japanese sweet that says it by what it is                            |
| `crest`   | Flat, by compass and rule, light on ink inside a gold ring                             |
| `faces`   | So close that there is nothing but the face                                            |

| Name                | Word     |
| ------------------- | -------- |
| `:mochi-kansha:`    | 感謝     |
| `:mochi-taiouchuu:` | 対応中   |
| `:mochi-mimashita:` | 見ました |
| `:mochi-ryoukai:`   | 了解     |
| `:mochi-sugoi:`     | すごい   |

`bun brand/reactions/make.ts` draws `emoji/` and `svg/` anew from `parts.ts` and `directions/`, with Chrome, and puts two pictures for judging them into `sheet/`, which is not checked in. The colours are those the library works out for its themes. Slack takes square PNG, JPG and GIF files under 128 KB, with 50 frames at most.

The signs are outlines from M PLUS Rounded 1c Black, Copyright 2016 The Rounded M+ Project Authors, under the [SIL Open Font License 1.1](https://openfontlicense.org). `make-signs.py` writes them into `signs.ts`; a new sign is added there.
