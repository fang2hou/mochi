import { countCommits, counts, isFrameWaiting, nextFrame } from "./counters";
import { createPortal, flushSync } from "react-dom";
import { createRoot } from "react-dom/client";
import type { Bench, Case, Cases, Side } from "./case";
import { basics } from "./basics";
import { inputs } from "./inputs";
import { overlays } from "./overlays";
import { display } from "./display";
import { agents } from "./agents";
import { records } from "./records";
import "../registry/ui/tokens.css";
import "../registry/ui/base.css";

const cases: Cases = {
  ...basics,
  ...inputs,
  ...overlays,
  ...display,
  ...agents,
  ...records,
};
const calmFrames = 3;
const patienceMs = 1500;

const host = document.createElement("main");
document.body.append(host);
const root = createRoot(host);
// React listens on the body from the first portal on, which would count for whatever part opens one first.
flushSync(() => root.render(createPortal(null, document.body)));
flushSync(() => root.render(null));
let shown: { readonly part: Case; readonly side: Side; readonly count: number };
let turn = 0;

function render() {
  const { part, side, count } = shown;
  const Shown = part[side];
  flushSync(() =>
    root.render(
      Array.from({ length: count }, (_, index) => (
        <div key={index} className="case">
          <Shown turn={turn} />
        </div>
      )),
    ),
  );
}

const isEndless = (animation: Animation) =>
  animation.effect?.getComputedTiming().endTime === Infinity;

const running = () =>
  document.getAnimations().filter(({ playState }) => playState === "running");

// Until nothing moves any more but what never stops. What the browser animates is brought to its end at once, so that a
// slow machine sees no more of it than a fast one.
async function settle() {
  const deadline = performance.now() + patienceMs;
  let calm = 0;
  while (calm < calmFrames && performance.now() < deadline) {
    const finite = running().filter((each) => !isEndless(each));
    for (const animation of finite) animation.finish();
    calm = finite.length > 0 || isFrameWaiting() ? 0 : calm + 1;
    await nextFrame();
  }
}

const usual =
  "button, a[href], input, textarea, summary, [role=switch], [role=checkbox], [role=radio], [tabindex='0']";

const bench: Bench = {
  names: Object.keys(cases),
  actOf: (name: string) => cases[name]?.act ?? "press",
  countCommits,
  settle,
  nextFrame,
  mount(name: string, side: Side, count: number) {
    const part = cases[name];
    if (part === undefined) throw new Error(`There is no case for ${name}`);
    shown = { part, side, count };
    turn = 0;
    render();
  },
  update() {
    turn += 1;
    render();
  },
  unmount: () => flushSync(() => root.render(null)),
  // Where the control is that is pressed.
  target() {
    const element = host.querySelector(shown.part.target ?? usual);
    if (element === null) return null;
    const { left, top, width, height } = element.getBoundingClientRect();
    return { x: left + width / 2, y: top + height / 2 };
  },
  look: () => ({
    ...counts,
    nodes: document.getElementsByTagName("*").length,
    endless: running().filter(isEndless).length,
  }),
};

Object.assign(window, { bench });
