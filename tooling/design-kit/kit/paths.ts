const lengths: Readonly<Record<string, number>> = {
  m: 2,
  l: 2,
  h: 1,
  v: 1,
  c: 6,
  s: 4,
  q: 4,
  t: 2,
  a: 7,
  z: 0,
};

const number = /[+-]?(?:\d+\.?\d*|\.\d+)(?:e[+-]?\d+)?/y;

/** Path data in another size. The two flags of an arc may stand without a space, and are no lengths. */
export function scaledPath(path: string, scale: number): string {
  let at = 0;
  const result: string[] = [];
  const skip = () => {
    while (/[\s,]/.test(path[at] ?? "")) at += 1;
  };
  const take = (isFlag: boolean) => {
    skip();
    if (isFlag) {
      at += 1;
      return path[at - 1] ?? "";
    }
    number.lastIndex = at;
    const [found] = number.exec(path) ?? [];
    if (found === undefined) throw new Error(`Not a path: ${path}`);
    at += found.length;
    return found;
  };
  const isNumber = () => {
    skip();
    return /[+\-.\d]/.test(path[at] ?? "");
  };
  skip();
  while (at < path.length) {
    let command = path[at] ?? "";
    const isRelative = command === "m";
    // Another path may go before it, from whose end a move would be counted.
    if (result.length === 0 && isRelative) command = "M";
    const kind = command.toLowerCase();
    const count = lengths[kind];
    if (count === undefined) throw new Error(`Not a path: ${path}`);
    at += 1;
    do {
      const values = Array.from({ length: count }, (_, index) => {
        const value = take(kind === "a" && (index === 3 || index === 4));
        return kind === "a" && index >= 2 && index <= 4
          ? value
          : String(Math.round(Number(value) * scale * 1e4) / 1e4);
      });
      result.push(`${command}${values.join(" ")}`);
      // Pairs after a move are lines.
      if (kind === "m") command = isRelative ? "l" : "L";
    } while (count > 0 && isNumber());
    skip();
  }
  return result.join("");
}

type Matrix = readonly [
  a: number,
  b: number,
  c: number,
  d: number,
  e: number,
  f: number,
];

const tidy = (value: number) => String(Math.round(value * 1e3) / 1e3);

/** Path data moved, turned and stretched. Every point is counted from the corner of the drawing afterwards. */
export function movedPath(path: string, matrix: Matrix): string {
  const [a, b, c, d, e, f] = matrix;
  const point = (x: number, y: number) =>
    `${tidy(a * x + c * y + e)} ${tidy(b * x + d * y + f)}`;
  const isEven =
    Math.abs(Math.hypot(a, b) - Math.hypot(c, d)) < 1e-6 * Math.hypot(a, b) &&
    Math.abs(a * c + b * d) < 1e-6;
  const isPlain = Math.abs(b) < 1e-9 && Math.abs(c) < 1e-9;
  const turn = (Math.atan2(b, a) * 180) / Math.PI;
  let [x, y, startX, startY] = [0, 0, 0, 0];
  return scaledPath(path, 1).replace(
    /([a-z])([^a-z]*)/gi,
    (_, command: string, given: string) => {
      const kind = command.toUpperCase();
      const isRelative = command !== kind;
      const values =
        given.trim() === "" ? [] : given.trim().split(/\s+/).map(Number);
      const [fromX, fromY] = isRelative ? [x, y] : [0, 0];
      if (kind === "Z") {
        [x, y] = [startX, startY];
        return "Z";
      }
      if (kind === "H" || kind === "V") {
        const [value = 0] = values;
        if (kind === "H") x = value + fromX;
        else y = value + fromY;
        return `L${point(x, y)}`;
      }
      if (kind === "A") {
        const [rx = 0, ry = 0, angle = 0, large, sweep, toX = 0, toY = 0] =
          values;
        [x, y] = [toX + fromX, toY + fromY];
        if (!isEven && !(isPlain && angle === 0))
          throw new Error("An arc cannot be both turned and stretched");
        const isMirrored = a * d - b * c < 0;
        const size = isEven
          ? [rx * Math.hypot(a, b), ry * Math.hypot(a, b)]
          : [rx * Math.abs(a), ry * Math.abs(d)];
        return `A${size.map(tidy).join(" ")} ${tidy(isMirrored ? turn - angle : angle + (isPlain ? 0 : turn))} ${large} ${isMirrored ? 1 - (sweep ?? 0) : sweep} ${point(x, y)}`;
      }
      const points: string[] = [];
      const [ownX, ownY] = [fromX, fromY];
      for (let at = 0; at < values.length; at += 2) {
        x = (values[at] ?? 0) + ownX;
        y = (values[at + 1] ?? 0) + ownY;
        points.push(point(x, y));
      }
      if (kind === "M") [startX, startY] = [x, y];
      return `${kind}${points.join(" ")}`;
    },
  );
}

/** Path data whose every piece is closed. The browser fills an open one too, a design tool leaves it empty. */
export const closedPath = (path: string): string =>
  movedPath(path, [1, 0, 0, 1, 0, 0])
    .split(/(?=M)/)
    .map((piece) => (piece.endsWith("Z") ? piece : `${piece}Z`))
    .join("");
