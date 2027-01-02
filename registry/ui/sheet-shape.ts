export interface SheetRow {
  readonly left: number;
  readonly right: number;
  readonly top: number;
  readonly bottom: number;
}

const written = (value: number) => Math.round(value * 10) / 10;

// The outline of rows that lie on each other, as one body: every corner is round, also those that turn inwards.
export function sheetShape(
  rows: readonly SheetRow[],
  radius: number,
  // For the corners that turn inwards, where words of others may stand.
  inner = radius,
): string {
  const right = rows.flatMap(
    (row) =>
      [
        [row.right, row.top],
        [row.right, row.bottom],
      ] as const,
  );
  const left = rows.flatMap(
    (row) =>
      [
        [row.left, row.top],
        [row.left, row.bottom],
      ] as const,
  );
  const around = [...right, ...left.toReversed()];
  const corners = around.filter(([x, y], index) => {
    const [beforeX, beforeY] = around.at(index - 1)!;
    const [nextX, nextY] = around[(index + 1) % around.length]!;
    return !((beforeX === x && nextX === x) || (beforeY === y && nextY === y));
  });
  const steps = corners.map(([x, y], index) => {
    const before = corners.at(index - 1)!;
    const next = corners[(index + 1) % corners.length]!;
    const turnsIn =
      (x - before[0]) * (next[1] - y) < (y - before[1]) * (next[0] - x);
    const round = turnsIn ? inner : radius;
    const towards = ([otherX, otherY]: readonly [number, number]) => {
      const far = Math.abs(otherX - x) + Math.abs(otherY - y);
      const bend = Math.min(round, far / 2);
      return [
        x + Math.sign(otherX - x) * bend,
        y + Math.sign(otherY - y) * bend,
      ]
        .map(written)
        .join(" ");
    };
    const from = towards(before);
    const to = towards(next);
    return `${index === 0 ? "M" : "L"}${from}Q${written(x)} ${written(y)} ${to}`;
  });
  return steps.length === 0 ? "" : `${steps.join("")}Z`;
}

export interface ViewBox extends Pick<SheetRow, "top" | "bottom"> {
  readonly scrollTop: number;
  // How far it can still go down.
  readonly scrollRest: number;
}

// Between which edges a text can come into view, wherever its boxes are scrolled to just now. They come from the inside
// out, for what a box can scroll moves the text in all those around it.
export function endsOfView(
  boxes: Iterable<ViewBox>,
): Pick<SheetRow, "top" | "bottom"> {
  let up = 0;
  let down = 0;
  let top = -Infinity;
  let bottom = Infinity;
  for (const box of boxes) {
    up += box.scrollTop;
    down += box.scrollRest;
    top = Math.max(top, box.top - up);
    bottom = Math.min(bottom, box.bottom + down);
  }
  return { top, bottom };
}

// The sheet lies over whole lines: how much lower it has to end so that it cuts none in two.
export function pastTheLine(
  bottom: number,
  lines: Iterable<Pick<SheetRow, "top" | "bottom">>,
  room: number,
): number {
  let end = bottom;
  for (const line of [...lines].toSorted((one, other) => one.top - other.top))
    if (line.top < end + room && line.bottom + room > end && line.top < bottom)
      end = Math.max(end, line.bottom + room);
  return end - bottom;
}

// Where a sheet that may go no further than the limit ends: there, or above the line it would cut.
export function upToTheLine(
  limit: number,
  lines: Iterable<Pick<SheetRow, "top" | "bottom">>,
  room: number,
): number {
  let end = limit;
  for (const line of [...lines].toSorted((one, other) => other.top - one.top))
    if (line.top < end + room && line.bottom + room > end)
      end = Math.min(end, line.top - room);
  return end;
}
