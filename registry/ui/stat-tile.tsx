import type { ComponentProps, ReactNode } from "react";
import { classes } from "./part";
import { Skeleton } from "./skeleton";
import { Surface, type SurfaceProps } from "./surface";
import "./stat-tile.css";

export function StatGroup({ className, ...rest }: ComponentProps<"dl">) {
  return <dl className={classes("ui-stat-group", className)} {...rest} />;
}

export interface StatTileProps extends Omit<
  SurfaceProps,
  "tone" | "radius" | "outlined" | "children"
> {
  /** The metric name. */
  readonly label: ReactNode;
  /** The metric figure, or `undefined` to show a loading skeleton. */
  readonly value: ReactNode;
  /** A smaller unit shown after the figure, such as `%` or “hours”. */
  readonly unit?: ReactNode;
  /** Secondary text shown below the figure. */
  readonly note?: ReactNode;
  /** A `StatChange` element below the figure, or `null` to reserve its row height while loading. */
  readonly change?: ReactNode;
  /** Highlights the primary metric in a group with a subtle background. */
  readonly primary?: boolean;
  /** Allows the value to wrap across lines. Use it for text values or paired amounts. */
  readonly wrap?: boolean;
}

export function StatTile({
  label,
  value,
  unit,
  note,
  change,
  primary = false,
  wrap = false,
  className,
  ...rest
}: StatTileProps) {
  return (
    <Surface
      tone={primary ? "accent" : "subtle"}
      className={classes("ui-stat-tile", className)}
      data-primary={primary || undefined}
      data-wrap={wrap || undefined}
      {...rest}
    >
      <dt className="ui-stat-tile__label">
        <span>{label}</span>
        {note !== undefined && (
          <small className="ui-stat-tile__note">{note}</small>
        )}
      </dt>
      <dd className="ui-stat-tile__figure" aria-busy={value === undefined}>
        {value === undefined ? (
          <Skeleton width="min(96px, 100%)" height={16} />
        ) : (
          <>
            <strong className="ui-stat-tile__value">{value}</strong>
            {unit !== undefined && (
              <span className="ui-stat-tile__unit">{unit}</span>
            )}
          </>
        )}
      </dd>
      {change !== undefined && (
        <dd className="ui-stat-tile__change">
          {change === null || value === undefined ? (
            <Skeleton width="min(72px, 100%)" height={10} />
          ) : (
            change
          )}
        </dd>
      )}
    </Surface>
  );
}
