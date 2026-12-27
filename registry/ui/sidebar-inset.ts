import { still } from "./glide";

// Where a box begins, from the edge the sidebar stands at, and how wide it is.
export interface Span {
  readonly start: number;
  readonly width: number;
}

// How far a box laid out in the wide page has to stand from its place to be where it is in the narrow one. What gets
// another width is held by its letters: at their start, or in their middle.
export const shiftBetween = (
  wide: Span,
  narrow: Span,
  isCentred = false,
): number =>
  narrow.start - wide.start + (isCentred ? (narrow.width - wide.width) / 2 : 0);

const roundingPx = 1;
// Narrower boxes go as one, whatever happens in them.
const leastOpened = 0.4;

interface Piece {
  readonly element: HTMLElement;
  readonly shift: number;
  readonly area: number;
}

const spanIn = (content: HTMLElement) => {
  const whole = content.getBoundingClientRect();
  const isMirrored = getComputedStyle(content).direction === "rtl";
  return (box: DOMRect): Span => ({
    start: isMirrored ? whole.right - box.right : box.left - whole.left,
    width: box.width,
  });
};

const hasText = (element: Element) =>
  [...element.childNodes].some(
    (node) => node instanceof Text && node.data.trim() !== "",
  );

// What has no box of its own hands on what is in it.
const childrenOf = (element: Element): readonly HTMLElement[] =>
  [...element.children]
    .filter((child) => child instanceof HTMLElement)
    .flatMap((child) =>
      child.childElementCount > 0 &&
      child.getClientRects().length === 0 &&
      getComputedStyle(child).display === "contents"
        ? childrenOf(child)
        : [child],
    );

// The wide boxes of the page and what stands in them, but nothing further in.
function boxesOf(content: HTMLElement): Map<HTMLElement, DOMRect> {
  const least = content.getBoundingClientRect().width * leastOpened;
  const boxes = new Map<HTMLElement, DOMRect>();
  let around: readonly HTMLElement[] = [content];
  while (around.length > 0) {
    const within = around.flatMap(childrenOf);
    around = within.filter((element) => {
      const box = element.getBoundingClientRect();
      boxes.set(element, box);
      return box.width > least && box.top < innerHeight && !hasText(element);
    });
  }
  return boxes;
}

// Columns side by side would run into each other if each went its own way.
const areBeside = (boxes: readonly DOMRect[]) =>
  boxes.some((one) =>
    boxes.some(
      (other) =>
        one.right <= other.left + roundingPx &&
        one.top < other.bottom &&
        other.top < one.bottom,
    ),
  );

// A word in a line stands still under any transform.
const isWord = (element: Element) =>
  getComputedStyle(element).display === "inline";

const isCentred = (element: HTMLElement) =>
  (hasText(element) || [...element.children].some(isWord)) &&
  getComputedStyle(element).textAlign === "center";

// What keeps together on the way, each with its own shift. A part that goes along by itself has `data-own-way`.
function piecesOf(
  page: HTMLElement,
  content: HTMLElement,
  narrow: number,
  wide: number,
): readonly Piece[] {
  content.style.width = `${narrow}px`;
  const before = boxesOf(content);
  const spanBefore = spanIn(content);
  const spansBefore = new Map(
    [...before].map(([element, box]) => [element, spanBefore(box)]),
  );
  content.style.width = `${wide}px`;
  const after = boxesOf(content);
  const spanAfter = spanIn(content);
  const view = page.getBoundingClientRect();
  const isWidened = (element: HTMLElement) =>
    Math.abs(
      (after.get(element)?.width ?? 0) - (spansBefore.get(element)?.width ?? 0),
    ) > roundingPx;

  const piecesIn = (element: HTMLElement): readonly Piece[] => {
    const children = childrenOf(element);
    const isOpened =
      element === content ||
      (isWidened(element) &&
        children.length > 0 &&
        children.every(
          (child) =>
            after.has(child) && spansBefore.has(child) && !isWord(child),
        ) &&
        !areBeside(
          children.filter(isWidened).flatMap((child) => after.get(child) ?? []),
        ));
    if (isOpened) return children.flatMap(piecesIn);
    const was = spansBefore.get(element);
    const box = after.get(element);
    if (was === undefined || box === undefined) return [];
    const seen =
      Math.min(box.bottom, view.bottom) - Math.max(box.top, view.top);
    if (box.width === 0 || seen <= 0 || element.dataset["ownWay"] !== undefined)
      return [];
    const holdsMiddle = isWidened(element) && isCentred(element);
    const shift = shiftBetween(spanAfter(box), was, holdsMiddle);
    return [{ element, shift, area: box.width * seen }];
  };
  return piecesIn(content);
}

// The transitions of the sidebar and of what the page around it moves along.
const transitionsOf = (elements: Iterable<HTMLElement>) =>
  [...elements]
    .flatMap((element) => element.getAnimations())
    .filter((each) => each instanceof CSSTransition);

const endOf = ({ effect }: Animation) =>
  Number(effect?.getComputedTiming().endTime ?? 0);

const lengthOf = (value: string) => Number.parseFloat(value) || 0;

