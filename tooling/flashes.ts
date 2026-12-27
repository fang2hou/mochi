import type { Page } from "playwright-core";

interface Box {
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
}

declare global {
  interface Window {
    flashes?: () => readonly string[];
  }
}

// Runs in the page: looks in every frame at the rows a pointer goes over. Between the first and the last of them always
// one has a ground, and that of a row that keeps the pointer never becomes weaker.
function watchGrounds(selector: string) {
  const found = new Set<string>();
  const rows = [...document.querySelectorAll<HTMLElement>(selector)];
  const boxes = rows.map((row) => row.getBoundingClientRect());
  const left = Math.max(...boxes.map((box) => box.left));
  const right = Math.min(...boxes.map((box) => box.right));
  const top = Math.min(...boxes.map((box) => box.top));
  const bottom = Math.max(...boxes.map((box) => box.bottom));
  const colourOf = (row: HTMLElement) =>
    (getComputedStyle(row).backgroundColor.match(/[\d.]+/g) ?? []).map(Number);
  // The round corners of a lone trigger do not belong to it.
  const isList = rows.length > 1;
  const rest = rows.map(colourOf);
  // A row is clear at rest, a trigger has a colour of its own.
  const strengthOf = (row: HTMLElement, index: number) => {
    const [r = 0, g = 0, b = 0, alpha = 1] = colourOf(row);
    const [r0 = 0, g0 = 0, b0 = 0] = rest[index] ?? [];
    return isList ? alpha * 255 : Math.hypot(r - r0, g - g0, b - b0);
  };
  const isLit = (row: HTMLElement) =>
    row.matches('[role="option"]')
      ? row.hasAttribute("data-highlighted")
      : row.matches(":hover");

  let inside = false;
  let stays = false;
  let frame = 0;
  let before: readonly number[] = [];
  const move = ({ clientX, clientY }: PointerEvent) => {
    inside =
      clientX > left && clientX < right && clientY > top && clientY < bottom;
    if (!inside) stays = false;
  };
  const look = () => {
    const strengths = rows.map(strengthOf);
    const lit = rows.map(isLit);
    const count = lit.filter(Boolean).length;
    if (isList && stays && inside && count !== 1)
      found.add(`${count} of ${selector} have a ground below the pointer`);
    for (const [index, now] of strengths.entries())
      if (stays && lit[index] && now < (before[index] ?? 0) - 1)
        found.add(`The ground of ${selector} fades below the pointer`);
    before = lit.map((is, index) => (is ? (strengths[index] ?? 0) : 0));
    stays = inside && count === 1;
    frame = requestAnimationFrame(look);
  };
  addEventListener("pointermove", move, { capture: true, passive: true });
  look();
  window.flashes = () => {
    cancelAnimationFrame(frame);
    removeEventListener("pointermove", move, { capture: true });
    return [...found];
  };
}

// The same paths every time: what is found once is found again.
function chances(seed: number) {
  let state = seed;
  return () => {
    state = (state * 48271) % 2147483647;
    return state / 2147483647;
  };
}

const waysPerPart = 12;

// Goes over the rows with the pointer: once down through all of them, slowly enough to meet the gaps, then on random ways, some of
// them out of the rows and in again, quick and slow ones.
export async function flashesOver(
  page: Page,
  selector: string,
): Promise<readonly string[]> {
  const boxes: readonly Box[] = await page
    .locator(selector)
    .evaluateAll((all) =>
      all.map((row) => {
        const { x, y, width, height } = row.getBoundingClientRect();
        return { x, y, width, height };
      }),
    );
  const [first] = boxes;
  const last = boxes.at(-1);
  if (first === undefined || last === undefined) return [`No ${selector}`];
  const height = last.y + last.height - first.y;
  const { mouse } = page;
  await mouse.move(first.x + 1, first.y - 4);
  await page.evaluate(watchGrounds, selector);
  await mouse.move(first.x + 1, last.y + last.height - 1, {
    steps: Math.min(Math.round(height), 120),
  });
  const chance = chances(7);
  for (let way = 0; way < waysPerPart; way += 1)
    await mouse.move(
      first.x + (chance() * 1.1 - 0.05) * first.width,
      first.y + (chance() * 1.1 - 0.05) * height,
      { steps: 1 + Math.round(chance() * 12) },
    );
  return page.evaluate(() => window.flashes?.() ?? []);
}
