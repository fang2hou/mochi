# Parts for agents, voice and time

Read before you change a part of the groups conversation, agents, evidence or voice, or one that draws time to scale.

## Conversation

- What opens below an `ActivityRow` begins 8 px under its hover ground and has no ground of its own, unless it is a surface such as a terminal or code: its text stands under the words of the line, and beside a tool call runs the line of `agent-steps`, drawn once.
- The button back to the latest message keeps away while something in the thread has the focus and is in view, and stands in the middle, at the end or at the start, wherever it covers nothing one can press and no foot that stays in view (`chat-latest.ts`). Where no place is free it does not show.
- Where an agent is writing a work, `data-writing` marks the place for the view to follow.

## Sources

- The source comes to the sentence (`TracedText`): its very words lie on one sheet with the sentence, right below it and over the lines that follow, so no line of the text moves and the eye has nowhere to go. The sheet cuts no line and no control in two (`sheet-shape.ts`), stays in the window or in what scrolls around the text, above the sentence where there is no room below, and scrolls a long quote inside itself. The quote alone scrolls: the line that names its place stays in view below it, with the buttons to the sentences beside it at its end, and no line of theirs is empty.
- Only the words that carry each other are on gold, in sentence and quote. Before a press a small quote mark says that there is a source; of what AI wrote only the unsure stands out, as assumed or missing.
- A thread joins the places a change touches over a distance: it runs down the padding of the card, so no text moves in for it, is worked out in `thread-path.ts`, crosses no letters, and there is one at a time; an open source goes before it.
- What somebody wrote by hand is replaced only by a press on that very change (`own` of `ProposedChange`), never by the one that takes all. What is unintelligible in a recording is shown as missing, and nobody who speaks is named or numbered.

## Voice

- A voice moves only what stands for it, by transforms, and nothing renders for it: a part takes its `level` as a function that is asked once per frame (`voice-motion`). While nobody speaks there is a quiet breath at most. No part asks for a microphone, records or plays.
- The mochi of `voice-avatar` is drawn flat: an even body, a shade that stays close to the edge and is widest at the foot, and one plain shadow below. They lie at the same places in white and in colour, so in the change only their colours move. The gloss, a crisp arc and a dot, belongs to the coloured one alone. No run through the body, no glow, no light that comes back from below; the shade is a deeper tone of the body, never grey, and broader the smaller the mochi is, or it would look like a line.
- It speaks in the highlight of the theme, which its sheet works out from `--color-accent-fill` for any hue: honey in ink and gold, and only near yellow does the shade turn its hue. White, it has the warmth of the paper. In the dark every white mochi is `--color-dough`, the same warm cream in every theme, and its shade is a deeper dough, never the black around it. A colour as pale as paper is worked out in `oklab`, for Chrome forgets its hue in `oklch`.

## Time

- It is drawn true to scale, so that a short change is seen before it is read: a strand gets thin where time is short (`trip-gaps.ts`), and free time is the ground that shines through where no calendar lies over it (`availability-times.ts`).
- A calendar of somebody else says free or busy and never what for, and who is missing is named at the place.
