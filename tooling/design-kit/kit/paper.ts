import type { Collections, Kit } from "./components";
import { smoothing } from "./corner";

type Props = Readonly<Record<string, unknown>>;

interface BoxLook {
  readonly fill?: string;
  readonly line?: string;
  readonly radius?: string;
  readonly gap?: string;
  readonly padding?: string;
}

/** Writes what stands around the parts, with the same variables and styles as they have. */
export class Paper {
  readonly #kit: Kit;

  constructor(kit: Kit) {
    this.#kit = kit;
  }

  frame(
    parent: number | undefined,
    name: string,
    { fill, line, radius, gap, padding }: BoxLook,
    { type = "frame", x, y, width, height, ...props }: Props = {},
  ): number {
    const { script, palette, measures } = this.#kit;
    const id = script.create({
      type,
      name,
      ...(parent !== undefined && { parent }),
      ...(x !== undefined && { x }),
      ...(y !== undefined && { y }),
      ...(width !== undefined && { width }),
      ...(height !== undefined && { height }),
      props: {
        clip: false,
        fill: fill === undefined ? "none" : "#ffffff",
        ...(line !== undefined && {
          stroke: "#000000",
          strokeWeight: 1,
          strokeAlign: "inside",
        }),
        ...(radius !== undefined && { cornerSmoothing: smoothing }),
        ...props,
      },
    });
    if (fill !== undefined) script.bind(id, "fill", palette.id(fill));
    if (line !== undefined) script.bind(id, "stroke", palette.id(line));
    if (radius !== undefined)
      script.bind(id, "cornerRadius", measures.id(radius));
    if (gap !== undefined) script.bind(id, "gap", measures.id(gap));
    if (padding !== undefined)
      for (const side of ["Top", "Right", "Bottom", "Left"])
        script.bind(id, `padding${side}`, measures.id(padding));
    return id;
  }

  stack(
    parent: number | undefined,
    name: string,
    direction: "horizontal" | "vertical",
    look: BoxLook = {},
    props: Props = {},
  ): number {
    return this.frame(parent, name, look, {
      layout: direction,
      sizingH: "hug",
      sizingV: "hug",
      ...props,
    });
  }

  /** As wide as what it holds, also when a part in it takes the whole width, which has made it fixed. */
  hug(id: number) {
    this.#kit.script.run("node.set", { ids: [id], sizingH: "hug" });
  }

  /** Says in which modes a frame and all in it stands. */
  dress(id: number, modes: Partial<Record<keyof Collections, string>>) {
    const { script, collections } = this.#kit;
    for (const [name, mode] of Object.entries(modes))
      script.run("variable.setMode", {
        ids: [id],
        collection: collections[name as keyof Collections],
        mode,
      });
  }

  text(
    parent: number,
    words: string,
    style: string,
    color: string,
    { x, y, width, ...props }: Props = {},
  ): number {
    const { script, palette, type } = this.#kit;
    const id = script.create({
      type: "text",
      parent,
      text: words,
      name: words.slice(0, 40),
      ...(x !== undefined && { x }),
      ...(y !== undefined && { y }),
      ...(width !== undefined && { width }),
      props: {
        textAutoResize: width === undefined ? "widthAndHeight" : "height",
        ...props,
      },
    });
    script.dress(id, type.named(style).id);
    script.bind(id, "fill", palette.id(color));
    return id;
  }
}