function roomIn(page: HTMLElement): number {
  const { paddingLeft, paddingRight } = getComputedStyle(page);
  return page.clientWidth - lengthOf(paddingLeft) - lengthOf(paddingRight);
}

// Heard on the page when it begins to move or turns round. What is laid out from the far edge of the page can go by
// `move` to where it will be once the page has its room of `to` px; until then it is laid out in a room of `laid` px.
export const pageMoves = "ui-page-moves";

export interface PageMoves {
  readonly laid: number;
  readonly to: number;
  // How far the page stands from its own edge, now and at the end.
  readonly shift: { readonly from: number; readonly to: number };
  readonly move: Animation;
}

export interface PageMove {
  // The sidebar has just begun to go or to come.
  readonly turn: () => void;
  readonly stop: () => void;
}

// A long page would be laid out in every frame while its box grows and shrinks. It is laid out once instead, as wide as
// the box is without the sidebar: before the box grows, or after it has shrunk. Meanwhile it only goes along, by the way
// of its largest piece, and what stands elsewhere, such as a title at the edge, makes up for the difference.
export function pageMove(
  page: HTMLElement,
  content: HTMLElement,
  places: ReadonlySet<HTMLElement>,
): PageMove {
  let going: Animation | undefined;
  let wide = 0;
  let narrow = 0;
  let main = 0;
  let pieces: readonly Piece[] = [];
  let aside: readonly Animation[] = [];

  const letGo = () => {
    for (const each of aside) each.cancel();
    aside = [];
  };
  const measure = (to: number) => {
    letGo();
    narrow = to;
    for (const { element } of pieces) element.removeAttribute("data-page-part");
    pieces = piecesOf(page, content, narrow, wide);
    main =
      pieces.reduce<Piece | undefined>(
        (largest, each) => (each.area > (largest?.area ?? 0) ? each : largest),
        undefined,
      )?.shift ?? 0;
    pieces = pieces.filter(
      ({ shift }) => Math.abs(shift - main) > roundingPx / 2,
    );
  };

  const stop = () => {
    if (going === undefined) return;
    going.onfinish = null;
    going.cancel();
    going = undefined;
    letGo();
    for (const { element } of pieces) element.removeAttribute("data-page-part");
    pieces = [];
    // Safari keeps what one reads in its place only where the page is laid out before its transform goes.
    content.style.width = "";
    void content.offsetHeight;
    page.removeAttribute("data-moving");
  };

  const turn = () => {
    const transitions = transitionsOf([page, ...places]);
    const sidebar = transitions.find(
      ({ transitionProperty }) => transitionProperty === "--sidebar-room",
    );
    if (sidebar === undefined || still()) {
      stop();
      return;
    }
    const before = going;
    const isWidening =
      sidebar.effect instanceof KeyframeEffect &&
      Number(sidebar.effect.getKeyframes().at(-1)?.["--sidebar-room"]) === 0;
    const now = getComputedStyle(content).getPropertyValue("--page-shift");
    const partsNow = new Map(
      pieces.map(({ element }) => [
        element,
        lengthOf(getComputedStyle(element).getPropertyValue("--part-shift")),
      ]),
    );
    const room = roomIn(page);

    // Where the box will be is asked of the transitions themselves, just before their end, which would take them away.
    const times = transitions.map(({ currentTime }) => currentTime);
    for (const each of transitions) each.currentTime = endOf(each) * 0.9999;
    const last = roomIn(page);
    for (const [index, each] of transitions.entries())
      each.currentTime = times[index] ?? 0;

    page.setAttribute("data-moving", isWidening ? "wider" : "narrower");
    // What gets narrower stays as wide as it is; what gets wider is laid out for its new width right here.
    if (before === undefined) {
      wide = isWidening ? last : room;
      measure(isWidening ? room : last);
    } else if (!isWidening && Math.abs(last - narrow) > roundingPx)
      measure(last);

    const from = before === undefined ? (isWidening ? main : 0) : lengthOf(now);
    const shift = isWidening ? 0 : main;
    const timing = {
      duration: endOf(sidebar),
      easing: sidebar.effect?.getTiming().easing ?? "linear",
      fill: "both",
    } as const;
    going = content.animate(
      [{ "--page-shift": `${from}px` }, { "--page-shift": `${shift}px` }],
      timing,
    );
    going.onfinish = stop;
    const partsBefore = aside;
    aside = pieces.map(({ element, shift: own }) => {
      const beside = own - main;
      const start =
        before === undefined
          ? isWidening
            ? beside
            : 0
          : (partsNow.get(element) ?? 0);
      element.setAttribute("data-page-part", "");
      return element.animate(
        [
          { "--part-shift": `${start}px` },
          { "--part-shift": `${isWidening ? 0 : beside}px` },
        ],
        timing,
      );
    });
    for (const each of partsBefore) each.cancel();
    const detail: PageMoves = {
      laid: wide,
      to: last,
      shift: { from, to: shift },
      move: going,
    };
    page.dispatchEvent(new CustomEvent(pageMoves, { detail }));
    if (before !== undefined) {
      before.onfinish = null;
      before.cancel();
    }
  };
  return { turn, stop };
}
