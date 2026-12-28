export interface Spring {
  // In turns of a radian per second.
  readonly pull: number;
  // Below 1 it swings past its place.
  readonly calm: number;
}

// From when on it is drawn to which value, and by what.
export type Step = readonly [at: number, to: number, how: Spring];
export type Track = (at: number) => number;

const stepsPerSecond = 1000;

// One value on a spring through a loop of `length` seconds. The first round is only run up, so the end meets the start.
export function track(
  length: number,
  rest: number,
  steps: readonly Step[],
): Track {
  const count = Math.round(length * stepsPerSecond);
  const values = new Float64Array(count);
  let at = rest;
  let speed = 0;
  for (let index = 0; index < count * 2; index++) {
    const now = (index % count) / stepsPerSecond;
    const step =
      steps.findLast(([from]) => from <= now) ?? steps.at(-1) ?? undefined;
    if (step !== undefined) {
      const [, to, { pull, calm }] = step;
      speed +=
        ((to - at) * pull * pull - 2 * calm * pull * speed) / stepsPerSecond;
      at += speed / stepsPerSecond;
    }
    values[index % count] = at;
  }
  return (when) => {
    const place = ((when % length) + length) % length;
    return values[Math.min(Math.floor(place * stepsPerSecond), count - 1)] ?? 0;
  };
}

export const clamp = (value: number, least = 0, most = 1) =>
  Math.min(Math.max(value, least), most);
export const mix = (from: number, to: number, share: number) =>
  from + (to - from) * share;
export const soft = (share: number) => {
  const within = clamp(share);
  return within * within * (3 - 2 * within);
};
// From 0 at `from` to 1 at `to`.
export const passed = (at: number, from: number, to: number) =>
  clamp((at - from) / (to - from));
