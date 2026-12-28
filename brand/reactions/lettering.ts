import { type Oval, oval } from "../../registry/ui/soft-shape";
import { type Dye, white } from "./dyes";
import { pathOf, ringOf, type Shape, type Stand, standing } from "./shapes";

// Signs of coloured dough, laid into light dough of their own form. They stand on their feet and move as bodies. What is
// given together is of one piece.
export interface Letter {
  readonly shape: Shape;
  readonly stand: Stand;
  readonly colour: string;
  // The dough around it.
  readonly dye?: Dye;
  readonly thick?: number;
  // Whether it is so open that nothing within it has to be filled.
  readonly open?: boolean;
  readonly eyes?: {
    readonly x: number;
    readonly y: number;
    readonly apart: number;
    readonly form: Oval;
  };
}

const rim = 10;
const line = 4.4;
const filled = 7;

const within: Shape = [
  ringOf((turn) => ({
    x: Math.sign(Math.sin(turn)) * Math.abs(Math.sin(turn)) ** 0.5 * 0.53,
    y: 0.5 + Math.sign(Math.cos(turn)) * Math.abs(Math.cos(turn)) ** 0.5 * 0.46,
  })),
];

let drawn = 0;

export function lettering(letters: readonly Letter[]): string {
  const edges: string[] = [];
  const shades: string[] = [];
  const doughs: string[] = [];
  const fronts: string[] = [];
  for (const {
    shape,
    stand,
    colour,
    dye = white,
    thick = 2.4,
    open = false,
    eyes,
  } of letters) {
    const warp = standing(stand);
    const path = pathOf(shape, warp);
    const id = `l${drawn++}`;
    const inside = pathOf(within, warp);
    const around = (tone: string, more: number, up = 0) => {
      const laid = (width: number, clip = "") =>
        `<path d="${path}"${clip} fill="${tone}" stroke="${tone}" stroke-width="${thick + rim + width}"/>`;
      const moved = up === 0 ? "" : ` transform="translate(0 ${-up})"`;
      return `<g${moved}>${laid(more)}${open ? "" : laid(more + filled, ` clip-path="url(#${id})"`)}</g>`;
    };
    if (!open)
      edges.push(`<clipPath id="${id}"><path d="${inside}"/></clipPath>`);
    edges.push(around(dye.edge, line));
    shades.push(around(dye.shade, 0));
    doughs.push(around(dye.dough, -2.6, 1.3));
    fronts.push(
      `<path d="${path}" fill="${colour}" stroke="${colour}" stroke-width="${thick}"/>`,
    );
    if (eyes !== undefined)
      for (const side of [-1, 1]) {
        const { x, y } = warp({
          x: eyes.x + (side * eyes.apart) / 2,
          y: eyes.y,
        });
        fronts.push(
          `<path fill="${white.dough}" d="${pathOf([ringOf(oval({ x, y }, eyes.form))])}"/>`,
        );
      }
  }
  return `<g stroke-linejoin="round" stroke-linecap="round">${[...edges, ...shades, ...doughs, ...fronts].join("")}</g>`;
}
