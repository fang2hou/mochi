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
  standing,
  type Warp,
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

const look = (joy: number, voice: number) =>
  lookOf({ state: "speaking", deaf: false, voice, joy, since: 0 });
const [calm, joyful, cheering] = [look(0, 0), look(1, 0), look(1, 1)];
const asleep = lookOf({
  state: "connecting",
  deaf: false,
  voice: 0,
  joy: 0,
  since: 0,
});
const wondering: Oval = { wide: 5.4, over: 3, under: 3.4 };
const sulking: Oval = { wide: 8, over: 2.4, under: -0.5 };

// What a body can do. Each is at rest where nothing is said.
export interface Pose {
  // How wide it lies there by itself, in pixels of the picture, and where its foot is.
  readonly size: number;
  readonly x: number;
  readonly lift: number;
  readonly squash: number;
  readonly lean: number;
  readonly bend: number;
  readonly roll: number;
  // Where the face is, in shares of the body, and how large.
  readonly faceX: number;
  readonly faceY: number;
  readonly eyes: number;
  readonly lids: number;
  readonly joy: number;
  // Pressed together with all its might.
  readonly strain: number;
  // Below 0 worried, above it firm.
  readonly brow: number;
  // An open laughing mouth, a round one, a sad one.
  readonly cheer: number;
  readonly wonder: number;
  readonly sulk: number;
  readonly blush: number;
}

export const atRest: Pose = {
  size: 104,
  x: 0,
  lift: 0,
  squash: 1,
  lean: 0,
  bend: 0,
  roll: 0,
  faceX: 0,
  faceY: 0,
  eyes: 1,
  lids: 0,
  joy: 0,
  strain: 0,
  brow: 0,
  cheer: 0,
  wonder: 0,
  sulk: 0,
  blush: 0.6,
};

// An arm that grows out of the dough: from the shoulder over the elbow to the hand, in shares of the body, so it goes
// along with whatever that does.
export interface Arm {
  readonly from: readonly [number, number];
  readonly over: readonly [number, number];
  readonly to: readonly [number, number];
  readonly thick?: number;
  // How far it has grown.
  readonly out?: number;
}

// A small piece of dough on its own, such as a hand on the ground, in pixels from the middle of the foot upwards.
export interface Nub {
  readonly x: number;
  readonly y: number;
  readonly wide: number;
  readonly tall: number;
  readonly turn?: number;
}

export interface Body {
  readonly pose: Pose;
  readonly cheek?: string;
  readonly waist?: number;
  readonly arms?: readonly Arm[];
  readonly nubs?: readonly Nub[];
}

// Where a sign, or something else drawn in ink, comes out of a face.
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
  readonly squash: number;
}

export const middle = canvas / 2;
export const ground = 121;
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

const n = (value: number) => value.toFixed(2);
const faceUnit = 1.2;
const lineWide = 4.6;
let drawn = 0;

