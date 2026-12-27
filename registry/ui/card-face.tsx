"use client";

import {
  type ComponentProps,
  type CSSProperties,
  type PointerEvent,
  type ReactNode,
  useLayoutEffect,
  useRef,
} from "react";
import { still } from "./glide";
import { classes } from "./part";
import "./card-face.css";

export interface CardLook {
  // The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so
  // what is written on the card can be read on either side.
  readonly color?: string;
  // A line around the card that has been chosen.
  readonly selected?: boolean;
  // Leans a little towards the pointer. Off in a list.
  readonly tilt?: boolean;
}

export interface CardFaceProps
  extends Omit<ComponentProps<"div">, "color">, CardLook {
  readonly size?: "regular" | "mini";
  readonly back?: ReactNode;
  readonly turned?: boolean;
}

const mostDegrees = 3.5;
const turnMs = 780;
const fadeMs = 240;

// On its way round the card comes up from the page. Without movement its back fades in over the front, and out again.
function useTurn(turned: boolean) {
  const leaning = useRef<HTMLSpanElement>(null);
  const was = useRef(turned);
  useLayoutEffect(() => {
    if (was.current === turned) return;
    was.current = turned;
    const [front, back] =
      leaning.current?.querySelectorAll(".ui-card-face__side") ?? [];
    if (still()) {
      const seen = turned ? [0, 1] : [1, 0];
      back?.animate({ opacity: seen }, fadeMs);
      front?.animate({ opacity: [1, 1] }, fadeMs);
    } else
      leaning.current?.animate(
        { scale: ["1", "1.045", "1"], easing: ["ease-in-out", "ease-in-out"] },
        turnMs,
      );
  }, [turned]);
  return leaning;
}

const styleOf = (color: string | undefined) =>
  (color === undefined ? {} : { "--face-color": color }) as CSSProperties;

// The body of a card, a flat piece of dough as large as its box is wide, with a back where it has one.
export function CardFace({
  color,
  selected = false,
  tilt = true,
  size = "regular",
  back,
  turned = false,
  className,
  style,
  children,
  onPointerMove,
  onPointerLeave,
  ...rest
}: CardFaceProps) {
  const leaning = useTurn(turned);
  const lean = (event: PointerEvent<HTMLDivElement>) => {
    onPointerMove?.(event);
    if (!tilt || size === "mini" || event.pointerType !== "mouse" || still())
      return;
    const box = event.currentTarget.getBoundingClientRect();
    const across = (event.clientX - box.left) / box.width - 0.5;
    const down = (event.clientY - box.top) / box.height - 0.5;
    leaning.current?.style.setProperty(
      "transform",
      `rotateX(${(-down * 2 * mostDegrees).toFixed(2)}deg) rotateY(${(across * 2 * mostDegrees).toFixed(2)}deg)`,
    );
  };
  return (
    <div
      {...rest}
      className={classes("ui-card-face", className)}
      style={{ ...styleOf(color), ...style }}
      data-size={size}
      data-coloured={color === undefined ? undefined : ""}
      data-selected={selected || undefined}
      data-turned={turned || undefined}
      onPointerMove={lean}
      onPointerLeave={(event) => {
        onPointerLeave?.(event);
        leaning.current?.style.removeProperty("transform");
      }}
    >
      <span ref={leaning} className="ui-card-face__lean">
        <span className="ui-card-face__body">
          <span className="ui-card-face__side ui-lined">{children}</span>
          {back !== undefined && (
            <span
              className="ui-card-face__side ui-card-face__side--back ui-lined"
              aria-hidden={!turned || undefined}
            >
              {back}
            </span>
          )}
        </span>
      </span>
    </div>
  );
}
