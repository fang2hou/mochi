import { still } from "./glide";
import { tokenMs } from "./presence";
import {
  isSpaced,
  type Letter,
  lettersOf,
  moves,
  passageTo,
  type Passage,
  seenAt,
  type Spot,
} from "./text-diff";
import { type Step, together } from "./together";

const highlightName = "ui-text-morph";

// The letters of the text itself that others stand in for. One for the page, as the browser knows it by its name.
function coveredLetters(): Highlight | undefined {
  if (!("highlights" in CSS) || typeof Highlight === "undefined")
    return undefined;
  const known = CSS.highlights.get(highlightName);
  if (known !== undefined) return known;
  const made = new Highlight();
  CSS.highlights.set(highlightName, made);
  return made;
}

interface Room {
  readonly width: number;
  readonly height: number;
}

export interface SeenText extends Room {
  // It has less room than it needs and ends in an ellipsis.
  readonly cut: boolean;
  readonly passage: Passage;
  // The letters that go keep the look they had.
  readonly color: string;
  readonly weight: string;
  // Where in the window its places are counted from.
  readonly left: number;
  readonly top: number;
  // How much smaller it is drawn than it is laid out.
  readonly scale: number;
}

// The share of the em that `text-autospace` sets between a digit or a Latin letter and an ideograph.
const autospace = 1 / 8;

let gapLeads: boolean | undefined;

// Safari counts the gap to the letter after it, Chrome to the one before. A letter that is drawn alone has none.
function doesGapLead(stage: HTMLElement): boolean {
  if (gapLeads !== undefined) return gapLeads;
  const probe = document.createElement("span");
  probe.textContent = "国国1";
  probe.style.cssText =
    "font-size: 40px; text-autospace: normal; visibility: hidden";
  stage.append(probe);
  const range = document.createRange();
  const letters = probe.firstChild ?? probe;
  const widthOf = (at: number) => {
    range.setStart(letters, at);
    range.setEnd(letters, at + 1);
    return range.getBoundingClientRect().width;
  };
  const [plain, beforeDigit] = [widthOf(0), widthOf(1)];
  probe.remove();
  if (plain === 0) return false;
  gapLeads = beforeDigit - plain < 2;
  return gapLeads;
}

// Where each letter of a text stands, counted from `origin`.
export function lettersIn(
  text: Text | undefined,
  origin: DOMRect,
  scale: number,
  style: CSSStyleDeclaration,
  stage: HTMLElement,
): readonly Letter[] {
  const range = document.createRange();
  const isSet =
    style.getPropertyValue("text-autospace") === "normal" && doesGapLead(stage);
  const gap = isSet ? Number.parseFloat(style.fontSize) * autospace : 0;
  let end = 0;
  let last = { text: "", top: 0 };
  return lettersOf(text?.data ?? "").map((letter): Letter => {
    if (text !== undefined) range.setStart(text, end);
    end += letter.length;
    if (text !== undefined) range.setEnd(text, end);
    const place = range.getBoundingClientRect();
    const isAfterGap =
      Math.abs(place.top - last.top) < 1 && isSpaced(last.text, letter);
    const lead = isAfterGap ? gap : 0;
    last = { text: letter, top: place.top };
    const spot = {
      x: (place.left - origin.left) / scale + lead,
      y: (place.top - origin.top) / scale,
      ink: 1,
    };
    return {
      text: letter,
      width: place.width / scale - lead,
      height: place.height / scale,
      from: spot,
      to: spot,
    };
  });
}

function measure(
  root: HTMLElement,
  stage: HTMLElement,
  text: Text | undefined,
): SeenText {
  const box = root.getBoundingClientRect();
  // In a text of several lines the first may begin further in than the box of them all.
  const origin = stage.getBoundingClientRect();
  const style = getComputedStyle(root);
  // A control that is being pressed is smaller than its layout.
  const scale = box.width / Number.parseFloat(style.width) || 1;
  const letters = lettersIn(text, origin, scale, style, stage);
  return {
    passage: { letters, leaving: [] },
    width: box.width / scale,
    height: box.height / scale,
    cut: root.scrollWidth > root.clientWidth,
    color: style.color,
    weight: style.fontWeight,
    left: origin.left,
    top: origin.top,
    scale,
  };
}

