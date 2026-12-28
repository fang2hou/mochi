# Reactions

The white mochi as custom emoji for Slack. Each one acts for a moment, then its eyes grow into the word and its body into the ground behind it. The names are typed as they are written: `:mochi-ryoukai:`.

| Word     | Name                | It says                      | What the mochi does                              |
| -------- | ------------------- | ---------------------------- | ------------------------------------------------ |
| 了解     | `mochi-ryoukai`     | Got it, among colleagues     | Shoots up out of a nap and salutes               |
| 承知     | `mochi-shouchi`     | Certainly, politely          | Bows from the waist, a hand on its breast        |
| 確認 ✓   | `mochi-kakunin`     | I have read and checked it   | Reads along a line, and its mouth becomes a tick |
| OK       | `mochi-ok`          | Fine, go ahead               | Makes a ring of both arms                        |
| いいね   | `mochi-iine`        | I like it                    | Holds up a thumb                                 |
| 賛成     | `mochi-sansei`      | I agree                      | Raises an arm, twice                             |
| ぜひ     | `mochi-zehi`        | Yes, please do               | Hops nearer with its fists at its cheeks         |
| 感謝     | `mochi-kansha`      | Thank you                    | Looks at you, bows, comes up beaming             |
| 助かる   | `mochi-tasukaru`    | That is a real help          | Shivers with strain, then melts                  |
| 把握     | `mochi-haaku`       | I know about it now          | Leans in thought, starts, nods twice             |
| 恐縮     | `mochi-kyoushuku`   | Sorry for the trouble        | Lies flat on the ground and trembles             |
| 学び     | `mochi-manabi`      | I have learned something     | Reads a book and looks up with bright eyes       |
| 対応中   | `mochi-taiouchuu`   | I am working on it           | Types, hands low at the keys                     |
| 確認中   | `mochi-kakuninchuu` | I am looking into it         | Searches with a magnifying glass                 |
| 見てます | `mochi-mitemasu`    | I am following this          | Peeks over the lower edge                        |
| 完了     | `mochi-kanryou`     | Done                         | Rolls over once and throws up its arms           |
| 保留     | `mochi-horyuu`      | On hold                      | Leaps and stays in the air                       |
| お待ちを | `mochi-omachi`      | One moment, please           | Holds the flat of its hand out at you            |
| 会議中   | `mochi-kaigichuu`   | In a meeting                 | Splits into three, who speak in turn             |
| 離席     | `mochi-riseki`      | Away from the desk           | Hops out of the picture and back in              |
| 質問     | `mochi-shitsumon`   | I have a question            | Becomes the dot of a question mark               |
| 相談     | `mochi-soudan`      | Can we talk about it         | Splits into two who put their heads together     |
| 至急     | `mochi-shikyuu`     | Urgent                       | Runs until the drops fly                         |
| 最高     | `mochi-saikou`      | Superb                       | Presses itself flat and leaps among sparkles     |
| さすが   | `mochi-sasuga`      | Just what one expects of you | Claps                                            |
| お疲れ様 | `mochi-otsukare`    | Thanks for your work         | Holds out a cup of tea                           |
| 祝       | `mochi-iwai`        | Congratulations              | Goes off like a cracker                          |
| 応援     | `mochi-ouen`        | We are behind you            | Swings both arms from side to side               |
| お大事に | `mochi-odaijini`    | Get well soon                | Sleeps under a blanket, a cloth on its brow      |
| 笑       | `mochi-wara`        | Funny                        | Rolls about laughing                             |
| 泣       | `mochi-naki`        | Sad, or moved                | Cries a pool                                     |
| なんと   | `mochi-nanto`       | I did not expect that        | Shoots up thin with fright                       |

## What the colours say

The ground behind a word has one meaning over the whole set, and a new word takes the one it belongs to.

| Ground          | It stands for                                          |
| --------------- | ------------------------------------------------------ |
| Green, `yomogi` | Agreed, checked, done                                  |
| Blue, `sora`    | Understood                                             |
| White, `white`  | Work that goes on, rests, or somebody away             |
| Orange, `mikan` | Something is wanted of you: an answer, haste, patience |
| Pink, `sakura`  | Thanks, apology and sympathy                           |
| Gold, `kinako`  | Praise and high spirits                                |

## Adding them to Slack

Unpack the files, open the emoji menu of a message, choose to add an emoji, upload a file and give it the name of the file. Every reaction is uploaded by itself. Whether members may do so is a setting of the workspace.

[Slack](https://slack.com/help/articles/206870177) takes square JPG, PNG and GIF files up to 128 KB, a GIF with 50 frames at most. `film.ts` holds both limits and the test looks at every file.

## Making another one

1. Add an entry to a file in `set/`: a name, the word in one row or two, its ground, and the act. An act is a list of what the body does and when, such as `squash: [[0.03, 0.6, firm], [0.28, 1.3, lively]]`; the springs do the rest, and the way back to the word comes by itself. `Pose` in `mochi.ts` names all a body can do, `moves.ts` has leaps and swings, `things.ts` the few props.
2. The act differs from all others and leans to the meaning already. The body says it; a prop is for what a body cannot say, one at most, and in no more than a third of the set.
3. A sign that is not in `signs.ts` yet is added to `SIGNS` in `make-signs.py`, which writes the file from the font.
4. `bun brand/reactions/make.ts <name>` draws it, several with commas between them. `bun brand/reactions/make.ts "" <folder>` draws all and writes into the folder a page with every one at 128, 44 and 22 px on both grounds, a still sheet, and one archive for the upload. It needs `resvg` and `ffmpeg` from Homebrew.
5. Look at it at 22 px, on white and on dark, then `bun test brand/reactions`.

The first picture is the word at rest, for whoever has animation switched off, and stands in the middle by its ink. A word of three signs or more stands in two rows. A sign full of strokes gets finer ones, so that they stay apart. A pixel of a GIF is there or not, so each edge has its own fine line, and no fringe is left on either ground.

Outline, face, light and shade are those of the mochi on the site, from `registry/ui/soft-shape.ts` and `voice-look.ts`. The signs are outlines from M PLUS Rounded 1c Medium, Copyright 2016 The Rounded M+ Project Authors, under the [SIL Open Font License 1.1](https://openfontlicense.org).
