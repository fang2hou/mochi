import { linesOf, roundCornersOf, type SelectedLine } from "./selected-lines";
import "./selection-drawing.css";

const outset = 2;

function textsIn(range: Range): Text[] {
  const root = range.commonAncestorContainer;
  if (root instanceof Text) return [root];
  const walker = root.ownerDocument?.createTreeWalker(
    root,
    NodeFilter.SHOW_TEXT,
  );
  const texts: Text[] = [];
  while (walker?.nextNode())
    if (range.intersectsNode(walker.currentNode))
      texts.push(walker.currentNode as Text);
  return texts;
}

function piecesOf(range: Range, scale: number): SelectedLine[] {
  const view = range.startContainer.ownerDocument?.defaultView ?? window;
  return textsIn(range).flatMap((text) => {
    const part = text.ownerDocument.createRange();
    part.selectNodeContents(text);
    if (text === range.startContainer) part.setStart(text, range.startOffset);
    if (text === range.endContainer) part.setEnd(text, range.endOffset);
    const parent = text.parentElement;
    const lineHeight =
      parent === null
        ? Number.NaN
        : Number.parseFloat(view.getComputedStyle(parent).lineHeight);
    return [...part.getClientRects()].map(
      ({ left, right, top, bottom, height }) => {
        const over = ((lineHeight * scale || height) - height) / 2;
        return { left, right, top: top - over, bottom: bottom + over };
      },
    );
  });
}

// Draws the lines of a range into a layer behind its text, because a native selection cannot have round corners.
export function drawSelection(
  layer: HTMLElement,
  range: Range | undefined,
): void {
  if (range === undefined) {
    layer.replaceChildren();
    return;
  }
  const page = layer.ownerDocument;
  const frame = layer.getBoundingClientRect();
  // The text may stand in something that is scaled while it opens.
  const scale = frame.width / layer.offsetWidth || 1;
  const pixel = page.defaultView?.devicePixelRatio ?? 1;
  const snap = (value: number) => Math.round(value * pixel) / pixel;
  const lines = linesOf(piecesOf(range, scale)).map((line) => ({
    left: snap((line.left - frame.left) / scale - outset),
    right: snap((line.right - frame.left) / scale + outset),
    top: snap((line.top - frame.top) / scale),
    bottom: snap((line.bottom - frame.top) / scale),
  }));
  layer.replaceChildren(
    ...lines.map((line, index) => {
      const mark = page.createElement("span");
      mark.className = "ui-selection-drawing__line";
      Object.assign(mark.style, {
        left: `${line.left}px`,
        top: `${line.top}px`,
        width: `${line.right - line.left}px`,
        height: `${line.bottom - line.top}px`,
        borderRadius: roundCornersOf(line, lines[index - 1], lines[index + 1])
          .map((isRound) => (isRound ? "var(--radius-tag)" : "0"))
          .join(" "),
      });
      return mark;
    }),
  );
}

// Asks for a new drawing in the frame in which the selection changes. A pointer move changes it in the frame it arrives
// in, and its event only after that frame. What is selected has to be measured anew when its letters may have changed.
export function followSelection(
  pressed: HTMLElement | Document,
  paint: () => void,
  measure: () => void,
): () => void {
  const page = pressed instanceof Document ? pressed : pressed.ownerDocument;
  const view = page.defaultView ?? window;
  let frame = 0;
  let held = false;
  const watch = () => {
    paint();
    frame = held ? view.requestAnimationFrame(watch) : 0;
  };
  const soon = () => {
    view.cancelAnimationFrame(frame);
    frame = view.requestAnimationFrame(watch);
  };
  const press = () => {
    held = true;
    soon();
  };
  const release = () => {
    held = false;
    soon();
  };
  const listening = new AbortController();
  const { signal } = listening;
  page.addEventListener("selectionchange", paint, { signal });
  page.fonts.addEventListener("loadingdone", measure, { signal });
  view.addEventListener("resize", measure, { signal });
  page.addEventListener("pointerup", release, { capture: true, signal });
  page.addEventListener("pointercancel", release, { capture: true, signal });
  pressed.addEventListener("pointerdown", press, { capture: true, signal });
  pressed.addEventListener("keydown", soon, { capture: true, signal });
  return () => {
    view.cancelAnimationFrame(frame);
    listening.abort();
  };
}