function movedBy(x: number, y: number, { letters, leaving }: Passage): Passage {
  const spot = (at: Spot): Spot => ({ ...at, x: at.x + x, y: at.y + y });
  const move = (letter: Letter): Letter => ({
    ...letter,
    from: spot(letter.from),
    to: spot(letter.to),
  });
  return { letters: letters.map(move), leaving: leaving.map(move) };
}

const isSame = (one: number, other: number) => Math.abs(one - other) < 0.05;

// Letters that go the same way side by side are one piece, drawn together as in the text.
function piecesOf(
  letters: readonly Letter[],
  isDrawn: (letter: Letter) => boolean,
): readonly (readonly Letter[])[] {
  const pieces: Letter[][] = [];
  let last: Letter | undefined;
  for (const letter of letters) {
    if (!isDrawn(letter)) {
      last = undefined;
      continue;
    }
    const joins =
      last !== undefined &&
      isSame(last.to.y, letter.to.y) &&
      Math.abs(last.to.x + last.width - letter.to.x) < 1 &&
      isSame(last.from.x - last.to.x, letter.from.x - letter.to.x) &&
      isSame(last.from.y - last.to.y, letter.from.y - letter.to.y) &&
      last.from.ink === letter.from.ink &&
      last.to.ink === letter.to.ink;
    if (joins) pieces.at(-1)?.push(letter);
    else pieces.push([letter]);
    last = letter;
  }
  return pieces;
}

type Look = Readonly<Partial<Record<"color" | "fontWeight", string>>>;

interface DrawnLetters {
  // As in `PassageWay`: the place the letters are counted from glides by this much.
  readonly drift?: number;
  readonly isDrawn?: (letter: Letter) => boolean;
}

export function drawLetters(
  stage: HTMLElement,
  letters: readonly Letter[],
  look: Look,
  timing: KeyframeAnimationOptions,
  { drift = 0, isDrawn = moves }: DrawnLetters = {},
): readonly Animation[] {
  return piecesOf(letters, isDrawn)
    .filter((piece) => piece.some(({ text }) => text.trim() !== ""))
    .flatMap((piece) => {
      const [first] = piece;
      if (first === undefined) return [];
      const { from, to, height } = first;
      const element = document.createElement("span");
      element.textContent = piece.map((letter) => letter.text).join("");
      Object.assign(element.style, {
        left: `${to.x}px`,
        top: `${to.y}px`,
        lineHeight: `${height}px`,
        ...look,
      });
      stage.append(element);
      return element.animate(
        [
          {
            // In the same frame as the glide it makes up for, which is one of the layout.
            ...(drift !== 0 && { left: `${from.x}px` }),
            translate: `${drift === 0 ? from.x - to.x : 0}px ${from.y - to.y}px`,
            opacity: from.ink,
          },
          {
            ...(drift !== 0 && { left: `${to.x}px` }),
            translate: "0px 0px",
            opacity: to.ink,
          },
        ],
        timing,
      );
    });
}

export interface LetterTransition {
  // What the eye sees at this moment, asked for before the page changes.
  readonly seen: () => SeenText | undefined;
  // The text has changed: its letters go on from there.
  readonly pass: (seen: SeenText, inPlace?: boolean) => void;
  // The same, for a text that stood in another element until now.
  readonly arrive: (seen: SeenText) => void;
  readonly end: () => void;
}

let waiting: Step[] = [];

// All texts that change in one update are measured together, before the next paint.
function withOthers(step: Step) {
  waiting.push(step);
  if (waiting.length > 1) return;
  queueMicrotask(() => {
    const steps = waiting;
    waiting = [];
    together(steps);
  });
}

