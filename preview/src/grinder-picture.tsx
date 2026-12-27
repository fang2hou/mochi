import type { ReactNode } from "react";
import type { ColourId, GoodsId } from "./shopping-goods";
import "./grinder-picture.css";

const beans = (
  <path
    className="pv-grinder__beans"
    d="M32 25c2-3 5-3 7-1 2-3 6-3 8 0 2-3 6-2 7 1 2-2 5-1 6 1l-2 10H35Z"
  />
);

const drawings: Readonly<Record<GoodsId, ReactNode>> = {
  compact: (
    <>
      <path
        className="pv-grinder__glass"
        d="M30 16h36l-4 24H34Z"
        opacity="0.55"
      />
      <path
        className="pv-grinder__beans"
        d="M33 29c3-3 6-3 8 0 2-3 6-3 8 0 2-3 6-3 8 0 2-2 4-2 6 0l-2 11H35Z"
      />
      <rect
        className="pv-grinder__deep"
        x="28"
        y="12"
        width="40"
        height="6"
        rx="3"
      />
      <path
        className="pv-grinder__body"
        d="M31 38h34c4 0 6 2 6 6v32c0 5-2 8-7 8H32c-5 0-7-3-7-8V44c0-4 2-6 6-6Z"
      />
      <path
        className="pv-grinder__deep"
        d="M34 56h28v20c0 2-1 3-3 3H37c-2 0-3-1-3-3Z"
      />
      <path
        className="pv-grinder__glass"
        d="M38 60h20v14c0 2-1 3-3 3H41c-2 0-3-1-3-3Z"
      />
      <path
        className="pv-grinder__beans"
        d="M38 69c6-3 14-3 20 0v5c0 2-1 3-3 3H41c-2 0-3-1-3-3Z"
      />
      <circle className="pv-grinder__metal" cx="48" cy="47" r="4" />
    </>
  ),
  hand: (
    <>
      <path
        className="pv-grinder__metal"
        d="M46 20v-4c0-3 2-4 5-4h22c2 0 3 1 3 3s-1 3-3 3H52v2Z"
      />
      <rect
        className="pv-grinder__body"
        x="69"
        y="4"
        width="8"
        height="15"
        rx="4"
      />
      <rect
        className="pv-grinder__metal-deep"
        x="38"
        y="20"
        width="20"
        height="6"
        rx="3"
      />
      <rect
        className="pv-grinder__body"
        x="35"
        y="25"
        width="26"
        height="32"
        rx="5"
      />
      <rect className="pv-grinder__metal" x="35" y="45" width="26" height="5" />
      <rect
        className="pv-grinder__deep"
        x="37"
        y="56"
        width="22"
        height="28"
        rx="5"
      />
    </>
  ),
  basic: (
    <>
      <path
        className="pv-grinder__glass"
        d="M28 22c0-6 8-10 20-10s20 4 20 10v14H28Z"
        opacity="0.55"
      />
      <g transform="translate(2 -1)">{beans}</g>
      <path
        className="pv-grinder__body"
        d="M24 35h48c3 0 5 2 5 5l3 38c0 4-2 6-6 6H22c-4 0-6-2-6-6l3-38c0-3 2-5 5-5Z"
      />
      <path
        className="pv-grinder__deep"
        d="M17 70h62l1 8c0 4-2 6-6 6H22c-4 0-6-2-6-6Z"
      />
      <circle className="pv-grinder__metal" cx="48" cy="53" r="9" />
      <rect
        className="pv-grinder__metal-deep"
        x="46.5"
        y="45"
        width="3"
        height="9"
        rx="1.5"
      />
    </>
  ),
};

export function GrinderPicture({
  goods,
  colour = "cream",
}: {
  readonly goods: GoodsId;
  readonly colour?: ColourId;
}) {
  return (
    <svg
      viewBox="0 0 96 96"
      className="pv-grinder"
      data-colour={colour}
      aria-hidden
    >
      <rect className="pv-grinder__tile" width="96" height="96" rx="22" />
      <g transform="translate(1 1)">{drawings[goods]}</g>
    </svg>
  );
}
