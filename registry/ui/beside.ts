export type Direction = "up" | "down" | "left" | "right";

type Box = Pick<DOMRect, "left" | "right" | "top">;

const middle = ({ left, right }: Box) => (left + right) / 2;

// The next of several boxes that wrap into rows, in reading order: sideways goes on in the next row, up and down goes to
// the one of the row there that lies closest. At either end it stays.
export function besideOf(
  boxes: readonly Box[],
  from: number | undefined,
  direction: Direction,
): number | undefined {
  if (boxes.length === 0) return undefined;
  const start = from === undefined ? undefined : boxes[from];
  if (from === undefined || start === undefined)
    return direction === "up" ? boxes.length - 1 : 0;
  if (direction === "left") return Math.max(from - 1, 0);
  if (direction === "right") return Math.min(from + 1, boxes.length - 1);
  const isBeyond = ({ top }: Box) =>
    direction === "down" ? top > start.top + 1 : top < start.top - 1;
  const beyond = boxes.filter(isBeyond).map(({ top }) => top);
  if (beyond.length === 0) return from;
  const row = direction === "down" ? Math.min(...beyond) : Math.max(...beyond);
  let best = from;
  let distance = Infinity;
  for (const [index, box] of boxes.entries()) {
    if (Math.abs(box.top - row) > 1) continue;
    const away = Math.abs(middle(box) - middle(start));
    if (away < distance) [best, distance] = [index, away];
  }
  return best;
}
