# Reactions

The mochi as custom emoji for Slack: five meanings, each acted out so that it is meant to be named without being told, and each once more with its word.

| Name                | Word         | Act                                              |
| ------------------- | ------------ | ------------------------------------------------ |
| `:mochi-kansha:`    | 感謝         | Hands pressed together, eyes closed, two hearts  |
| `:mochi-taiouchuu:` | 対応中       | With a headband at the laptop, sweating          |
| `:mochi-kakunin:`   | 確認しました | A paper with its check, and the magnifying glass |
| `:mochi-ryoukai:`   | 了解です     | A salute                                         |
| `:mochi-saikou:`    | 最高です     | Thrown back in awe before a burst of light       |

`:mochi-kansha-word:` and so on are the same with the word. Those of 対応中 and 最高です move.

`bun brand/reactions/make.ts` draws `emoji/` and `svg/` anew from `acts/`, `figure.ts` and `parts.ts`, with Chrome and ffmpeg, and puts two pictures for judging them into `sheet/`, which is not checked in. `guesses.json` holds what a model that knew nothing took them for in a blind test; whoever changes an act shows it to somebody new. The colours are those the library works out for its themes. Slack takes square PNG, JPG and GIF files under 128 KB, with 50 frames at most.

The signs are outlines from M PLUS Rounded 1c Black, Copyright 2016 The Rounded M+ Project Authors, under the [SIL Open Font License 1.1](https://openfontlicense.org). `make-signs.py` writes them into `signs.ts`; a new sign is added there.
