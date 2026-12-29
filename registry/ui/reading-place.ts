// All in pixels: how far a page is scrolled, how far it can be, and how high its window is.
export interface ReadingView {
  readonly scrolled: number;
  readonly most: number;
  readonly height: number;
}

const usualShare = 1 / 3;

// Where in the page the reader is: a third down the window, and further down over the last stretch, until it is the end
// of the page at its end. So each of the short sections there has its turn, although none of them reaches the top.
export function readAt({ scrolled, most, height }: ReadingView): number {
  const usual = height * usualShare;
  const stretch = Math.min(most, height - usual);
  const left = Math.min(Math.max(most - scrolled, 0), stretch);
  const extra = stretch <= 0 ? 0 : (height - usual) * (1 - left / stretch);
  return scrolled + usual + extra;
}

// The last of the headings that has been passed, or -1 above the first one.
export const headingAt = (tops: readonly number[], place: number): number =>
  tops.findLastIndex((top) => top <= place);

// For words and figures: it is all read only when the end is there, give or take the pixel by which a browser rounds.
export const inHundredths = (share: number): number =>
  Math.floor(share * 100 + 0.05) / 100;

// How much of a text has been read: none while its beginning stands at the top, all of it once its end is in view.
export function shareRead(
  { scrolled, most, height }: ReadingView,
  start: number,
  end: number,
): number {
  const from = Math.max(start, 0);
  const way = Math.min(end - height, most) - from;
  if (way <= 0) return scrolled >= Math.min(from, most) ? 1 : 0;
  return Math.min(1, Math.max(0, (scrolled - from) / way));
}
