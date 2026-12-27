import { still } from "./glide";
import { tokenMs } from "./presence";

const token = (element: Element, name: string) =>
  getComputedStyle(element).getPropertyValue(name).trim() || "ease-out";

// Over everything else of the place it is in; what is outside an open native dialog would lie below it.
const layerOf = (element: Element): HTMLElement =>
  element.closest<HTMLElement>("dialog[open]") ?? element.ownerDocument.body;

// The name itself goes from where it was pressed to its place in the path, above the panel in between.
export function flyTo(piece: HTMLElement, pressed: DOMRect): void {
  if (still()) return;
  const place = piece.getBoundingClientRect();
  const { font, color } = getComputedStyle(piece);
  const flight = piece.ownerDocument.createElement("span");
  flight.className = "ui-address-flight ui-chrome";
  flight.lang = piece.lang;
  flight.textContent = piece.textContent;
  flight.setAttribute("aria-hidden", "true");
  Object.assign(flight.style, {
    font,
    color,
    left: `${place.left}px`,
    top: `${place.top}px`,
    lineHeight: `${place.height}px`,
  });
  layerOf(piece).append(flight);
  const timing = {
    duration: tokenMs("--duration-release", piece.ownerDocument),
    easing: token(piece, "--spring-snappy"),
  };
  const x = pressed.left - place.left;
  const y = pressed.top + pressed.height / 2 - place.top - place.height / 2;
  piece.animate([{ opacity: 0 }, { opacity: 0 }], timing);
  void flight
    .animate([{ translate: `${x}px ${y}px` }, { translate: "0px 0px" }], timing)
    .finished.finally(() => flight.remove());
}

export type PiecePlaces = ReadonlyMap<HTMLElement, readonly [number, number]>;

export const placesOf = (pieces: readonly HTMLElement[]): PiecePlaces =>
  new Map(
    pieces.map((piece) => [
      piece,
      [piece.offsetLeft, piece.offsetTop] as const,
    ]),
  );

// What was given up fades where it stood, under the piece that comes for it.
export function letGo(row: HTMLElement, gone: PiecePlaces): void {
  for (const [piece, [left, top]] of gone) {
    const copy = piece.cloneNode(true);
    if (!(copy instanceof HTMLElement)) continue;
    copy.inert = true;
    copy.className = "ui-address-path__piece ui-address-path__gone";
    copy.setAttribute("aria-hidden", "true");
    Object.assign(copy.style, { left: `${left}px`, top: `${top}px` });
    row.append(copy);
    void copy
      .animate([{ opacity: 1 }, { opacity: 0 }], {
        duration: tokenMs("--duration-fade-out", row.ownerDocument),
        fill: "forwards",
      })
      .finished.finally(() => copy.remove());
  }
}

// A code that comes before the names moves them aside along their row.
export function makeRoom(before: PiecePlaces, after: PiecePlaces): void {
  if (still()) return;
  for (const [piece, [left, top]] of after) {
    const old = before.get(piece);
    if (old === undefined || old[1] !== top || old[0] === left) continue;
    piece.animate(
      [{ translate: `${old[0] - left}px 0px` }, { translate: "0px 0px" }],
      {
        duration: tokenMs("--duration-release", piece.ownerDocument),
        easing: token(piece, "--spring-snappy"),
      },
    );
  }
}
