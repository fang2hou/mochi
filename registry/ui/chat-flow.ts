// How the view of a conversation moves: like paper pulled by a hand. Its place, its speed and the change of its speed all
// go on from frame to frame, whatever comes meanwhile. Pixels and milliseconds.
export interface Flow {
  readonly at: number;
  readonly speed: number;
  readonly gain: number;
  // How closely it follows: about three times as long after what it follows.
  readonly pace: number;
}

export const calmPace = 95;
const quickest = 80;
const slowest = 600;
const mostBehind = 72;
const paceChange = 160;
const stepMs = 4;
const nearly = 0.1;

export const flowAt = (at: number): Flow => ({
  at,
  speed: 0,
  gain: 0,
  pace: calmPace,
});

export function flowOn(
  flow: Flow,
  goal: number,
  wanted: number,
  passed: number,
): Flow {
  let { at, speed, gain, pace } = flow;
  const side = Math.sign(goal - at);
  // At rest there is no movement a change could be felt in.
  if (speed === 0 && gain === 0) pace = wanted;
  for (let left = passed; left > 0; left -= stepMs) {
    const ms = Math.min(left, stepMs);
    pace += (wanted - pace) * (1 - Math.exp(-ms / paceChange));
    const jerk =
      (goal - at) / pace ** 3 - (3 * speed) / pace ** 2 - (3 * gain) / pace;
    gain += jerk * ms;
    speed += gain * ms;
    // It only ever goes towards its goal; a change of pace must not send it back.
    if (speed * side < 0) {
      speed = 0;
      gain = 0;
    }
    at += speed * ms;
    if ((goal - at) * side <= nearly && Math.abs(speed) < 0.02)
      return flowAt(goal);
    if ((goal - at) * side < 0) at = goal;
  }
  return { at, speed, gain, pace };
}

// What has come in the last moments: how much at a time, and how long after one another.
export interface Growth {
  readonly last: number;
  readonly amount: number;
  readonly every: number | undefined;
}

const forgetMs = 1600;

export function grownBy(
  before: Growth | undefined,
  amount: number,
  now: number,
): Growth | undefined {
  // A card or a table is no line: it says nothing about how fast the text comes.
  if (amount > mostBehind) return before;
  const since = before === undefined ? Infinity : now - before.last;
  if (before === undefined || since > forgetMs)
    return { last: now, amount, every: undefined };
  const share = before.every === undefined ? 1 : 1 - Math.exp(-since / 900);
  return {
    last: now,
    amount: before.amount + (amount - before.amount) * share,
    every: (before.every ?? since) + (since - (before.every ?? since)) * share,
  };
}

// Text that comes evenly is followed so slowly that its lines run into one speed. Once nothing more comes, the way that
// is left is gone at the speed there is.
export function paceFor(
  growth: Growth | undefined,
  { speed, pace }: Flow,
  way: number,
  now: number,
): number {
  if (way > mostBehind * 1.5) return calmPace;
  if (growth?.every === undefined || now - growth.last > growth.every * 1.8)
    return speed <= 0
      ? calmPace
      : Math.max(calmPace, Math.min(pace, way / (3 * speed)));
  const atMost = (mostBehind * growth.every) / (3 * growth.amount);
  return Math.min(
    slowest,
    Math.max(quickest, Math.min(growth.every * 0.45, atMost)),
  );
}
