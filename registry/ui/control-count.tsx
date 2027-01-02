import "./control-count.css";

export interface ControlCountProps {
  /** Numeric count displayed inside the badge. */
  readonly value: number;
}

// How many there are of what a button or a toggle stands for, beside its icon or its name.
export function ControlCount({ value }: ControlCountProps) {
  return <span className="ui-control-count ui-tabular">{value}</span>;
}

// A button with an icon alone has its name from `label`, which hides the figure from a screen reader.
export const nameWithCount = (
  label: string | undefined,
  count: number | undefined,
): string | undefined =>
  label === undefined || count === undefined ? label : `${label} ${count}`;
