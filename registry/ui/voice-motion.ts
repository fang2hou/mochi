import { whileSeen } from "./seen";

// How loud a voice is, from 0 to 1. A function is asked once per frame and renders nothing, so it suits a voice that is
// going on; a number suits a state that stands still.
export type Loudness = number | (() => number);

// A voice comes at once and dies away softly, however fast the screen is.
const riseMs = 35;
const fallMs = 150;

export const easedLevel = (from: number, to: number, passed: number): number =>
  to + (from - to) * Math.exp(-passed / (to > from ? riseMs : fallMs));

const withinOne = (level: number) =>
  Number.isFinite(level) ? Math.min(1, Math.max(0, level)) : 0;

export const levelNow = (level: Loudness): number =>
  withinOne(typeof level === "function" ? level() : level);

// Of samples from -1 to 1. An ear hears in decibels: a quiet room is 0, a voice close to the microphone 1.
const quietest = -52;
const loudest = -14;

export function loudnessOf(samples: Float32Array): number {
  let sum = 0;
  for (const sample of samples) sum += sample * sample;
  const decibels = 10 * Math.log10(sum / Math.max(samples.length, 1));
  return withinOne((decibels - quietest) / (loudest - quietest));
}

export interface Springy {
  readonly at: number;
  readonly speed: number;
}

const stiffness = 260;
const damping = 17;
const stepMs = 4;

// Dough: it follows, goes a little too far and settles. In short steps, or a slow frame would throw it out of shape.
export function sprung(from: Springy, to: number, passed: number): Springy {
  let { at, speed } = from;
  for (let left = Math.min(passed, 64); left > 0; left -= stepMs) {
    const seconds = Math.min(left, stepMs) / 1000;
    speed += ((to - at) * stiffness - speed * damping) * seconds;
    at += speed * seconds;
  }
  return Math.abs(to - at) < 0.0005 && Math.abs(speed) < 0.005
    ? { at: to, speed: 0 }
    : { at, speed };
}

export interface FrameLoop {
  readonly stop: () => void;
  // Something else than the time has changed what is to be drawn.
  readonly wake: () => void;
}

// Calls `draw` before every frame in which some of the element is in view, with the time since the last one. It answers
// for how many milliseconds nothing will change by itself, and so long no frame is asked for.
export function everyFrame(
  element: Element,
  draw: (passed: number) => number,
): FrameLoop {
  let wake: (() => void) | undefined;
  const stop = whileSeen(element, () => {
    let last = performance.now();
    let frame = 0;
    let timer = 0;
    const next = (now: number) => {
      const stillFor = draw(Math.max(0, now - last));
      last = now;
      frame = 0;
      if (stillFor <= 0) frame = requestAnimationFrame(next);
      else if (stillFor < Infinity) timer = window.setTimeout(begin, stillFor);
    };
    const begin = () => {
      window.clearTimeout(timer);
      if (frame !== 0) return;
      last = performance.now();
      frame = requestAnimationFrame(next);
    };
    begin();
    wake = begin;
    return () => {
      wake = undefined;
      window.clearTimeout(timer);
      cancelAnimationFrame(frame);
    };
  });
  return { stop, wake: () => wake?.() };
}