function faceOf({ pose }: Body, warp: Warp, share: number, said: number) {
  const unit = (pose.size / mochiWidth) * faceUnit;
  const at = (x: number, y: number) =>
    warp({ x: x / 100 + pose.faceX, y: y / 68 + pose.faceY });
  const places = {
    left: at(-14.5, 28.5),
    right: at(14.5, 28.5),
    mouth: at(0, 20),
  };
  const cheeks = [at(-26, 21.5), at(26, 21.5)];
  const turn =
    (Math.atan2(
      places.right.y - places.left.y,
      places.right.x - places.left.x,
    ) *
      180) /
    Math.PI;
  const shown = clamp(1 - share * 2.6);
  const placed = (place: Point, size: number, art: string) =>
    `<g transform="translate(${n(place.x)} ${n(place.y)}) rotate(${n(turn)}) scale(${(unit * shown * size).toFixed(3)})">${art}</g>`;
  const form = (shape: Oval) =>
    `<path d="${pathOf([ringOf(oval({ x: 0, y: 0 }, shape))])}"/>`;
  const line = (path: string, wide: number) =>
    `<path d="${path}" fill="none" stroke="${ink}" stroke-width="${n(wide)}"/>`;
  const eye = (side: "left" | "right") => {
    const inwards = side === "left" ? 1 : -1;
    const brow = Math.abs(pose.brow);
    const eyebrow =
      brow < 0.15
        ? ""
        : line(
            `M${-4.6 * inwards} ${n(-9.4 - pose.brow * 1.7)}L${4.6 * inwards} ${n(-9.4 + pose.brow * 1.7)}`,
            2.7 * Math.min(brow, 1),
          );
    const open =
      pose.strain > 0.5
        ? line(
            `M${-3.6 * inwards} -3.6L${3.4 * inwards} 0L${-3.6 * inwards} 3.6`,
            3,
          )
        : form(
            blended(
              blended(calm[side], joyful[side], clamp(pose.joy)),
              asleep[side],
              clamp(pose.lids),
            ),
          );
    return placed(places[side], pose.eyes, open + eyebrow);
  };
  const mouth = [
    [cheering.mouth, pose.cheer],
    [wondering, pose.wonder],
    [sulking, pose.sulk],
  ] as const;
  const features =
    shown === 0
      ? ""
      : eye("left") +
        eye("right") +
        placed(
          places.mouth,
          1 - clamp(said * 1.6),
          form(
            mouth.reduce(
              (now, [next, by]) => blended(now, next, clamp(by)),
              calm.mouth,
            ),
          ),
        );
  return { places, cheeks, features };
}

