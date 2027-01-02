import type {
  ComponentProps,
  CSSProperties,
  ReactElement,
  ReactNode,
} from "react";
import { classes, type PartProps, usePart } from "./part";
import { pressBodyClass, pressCoverClass } from "./press";
import { Surface, type SurfaceProps } from "./surface";
import { LimitedText, type TextLines } from "./text-lines";
import "./card.css";

export { CardActions } from "./card-actions";

export interface CardProps extends Omit<SurfaceProps, "radius"> {
  /** `small` for many cards beside each other, `large` for one that leads the page. */
  readonly size?: "regular" | "large" | "small";
}

// One length for all sides is also what the parts in the card reckon with. Two or more are for the box alone.
function withPadding(style: CardProps["style"]): CardProps["style"] {
  const padding = typeof style === "object" ? style.padding : undefined;
  if (padding === undefined || /\s(?![^(]*\))/.test(String(padding).trim()))
    return style;
  return {
    "--card-padding":
      typeof padding === "number" ? `${padding}px` : padding.trim(),
    ...style,
  } as CSSProperties;
}

export function Card({
  size = "regular",
  className,
  render = <section />,
  style,
  ...rest
}: CardProps) {
  return (
    <Surface
      render={render}
      className={classes(
        `ui-card ${pressBodyClass}`,
        size !== "regular" && `ui-card--${size}`,
        className,
      )}
      style={withPadding(style)}
      {...rest}
    />
  );
}

export interface CardHeaderProps extends PartProps<"div"> {
  /** Where title and description stand: `center` above something that stands in the middle, without `CardActions`. */
  readonly align?: "start" | "center";
}

export function CardHeader({ align = "start", ...rest }: CardHeaderProps) {
  const header = { "data-align": align, ...rest };
  return usePart("header", "ui-card__header", header);
}

export interface CardTextProps extends PartProps<"div"> {
  /**
   * How many lines the text may take before it ends in an ellipsis, or `free`. A tooltip shows all of a text that is
   * cut.
   */
  readonly lines?: TextLines;
}

interface CardTitleProps extends CardTextProps {
  /** Beside the title, such as a badge or a count. It stays whole while the title is cut. */
  readonly trailing?: ReactNode;
}

const withLines = (text: ReactElement, lines: TextLines | undefined) =>
  lines === undefined ? (
    text
  ) : (
    <LimitedText lines={lines}>
      {text as ReactElement<Record<string, unknown>>}
    </LimitedText>
  );

export function CardTitle({ trailing, lines, ...rest }: CardTitleProps) {
  const title = withLines(usePart("h2", "ui-card__title", rest), lines);
  if (trailing === undefined) return title;
  return (
    <div className="ui-card__title-row">
      {title}
      {trailing}
    </div>
  );
}

export function CardDescription({ lines, ...rest }: CardTextProps) {
  return withLines(usePart("p", "ui-card__description", rest), lines);
}

// A text in the body of the card, for one that is not to be longer than so many lines.
export function CardText({ lines, ...rest }: CardTextProps) {
  return withLines(usePart("p", "ui-card__text", rest), lines);
}

export function CardFooter({ className, ...rest }: ComponentProps<"footer">) {
  return (
    <footer
      className={classes("ui-card__footer ui-button-row", className)}
      {...rest}
    />
  );
}

// In the title: the whole card leads where it leads, and what else can be pressed in the card still works by itself.
export function CardLink({ className, ...rest }: PartProps<"a">) {
  return usePart("a", "ui-card__link", {
    ...rest,
    className: classes(`ui-touch ${pressCoverClass}`, className),
  });
}

export interface CardMediaProps extends ComponentProps<"div"> {
  /** The width divided by the height. The room is there before the picture is. */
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