export function letterTransition(
  root: HTMLElement,
  text: HTMLElement,
  stage: HTMLElement,
): LetterTransition {
  let running:
    | {
        readonly passage: Passage;
        readonly clock: Animation;
        readonly animations: readonly Animation[];
        readonly ranges: readonly Range[];
        readonly room: (share: number) => Room;
        readonly cut: boolean;
        readonly color: string;
        readonly weight: string;
        readonly scale: number;
      }
    | undefined;
  // What was seen before a change that has not been measured yet.
  let next: SeenText | undefined;

  const written = () =>
    text.firstChild instanceof Text ? text.firstChild : undefined;

  const end = () => {
    next = undefined;
    if (running === undefined) return;
    const { animations, ranges } = running;
    running = undefined;
    for (const range of ranges) coveredLetters()?.delete(range);
    for (const animation of animations) animation.cancel();
    stage.replaceChildren();
    text.classList.remove("ui-content");
  };

  const seen = () => {
    if (next !== undefined) return next;
    if (root.getClientRects().length === 0) return undefined;
    if (running === undefined) return measure(root, stage, written());
    const share = running.clock.effect?.getComputedTiming().progress ?? 1;
    const { left, top } = stage.getBoundingClientRect();
    return {
      passage: seenAt(share, running.passage),
      ...running.room(share),
      cut: running.cut,
      color: running.color,
      weight: running.weight,
      scale: running.scale,
      left,
      top,
    };
  };

  const pass = (before: SeenText, inPlace = false) => {
    end();
    if (still()) return;
    next = before;
    withOthers(() => {
      if (next !== before) return undefined;
      next = undefined;
      return begin(before, inPlace);
    });
  };

  const begin = (before: SeenText, inPlace: boolean): Step | undefined => {
    const now = written();
    const covered = coveredLetters();
    // Letters filled by the light of `ShimmerText` cannot be covered; they change at once.
    const filled =
      getComputedStyle(text).getPropertyValue("-webkit-text-fill-color") ===
      "rgba(0, 0, 0, 0)";
    if (covered === undefined || filled) return undefined;
    const after = measure(root, stage, now);
    const timing: KeyframeAnimationOptions = {
      duration: tokenMs("--duration-screen", document),
      easing:
        getComputedStyle(root).getPropertyValue("--ease-in-out").trim() ||
        "ease-in-out",
      fill: "both",
    };

    // What stands around the text glides along with its end; in running text it could be pushed into another line.
    const inLine = getComputedStyle(root).display === "inline";
    const wider = inLine ? 0 : before.width - after.width;
    const higher = inLine ? 0 : before.height - after.height;
    const cut = before.cut || after.cut;
    return () => {
      const clock = root.animate(
        {
          ...(!isSame(wider, 0) && {
            marginInlineEnd: [`${wider}px`, "0px"],
          }),
          ...(!isSame(higher, 0) && {
            marginBlockEnd: [`${higher}px`, "0px"],
          }),
        },
        { ...timing, composite: "add" },
      );
      const whole = [clock];
      // A title that has room for both texts must neither cut off the letters that go nor
      // give way to the room that is still that of the old text.
      if (!cut)
        whole.push(
          root.animate(
            {
              overflow: ["visible", "visible"],
              flexShrink: ["0", "0"],
              maxWidth: ["none", "none"],
            },
            timing,
          ),
        );
      return () => {
        // A text that is centred or at the end of its room glides with it, and its letters are counted from there.
        const drift = isSame(wider, 0)
          ? 0
          : (after.left - stage.getBoundingClientRect().left) / after.scale;

        const passage = passageTo(before.passage, after.passage.letters, {
          drift,
          inPlace,
        });
        return () => {
          const then = { color: before.color, fontWeight: before.weight };
          // A letter that stays but looks different now loses its old look over the new one.
          const turned =
            before.color === after.color && before.weight === after.weight
              ? []
              : passage.letters
                  .filter(({ from }) => from.ink === 1)
                  .map((letter) => ({
                    ...letter,
                    to: { ...letter.to, ink: 0 },
                  }));
          const animations = [
            ...drawLetters(stage, passage.leaving, then, timing, { drift }),
            ...drawLetters(stage, passage.letters, {}, timing, { drift }),
            ...drawLetters(stage, turned, then, timing, { drift }),
          ];

          // Safari seeks a highlight in text that cannot be marked in the next text that can, and hides that one instead.
          text.classList.add("ui-content");
          const ranges: Range[] = [];
          let place = 0;
          for (const letter of passage.letters) {
            if (now !== undefined && moves(letter)) {
              const range = document.createRange();
              range.setStart(now, place);
              range.setEnd(now, place + letter.text.length);
              covered.add(range);
              ranges.push(range);
            }
            place += letter.text.length;
          }

          running = {
            passage,
            clock,
            animations: [...animations, ...whole],
            ranges,
            cut,
            color: after.color,
            weight: after.weight,
            scale: after.scale,
            room: (share) => ({
              width: after.width + wider * (1 - share),
              height: after.height + higher * (1 - share),
            }),
          };
          clock.onfinish = end;
          return undefined;
        };
      };
    };
  };

  const arrive = (before: SeenText) => {
    const { left, top } = stage.getBoundingClientRect();
    pass({
      ...before,
      passage: movedBy(before.left - left, before.top - top, before.passage),
    });
  };

  return { seen, pass, arrive, end };
}
