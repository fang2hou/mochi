export interface SelectedLine {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
}

// One line for each the selection touches, as high as the line of the text, as a native selection has it.
export function linesOf(pieces: Iterable<SelectedLine>): SelectedLine[] {
  const lines: SelectedLine[] = [];
  for (const piece of pieces) {
    if (piece.right <= piece.left) continue;
    const middle = (piece.top + piece.bottom) / 2;
    const at = lines.findIndex(
      ({ top, bottom }) => top < middle && middle < bottom,
    );
    const line = lines[at];
    if (line === undefined) lines.push(piece);
    else
      lines[at] = {
        left: Math.min(line.left, piece.left),
        right: Math.max(line.right, piece.right),
        top: Math.min(line.top, piece.top),
        bottom: Math.max(line.bottom, piece.bottom),
      };
  }
  return lines.sort((one, other) => one.top - other.top);
}

// A corner is round where no neighbouring line continues the edge: top left, top right, bottom right, bottom left.
export function roundCornersOf(
  line: SelectedLine,
  above?: SelectedLine,
  below?: SelectedLine,
): readonly boolean[] {
  const isOpen = (x: number, next?: SelectedLine) =>
    next === undefined || x < next.left - 0.5 || x > next.right + 0.5;
  const over = above && line.top - above.bottom < 1 ? above : undefined;
  const under = below && below.top - line.bottom < 1 ? below : undefined;
  return [
    isOpen(line.left, over),
    isOpen(line.right, over),
    isOpen(line.right, under),
    isOpen(line.left, under),
  ];
}
