const at = (code: readonly (readonly boolean[])[], x: number, y: number) =>
  code[y]?.[x] === true;

const isFinder = (size: number, x: number, y: number) =>
  (x < 7 && (y < 7 || y >= size - 7)) || (x >= size - 7 && y < 7);

const round = (value: number) => Number(value.toFixed(2));

// A square of so many modules with corners like those of our surfaces.
function plate(x: number, y: number, size: number, corner: number): string {
  const [far, low] = [x + size, y + size];
  const near = corner * 0.22;
  return [
    `M${round(x + corner)} ${y}H${round(far - corner)}`,
    `C${round(far - near)} ${y} ${far} ${round(y + near)} ${far} ${round(y + corner)}`,
    `V${round(low - corner)}`,
    `C${far} ${round(low - near)} ${round(far - near)} ${low} ${round(far - corner)} ${low}`,
    `H${round(x + corner)}`,
    `C${round(x + near)} ${low} ${x} ${round(low - near)} ${x} ${round(low - corner)}`,
    `V${round(y + corner)}`,
    `C${x} ${round(y + near)} ${round(x + near)} ${y} ${round(x + corner)} ${y}Z`,
  ].join("");
}

const rounding = 0.5;

// A module is round where it ends and runs into its neighbours without a seam, as pieces of dough do.
function module(
  code: readonly (readonly boolean[])[],
  x: number,
  y: number,
): string {
  const [up, right, down, left] = [
    at(code, x, y - 1),
    at(code, x + 1, y),
    at(code, x, y + 1),
    at(code, x - 1, y),
  ];
  const corner = (free: boolean) => (free ? rounding : 0);
  const [a, b, c, d] = [
    corner(!up && !left),
    corner(!up && !right),
    corner(!down && !right),
    corner(!down && !left),
  ];
  const arc = (size: number, to: string) =>
    size === 0 ? "" : `a${size} ${size} 0 0 1 ${to}`;
  return [
    `M${x + a} ${y}H${x + 1 - b}`,
    arc(b, `${b} ${b}`),
    `V${y + 1 - c}`,
    arc(c, `${-c} ${c}`),
    `H${x + d}`,
    arc(d, `${-d} ${-d}`),
    `V${y + a}`,
    arc(a, `${a} ${-a}`),
    "Z",
  ].join("");
}

// The path of a code out of soft pieces, one unit for a module. It is filled by `evenodd`.
export function softCode(code: readonly (readonly boolean[])[]): string {
  const size = code.length;
  const far = size - 7;
  const finders = [
    [0, 0],
    [far, 0],
    [0, far],
  ].map(
    ([x = 0, y = 0]) =>
      plate(x, y, 7, 3.2) +
      plate(x + 1, y + 1, 5, 2.2) +
      plate(x + 2, y + 2, 3, 1.4),
  );
  const modules = code.flatMap((row, y) =>
    row.map((isDark, x) =>
      isDark && !isFinder(size, x, y) ? module(code, x, y) : "",
    ),
  );
  return [...finders, ...modules].join("");
}
