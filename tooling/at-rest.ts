import type { CDPSession, Page } from "playwright-core";

const quietMs = 1000;

// Runs in the page: what goes on for ever where nobody can see it.
function movesUnseen(): readonly string[] {
  // All at once, for to ask where an element is brings its styles up to date, and so may stop what we look for.
  const running = document
    .getAnimations()
    .filter(({ playState }) => playState === "running");
  const names = running.flatMap((animation) => {
    const { effect } = animation;
    if (
      !(effect instanceof KeyframeEffect) ||
      effect.target === null ||
      effect.getComputedTiming().endTime !== Infinity
    )
      return [];
    const { top, bottom, left, right } = effect.target.getBoundingClientRect();
    const isSeen =
      bottom > 0 && right > 0 && top < innerHeight && left < innerWidth;
    const name =
      animation instanceof CSSAnimation ? animation.animationName : "A script";
    return isSeen
      ? []
      : [
          `${name} moves "${effect.target.getAttribute("class") ?? ""}" out of view`,
        ];
  });
  return [...new Set(names)];
}

// Runs in the page: down to the end in leaps and back, so that all of it has been in view and has left it again.
async function thereAndBack() {
  const [page] = [
    ...document.querySelectorAll(".ui-scroll-area__viewport"),
  ].toSorted((one, other) => other.scrollHeight - one.scrollHeight);
  if (page === undefined) return;
  const steps = 12;
  for (let step = 0; step <= steps; step++) {
    page.scrollTop = (page.scrollHeight * step) / steps;
    await new Promise((done) => setTimeout(done, 100));
  }
  page.scrollTop = 0;
}

async function worked(cdp: CDPSession) {
  const { metrics } = await cdp.send("Performance.getMetrics");
  const of = (name: string) =>
    metrics.find((metric) => metric.name === name)?.value ?? 0;
  return { layouts: of("LayoutCount"), styles: of("RecalcStyleCount") };
}

// A page nobody touches does nothing. It may load for a while, so it has until `patienceMs` for one quiet second.
export async function unrestOf(
  page: Page,
  patienceMs: number,
): Promise<readonly string[]> {
  await page.evaluate(thereAndBack);
  const cdp = await page.context().newCDPSession(page);
  await cdp.send("Performance.enable");
  const deadline = performance.now() + patienceMs;
  let problems: readonly string[];
  do {
    const before = await worked(cdp);
    await page.waitForTimeout(quietMs);
    const after = await worked(cdp);
    const layouts = after.layouts - before.layouts;
    const styles = after.styles - before.styles;
    problems = [
      ...(layouts > 0 ? [`${layouts} layouts in a second at rest`] : []),
      ...(styles > 0 ? [`${styles} times new styles in a second at rest`] : []),
    ];
  } while (problems.length > 0 && performance.now() < deadline);
  return [...problems, ...(await page.evaluate(movesUnseen))];
}
