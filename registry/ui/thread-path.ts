export interface ThreadSpot {
  readonly left: number;
  readonly right: number;
  // The line under the words.
  readonly foot: number;
}

const widestBend = 8;

const written = (value: number) => Math.round(value * 10) / 10;

// From under some words out to the margin, along it, and in again under the words they rest on.
export function pathToSource(
  from: ThreadSpot,
  to: ThreadSpot,
  margin: number,
): string {
  const down = to.foot >= from.foot;
  const round = Math.min(widestBend, Math.abs(to.foot - from.foot) / 2);
  const step = down ? round : -round;
  return [
    `M${written(from.right)} ${written(from.foot)}`,
    `H${written(margin + round)}`,
    `q${-round} 0 ${-round} ${step}`,
    `V${written(to.foot - step)}`,
    `q0 ${step} ${round} ${step}`,
    `H${written(to.right)}`,
  ].join("");
}

export interface ThreadStop {
  readonly left: number;
  readonly middle: number;
}

// Along the margin from the place a change begins at, with a branch to every place it reaches: one path up, one down.
export function pathsOfChange(
  stops: readonly ThreadStop[],
  margin: number,
): readonly string[] {
  const [from, ...rest] = stops;
  if (from === undefined) return [];
  const bend = Math.min(
    widestBend,
    ...stops.map(({ left }) => Math.max(0, left - margin)),
  );
  const branch = ({ left, middle }: ThreadStop, down: boolean) => {
    const step = down ? bend : -bend;
    return `M${margin} ${written(middle - step)}q0 ${step} ${bend} ${step}H${written(left)}`;
  };
  return [false, true].flatMap((down) => {
    const reached = rest.filter(({ middle }) =>
      down ? middle > from.middle : middle < from.middle,
    );
    if (reached.length === 0) return [];
    const middles = reached.map(({ middle }) => middle);
    const end = down ? Math.max(...middles) : Math.min(...middles);
    const step = down ? bend : -bend;
    return [
      [
        `M${written(from.left)} ${written(from.middle)}H${margin + bend}`,
        `q${-bend} 0 ${-bend} ${step}`,
        `V${written(end - step)}`,
        ...reached.map((stop) => branch(stop, down)),
      ].join(""),
    ];
  });
}
