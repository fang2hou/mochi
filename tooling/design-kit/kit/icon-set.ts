import type { SeenIcon, SeenIconSize, SeenLayer } from "../seen";
import type { Named, Palette } from "./palette";
import { scaledPath } from "./paths";
import type { Script } from "./script";

export const iconSize = 16;

interface Written {
  readonly id: number;
  readonly field: "stroke" | "fill";
}

/** Every icon is a component of 16 px with one layer in it, so that one can take the place of another. */
export class IconSet {
  readonly #script: Script;
  readonly #palette: Palette;
  readonly #written = new Map<string, Written>();

  constructor(script: Script, palette: Palette) {
    this.#script = script;
    this.#palette = palette;
  }

  write(
    { name, drawing }: SeenIcon,
    parent: number,
    x: number,
    y: number,
  ): number {
    const id = this.#script.create({
      type: "component",
      parent,
      name,
      x,
      y,
      width: iconSize,
      height: iconSize,
      props: { fill: "none", clip: false, constrainProportions: true },
    });
    const isOutline = drawing.paths.some(({ stroke }) => stroke !== undefined);
    const field = isOutline ? "stroke" : "fill";
    const glyph = this.#script.create(
      {
        parent: id,
        name: "glyph",
        path: drawing.paths
          .map(({ d }) => scaledPath(d, iconSize / drawing.grid))
          .join(""),
        x: 0,
        y: 0,
        props: {
          fill: isOutline ? "none" : "#000000",
          stroke: isOutline ? "#000000" : "none",
          strokeWeight: drawing.paths[0]?.width ?? 1.5,
          strokeCap: "round",
          strokeJoin: "round",
          constraints: { horizontal: "scale", vertical: "scale" },
        },
      },
      "vector.create",
    );
    if (drawing.paths.some(({ hasHoles }) => hasHoles))
      this.#script.run("vector.fillRule", { ids: [glyph], rule: "evenOdd" });
    this.#script.bind(glyph, field, this.#palette.id("color/text"));
    this.#script.close(id);
    this.#written.set(name, { id, field });
    return id;
  }

  id(name: string): number {
    const found = this.#written.get(name);
    if (found === undefined) throw new Error(`There is no icon ${name}`);
    return found.id;
  }

  /** It is an area and not a line, which the colour of a line does not reach. */
  isFilled = (name: string) => this.#written.get(name)?.field === "fill";

  #weigh(glyph: number, stroke: number) {
    if (Math.abs(stroke - 1.5) > 0.01)
      this.#script.run("node.set", {
        ids: [glyph],
        strokeWeight: Math.round(stroke * 100) / 100,
      });
  }

  /** Gives an icon inside an instance another size than it has in the component. */
  resize(id: number, { size, stroke }: SeenIconSize) {
    const own = Math.round(size);
    this.#script.run("node.set", { ids: [id], width: own, height: own });
    this.#weigh(id + 1, stroke);
  }

  place(
    { name, size, stroke }: NonNullable<SeenLayer["icon"]>,
    parent: number,
    ink: Named | undefined,
    props: object = {},
  ): number {
    const { id: main, field } = this.#written.get(name) ?? {};
    if (main === undefined || field === undefined)
      throw new Error(`There is no icon ${name}`);
    const id = this.#script.instance(main, { parent });
    const own = Math.round(size);
    this.#script.run("node.set", {
      ids: [id],
      name: "icon",
      ...(own !== iconSize && { width: own, height: own }),
      ...props,
    });
    const glyph = id + 1;
    if (field === "stroke") this.#weigh(glyph, stroke);
    if (ink !== undefined)
      this.#script.bind(glyph, field, this.#palette.id(ink()));
    return id;
  }
}
