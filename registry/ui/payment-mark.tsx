import { type ComponentProps, useId } from "react";
import { classes } from "./part";
import "./payment-mark.css";

// What every mark of a brand is drawn with. The marks are in `payment-marks`, by country in `payment-marks-japan`,
// `payment-marks-china` and `payment-marks-us`, and those of the points in `point-marks`.
// They have the brands' own shapes and are here for examples: they belong to the owners of the brands and mean no
// connection with them and no endorsement. Before going live put in the official files by the rules of each brand.
// The sources stand in THIRD_PARTY_NOTICES.md of mochi. No outline is changed: only the size, the room around it and,
// in the version of one colour, the depth of each area.

export interface PaymentMarkProps extends Omit<
  ComponentProps<"svg">,
  "children" | "viewBox"
> {
  /**
   * `compact` is the sign alone in a square, `full` has the lettering of the brand. Some brands have only one of them.
   */
  readonly form?: "compact" | "full";
  /** `color` for the colours of the brand, `mono` for the one of the text. `auto` follows the row or card it is in. */
  readonly tone?: PaymentMarkTone;
}

export type PaymentMarkTone = "auto" | "color" | "mono";

interface Ramp {
  readonly from: number;
  readonly to: number;
  readonly stops: readonly (readonly [offset: number, color: string])[];
}

interface Shape {
  readonly paint: string | Ramp;
  readonly d: string;
  // The white under a sign that is cut out: in one colour the ground shows there.
  readonly isUnder?: boolean;
}

interface Drawing {
  // Of a box 48 high.
  readonly width: number;
  readonly shapes: readonly Shape[];
  // The areas in one colour where they are not simply the shapes: the palest over everything, the deeper ones on it, so
  // that nothing shines through where two meet.
  readonly mono?: readonly { readonly d: string; readonly depth?: number }[];
}

export interface Drawings {
  readonly compact: Drawing;
  // `sign` says where the compact form lies in it.
  readonly full: Drawing & {
    readonly sign?: {
      readonly scale: number;
      readonly x: number;
      readonly y: number;
      // The full one draws its sign itself.
      readonly isOwn?: boolean;
    };
  };
}

function Colors({ of }: { readonly of: Drawing }) {
  const id = useId();
  return of.shapes.map(({ paint, d }, at) => {
    if (typeof paint === "string") return <path key={at} fill={paint} d={d} />;
    return (
      <g key={at}>
        <linearGradient
          id={`${id}${at}`}
          gradientUnits="userSpaceOnUse"
          x1={paint.from}
          x2={paint.to}
          y1="0"
          y2="0"
        >
          {paint.stops.map(([offset, color]) => (
            <stop key={offset} offset={offset} stopColor={color} />
          ))}
        </linearGradient>
        <path fill={`url(#${id}${at})`} d={d} />
      </g>
    );
  });
}

function Tones({ of: { shapes, mono } }: { readonly of: Drawing }) {
  if (mono !== undefined)
    return mono.map(({ d, depth }, at) => (
      <path key={at} d={d} fillOpacity={depth} />
    ));
  return shapes.map(
    ({ d, isUnder = false }, at) => !isUnder && <path key={at} d={d} />,
  );
}

// The name stands beside a mark as a rule; where it stands alone it takes an `aria-label`.
export function PaymentMark({
  of,
  form = "compact",
  tone = "auto",
  className,
  ...rest
}: PaymentMarkProps & {
  /** The drawings of the brand, by `form`. */
  readonly of: Drawings;
}) {
  const isNamed = rest["aria-label"] !== undefined;
  const drawing = of[form];
  const sign = form === "full" ? of.full.sign : undefined;
  const layer = (Areas: typeof Colors | typeof Tones, name: string) => (
    <g className={`ui-payment-mark__${name}`}>
      {sign !== undefined && !sign.isOwn && (
        <g transform={`translate(${sign.x} ${sign.y}) scale(${sign.scale})`}>
          <Areas of={of.compact} />
        </g>
      )}
      <Areas of={drawing} />
    </g>
  );
  return (
    <svg
      viewBox={`0 0 ${drawing.width} 48`}
      role={isNamed ? "img" : undefined}
      aria-hidden={isNamed ? undefined : true}
      {...rest}
      data-tone={tone === "auto" ? undefined : tone}
      className={classes("ui-payment-mark", className)}
    >
      {layer(Tones, "mono")}
      {layer(Colors, "color")}
    </svg>
  );
}
