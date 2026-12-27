// Has to run before React does.
interface Fiber {
  readonly tag: number;
  readonly flags: number;
  readonly child: Fiber | null;
  readonly sibling: Fiber | null;
  readonly alternate: Fiber | null;
}

export interface Counts {
  renders: number;
  commits: number;
  observers: number;
  listeners: number;
  frames: number;
}

export const counts: Counts = {
  renders: 0,
  commits: 0,
  observers: 0,
  listeners: 0,
  frames: 0,
};

// Function and class components, `forwardRef` and `memo`.
const components = new Set([0, 1, 11, 14, 15]);
const performedWork = 1;

function countRenders(fiber: Fiber | null, isNew: boolean) {
  for (let next = fiber; next !== null; next = next.sibling) {
    const before = next.alternate;
    const isMounted = isNew || before === null;
    if (
      components.has(next.tag) &&
      (isMounted || (next.flags & performedWork) !== 0)
    )
      counts.renders += 1;
    // What React did not go into still has the children it had.
    if (isMounted || next.child !== before.child)
      countRenders(next.child, isMounted);
  }
}

let isCounting = true;
export function countCommits(on: boolean) {
  isCounting = on;
}

Object.assign(window, {
  __REACT_DEVTOOLS_GLOBAL_HOOK__: {
    supportsFiber: true,
    renderers: new Map(),
    inject: () => 1,
    onCommitFiberUnmount: () => undefined,
    onCommitFiberRoot: (_: number, root: { readonly current: Fiber }) => {
      if (!isCounting) return;
      counts.commits += 1;
      countRenders(root.current.child, root.current.alternate === null);
    },
  },
});

// Every call of the method goes on as before and is counted.
function counted(holder: object, method: string, what: keyof Counts) {
  const native: unknown = Reflect.get(holder, method);
  if (typeof native !== "function") return;
  Reflect.set(holder, method, function (this: unknown, ...given: unknown[]) {
    counts[what] += 1;
    return Reflect.apply(native, this, given) as unknown;
  });
}

for (const name of [
  "ResizeObserver",
  "IntersectionObserver",
  "MutationObserver",
] as const) {
  counted(window[name].prototype, "observe", "observers");
}

counted(EventTarget.prototype, "addEventListener", "listeners");

const nativeFrame = window.requestAnimationFrame.bind(window);
export const nextFrame = () =>
  new Promise<number>((done) => {
    nativeFrame(done);
  });

const waiting = new Set<number>();
export const isFrameWaiting = () => waiting.size > 0;
window.requestAnimationFrame = (callback) => {
  const id = nativeFrame((now) => {
    waiting.delete(id);
    counts.frames += 1;
    callback(now);
  });
  waiting.add(id);
  return id;
};
const nativeCancel = window.cancelAnimationFrame.bind(window);
window.cancelAnimationFrame = (id) => {
  waiting.delete(id);
  nativeCancel(id);
};
