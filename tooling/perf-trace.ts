export interface TraceEvent {
  readonly name: string;
  readonly ph: string;
  readonly ts: number;
  readonly pid: number;
  readonly args?: {
    readonly elementCount?: number;
    readonly beginData?: {
      readonly stackTrace?: readonly { readonly functionName: string }[];
    };
  };
}

export interface Phase {
  styles: number;
  // How many elements got their styles worked out.
  styled: number;
  layouts: number;
  // Styles and layouts a script has asked for in the middle of its work.
  forced: number;
  paints: number;
}

// What the page of the bench asks for itself.
const ownFunctions = new Set(["settle", "look", "target"]);

const isForced = ({ args }: TraceEvent) => {
  const stack = args?.beginData?.stackTrace ?? [];
  return (
    stack.length > 0 &&
    !stack.some(({ functionName }) => ownFunctions.has(functionName))
  );
};

const phases = ["mount", "rest", "update", "act"] as const;

const phaseOf = (events: readonly TraceEvent[]): Phase => {
  const named = (name: string) => events.filter((each) => each.name === name);
  const styles = named("UpdateLayoutTree");
  const layouts = named("Layout");
  return {
    styles: styles.length,
    styled: styles.reduce(
      (sum, { args }) => sum + (args?.elementCount ?? 0),
      0,
    ),
    layouts: layouts.length,
    forced: [...styles, ...layouts].filter(isForced).length,
    paints: named("Paint").length,
  };
};

// Each phase goes from its mark to the next one, in the process the marks come from.
export function phasesOf(events: readonly TraceEvent[]) {
  const marks = events
    .filter(({ name }) => name.startsWith("phase:"))
    .toSorted((one, other) => one.ts - other.ts);
  const pid = marks[0]?.pid;
  const within = (name: string) => {
    const at = marks.findIndex((mark) => mark.name === `phase:${name}`);
    const from = marks[at]?.ts ?? Infinity;
    const to = marks[at + 1]?.ts ?? Infinity;
    return events.filter(
      (each) => each.pid === pid && each.ts >= from && each.ts < to,
    );
  };
  return Object.fromEntries(
    phases.map((name) => [name, phaseOf(within(name))]),
  ) as Record<(typeof phases)[number], Phase>;
}
