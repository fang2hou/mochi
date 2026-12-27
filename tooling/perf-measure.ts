import type { Browser, CDPSession, Page } from "playwright-core";
import type { Bench, Side } from "../bench/case";
import { phasesOf, type TraceEvent } from "./perf-trace";

declare const bench: Bench;

export interface Counted {
  readonly nodes: number;
  readonly listeners: number;
  readonly observers: number;
  readonly mountRenders: number;
  readonly mountCommits: number;
  readonly mountForced: number;
  readonly updateRenders: number;
  readonly updateCommits: number;
  readonly updateStyled: number;
  readonly updateForced: number;
  readonly actRenders: number;
  readonly actForced: number;
  readonly layers: number;
  readonly endless: number;
  readonly restStyles: number;
  readonly restLayouts: number;
  readonly restPaints: number;
}

const restMs = 300;
const layerMs = 200;
const viewport = { width: 1000, height: 700 };

async function press(page: Page, cdp: CDPSession, name: string) {
  const act = await page.evaluate((part) => bench.actOf(part), name);
  if (act === "none") return;
  const at = await page.evaluate(() => bench.target());
  if (at === null) throw new Error(`${name} has nothing to press`);
  const mouse = (type: string, more = {}) =>
    cdp.send("Input.dispatchMouseEvent", { type, ...at, ...more } as never);
  await mouse("mouseMoved");
  await page.evaluate(() => bench.settle());
  if (act !== "hover") {
    const button = act === "menu" ? "right" : "left";
    await mouse("mousePressed", { button, clickCount: 1 });
    await mouse("mouseReleased", { button, clickCount: 1 });
  }
  if (act === "type") await page.keyboard.type("abc");
  if (act === "hover") await page.waitForTimeout(700);
  await page.evaluate(() => bench.settle());
  await page.keyboard.press("Escape");
  await page.evaluate(() => bench.settle());
}

export async function openBench(browser: Browser, address: string) {
  const context = await browser.newContext({ viewport });
  const page = await context.newPage();
  await page.goto(address);
  const cdp = await context.newCDPSession(page);
  await cdp.send("Performance.enable", { timeDomain: "threadTicks" });
  let layers = 0;
  cdp.on("LayerTree.layerTreeDidChange", (tree) => {
    layers = tree.layers?.filter((each) => each.drawsContent).length ?? layers;
  });
  await cdp.send("LayerTree.enable");
  await page.waitForTimeout(layerMs);
  const ofEmptyPage = layers;
  return { page, cdp, layersNow: () => layers - ofEmptyPage };
}
export type OpenBench = Awaited<ReturnType<typeof openBench>>;

export async function trace(cdp: CDPSession, run: () => Promise<void>) {
  const events: TraceEvent[] = [];
  const keep = ({ value }: { value: object[] }) =>
    events.push(...(value as TraceEvent[]));
  cdp.on("Tracing.dataCollected", keep);
  await cdp.send("Tracing.start", {
    transferMode: "ReportEvents",
    traceConfig: {
      includedCategories: [
        "devtools.timeline",
        "blink.user_timing",
        "disabled-by-default-devtools.timeline.stack",
      ],
    },
  });
  await run();
  const done = new Promise((resolve) =>
    cdp.once("Tracing.tracingComplete", resolve),
  );
  await cdp.send("Tracing.end");
  await done;
  cdp.off("Tracing.dataCollected", keep);
  return events;
}

export async function count(
  { page, cdp, layersNow }: OpenBench,
  name: string,
  side: Side,
): Promise<Counted> {
  const look = () => page.evaluate(() => bench.look());
  const mark = (phase: string) =>
    page.evaluate((label) => void performance.mark(label), `phase:${phase}`);
  await cdp.send("Input.dispatchMouseEvent", {
    type: "mouseMoved",
    x: 999,
    y: 699,
  });
  await page.evaluate(() => bench.settle());
  const looks: Awaited<ReturnType<typeof look>>[] = [await look()];
  let layers = 0;
  const events = await trace(cdp, async () => {
    await mark("mount");
    await page.evaluate(
      async ([part, which]) => {
        bench.mount(part, which, 1);
        await bench.settle();
      },
      [name, side] as const,
    );
    looks.push(await look());
    await mark("rest");
    await page.waitForTimeout(restMs);
    layers = layersNow();
    await mark("update");
    await page.evaluate(async () => {
      bench.update();
      await bench.settle();
    });
    looks.push(await look());
    await mark("act");
    await press(page, cdp, name);
    looks.push(await look());
    await mark("end");
  });
  await page.evaluate(async () => {
    bench.unmount();
    await bench.settle();
  });
  const [before, mounted, updated, acted] = looks;
  if (!before || !mounted || !updated || !acted) throw new Error("unreachable");
  const { mount, rest, update, act } = phasesOf(events);
  return {
    nodes: mounted.nodes - before.nodes,
    listeners: mounted.listeners - before.listeners,
    observers: mounted.observers - before.observers,
    mountRenders: mounted.renders - before.renders,
    mountCommits: mounted.commits - before.commits,
    mountForced: mount.forced,
    updateRenders: updated.renders - mounted.renders,
    updateCommits: updated.commits - mounted.commits,
    updateStyled: update.styled,
    updateForced: update.forced,
    actRenders: acted.renders - updated.renders,
    actForced: act.forced,
    layers,
    endless: mounted.endless,
    restStyles: rest.styles,
    restLayouts: rest.layouts,
    restPaints: rest.paints,
  };
}

const many = 100;
const repeats = 5;

export interface Timed {
  readonly mount: number;
  readonly update: number;
}

const middleOf = (values: readonly number[]) =>
  values.toSorted((one, other) => one - other)[Math.floor(values.length / 2)] ??
  0;

// The time the main thread works, not the time that passes: so what else the machine does counts for little. The sides
// take turns, and what changes over the minutes meets both.
export async function time(
  { page, cdp }: OpenBench,
  name: string,
): Promise<Record<Side, Timed>> {
  const worked = async () => {
    const { metrics } = await cdp.send("Performance.getMetrics");
    const seconds = metrics.find((each) => each.name === "TaskDuration");
    return (seconds?.value ?? 0) * 1000;
  };
  const taken = {
    mochi: { mount: [] as number[], update: [] as number[] },
    bare: { mount: [] as number[], update: [] as number[] },
  };
  await page.evaluate(() => bench.countCommits(false));
  const timed = async (into: number[], work: () => Promise<void>) => {
    const before = await worked();
    await work();
    into.push((await worked()) - before);
  };
  for (let round = 0; round <= repeats; round++)
    for (const side of round % 2 === 0
      ? (["mochi", "bare"] as const)
      : (["bare", "mochi"] as const)) {
      // The first round only warms up.
      const { mount, update } =
        round === 0 ? { mount: [], update: [] } : taken[side];
      await timed(mount, () =>
        page.evaluate(
          async ([part, which, count]) => {
            bench.mount(part, which, count);
            await bench.nextFrame();
            await bench.nextFrame();
          },
          [name, side, many] as const,
        ),
      );
      await timed(update, () =>
        page.evaluate(async () => {
          bench.update();
          await bench.nextFrame();
          await bench.nextFrame();
        }),
      );
      await page.evaluate(async () => {
        bench.unmount();
        await bench.nextFrame();
        await bench.nextFrame();
      });
    }
  await page.evaluate(() => bench.countCommits(true));
  const of = (side: Side) => ({
    mount: middleOf(taken[side].mount),
    update: middleOf(taken[side].update),
  });
  return { mochi: of("mochi"), bare: of("bare") };
}
