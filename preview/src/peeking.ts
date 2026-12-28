import {
  eyePath,
  livelyEyes,
  lookOf,
  mouthPath,
} from "../../registry/ui/voice-look";
import { everyFrame } from "../../registry/ui/voice-motion";
import {
  type Aim,
  carried,
  kneaded,
  type Pose,
  poseOf,
  rests,
  standing,
} from "./dough";
import { isAtRest, onRest } from "./rest";

export interface PeekingParts {
  // As long as the part of the edge it can stand at, with that edge as its zero line.
  readonly shore: HTMLElement;
  // The same in front of the card.
  readonly front: HTMLElement;
  readonly body: HTMLElement;
  readonly face: SVGElement;
  readonly eyes: readonly [SVGPathElement, SVGPathElement];
  readonly mouth: SVGPathElement;
  // Where the edge gives way under it.
  readonly dent: HTMLElement;
}

// How much of it looks over the edge: down to its cheeks.
const seen = 0.69;
const aims = {
  away: { foot: -0.8, length: 0.58, pull: 26, calm: 0.9 },
  // Flat behind the edge, only its back is seen.
  gather: { foot: -0.45, length: 0.6, pull: 22, calm: 0.85 },
  // As far as its eyes and no further.
  creep: { foot: -0.37, length: 1, pull: 14, calm: 0.8 },
  up: { foot: seen - 1, length: 1, pull: 15, calm: 0.5 },
  duck: { foot: -0.8, length: 0.55, pull: 9, calm: 0.8 },
  held: { foot: -0.2, length: 0.74, pull: 18, calm: 0.8 },
  crouch: { foot: seen - 0.95, length: 0.76, pull: 20, calm: 0.8 },
  hop: { foot: seen - 1, length: 1, pull: 12.5, calm: 0.62 },
} as const;
type Act = keyof typeof aims;
// Behind the edge it lies as it is, or a pull would draw it into view.
const hidden: ReadonlySet<Act> = new Set(["away", "gather", "duck"]);

const gatherMs = 230;
const slowGatherMs = 320;
// It takes its time to come up, and then looks to one side and to the other.
const creepMs = 700;
const lookMs = 420;
const crouchMs = 120;
const hopMs = 1500;
const awayMs = 460;
const firstMs = 120;
// In its own height per second.
const hopSpeed = 2.9;
const duckSpeed = 1;
const joyMs = 900;

// Shares of the shore. How long that is only the sheet knows, so another size of the window asks for nothing here.
const middle = 0.5;
const places = [0, middle, 1];
// Longer than any slow frame: the page was away, and nothing has moved meanwhile.
const pauseMs = 400;

// In shares of its width: how near it notices somebody, and how near is too near.
const noticed = 2.9;
const tooNear = 0.86;
const tapReach = 1.5;
const lookAside = 4.6;
const lookUp = 3;
const gazeMs = 95;
// In pixels per second: how fast the page moves when the dough begins to give way no further.
const swift = 1500;
const hasteMs = 55;
const joyFadeMs = 60;

const percent = (share: number) => `${(share * 100).toFixed(2)}%`;
const soft = (share: number) => {
  const within = Math.min(Math.max(share, 0), 1);
  return within * within * (3 - 2 * within);
};
const towards = (from: number, to: number, passed: number, ms: number) => {
  const next = to + (from - to) * Math.exp(-passed / ms);
  return Math.abs(next - to) < 0.004 ? to : next;
};

const mochiShare = 68;

interface Face {
  readonly x: number;
  readonly y: number;
  readonly joy: number;
  readonly lids: readonly [number, number];
}

const awake: Face = { x: 0, y: 0, joy: 0, lids: [0, 0] };

function drawFace(parts: PeekingParts, { x, y, joy, lids }: Face) {
  const look = lookOf({
    state: "speaking",
    deaf: false,
    voice: joy * 0.55,
    joy,
    since: 0,
  });
  const paths = [
    eyePath("left", look.left, lids[0]),
    eyePath("right", look.right, lids[1]),
    mouthPath(look.mouth),
  ];
  for (const [index, part] of [...parts.eyes, parts.mouth].entries())
    if (part.getAttribute("d") !== paths[index])
      part.setAttribute("d", paths[index] ?? "");
  return { x, y };
}

