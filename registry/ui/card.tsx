import type { ComponentProps, CSSProperties, ReactNode } from "react";
import { classes, type PartProps, usePart } from "./part";
import { pressBodyClass, pressCoverClass } from "./press";
import { Surface, type SurfaceProps } from "./surface";
import "./card.css";

export interface CardProps extends Omit<SurfaceProps, "radius"> {
  // `small` for many of them beside each other; its title may take two lines.
  readonly size?: "regular" | "large" | "small";
}

const radii = { small: "section", regular: "card", large: "dialog" } as const;

export function Card({
  size = "regular",
  className,
  render = <section />,
  ...rest
}: CardProps) {
  return (
    <Surface
      render={render}
      radius={radii[size]}
      className={classes(
        `ui-card ${pressBodyClass}`,
        size !== "regular" && `ui-card--${size}`,
        className,
      )}
      {...rest}
    />
  );
}

export function CardHeader(props: PartProps<"div">) {
  return usePart("header", "ui-card__header", props);
}

interface CardTitleProps extends PartProps<"div"> {
  // Beside the title, such as a badge or a count; it stays whole while the title truncates.
  readonly trailing?: ReactNode;
}

export function CardTitle({ trailing, ...rest }: CardTitleProps) {
  const title = usePart("h2", "ui-card__title", rest);
  if (trailing === undefined) return title;
  return (
    <div className="ui-card__title-row">
      {title}
      {trailing}
    </div>
  );
}

export function CardDescription(props: PartProps<"div">) {
  return usePart("p", "ui-card__description", props);
}

export function CardActions(props: PartProps<"div">) {
  return usePart("div", "ui-card__actions", props);
}

export function CardFooter({ className, ...rest }: ComponentProps<"footer">) {
  return <footer className={classes("ui-card__footer", className)} {...rest} />;
}

// In the title: the whole card leads where it leads, and what else can be pressed in the card still works by itself.
export function CardLink({ className, ...rest }: PartProps<"a">) {
  return usePart("a", "ui-card__link", {
    ...rest,
    className: classes(`ui-touch ${pressCoverClass}`, className),
  });
}

export interface CardMediaProps extends ComponentProps<"div"> {
  // Width to height. The room is there before the picture is.
  readonly ratio?: number;
}

// A picture from edge to edge, over the text, between it or under it. `CardActions` in it lie in its corner.
export function CardMedia({
  ratio = 4 / 3,
  className,
  style,
  ...rest
}: CardMediaProps) {
  return (
    <div
      {...rest}
      className={classes("ui-card__media", className)}
      style={{ "--media-ratio": ratio, ...style } as CSSProperties}
    />
  );
}
