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
