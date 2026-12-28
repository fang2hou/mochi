import {
  mochi,
  mochiHeight,
  mochiWidth,
  type Oval,
  oval,
  type Point,
} from "../../registry/ui/soft-shape";
import { blended, lookOf } from "../../registry/ui/voice-look";
import { blush, type Dye, dyed, ink, white } from "./dyes";
import {
  canvas,
  pathOf,
  ringOf,
  type Shape,
  type Stand,
  standing,
} from "./shapes";
import { clamp, mix, soft } from "./springs";

// The white mochi that looks over the closing card of the site: its outline, its face, its light and its shade.

const normal = ({ x, y }: Point): Point => ({
  x: (x - mochiWidth / 2) / mochiWidth,
  y: (mochiHeight - y) / mochiHeight,
});
const outline = ringOf(mochi()).map(normal);
const lit = ringOf(mochi({ wide: 0.9, tall: 0.88, out: 0 }))
  .map(({ x, y }) => ({ x: x - 0.6, y: y - 7 }))
  .map(normal);
const gloss = ringOf(mochi({ wide: 1, tall: 1, out: -7 })).map(normal);

const calm = lookOf({
  state: "speaking",
  deaf: false,
  voice: 0,
  joy: 0,
  since: 0,
});
const joyful = lookOf({
  state: "speaking",
  deaf: false,
  voice: 0,
  joy: 1,
  since: 0,
});
const cheering = lookOf({
  state: "speaking",
  deaf: false,
  voice: 1,
  joy: 1,
  since: 0,
});
const asleep = lookOf({
  state: "connecting",
  deaf: false,
  voice: 0,
  joy: 0,
  since: 0,
});

export interface Pose {
  // How wide it lies there by itself, in pixels of the picture.
  readonly size: number;
  readonly foot: number;
  readonly x?: number;
  readonly squash: number;
  readonly lean?: number;
  readonly bend?: number;
  // Where the face is, in shares of the body.
  readonly faceX?: number;
  readonly faceY?: number;
  readonly eyes?: number;
  readonly lids?: number;
  readonly joy?: number;
  readonly cheer?: number;
  readonly blush?: number;
  readonly cheek?: string;
  // What stands before it, and behind its nubs.
  readonly before?: string;
  // Small pieces of its own dough that push out before it.
  readonly nubs?: readonly Nub[];
}

export interface Nub {
  // In pixels, from the middle of its foot upwards.
  readonly x: number;
  readonly y: number;
  readonly wide: number;
  readonly tall: number;
  readonly turn?: number;
}

// Where a sign, or something else drawn in ink, comes out of the face.
export interface Mark {
  readonly shape: Shape;
  readonly x: number;
  readonly y: number;
  readonly wide: number;
  readonly tall: number;
  readonly thick: number;
  readonly colour?: string;
  readonly from: "left" | "right" | "mouth";
  // How far it has come, where that is not the share of the word.
  readonly come?: number;
}

export interface Word {
  readonly share: number;
  readonly marks: readonly Mark[];
  readonly dye: Dye;
  // How the swollen dough wobbles; 1 is at rest.
  readonly squash?: number;
}

const middle = canvas / 2;
const slab = {
  wide: 120,
  tall: 116,
  foot: 122,
  round: 2.3,
  flat: 3.9,
} as const;

// How much it gains around when it wobbles, so little that it stays in the picture.
const wobbles = 0.2;

// Swollen, it sits as before, round above and flat below, only so high that a word has room on it.
const slabbed = (
  ring: readonly Point[],
  inset: number,
  up: number,
  squash: number,
) => {
  const wide = slab.wide / squash ** wobbles / 2 - inset;
  const tall = (slab.tall * squash) / 2 - inset;
  return ring.map((_, index) => {
    const turn = (index * 2 * Math.PI) / ring.length;
    const [side, high] = [Math.sin(turn), Math.cos(turn)];
    const fullness = mix(slab.flat, slab.round, soft(high / 2 + 0.5));
    const bent = (value: number) =>
      Math.sign(value) * Math.abs(value) ** (2 / fullness);
    return {
      x: middle + bent(side) * wide,
      y: slab.foot - tall - inset - up - bent(high) * tall,
    };
  });
};

const between = (
  from: readonly Point[],
  to: readonly Point[],
  share: number,
): readonly Point[] =>
  from.map((point, index) => {
    const other = to[index] ?? point;
    return { x: mix(point.x, other.x, share), y: mix(point.y, other.y, share) };
  });

let drawn = 0;

