import type { ComponentProps, ReactNode } from "react";
import { classes } from "./part";
import "./card-pattern.css";

export type CardPatternKind = "beans" | "leaves" | "waves" | "sweets" | "seats";

type Place = readonly [x: number, y: number, turn: number, size: number];

// Fewer and smaller towards the left, where the figures stand, and in two layers.
const scattered: readonly (readonly Place[])[] = [
  [
    [91, 13, 24, 1],
    [70, 24, -38, 0.86],
    [88, 40, 64, 1.1],
    [62, 50, 12, 0.9],
    [36, 57, -52, 0.7],
  ],
  [
    [78, 8, -66, 0.8],
    [81, 28, 8, 0.96],
    [97, 28, -30, 0.9],
    [73, 40, -12, 1],
    [78, 57, 40, 1.05],
    [98, 55, -70, 0.95],
    [50, 60, 70, 0.76],
  ],
];

const piece: Readonly<Record<"beans" | "leaves" | "sweets", ReactNode>> = {
  beans: (
    <>
      <path d="M0-6.6C3.3-6.6 4.8-3.4 4.8 0S3.3 6.6 0 6.6-4.8 3.4-4.8 0-3.3-6.6 0-6.6Z" />
      <path fill="none" strokeWidth="1.1" d="M.9-6.4C-2.6-2.6 2.7 2-.8 6.4" />
    </>
  ),
  leaves: (
    <>
      <path d="M0-8C4.6-4.8 5.6.6 0 7.4-5.6.6-4.6-4.8 0-8Z" />
      <path
        fill="none"
        strokeWidth=".8"
        strokeLinecap="round"
        d="M0-4.6V10M0-.4 2.4-2.6M0 2.8-2.4.6"
      />
    </>
  ),
  sweets: (
    <>
      <path d="M-4-1.2-9.2-4.4C-8.4-1.4-8.4 1.4-9.2 4.4L-4 1.2ZM4-1.2 9.2-4.4C8.4-1.4 8.4 1.4 9.2 4.4L4 1.2Z" />
      <circle r="5" />
      <path
        fill="none"
        strokeWidth="1"
        strokeLinecap="round"
        d="M-2.4-2.6C-.8-1 -.8 1-2.4 2.6M1.2-3.2C2.8-1.2 2.8 1.2 1.2 3.2"
      />
    </>
  ),
};

const waveAt = (y: number, height: number) =>
  `M-14 ${y}q9-${height} 18 0t18 0 18 0 18 0 18 0 18 0 18 0V80H-14Z`;

// The rows of a hall, seen from behind, each half a seat aside from the one before it.
const seat = "h4c1.5 0 2.2.9 2.2 2.4v5.6h-8.4v-5.6c0-1.5.7-2.4 2.2-2.4Z";

function layersOf(kind: CardPatternKind): readonly ReactNode[] {
  if (kind === "waves")
    return [
      <path key="far" fillOpacity=".5" stroke="none" d={waveAt(38, 5)} />,
      <path key="near" stroke="none" d={waveAt(47, 7)} />,
    ];
  if (kind === "seats")
    return [
      [22, 44],
      [33, 55],
    ].map((rows, layer) =>
      rows.map((y) =>
        Array.from({ length: 5 }, (_, at) => (
          <path
            key={`${y} ${at}`}
            stroke="none"
            fillOpacity={layer === 0 ? 0.7 : 1}
            d={`M${54 + layer * 5 + at * 10} ${y}${seat}`}
          />
        )),
      ),
    );
  return scattered.map((places) =>
    places.map(([x, y, turn, size]) => (
      <g
        key={`${x} ${y}`}
        transform={`translate(${x} ${y}) rotate(${turn}) scale(${kind === "sweets" ? size * 0.7 : size})`}
      >
        {piece[kind]}
      </g>
    )),
  );
}

export interface CardPatternProps extends Omit<
  ComponentProps<"svg">,
  "children" | "viewBox"
> {
  /** The decorative background motif: coffee `beans`, `leaves`, `waves`, `sweets`, or cinema `seats`. */
  readonly kind: CardPatternKind;
}

// A quiet drawing for the face of a card, in the tones of its colour, which settles as the card comes out.
export function CardPattern({ kind, className, ...rest }: CardPatternProps) {
  return (
    <svg
      aria-hidden
      viewBox="0 0 100 63.1"
      preserveAspectRatio="xMidYMid slice"
      {...rest}
      className={classes("ui-card-pattern", className)}
    >
      {layersOf(kind).map((layer, at) => (
        <g key={at} className="ui-card-pattern__layer">
          {layer}
        </g>
      ))}
    </svg>
  );
}