export function pictured(
  bodies: readonly Body[],
  word: Word,
  {
    before = "",
    over = "",
  }: { readonly before?: string; readonly over?: string } = {},
): string {
  const { share, squash: wobble } = word;
  const dye = dyed(white, word.dye, share * 1.7);
  // What comes out of the mouth before the word takes its place.
  const said = Math.max(0, ...word.marks.map(({ come }) => come ?? 0));
  const edges: string[] = [];
  const doughs: string[] = [];
  const hands: string[] = [];
  const faces: string[] = [];
  const all = bodies.map((body) => {
    const { pose } = body;
    const { size } = pose;
    const [x, y] = [middle + pose.x, ground - pose.lift];
    const stands = standing({
      x,
      y,
      wide: size,
      tall: (size * mochiHeight) / mochiWidth,
      squash: pose.squash,
      lean: pose.lean,
      bend: pose.bend,
      roll: pose.roll,
      waist: body.waist ?? 0,
    });
    // Rolled over, it still lies on the ground.
    const sunk =
      pose.roll === 0
        ? 0
        : Math.max(...outline.map((point) => stands(point).y)) - y;
    const warp: Warp = (point) => {
      const place = stands(point);
      return { x: place.x, y: place.y - sunk };
    };
    const placed = (ring: readonly Point[], inset: number, up: number) =>
      between(ring.map(warp), slabbed(ring, inset, up, wobble), share);
    const form = pathOf([placed(outline, 0, 0)]);
    const light = pathOf([placed(lit, 7, 3.5)]);
    const shine = placed(gloss, 8, 0);
    const face = faceOf(body, warp, share, said);
    const id = `m${drawn++}`;
    const rosy = clamp(pose.blush * (1 - soft(share * 1.6)));
    edges.push(
      `<path d="${form}" fill="${dye.edge}" stroke="${dye.edge}" stroke-width="${lineWide}"/>`,
    );
    doughs.push(
      `<clipPath id="${id}"><path d="${form}"/></clipPath><g clip-path="url(#${id})"><path d="${form}" fill="${dye.dough}"/><path d="M-160 -160H288V288H-160Z${light}" fill="${dye.shade}" fill-rule="evenodd" filter="url(#soft)"/>${
        rosy === 0
          ? ""
          : face.cheeks
              .map(
                (place) =>
                  `<ellipse cx="${n(place.x)}" cy="${n(place.y)}" rx="${n(size * 0.075)}" ry="${n(size * 0.048)}" fill="${body.cheek ?? blush}" opacity="${n(rosy)}" filter="url(#soft)"/>`,
              )
              .join("")
      }<path d="${pathOf([shine.slice(84, 91)]).replace("Z", "")}" fill="none" stroke="#fff" stroke-width="${n(size * 0.034)}"/></g>`,
    );
    for (const { from, over: elbow, to, thick = 13, out = 1 } of body.arms ??
      []) {
      const grown = clamp(out, 0, 1.15) * (1 - soft(share * 3));
      if (grown < 0.08) continue;
      const wide = thick * Math.min(1, 0.5 + grown / 2);
      const bow = Array.from({ length: 13 }, (_, index) => {
        const t = (index / 12) * grown;
        const [a, b, c] = [(1 - t) ** 2, 2 * t * (1 - t), t * t];
        return warp({
          x: a * from[0] + b * elbow[0] + c * to[0],
          y: a * from[1] + b * elbow[1] + c * to[1],
        });
      });
      const path = pathOf([bow]).replace("Z", "");
      const root = bow[0] ?? { x: 0, y: 0 };
      const stroke = (colour: string, width: number, up = 0) =>
        `<path d="${path}"${up === 0 ? "" : ` transform="translate(${n(-up * 0.4)} ${n(-up)})"`} fill="none" stroke="${colour}" stroke-width="${n(width)}"/>`;
      edges.push(stroke(dye.edge, wide + lineWide));
      hands.push(
        // Over the body it has a line of its own, which ends where it grows out.
        `<g clip-path="url(#${id})">${stroke(dye.edge, wide + 3)}</g>${stroke(dye.shade, wide)}${stroke(dye.dough, wide - 2.6, 0.9)}<circle cx="${n(root.x)}" cy="${n(root.y)}" r="${n(wide * 0.62)}" fill="${dye.dough}" clip-path="url(#${id})" filter="url(#fine)"/>`,
      );
    }
    for (const { x: aside, y: up, wide, tall, turn = 0 } of body.nubs ?? []) {
      const kept = 1 - soft(share * 3);
      if (wide * kept < 1.5) continue;
      const [rx, ry] = [(wide * kept) / 2, (tall * kept) / 2];
      hands.push(
        `<g transform="translate(${n(x + aside)} ${n(y - up)}) rotate(${n(turn)})"><ellipse rx="${n(rx)}" ry="${n(ry)}" fill="${dye.shade}" stroke="${dye.edge}" stroke-width="2.4"/><ellipse cy="${n(-ry * 0.16)}" rx="${n(rx * 0.97)}" ry="${n(ry * 0.84)}" fill="${dye.dough}"/></g>`,
      );
    }
    faces.push(face.features);
    return face.places;
  });

  // Of several, the first gives the sign on the left and the last the one on the right.
  const several = all.length > 1;
  const placeOf = (from: Mark["from"]): Point => {
    const places = from === "right" ? all.at(-1) : all[0];
    const own = places?.[several ? "mouth" : from] ?? { x: middle, y: middle };
    return several && from === "mouth" ? { x: middle, y: own.y } : own;
  };
  const marks = word.marks
    .map((mark) => {
      const come = mark.come ?? share;
      if (come <= 0.02) return "";
      const place = placeOf(mark.from);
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
      return `<path fill="${colour}" stroke="${colour}" stroke-width="${n(thick)}" d="${pathOf(mark.shape, standing({ x, y: y + (tall * (1 - blob)) / 2, wide: wide * (1 - blob), tall: tall * (1 - blob) }))}"/>`;
    })
    .join("");
  return `<g stroke-linejoin="round" stroke-linecap="round">${edges.join("")}${doughs.join("")}${before}${hands.join("")}${over}<g fill="${ink}">${faces.join("")}</g>${marks}</g>`;
}

const blur = (id: string, by: number) =>
  `<filter id="${id}" filterUnits="userSpaceOnUse" x="-160" y="-160" width="450" height="450"><feGaussianBlur stdDeviation="${by}"/></filter>`;
export const defs = `<defs>${blur("soft", 4)}${blur("fine", 1.3)}</defs>`;
