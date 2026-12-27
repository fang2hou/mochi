// Lets text that comes in lumps out at an even rate. Lengths in letters, times in milliseconds.
export interface Outflow {
  readonly shown: number;
  readonly speed: number;
  // What has come and is not all shown yet, by its length and when it came.
  readonly waiting: readonly { readonly length: number; readonly at: number }[];
}

export const latestMs = 300;
const spreadMs = 200;
const changeMs = 80;

export const allShown = (length: number): Outflow => ({
  shown: length,
  speed: 0,
  waiting: [],
});

export const received = (
  flow: Outflow,
  length: number,
  now: number,
): Outflow => ({
  ...flow,
  waiting: [...flow.waiting, { length, at: now }],
});

// The more is waiting, the faster it goes, and nothing waits longer than `latestMs`.
export function letOut(flow: Outflow, passed: number, now: number): Outflow {
  const whole = flow.waiting.at(-1)?.length ?? flow.shown;
  const wanted = (whole - flow.shown) / spreadMs;
  const speed =
    flow.speed + (wanted - flow.speed) * (1 - Math.exp(-passed / changeMs));
  const overdue = flow.waiting.findLast(({ at }) => now - at >= latestMs);
  const shown = Math.min(
    whole,
    Math.max(flow.shown + speed * passed, overdue?.length ?? 0),
  );
  return {
    shown,
    speed: shown === whole ? 0 : speed,
    waiting: flow.waiting.filter(({ length }) => length > shown),
  };
}

const belongsBefore = /^(?:\p{M}|\u200d|\ufe0f|[\udc00-\udfff])/u;

// No letter is taken apart: an accent, half of a pair or a joined picture waits for the rest of it.
export function cutAt(text: string, shown: number): string {
  let end = Math.floor(shown);
  while (
    end > 0 &&
    end < text.length &&
    (belongsBefore.test(text.slice(end)) || text[end - 1] === "\u200d")
  )
    end -= 1;
  return text.slice(0, end);
}