function drawPose(parts: PeekingParts, pose: Pose, at: Face) {
  const { foot, tall, wide, lean, late } = pose;
  parts.body.style.transform = `translateY(${percent(-foot)}) skewX(${(-lean).toFixed(4)}rad) scale(${wide.toFixed(4)}, ${tall.toFixed(4)})`;
  const { x, y } = drawFace(parts, at);
  parts.face.style.transform = `translate(${x.toFixed(2)}%, ${((y / mochiShare) * 100 - late * 100).toFixed(2)}%)`;
  // It leans on the edge with all that presses it broad.
  const weight = soft((foot + tall - 0.3) / 0.35) * 5.5 * (1 - tall);
  parts.dent.style.transform = `scale(${(wide * 0.9).toFixed(4)}, ${Math.min(Math.max(weight, 0), 1.2).toFixed(3)})`;
}

const sit = (act: Act, lean = 0, since = Infinity): Aim => {
  if (act !== "creep") return { ...aims[act], lean };
  const { gather, creep } = aims;
  const done = soft(since / creepMs);
  return {
    ...creep,
    foot: gather.foot + (creep.foot - gather.foot) * done,
    length: gather.length + (creep.length - gather.length) * done,
    lean,
  };
};

function putAt(parts: PeekingParts, share: number) {
  for (const each of [parts.shore, parts.front])
    each.style.setProperty("--along", String(share));
}

// As it is where nothing moves.
export function sitStill(parts: PeekingParts) {
  putAt(parts, middle);
  drawPose(parts, poseOf(standing(sit("up"))), awake);
}

