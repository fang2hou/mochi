import type { LucideIcon } from "lucide-react";
import { type CSSProperties, useId } from "react";
import { type IconColor, type IconTint, tintOf } from "./icon-tint";
import "./icon.css";

export type { IconColor } from "./icon-tint";

export type IconSize = 12 | 14 | 16 | 20 | 24;

const strokeBySize: Record<IconSize, number> = {
  12: 1.5,
  14: 1.5,
  16: 1.5,
  20: 1.75,
  24: 2,
};

const classes = (className: string | undefined) =>
  className === undefined ? "ui-icon" : `ui-icon ${className}`;

interface IconProps {
  /** The icon, from `lucide-react`. */
  readonly icon: LucideIcon;
  /** The size in pixels. The thickness of its lines follows it. */
  readonly size?: IconSize;
  /**
   * Draws the icon larger or smaller in the same box, for one that looks unlike its neighbours. 1 leaves it as it is.
   */
  readonly opticalScale?: number;
  /** Puts it on a quiet ground as high as two lines, like an `Avatar` in the same list. */
  readonly sign?: boolean;
  /**
   * The colour of a maker or a product, a list for a gradient, or `"theme"`. It shows once the thing is chosen,
   * adjusted so that it can be seen.
   */
  readonly color?: IconColor;
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** Inline styles for its outermost element. */
  readonly style?: CSSProperties;
}

function Gradient({
  id,
  stops,
}: {
  readonly id: string;
  readonly stops: NonNullable<IconTint["stops"]>;
}) {
  const last = stops.length - 1;
  return (
    <linearGradient
      id={id}
      gradientUnits="userSpaceOnUse"
      x1="0"
      x2="0"
      y1="2"
      y2="22"
    >
      {stops === "theme" ? (
        <>
          <stop className="ui-icon__stop ui-icon__stop--theme" />
          <stop
            className="ui-icon__stop ui-icon__stop--theme ui-icon__stop--deep"
            offset="1"
          />
        </>
      ) : (
        stops.map((style, index) => (
          <stop
            key={index}
            className="ui-icon__stop"
            offset={index / last}
            style={style}
          />
        ))
      )}
    </linearGradient>
  );
}

export function Icon({
  icon: Glyph,
  sign = false,
  size = sign ? 20 : 16,
  opticalScale = 1,
  color,
  className,
  style,
}: IconProps) {
  const id = useId();
  const tint = color === undefined ? undefined : tintOf(color);
  const stops = tint?.stops;
  return (
    <Glyph
      aria-hidden
      size={size}
      strokeWidth={strokeBySize[size]}
      absoluteStrokeWidth
      style={{
        ...(opticalScale !== 1 && { scale: opticalScale }),
        ...tint?.style,
        ...(stops !== undefined && { "--icon-paint": `url("#${id}")` }),
        ...style,
      }}
      className={classes(
        [
          sign && "ui-icon--sign",
          tint !== undefined &&
            (stops === undefined ? "ui-icon--tinted" : "ui-icon--gradient"),
          className,
        ]
          .filter(Boolean)
          .join(" ") || undefined,
      )}
    >
      {stops !== undefined && <Gradient id={id} stops={stops} />}
    </Glyph>
  );
}

interface GlyphProps {
  /** The size in pixels. */
  readonly size?: IconSize;
  /** Adds classes to its outermost element. */
  readonly className?: string;
  /** Inline styles for its outermost element. */
  readonly style?: CSSProperties;
}

export function PauseGlyph({ size = 20, className, style }: GlyphProps) {
  return (
    <svg
      aria-hidden
      className={classes(className)}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={(strokeBySize[size] * 24) / size}
      strokeLinecap="round"
    >
      <path d="M8.5 4 L8.5 20 M15.5 4 L15.5 20" />
    </svg>
  );
}

export function StopGlyph({ size = 20, className, style }: GlyphProps) {
  return (
    <svg
      aria-hidden
      className={classes(className)}
      style={style}
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
    >
      <rect x="4.8" y="4.8" width="14.4" height="14.4" rx="3.6" />
    </svg>
  );
}
