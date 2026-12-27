const widestBend = 8;

const written = (value: number) => Math.round(value * 10) / 10;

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
