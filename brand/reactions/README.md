# Reactions

The mochi as custom emoji for Slack. `emoji/` holds the files to upload, `svg/` the same drawings as outlines; of a moving one the first frame, which is also its still picture. Upload each under the name of its file.

| Name                | Word                 | What it does                                          |
| ------------------- | -------------------- | ----------------------------------------------------- |
| `:mochi-ryoukai:`   | 了解です             | Nods under the two signs                              |
| `:mochi-mitemasu:`  | 見ています           | Looks through a magnifying glass                      |
| `:mochi-ok:`        | 問題ありません       | Is pulled into a check mark, in matcha                |
| `:mochi-taiouchuu:` | 対応中です           | Is pounded with the mallet, in good spirits; it moves |
| `:mochi-kanryou:`   | 完了しました         | Sits beside the red stamp 済                          |
| `:mochi-arigatou:`  | ありがとうございます | Bows so deep that it tips over, in strawberry         |
| `:mochi-otsukare:`  | お疲れさまです       | Has melted in front of a cup of tea                   |
| `:mochi-onegai:`    | お願いします         | Asks with large eyes                                  |
| `:mochi-sugoi:`     | すごい               | Puffs up over the embers; it moves                    |
| `:mochi-sumimasen:` | すみません           | Small and flat, in soda                               |
| `:mochi-omachi:`    | 少々お待ちください   | Is an hourglass, with kinako for sand                 |
| `:mochi-omedetou:`  | おめでとうございます | Is a kagami mochi with its orange                     |

`bun brand/reactions/make.ts` draws them anew from `reactions.ts` and `parts.ts`, with Chrome and ffmpeg, and puts two pictures for judging them into `sheet/`, which is not checked in. Slack takes square PNG, JPG and GIF files under 128 KB, with 50 frames at most.

The signs are outlines from M PLUS Rounded 1c Black, Copyright 2016 The Rounded M+ Project Authors, under the [SIL Open Font License 1.1](https://openfontlicense.org). `make-signs.py` writes them into `signs.ts`; a new sign is added there.
