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
  readonly label: ReactNode;
  // undefined while it loads.
  readonly value: ReactNode;
  readonly unit?: ReactNode;
  readonly note?: ReactNode;
  // A `StatChange`; null keeps its line while it loads.
  readonly change?: ReactNode;
  // The figure the group is about.
  readonly primary?: boolean;
  // For a value of words or of two amounts, which may break its line.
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
      radius="control"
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