export function mochiWith(pose: Pose, word?: Word, over = ""): string {
  const share = word?.share ?? 0;
  const { size, squash } = pose;
  const stand: Stand = {
    x: pose.x ?? middle,
    y: pose.foot,
    wide: size,
    tall: (size * mochiHeight) / mochiWidth,
    squash,
    lean: pose.lean ?? 0,
    bend: pose.bend ?? 0,
  };
  const warp = standing(stand);
  const wobble = word?.squash ?? 1;
  const placed = (ring: readonly Point[], inset: number, up: number) =>
    between(ring.map(warp), slabbed(ring, inset, up, wobble), share);
  const body = pathOf([placed(outline, 0, 0)]);
  const light = pathOf([placed(lit, 7, 3.5)]);
  const shine = placed(gloss, 8, 0);
  const dye = dyed(white, word?.dye ?? white, share * 1.7);

  // The face keeps its form where the dough is squashed, and only goes along with it.
  const unit = (size / mochiWidth) * (pose.eyes ?? 1.18);
  const at = (x: number, y: number) =>
    warp({ x: x / 100 + (pose.faceX ?? 0), y: y / 68 + (pose.faceY ?? 0) });
  const places = {
    left: at(-14.5, 28.5),
    right: at(14.5, 28.5),
    mouth: at(0, 20),
  };
  const cheeks = [at(-26, 21.5), at(26, 21.5)];
  const turned =
    (Math.atan2(
      places.right.y - places.left.y,
      places.right.x - places.left.x,
    ) *
      180) /
    Math.PI;
  const eyeOf = (side: "left" | "right") =>
    blended(
      blended(calm[side], joyful[side], clamp(pose.joy ?? 0)),
      asleep[side],
      clamp(pose.lids ?? 0),
    );
  const face = clamp(1 - share * 2.6);
  const feature = (place: Point, form: Oval) =>
    `<path transform="translate(${place.x.toFixed(2)} ${place.y.toFixed(2)}) rotate(${turned.toFixed(2)}) scale(${(unit * face).toFixed(3)})" d="${pathOf([ringOf(oval({ x: 0, y: 0 }, form))])}"/>`;
  const features =
    face === 0
      ? ""
      : feature(places.left, eyeOf("left")) +
        feature(places.right, eyeOf("right")) +
        feature(
          places.mouth,
          blended(calm.mouth, cheering.mouth, clamp(pose.cheer ?? 0)),
        );

  const marks = (word?.marks ?? [])
    .map((mark) => {
      const come = mark.come ?? share;
      if (come <= 0.02) return "";
      const place = places[mark.from];
      const grown = mix(0.13, 1, come);
      // Small, it is a round blob as the eye it comes from.
      const blob = (1 - clamp(come)) ** 2.2 * 0.8;
      const wide = (mark.wide * grown) / wobble ** wobbles;
      const tall = mark.tall * grown * wobble;
      const x = mix(
        place.x,
        middle + (mark.x - middle) / wobble ** wobbles,
        come,
      );
      const y = mix(place.y, slab.foot - (slab.foot - mark.y) * wobble, come);
      const thick = mix(mark.thick * grown, Math.min(wide, tall), blob);
      const colour = mark.colour ?? ink;
      return `<path fill="${colour}" stroke="${colour}" stroke-width="${thick.toFixed(2)}" d="${pathOf(mark.shape, standing({ x, y: y + (tall * (1 - blob)) / 2, wide: wide * (1 - blob), tall: tall * (1 - blob) }))}"/>`;
    })
    .join("");

  const nubs = (pose.nubs ?? [])
    .filter(({ wide }) => wide > 1.5)
    .map(({ x, y, wide, tall, turn = 0 }) => {
      const [across, up] = [wide / 2, tall / 2];
      return `<g transform="translate(${(stand.x + x).toFixed(2)} ${(stand.y - y).toFixed(2)}) rotate(${turn.toFixed(1)})"><ellipse rx="${across.toFixed(2)}" ry="${up.toFixed(2)}" fill="${dye.shade}" stroke="${dye.edge}" stroke-width="2.4"/><ellipse cy="${(-up * 0.16).toFixed(2)}" rx="${(across * 0.97).toFixed(2)}" ry="${(up * 0.84).toFixed(2)}" fill="${dye.dough}"/></g>`;
    })
    .join("");
  const id = `m${drawn++}`;
  const rose = clamp((pose.blush ?? 0.6) * (1 - soft(share * 1.6)));
  return `<g stroke-linejoin="round" stroke-linecap="round"><defs><clipPath id="${id}"><path d="${body}"/></clipPath></defs><path d="${body}" fill="${dye.edge}" stroke="${dye.edge}" stroke-width="4.6"/><g clip-path="url(#${id})"><path d="${body}" fill="${dye.dough}"/><path d="M-60 -60H188V188H-60Z${light}" fill="${dye.shade}" fill-rule="evenodd" filter="url(#soft)"/>${
    rose === 0
      ? ""
      : cheeks
          .map(
            ({ x, y }) =>
              `<ellipse cx="${x.toFixed(2)}" cy="${y.toFixed(2)}" rx="${(size * 0.075).toFixed(2)}" ry="${(size * 0.048).toFixed(2)}" fill="${pose.cheek ?? blush}" opacity="${rose.toFixed(2)}" filter="url(#soft)"/>`,
          )
          .join("")
  }<path d="${pathOf([shine.slice(84, 91)]).replace("Z", "")}" fill="none" stroke="#fff" stroke-width="${(size * 0.034).toFixed(2)}"/></g>${pose.before ?? ""}${nubs}${over}<g fill="${ink}">${features}</g>${marks}</g>`;
}

export const defs = `<defs><filter id="soft" filterUnits="userSpaceOnUse" x="-70" y="-70" width="270" height="270"><feGaussianBlur stdDeviation="4"/></filter></defs>`;

export const tickShape: Shape = [
  [
    { x: -0.5, y: 0.52 },
    { x: -0.36, y: 0.66 },
    { x: -0.13, y: 0.36 },
    { x: 0.37, y: 1 },
    { x: 0.5, y: 0.87 },
    { x: -0.11, y: 0 },
  ],
];
