import { useId, useLayoutEffect, useRef } from "react";
import { still } from "../../registry/ui/glide";
import {
  mochi,
  mochiHeight,
  mochiWidth,
  pathOf,
} from "../../registry/ui/soft-shape";
import { eyePath, lookOf, mouthPath } from "../../registry/ui/voice-look";
import { letPeek, type PeekingParts, sitStill } from "./peeking";
import "./peeking-mochi.css";

const box = `0 0 ${mochiWidth} ${mochiHeight}`;
const pieces = 40;
const outline = pathOf(mochi(), pieces);
const gloss = pathOf(mochi({ wide: 1, tall: 1, out: -6 }), pieces);
// All but a smaller mochi a little to the left and above the foot, as in `voice-avatar`.
const lit = mochi({ wide: 0.9, tall: 0.88, out: 0 });
const shade = `M-20 -20H120V88H-20Z${pathOf((turn) => {
  const { x, y } = lit(turn);
  return { x: x - 0.6, y: y - 7 };
}, pieces)}`;
const { left, right, mouth } = lookOf({
  state: "speaking",
  deaf: false,
  voice: 0,
  joy: 0,
  since: 0,
});

// A plain white one that looks over the edge of a card. Its parent is the card with the room above it, and there it watches who comes.
export function PeekingMochi() {
  const id = useId();
  const shore = useRef<HTMLDivElement>(null);
  const body = useRef<HTMLDivElement>(null);
  const face = useRef<SVGSVGElement>(null);
  const leftEye = useRef<SVGPathElement>(null);
  const rightEye = useRef<SVGPathElement>(null);
  const lips = useRef<SVGPathElement>(null);
  const front = useRef<HTMLDivElement>(null);
  const dent = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const room = shore.current?.parentElement;
    if (!room) return undefined;
    const parts = {
      shore: shore.current,
      body: body.current,
      face: face.current,
      eyes: [leftEye.current, rightEye.current],
      mouth: lips.current,
      front: front.current,
      dent: dent.current,
    } as PeekingParts;
    sitStill(parts);
    return still() ? undefined : letPeek(room, parts);
  }, []);
  return (
    <>
      <div ref={shore} className="pv-peek ui-theme-ink ui-chrome" aria-hidden>
        <div ref={body} className="pv-peek__body">
          <svg className="pv-peek__halo" viewBox={box}>
            <filter
              id={`${id}halo`}
              filterUnits="userSpaceOnUse"
              x="-20"
              y="-20"
              width="140"
              height="110"
            >
              <feGaussianBlur stdDeviation="3" />
            </filter>
            <path d={outline} filter={`url(#${id}halo)`} />
          </svg>
          <svg viewBox={box}>
            <clipPath id={`${id}body`}>
              <path d={outline} />
            </clipPath>
            <linearGradient
              id={`${id}light`}
              className="pv-peek__light"
              x2="0"
              y2="1"
            >
              <stop offset="0.15" />
              <stop offset="0.75" />
            </linearGradient>
            <filter
              id={`${id}soft`}
              filterUnits="userSpaceOnUse"
              x="-20"
              y="-20"
              width="140"
              height="110"
            >
              <feGaussianBlur stdDeviation="3.6" />
            </filter>
            <g clipPath={`url(#${id}body)`}>
              <rect
                fill={`url(#${id}light)`}
                width={mochiWidth}
                height={mochiHeight}
              />
              <path
                className="pv-peek__shade"
                d={shade}
                fillRule="evenodd"
                filter={`url(#${id}soft)`}
              />
              <g className="pv-peek__blush" filter={`url(#${id}soft)`}>
                <ellipse cx="25" cy="46.5" rx="6.5" ry="4" />
                <ellipse cx="75" cy="46.5" rx="6.5" ry="4" />
              </g>
              <path className="pv-peek__gloss" d={gloss} pathLength={100} />
              <path
                className="pv-peek__gloss pv-peek__gloss--dot"
                d={gloss}
                pathLength={100}
              />
            </g>
          </svg>
          <svg ref={face} className="pv-peek__face" viewBox={box}>
            <path ref={leftEye} d={eyePath("left", left, 0)} />
            <path ref={rightEye} d={eyePath("right", right, 0)} />
            <path ref={lips} d={mouthPath(mouth)} />
          </svg>
        </div>
      </div>
      <div
        ref={front}
        className="pv-peek pv-peek--front ui-theme-ink"
        aria-hidden
      >
        <div ref={dent} className="pv-peek__dent" />
      </div>
    </>
  );
}