// Lets the mochi look over the edge of the card in `room`. It hides from who comes too near and is glad about whoever
// goes to `[data-delights]`. It draws only while it is in view, and between two blinks not at all.
export function letPeek(room: HTMLElement, parts: PeekingParts): () => void {
  const ending = new AbortController();
  const { signal } = ending;
  const page = room.closest(".ui-scroll-area__viewport");
  const live = livelyEyes(Math.random);
  let act: Act = "away";
  let since = 0;
  let isFirst = true;
  let isCurious = false;
  let hasArrived = false;
  let share = middle;
  let lean = 0;
  let dough = standing(sit("away"));
  let at = awake;
  let place = page?.scrollTop ?? 0;
  let placeBefore = place;
  let pulled = 0;
  let haste = 0;
  let pointer: { readonly x: number; readonly y: number } | undefined;
  let tap: { readonly id: number; readonly holds: boolean } | undefined;
  let gladUntil = 0;
  let isGlad = false;
  let glance = {
    from: performance.now() + 4200,
    to: performance.now() + 5200,
    side: 1,
  };

  const aim = () => {
    const own = sit(act, lean, since);
    return hidden.has(act) ? own : carried(own, haste, pulled);
  };
  const go = (next: Act, leaning = 0) => {
    act = next;
    since = 0;
    lean = leaning;
  };
  // Its top falls first, so it is flat before it is gone.
  const duck = () => {
    go("duck");
    dough = {
      ...dough,
      top: { ...dough.top, speed: dough.top.speed - duckSpeed },
    };
  };
  // From the middle of its foot at the edge, in shares of its width.
  const from = ({ x, y }: { readonly x: number; readonly y: number }) => {
    const shore = parts.shore.getBoundingClientRect();
    const size = parts.body.offsetWidth;
    return {
      x: (x - shore.left - share * shore.width) / size,
      y: (y - shore.bottom) / size,
    };
  };
  const isTooNear = () => {
    if (pointer === undefined) return false;
    const { x, y } = from(pointer);
    return Math.hypot(x, (y + 0.24) * 1.35) < tooNear;
  };
  // Away from the pointer, or for a finger mostly from where it was.
  const elsewhere = () => {
    const shore = parts.shore.getBoundingClientRect();
    const away = (each: number) =>
      pointer === undefined
        ? Math.abs(each - share) + Math.random() * 0.7
        : Math.abs(pointer.x - shore.left - each * shore.width);
    const [next] = places
      .filter((each) => each !== share)
      .map((each) => ({ each, far: away(each) }))
      .toSorted((one, other) => other.far - one.far);
    return next?.each ?? share;
  };
  // Nobody knows where the pointer is after another size or a pause.
  const letGo = () => {
    pointer = undefined;
    tap = undefined;
    isGlad = false;
  };
  const settle = () => {
    letGo();
    go(act === "away" || act === "duck" ? "away" : "up");
    haste = 0;
    placeBefore = place;
    dough = standing(aim());
  };

  const decide = () => {
    if (act === "away") {
      if (!hasArrived || since < (isFirst ? firstMs : awayMs)) {
        if (!(isGlad && hasArrived)) return;
      }
      if (!isFirst) share = elsewhere();
      if (isTooNear()) return;
      isCurious = !isFirst && !isGlad;
      isFirst = false;
      putAt(parts, share);
      go("gather", isCurious ? 0 : (Math.random() < 0.5 ? -1 : 1) * 0.07);
    } else if (act === "gather") {
      if (since < (isCurious ? slowGatherMs : gatherMs)) return;
      go(isCurious ? "creep" : "up", isCurious ? 0.05 : 0);
    } else if (act === "creep") {
      if (isTooNear()) duck();
      else if (since > creepMs + 2 * lookMs) go("up");
      else lean = since < creepMs + lookMs ? -0.05 : 0.06;
    } else if (act === "up" || act === "hop") {
      if (act === "hop" && since > hopMs) go("up");
      if (isTooNear() && tap === undefined) duck();
    } else if (act === "crouch") {
      if (since < crouchMs) return;
      go("hop");
      dough = {
        ...dough,
        foot: { ...dough.foot, speed: dough.foot.speed + hopSpeed },
        lean: {
          ...dough.lean,
          speed: dough.lean.speed + (Math.random() < 0.5 ? -1 : 1) * 0.7,
        },
      };
    } else if (act === "duck" && dough.top.at < -0.03) go("away");
  };

  const gazeNow = (now: number) => {
    if (act === "creep")
      return { x: since < creepMs + lookMs ? -lookAside : lookAside, y: -1 };
    if (pointer !== undefined) {
      const { x, y } = from(pointer);
      const far = Math.hypot(x, y + 0.3);
      const share = soft(noticed - far) / Math.max(far, 0.7);
      if (share > 0)
        return { x: x * share * lookAside, y: (y + 0.3) * share * lookUp };
    }
    if (act === "up" && now >= glance.from && !isGlad)
      return { x: glance.side * lookAside, y: -0.6 };
    return { x: 0, y: 0 };
  };

  const loop = everyFrame(parts.shore, (sinceLast) => {
    // Not the sum of what has passed: between two frames it may have slept.
    const now = performance.now();
    const isBack = sinceLast > pauseMs;
    if (isBack) settle();
    const passed = isBack ? 0 : sinceLast;
    since += passed;
    if (passed > 0) {
      const speed = ((place - placeBefore) / passed) * 1000;
      placeBefore = place;
      haste = towards(
        haste,
        pulled > 0 ? 0 : Math.tanh(speed / swift),
        passed,
        hasteMs,
      );
    }
    decide();
    dough = kneaded(dough, aim(), passed);
    if (now >= glance.to) {
      const next = now + 3200 + Math.random() * 5200;
      glance = {
        from: next,
        to: next + 700 + Math.random() * 700,
        side: Math.random() < 0.5 ? -1 : 1,
      };
    }
    const glad = isGlad || now < gladUntil || act === "held";
    const { x: gazeX, y: gazeY } = gazeNow(now);
    // Along the way of the page.
    const along = pulled > 0 ? 1 : haste;
    const gaze = { x: gazeX, y: Math.max(gazeY - along * lookUp, -lookUp) };
    const { lids, stillFor } = live(now, "listening", !glad);
    const next: Face = {
      x: towards(at.x, gaze.x, passed, gazeMs),
      y: towards(at.y, gaze.y, passed, gazeMs),
      joy: towards(at.joy, glad ? 1 : 0, passed, joyFadeMs),
      lids,
    };
    const faceRests =
      next.x === gaze.x && next.y === gaze.y && next.joy === (glad ? 1 : 0);
    at = next;
    const isDone = haste === 0 && rests(dough, aim());
    if (isDone) dough = standing(aim());
    drawPose(parts, poseOf(dough), at);
    if (act === "away" && !hasArrived) return Infinity;
    if (act !== "up" && act !== "held") return 0;
    if (!isDone || !faceRests || now < gladUntil) return 0;
    if (isAtRest()) return Infinity;
    const turn = now < glance.from ? glance.from : glance.to;
    return Math.min(stillFor, Math.max(turn - now, 0));
  });

  const arrival = new IntersectionObserver(
    (entries) => {
      if (!entries.some((entry) => entry.isIntersecting)) return;
      hasArrived = true;
      since = 0;
      arrival.disconnect();
      loop.wake();
    },
    { threshold: 0.95 },
  );
  arrival.observe(parts.shore);

  const delight = () => {
    gladUntil = performance.now() + joyMs;
    if (act === "up" || act === "hop" || act === "creep") go("crouch");
    loop.wake();
  };
  const isDelighting = (target: EventTarget | null) =>
    target instanceof Element && target.closest("[data-delights]") !== null;

  // Before anybody else hears of it and writes, so it is read from a layout that is there.
  page?.addEventListener(
    "scroll",
    () => {
      place = page.scrollTop;
      pulled = Math.max(place - (page.scrollHeight - page.clientHeight), 0);
      loop.wake();
    },
    { signal, passive: true, capture: true },
  );
  room.addEventListener(
    "pointermove",
    ({ clientX, clientY, pointerType, target }) => {
      if (pointerType === "touch") return;
      pointer = { x: clientX, y: clientY };
      const wasGlad = isGlad;
      isGlad = isDelighting(target);
      if (isGlad && !wasGlad) delight();
      loop.wake();
    },
    { signal },
  );
  room.addEventListener(
    "pointerleave",
    () => {
      pointer = undefined;
      isGlad = false;
      loop.wake();
    },
    { signal },
  );
  room.addEventListener(
    "focusin",
    ({ target }) => {
      if (isDelighting(target) && !isGlad && performance.now() >= gladUntil)
        delight();
    },
    { signal },
  );
  room.addEventListener(
    "pointerdown",
    ({ clientX, clientY, pointerId, pointerType, button, target }) => {
      if (button !== 0) return;
      if (isDelighting(target)) {
        if (pointerType === "touch") delight();
        return;
      }
      const { x, y } = from({ x: clientX, y: clientY });
      if (y > 0.08 || y < -0.8 || Math.abs(x) > tapReach) return;
      const holds = Math.abs(x) < 0.56 && dough.top.at > 0.3;
      tap = { id: pointerId, holds };
      if (holds) go("held", -x * 0.16);
      loop.wake();
    },
    { signal },
  );
  addEventListener(
    "pointerup",
    ({ pointerId }) => {
      if (tap?.id !== pointerId) return;
      tap = undefined;
      if (act !== "duck" && act !== "away") duck();
      loop.wake();
    },
    { signal },
  );
  // A finger that starts to scroll: it is let go and springs back.
  addEventListener(
    "pointercancel",
    ({ pointerId }) => {
      if (tap?.id !== pointerId) return;
      tap = undefined;
      if (act === "held") go("up");
      loop.wake();
    },
    { signal },
  );
  addEventListener(
    "resize",
    () => {
      letGo();
      if (act === "held") go("up");
      loop.wake();
    },
    { signal },
  );
  const stopResting = onRest(loop.wake);

  return () => {
    ending.abort();
    arrival.disconnect();
    stopResting();
    loop.stop();
  };
}
