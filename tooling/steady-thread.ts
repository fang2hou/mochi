import type { Page } from "playwright-core";

interface Movement {
  // Of the uppermost line in sight, against the direction of the thread: nothing above it can be the cause.
  readonly down: number;
  // How far the whole text goes up in one frame of a screen with 60 of them.
  readonly leap: number;
  // Of the line that is watched, up or down.
  readonly line: number;
}

type Report = (name: string, movement: Movement) => void;

declare global {
  interface Window {
    movement?: () => Movement;
  }
}

const allowed = 0.5;
// Less than a line of text.
const allowedLeap = 20;
const patienceMs = 15_000;
const steps =
  ".ui-chat-thread .ui-agent-steps > .ui-activity-row > .ui-collapsible > button";

// Runs in the page: compares in every frame where the lines stand with where they stood in the one before. An observer
// that comes after those of the page reads what will be painted; a frame request would read what is not yet answered.
function watchLines(selector: string) {
  const line = [...document.querySelectorAll(selector)].at(-1);
  const probe = document.createElement("div");
  probe.style.cssText = "position:fixed;visibility:hidden;width:1px;height:1px";
  document.body.append(probe);
  const topOf = (element: Element) => element.getBoundingClientRect().top;
  const view = [...document.querySelectorAll(".ui-chat-thread__view")].at(-1);
  const column = view?.firstElementChild;
  // What a closing panel or the edge of the view cuts off still has its box, but it is not hit.
  const isSeen = (element: Element) => {
    const { left, top, width, height } = element.getBoundingClientRect();
    const hit = document.elementFromPoint(
      left + Math.min(12, width / 2),
      top + Math.min(10, height / 2),
    );
    return height > 0 && hit !== null && element.contains(hit);
  };
  const start = line === undefined ? 0 : topOf(line);
  let before = new Map<Element, number>();
  let columnBefore =
    column === undefined || column === null ? 0 : topOf(column);
  let paintedAt = performance.now();
  let frameAt = paintedAt;
  let down = 0;
  let leap = 0;
  let moved = 0;
  let frame = 0;
  const observer = new ResizeObserver(() => {
    const now = new Map(
      [...(column?.querySelectorAll("p, li, h2, h3, h4, button") ?? [])]
        .filter(isSeen)
        .map((each) => [each, topOf(each)] as const),
    );
    const [highest] = [...now]
      .filter(([element]) => before.has(element))
      .sort(([, one], [, other]) => one - other);
    if (highest !== undefined)
      down = Math.max(down, highest[1] - (before.get(highest[0]) ?? 0));
    if (column) {
      const frames = Math.max(1, (frameAt - paintedAt) / (1000 / 60));
      leap = Math.max(leap, (columnBefore - topOf(column)) / frames);
      columnBefore = topOf(column);
    }
    paintedAt = frameAt;
    before = now;
    if (line?.isConnected === true)
      moved = Math.max(moved, Math.abs(topOf(line) - start));
  });
  observer.observe(probe);
  const wake = (time = performance.now()) => {
    frameAt = time;
    probe.style.width = probe.style.width === "1px" ? "2px" : "1px";
    frame = requestAnimationFrame(wake);
  };
  wake();
  window.movement = () => {
    cancelAnimationFrame(frame);
    observer.disconnect();
    probe.remove();
    // Without motion the view is there at once.
    const isStill = matchMedia("(prefers-reduced-motion: reduce)").matches;
    return { down, leap: isStill ? 0 : leap, line: moved };
  };
}

async function watched(
  page: Page,
  line: string,
  act: () => Promise<unknown>,
): Promise<Movement> {
  await page.evaluate(watchLines, line);
  await act();
  return page.evaluate(
    () =>
      window.movement?.() ?? { down: Infinity, leap: Infinity, line: Infinity },
  );
}

const ask = async (page: Page, question: string) => {
  await page.locator(".ui-composer textarea").last().fill(question);
  await page.keyboard.press("Enter");
};

const judge = (
  name: string,
  { down, leap, line }: Movement,
  holdsLine: boolean,
): readonly string[] => [
  ...(down > allowed
    ? [`${name}: what is read goes down by ${down.toFixed(1)} px`]
    : []),
  ...(leap > allowedLeap
    ? [`${name}: the text leaps by ${leap.toFixed(1)} px in a frame`]
    : []),
  ...(holdsLine && line > allowed
    ? [`${name}: the line moves by ${line.toFixed(1)} px`]
    : []),
];

// At `#/chat` in English, at the end of the conversation it opens with: the steps are opened and closed by hand, then
// the agent goes through steps of its own, which open and close by themselves.
export async function unsteadySteps(
  page: Page,
  report?: Report,
): Promise<readonly string[]> {
  const problems: string[] = [];
  await page.locator(".ui-chat-thread__view").evaluate((view) => {
    view.scrollTop = view.scrollHeight;
  });
  await page.locator(steps).last().scrollIntoViewIfNeeded();
  await page.waitForTimeout(200);
  for (const name of ["Steps opened by hand", "Steps closed by hand"]) {
    const movement = await watched(page, steps, async () => {
      await page.locator(steps).last().click();
      await page.waitForTimeout(500);
    });
    report?.(name, movement);
    problems.push(...judge(name, movement, true));
  }
  await ask(page, "Estimate the cost of next week’s trip to Boston");
  await page.waitForTimeout(700);
  const run = await watched(page, "nothing", async () => {
    await page
      .locator(`${steps}[aria-expanded="false"]`)
      .nth(1)
      .waitFor({ timeout: patienceMs });
    await page.waitForTimeout(600);
  });
  report?.("Steps that close by themselves", run);
  return [...problems, ...judge("Steps that close by themselves", run, false)];
}

// A card comes with its answer, and changes once it is answered.
export async function unsteadyCard(
  page: Page,
  report?: Report,
): Promise<readonly string[]> {
  await ask(page, "Remind Emma and James about their deadlines");
  await page.waitForTimeout(700);
  const buttons = page.locator(
    ".ui-chat-thread__item:last-child .ui-approval__buttons button",
  );
  const came = await watched(page, "nothing", async () => {
    await buttons.last().waitFor({ timeout: patienceMs });
    await page.waitForTimeout(600);
  });
  report?.("A card that comes", came);
  const answered = await watched(page, "nothing", async () => {
    // Playwright scrolls to a button that still moves with the text, and a person does not.
    await buttons.last().click({ force: true });
    await page.waitForTimeout(2500);
  });
  report?.("A card that is answered", answered);
  return [
    ...judge("A card that comes", came, false),
    ...judge("A card that is answered", answered, false),
  ];
}
