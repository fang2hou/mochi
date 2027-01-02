import type { ComponentProps, CSSProperties } from "react";
import { classes, type PartProps, usePart } from "./part";
import { ScrollArea } from "./scroll-area";
import "./page.css";

// A screen as tall as its window. Each pane in it scrolls by itself, and all of them as one where they stand one under
// the other.
export function Page({ className, ...rest }: ComponentProps<"div">) {
  return <div className={classes("ui-page", className)} {...rest} />;
}

export interface PageBodyProps extends PartProps<"div"> {
  /** Side-by-side pane track sizes as `grid-template-columns`. */
  readonly columns?: string;
  /** Minimum pane width before stacking vertically: `narrow` is 180 px, `regular` is 240 px, and `wide` is 320 px. */
  readonly minColumnWidth?: "narrow" | "regular" | "wide";
}

export function PageBody({
  columns,
  minColumnWidth = "regular",
  style,
  render = <main />,
  ...rest
}: PageBodyProps) {
  return usePart("main", "ui-page__body", {
    ...rest,
    render,
    "data-min-width": columns === undefined ? undefined : minColumnWidth,
    style: { "--page-columns": columns, ...style } as CSSProperties,
  } as PartProps<"div">);
}

// Cards or other parts one above the other in one pane; one marked `data-fill` takes the room left.
export function PageColumn({ className, ...rest }: ComponentProps<"div">) {
  return <div className={classes("ui-page__column", className)} {...rest} />;
}

// One card in the middle: signing in, a missing page, a screen that broke.
export function CenteredPage({
  className,
  children,
  ...rest
}: ComponentProps<"main">) {
  return (
    <main className={classes("ui-centered-page", className)} {...rest}>
      <ScrollArea viewportClassName="ui-centered-page__view">
        {children}
      </ScrollArea>
    </main>
  );
}
