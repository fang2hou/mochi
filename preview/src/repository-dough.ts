import { still } from "../../registry/ui/glide";
import { everyFrame } from "../../registry/ui/voice-motion";
import {
  type Aim,
  type Dough,
  isJoined,
  kneaded,
  type Lengths,
  outlineOf,
  rests,
  resting,
  smooth,
} from "./dividing";

export interface DoughParts {
  readonly root: HTMLElement;
  // What answers to the pointer between the pieces and around them.
  readonly area: HTMLElement;
  readonly plain: HTMLElement;
  readonly plainPath: SVGPathElement;
  readonly gradient: SVGLinearGradientElement;
  readonly goldStop: SVGStopElement;
  // Of the one form that divides, for a pointer that can hover.
  readonly word?: HTMLElement | null;
  readonly gold?: HTMLElement | null;
  readonly goldPath?: SVGPathElement | null;
  readonly goldContent?: HTMLElement | null;
  // Of the form for a finger, where the sign goes along with the end.
  readonly sign?: HTMLElement | null;
}

const half = 18;
const gap = 6;
const padAtWords = 10;
const roomToNeighbour = 8;
const opensAfterMs = 90;
const closesAfterMs = 200;
const showsInMs = 110;
const hidesInMs = 170;

const unseenAt = (value: number) => value.toFixed(3);

// The button for the repository: opens under the pointer and with the focus, and paints each frame of the way.
export function kneadRepository(parts: DoughParts): () => void {
  const { root, area, plain, word, gold, goldContent, sign } = parts;
  const closed = plain.offsetWidth;
  let lengths: Lengths = { closed, first: closed, second: closed, end: closed };
  let aim: Aim = "closed";
  let dough: Dough = resting(aim, lengths);
  let shown = 0;
  let isNear = false;
  let isFocused = false;
  let isWordy = false;
  let timer = 0;

  const isOut = () => shown > 0 && dough.end.at > closed + 2;

  function paint(isStill: boolean) {
    const { first, second, end } = dough;
    const holds = isJoined(dough, half);
    const outline = outlineOf(dough, half);
    parts.plainPath.setAttribute("d", outline.first);
    parts.goldPath?.setAttribute("d", outline.second);
    parts.goldPath?.setAttribute(
      "transform",
      `translate(${-lengths.second} ${half})`,
    );
    const middle = (first.at + second.at) / 2;
    const parted = second.at - first.at;
    // As wide as the gap once there is one, so that each piece is of one colour up to its tip.
    const reach = holds
      ? 2 + 14 * Math.sqrt(Math.min(Math.max(8 - parted, 0) / 48, 1))
      : 1;
    parts.gradient.setAttribute("x1", (middle - reach).toFixed(2));
    parts.gradient.setAttribute("x2", (middle + reach).toFixed(2));
    parts.goldStop.style.setProperty(
      "--gilding",
      unseenAt(smooth((parted + 42) / 44)),
    );
    root.style.setProperty("--dough-shown", unseenAt(shown));
    root.toggleAttribute("data-apart", aim === "divided" && !holds);
    const seen = isStill ? shown : 1;
    if (word) {
      const free = (holds ? end.at : first.at) - (lengths.first - padAtWords);
      word.style.opacity = unseenAt(isWordy ? smooth(free / 7) * seen : 0);
    }
    if (goldContent) {
      goldContent.style.opacity = unseenAt(smooth((parted + 12) / 14) * seen);
      const moved = (second.at - lengths.second + end.at - lengths.end) / 2;
      goldContent.style.transform = `translateX(${moved.toFixed(2)}px)`;
    }
    if (sign)
      sign.style.transform = `translateX(${(end.at - closed).toFixed(2)}px)`;
    const share = aim === "divided" ? 1 : Math.min(end.at / lengths.end, 1);
    area.style.transform = `scaleX(${share.toFixed(3)})`;
  }

  const loop = everyFrame(root, (passed) => {
    const isStill = still();
    const opens = aim !== "closed";
    if (isStill) {
      if (opens) dough = resting(aim, lengths);
    } else dough = kneaded(dough, aim, lengths, passed);
    // The body fades once it is back below the mark, and the pieces as they are where nothing moves.
    const goal =
      opens || (isNear && !isStill) || (!isStill && dough.end.at > closed + 5)
        ? 1
        : 0;
    shown =
      goal === 1
        ? Math.min(shown + passed / showsInMs, 1)
        : Math.max(shown - passed / hidesInMs, 0);
    const isThere = shown === goal && (isStill || rests(dough, aim, lengths));
    if (isThere) dough = resting(aim, lengths);
    root.toggleAttribute("data-out", shown > 0 && !(isThere && !opens));
    paint(isStill);
    return isThere ? Infinity : 0;
  });

  function measure() {
    if (!word || !gold || !goldContent) return;
    const padAtSign = goldContent.offsetLeft;
    const goldWidth = padAtSign + goldContent.offsetWidth + padAtWords;
    const wordy = padAtSign + word.offsetLeft + word.offsetWidth + padAtWords;
    const neighbour = root.closest("header")?.lastElementChild;
    const room =
      (neighbour?.getBoundingClientRect().left ?? Infinity) -
      root.getBoundingClientRect().left -
      roomToNeighbour;
    isWordy = wordy + gap + goldWidth <= room;
    const first = isWordy ? wordy : closed;
    const second = first + gap;
    lengths = { closed, first, second, end: second + goldWidth };
    gold.style.left = `${second}px`;
    gold.style.width = `${goldWidth}px`;
    area.style.width = `${lengths.end}px`;
  }

  function go(to: Aim) {
    window.clearTimeout(timer);
    if (to === aim) return;
    if (to === "divided") measure();
    aim = to;
    plain.style.width = to === "divided" ? `${lengths.first}px` : "";
    root.toggleAttribute("data-open", to === "divided");
    loop.wake();
  }

  function later(to: Aim, ms: number) {
    window.clearTimeout(timer);
    timer = window.setTimeout(() => go(to), ms);
  }

  const listening = new AbortController();
  const on = <Type extends keyof HTMLElementEventMap>(
    type: Type,
    hear: (event: HTMLElementEventMap[Type]) => void,
  ) => root.addEventListener(type, hear, { signal: listening.signal });

  if (gold) {
    on("pointerenter", ({ pointerType }) => {
      if (pointerType === "touch") return;
      isNear = true;
      if (isOut()) go("divided");
      else later("divided", opensAfterMs);
      loop.wake();
    });
    on("pointerleave", () => {
      isNear = false;
      if (!isFocused) later("closed", closesAfterMs);
      loop.wake();
    });
    on("focusin", ({ target }) => {
      isFocused = target instanceof Element && target.matches(":focus-visible");
      if (isFocused) go("divided");
    });
    on("focusout", ({ relatedTarget }) => {
      if (relatedTarget instanceof Node && root.contains(relatedTarget)) return;
      isFocused = false;
      if (!isNear) go("closed");
    });
  } else {
    on("pointerdown", () => go("stretched"));
    for (const type of ["pointerup", "pointercancel", "pointerleave"] as const)
      on(type, () => go("closed"));
  }

  return () => {
    window.clearTimeout(timer);
    listening.abort();
    loop.stop();
  };
}
