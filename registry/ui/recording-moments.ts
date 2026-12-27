export interface RecordingSpan {
  // In milliseconds from the beginning.
  readonly start: number;
  readonly end: number;
}

export interface SaidWords {
  readonly start: number;
  readonly text: string;
}

export const shareOf = (at: number, length: number): number =>
  length <= 0 ? 0 : Math.min(1, Math.max(0, at / length));

// The words that are being said at a moment, or were the last ones before it.
export function wordsAt(words: readonly SaidWords[], at: number): number {
  let found = -1;
  for (const [index, { start }] of words.entries())
    if (start <= at) found = index;
  return found;
}

// A row of upright strokes in a box of 100 by 100, as loud as each part of the recording; silent where nothing could be
// understood.
export function wavePath(
  levels: readonly number[],
  length: number,
  gaps: readonly RecordingSpan[] = [],
): string {
  const step = 100 / Math.max(levels.length, 1);
  return levels
    .map((level, index) => {
      const x = (index + 0.5) * step;
      const at = (x / 100) * length;
      const isLost = gaps.some(({ start, end }) => at >= start && at <= end);
      const half = isLost ? 1 : 4 + shareOf(level, 1) * 40;
      return `M${x.toFixed(2)} ${(50 - half).toFixed(1)}V${(50 + half).toFixed(1)}`;
    })
    .join("");
}
