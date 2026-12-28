# Reactions

The white mochi as custom emoji for Slack: five meanings, each in two directions. In the first it acts and then its two eyes grow into the two signs. In the second the signs are dough themselves and move as bodies.

| Meaning      | It acts, then it says it                                             | The word is the mochi                                                  |
| ------------ | -------------------------------------------------------------------- | ---------------------------------------------------------------------- |
| 感謝         | `:mochi-kansha:` bows down to its hands and comes up blushing        | `:mochi-kansha-word:` both signs bow                                   |
| 対応中       | `:mochi-taiouchuu:` hammers on a keyboard until the drops fly        | `:mochi-taiouchuu-word:` 対 and 応 pound 中                            |
| 確認しました | `:mochi-kakunin:` reads two lines, nods, and a tick comes out        | `:mochi-kakunin-word:` a tick is stamped below                         |
| 了解         | `:mochi-ryoukai:` dozes, shoots upright, salutes and nods            | `:mochi-ryoukai-word:` slouches, stands to attention and nods          |
| 最高         | `:mochi-saikou:` presses itself flat, leaps and lands among sparkles | `:mochi-saikou-word:` crouches, and one sign leaps right after another |

`bun brand/reactions/make.ts` draws `emoji/` anew, with `resvg` and `ffmpeg` from Homebrew. A first argument makes only the names it is part of (`""` makes all), a second one is a folder for a page that shows them at 128, 44 and 22 px on both grounds, and a still sheet.

- `acting.ts` and `wording.ts` hold the two directions, `mochi.ts` and `lettering.ts` draw them, `springs.ts` moves them. Outline, face, light and shade are those of the mochi on the site, from `registry/ui/soft-shape.ts` and `voice-look.ts`.
- The first picture is the word at rest, for whoever has animation switched off. It stands in the middle of the picture by its ink.
- [Slack](https://slack.com/help/articles/206870177) takes square JPG, PNG and GIF files up to 128 KB, a GIF with 50 frames at most. `film.ts` holds both limits. A pixel of a GIF is there or not, so every edge has its own fine line and no fringe is left on either ground.

The signs are outlines from M PLUS Rounded 1c Medium, Copyright 2016 The Rounded M+ Project Authors, under the [SIL Open Font License 1.1](https://openfontlicense.org). `make-signs.py` writes them into `signs.ts`; a new sign is added there.
