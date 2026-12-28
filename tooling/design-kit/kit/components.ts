import type { Variant } from "../description";
import { smoothing } from "./corner";
import type { Drawn, DrawnSet } from "./drawn";
import { type IconSet, iconSize } from "./icon-set";
import type { Length, Measures } from "./measures";
import type { Palette } from "./palette";
import { scaledPath } from "./paths";
import type { Script } from "./script";
import type { TextStyle, Typography } from "./typography";

/** The collections whose modes a frame may choose. */
export interface Collections {
  readonly style: string;
  readonly corners: string;
  readonly density: string;
  readonly shadows: string;
  readonly theme: string;
  readonly appearance: string;
}

export interface Kit {
  readonly collections: Collections;
  readonly script: Script;
  readonly palette: Palette;
  readonly measures: Measures;
  readonly type: Typography;
  readonly icons: IconSet;
  readonly shadows: ReadonlyMap<string, string>;
  readonly sets: Map<string, WrittenSet>;
  /** Instances whose icon became an area, and the variable of its colour. */
  readonly pictures: (readonly [id: number, data: string])[];
  readonly areas: { readonly id: number; readonly ink: string }[];
}

export interface WrittenSet {
  readonly id: number;
  readonly component: string;
  readonly variants: ReadonlyMap<string, WrittenVariant>;
  /** The properties that show a layer. */
  readonly switches: readonly string[];
}

export interface WrittenVariant {
  readonly id: number;
  readonly layer: Drawn;
  /** Its icons by the property that exchanges them, with their size and their place among its ids. */
  readonly icons: ReadonlyMap<
    string,
    { readonly after: number; readonly size: number }
  >;
  /** Its drawn lines and areas by their place among its ids. */
  readonly marks: readonly number[];
}

export const keyOf = (variant: Variant) =>
  Object.entries(variant)
    .map(([name, value]) => `${name}=${value}`)
    .join(", ");

type Slots = Map<string, { readonly kind: string; readonly layers: number[] }>;

const across = {
  left: "left",
  right: "right",
  stretch: "leftRight",
  share: "scale",
  center: "center",
};
const down = {
  top: "top",
  bottom: "bottom",
  stretch: "topBottom",
  center: "center",
};

export class ComponentWriter {
  readonly #kit: Kit;

  constructor(kit: Kit) {
    this.#kit = kit;
  }

  readonly #icons = new Map<string, { after: number; size: number }>();

  readonly #marks: number[] = [];

  readonly #stretched: {
    readonly id: number;
    readonly parent: number;
    readonly box: Drawn["seen"]["box"];
    readonly around: Drawn["seen"];
  }[] = [];

  #bindLength(id: number, field: string, { name }: Length) {
    if (name !== undefined)
      this.#kit.script.bind(id, field, this.#kit.measures.id(name()));
  }

  #styleOf({ seen }: Drawn, component: string): TextStyle {
    const { text } = seen;
    if (text === undefined) throw new Error("Not a text");
    const style = this.#kit.type.styleOf(text.size, text.weight);
    if (
      !text.isOneLine &&
      !text.hasOwnLine &&
      Math.abs(style.line - text.line) > 0.1
    )
      throw new Error(
        `${component}: "${text.characters.slice(0, 30)}" has a line of ${text.line} px and its style ${style.line} px`,
      );
    return style;
  }

  #placeProps({ seen }: Drawn) {
    const [x, y, width, height] = seen.box;
    const { absolute } = seen;
    return {
      ...(absolute !== undefined && {
        absolute: true,
        constraints: {
          horizontal: across[absolute.horizontal],
          vertical: down[absolute.vertical],
        },
      }),
      ...(absolute !== undefined && {
        x: Math.round(x * 100) / 100,
        y: Math.round(y * 100) / 100,
      }),
      box: {
        width: Math.round(width * 2) / 2,
        height: Math.round(height * 2) / 2,
      },
    };
  }

  #paint(id: number, drawn: Drawn) {
    const { script, palette } = this.#kit;
    for (const [index, fill] of drawn.fills.entries())
      script.bind(id, `fills/${index}/color`, palette.id(fill()));
    if (drawn.line !== undefined) {
      script.bind(id, "stroke", palette.id(drawn.line.color()));
      if (drawn.line.sides === undefined)
        this.#bindLength(id, "strokeWeight", drawn.line.width);
    }
    this.#bindLength(id, "cornerRadius", drawn.radius);
    if (drawn.shadow !== undefined) {
      const shadow = this.#kit.shadows.get(drawn.shadow);
      if (shadow === undefined) throw new Error(`No shadow ${drawn.shadow}`);
      script.dress(id, shadow);
    }
    this.#bindLength(id, "opacity", drawn.opacity);
  }

  #looks(drawn: Drawn) {
    const { ground } = drawn.seen;
    return {
      ...(drawn.fills.length === 0
        ? { fill: "none" }
        : { fills: drawn.fills.map(() => "#000000") }),
      ...(drawn.line !== undefined && {
        stroke: "#000000",
        strokeWeight: drawn.line.width.value,
        ...(drawn.line.sides !== undefined &&
          Object.fromEntries(
            (["Top", "Right", "Bottom", "Left"] as const).map((side, index) => [
              `stroke${side}Weight`,
              drawn.line?.sides?.[index] === true ? drawn.line.width.value : 0,
            ]),
          )),
        strokeAlign: drawn.line.isOutside ? "outside" : "inside",
      }),
      ...(drawn.radius.value > 0 && {
        cornerRadius: drawn.radius.value,
        cornerSmoothing: ground?.isSquircle ? smoothing : 0,
      }),
      ...(drawn.opacity.value > 0
        ? { opacity: drawn.opacity.value / 100 }
        : drawn.seen.opacity === 0 && { opacity: 0 }),
    };
  }

  /** Writes a layer into its parent and says which properties its layers belong to. */
  write(
    drawn: Drawn,
    parent: number,
    component: string,
    slots: Slots,
    root?: { readonly name: string; readonly x: number; readonly y: number },
  ): number {
    const { script, palette, icons } = this.#kit;
    const { seen } = drawn;
    const { box, ...place } = this.#placeProps(drawn);
    const belongs = (
      property: string | undefined,
      kind: string,
      id: number,
    ) => {
      if (property === undefined) return;
      const key = `${kind}\n${property}`;
      const known = slots.get(key) ?? { kind, layers: [] };
      known.layers.push(id);
      slots.set(key, known);
    };
    const sizing = (sizes: Pick<typeof seen, "width" | "height"> = seen) => ({
      sizingH: sizes.width,
      sizingV: sizes.height,
    });

    if (seen.text !== undefined) {
      const { text } = seen;
      const isFilling = seen.width !== "hug";
      const id = script.create({
        type: "text",
        parent,
        name: seen.name,
        text: text.characters,
        ...(isFilling && { width: box.width }),
        props: {
          ...place,
          textAlign: text.align,
          textAutoResize: isFilling ? "height" : "widthAndHeight",
          ...(isFilling && { sizingH: seen.width }),
          ...(drawn.maxWidth.value > 0 && { maxWidth: drawn.maxWidth.value }),
          ...(isFilling && text.isCut && { maxLines: 1 }),
          ...(seen.opacity < 1 && { opacity: seen.opacity }),
        },
      });
      script.dress(id, this.#styleOf(drawn, component).id);
      if (text.hasOwnLine)
        script.runLast("node.set", { ids: [id], lineHeight: text.line });
      this.#bindLength(id, "maxWidth", drawn.maxWidth);
      if (drawn.ink !== undefined)
        script.bind(id, "fill", palette.id(drawn.ink()));
      belongs(seen.textProperty, "text", id);
      belongs(seen.shownProperty, "boolean", id);
      return id;
    }

    if (seen.icon !== undefined) {
      const id = icons.place(seen.icon, parent, drawn.ink, {
        ...place,
        name: seen.name,
        ...(seen.opacity < 1 && { opacity: seen.opacity }),
      });
      belongs(seen.shownProperty, "boolean", id);
      belongs(seen.swapProperty, "instanceSwap", id);
      if (seen.swapProperty !== undefined)
        this.#icons.set(seen.swapProperty, { after: id, size: seen.icon.size });
      return id;
    }

    if (seen.use !== undefined) {
      const id = this.#use(drawn, parent, place, box);
      belongs(seen.shownProperty, "boolean", id);
      return id;
    }

    const props = {
      ...place,
      clip: seen.clips,
      ...this.#looks(drawn),
    };
    const hasLayout = seen.layout !== undefined;
    const isShape =
      !hasLayout &&
      seen.children.length === 0 &&
      seen.drawing === undefined &&
      root === undefined;
    const id = script.create({
      type: root !== undefined ? "component" : isShape ? "rectangle" : "frame",
      parent,
      name: root?.name ?? seen.name,
      ...(root !== undefined && { x: root.x, y: root.y }),
      ...(seen.width === "fixed" || !hasLayout ? { width: box.width } : {}),
      ...(seen.height === "fixed" || !hasLayout ? { height: box.height } : {}),
      props: {
        ...props,
        ...(isShape && { clip: undefined }),
        ...(seen.layout !== undefined && {
          layout: seen.layout.direction,
          gap: drawn.gap.value,
          padding: drawn.padding.map(({ value }) => value),
          mainAlign: seen.layout.main,
          crossAlign: seen.layout.cross,
          strokesIncluded: false,
        }),
        ...(hasLayout || root !== undefined || place.absolute === undefined
          ? sizing(
              hasLayout
                ? seen
                : {
                    width: seen.width === "hug" ? "fixed" : seen.width,
                    height: seen.height === "hug" ? "fixed" : seen.height,
                  },
            )
          : {}),
        ...(drawn.minWidth.value > 0 && { minWidth: drawn.minWidth.value }),
        ...(drawn.minHeight.value > 0 && { minHeight: drawn.minHeight.value }),
      },
    });
    if (seen.picture !== undefined) this.#kit.pictures.push([id, seen.picture]);
    this.#paint(id, drawn);
    if (seen.isDark)
      script.run("variable.setMode", {
        ids: [id],
        collection: this.#kit.collections.appearance,
        mode: "Dark",
      });
    this.#bindLength(id, "width", drawn.width);
    this.#bindLength(id, "height", drawn.height);
    this.#bindLength(id, "minWidth", drawn.minWidth);
    this.#bindLength(id, "minHeight", drawn.minHeight);
    if (hasLayout) {
      if (seen.layout.main !== "spaceBetween")
        this.#bindLength(id, "gap", drawn.gap);
      for (const [index, side] of (
        ["Top", "Right", "Bottom", "Left"] as const
      ).entries()) {
        const room = drawn.padding[index];
        if (room !== undefined) this.#bindLength(id, `padding${side}`, room);
      }
    }
    for (const [index, path] of (seen.drawing?.paths ?? []).entries()) {
      const colors = drawn.paths[index];
      const mark = script.create(
        {
          parent: id,
          name: "mark",
          path: scaledPath(
            path.d,
            box.width / (seen.drawing?.grid ?? box.width),
          ),
          x: 0,
          y: 0,
          props: {
            fill: path.fill === undefined ? "none" : "#000000",
            stroke: path.stroke === undefined ? "none" : "#000000",
            strokeWeight: path.width,
            strokeCap: "round",
            strokeJoin: "round",
          },
        },
        "vector.create",
      );
      if (path.hasHoles)
        script.run("vector.fillRule", { ids: [mark], rule: "evenOdd" });
      this.#marks.push(mark);
      if (colors?.stroke !== undefined)
        script.bind(mark, "stroke", palette.id(colors.stroke()));
      if (colors?.fill !== undefined)
        script.bind(mark, "fill", palette.id(colors.fill()));
    }
    for (const child of drawn.children) {
      const written = this.write(child, id, component, slots);
      const { absolute, box: at } = child.seen;
      if (
        absolute?.horizontal === "stretch" ||
        absolute?.vertical === "stretch" ||
        absolute?.horizontal === "center" ||
        absolute?.vertical === "center"
      )
        this.#stretched.push({
          id: written,
          parent: id,
          box: at,
          around: seen,
        });
    }
    belongs(seen.shownProperty, "boolean", id);
    belongs(seen.slotProperty, "slot", id);
    return id;
  }

  // What reaches from edge to edge is measured while its parent has the size it has in the browser, for the words in it
  // may come out a fraction wider here.
  #stretch() {
    const { script } = this.#kit;
    for (const { id, parent, box, around } of this.#stretched) {
      const [, , width, height] = around.box.map(
        (each) => Math.round(each * 100) / 100,
      );
      const [x, y, ...size] = box.map((each) => Math.round(each * 100) / 100);
      script.run("node.set", {
        ids: [parent],
        sizingH: "fixed",
        sizingV: "fixed",
        width,
        height,
      });
      script.run("node.set", {
        ids: [id],
        x,
        y,
        width: size[0],
        height: size[1],
      });
      // Without auto layout there is nothing to hug.
      const kept = (size: typeof around.width) =>
        around.layout === undefined && size === "hug" ? "fixed" : size;
      script.run("node.set", {
        ids: [parent],
        sizingH: kept(around.width),
        sizingV: kept(around.height),
      });
    }
    this.#stretched.length = 0;
  }

  #use(
    drawn: Drawn,
    parent: number,
    place: object,
    box: { readonly width: number; readonly height: number },
  ): number {
    const { script, sets, icons } = this.#kit;
    const { use, width, height } = drawn.seen;
    if (use === undefined) throw new Error("Not an instance");
    const set = sets.get(use.component);
    const main = set?.variants.get(keyOf(use.variant));
    if (main === undefined)
      throw new Error(`${use.component} has no variant ${keyOf(use.variant)}`);
    const id = script.instance(main.id, { parent });
    const own = main.layer.seen;
    const props = {
      ...place,
      ...(width !== own.width && { sizingH: width }),
      ...(height !== own.height && { sizingV: height }),
      ...(width === "fixed" &&
        Math.abs(own.box[2] - box.width) > 0.6 && { width: box.width }),
      ...(drawn.seen.minWidth !== undefined && {
        minWidth: drawn.seen.minWidth,
      }),
      ...(height === "fixed" &&
        Math.abs(own.box[3] - box.height) > 0.6 && { height: box.height }),
    };
    if (Object.keys(props).length > 0)
      script.run("node.set", { ids: [id], ...props });
    if (Math.abs(main.layer.radius.value - drawn.radius.value) > 0.2)
      this.#bindLength(id, "cornerRadius", drawn.radius);
    for (const [property, size] of Object.entries(use.sizes)) {
      const icon = main.icons.get(property);
      if (icon !== undefined && Math.abs(icon.size - size.size) > 0.5)
        icons.resize(id + icon.after, size);
    }
    for (const [index, after] of main.marks.entries())
      for (const [field, ink] of Object.entries(drawn.inks[index] ?? {}))
        if (ink !== undefined)
          script.bind(id + after, field, this.#kit.palette.id(ink()));
    const properties: Record<string, unknown> = {
      ...use.texts,
      ...use.shown,
      ...Object.fromEntries(
        Object.entries(use.icons).map(([name, icon]) => [name, icons.id(icon)]),
      ),
    };
    const { ink } = main.layer.children.find(({ seen }) => seen.icon) ?? {};
    if (ink !== undefined && Object.values(use.icons).some(icons.isFilled))
      this.#kit.areas.push({ id, ink: this.#kit.palette.id(ink()) });
    if (Object.keys(properties).length > 0)
      script.runLast("instance.setProperties", { ids: [id], properties });
    // Another icon comes in the size of its component.
    for (const property of Object.keys(use.icons)) {
      const icon = main.icons.get(property);
      const size = Math.round(use.sizes[property]?.size ?? iconSize);
      if (icon !== undefined && size !== iconSize)
        script.runLast("node.set", {
          ids: [id + icon.after],
          width: size,
          height: size,
        });
    }
    return id;
  }

  writeSet(
    { part, set, variants }: DrawnSet,
    parent: number,
    placeOf: (index: number) => readonly [x: number, y: number],
    about: string,
  ): WrittenSet {
    const { script } = this.#kit;
    const { component } = set;
    const slots: Slots = new Map();
    const written = new Map<string, WrittenVariant>();
    for (const [index, { variant, layer }] of variants.entries()) {
      const [x, y] = placeOf(index);
      const name = keyOf(variant);
      const id = this.write(layer, parent, component, slots, {
        name: name === "" ? component : name,
        x,
        y,
      });
      script.close(id);
      const icons = new Map(
        [...this.#icons].map(([property, { after, size }]) => [
          property,
          { after: after - id, size },
        ]),
      );
      this.#icons.clear();
      const marks = this.#marks.map((mark) => mark - id);
      this.#marks.length = 0;
      written.set(name, { id, layer, icons, marks });
    }
    const properties = [...slots.keys()].map((key) => key.split("\n")[1] ?? "");
    const twice = properties.find(
      (name, index) =>
        properties.indexOf(name) !== index || name in set.variants,
    );
    if (twice !== undefined)
      throw new Error(
        `${component}: "${twice}" is the name of two properties; call the one that shows a layer "show ${twice}"`,
      );
    script.flush();
    this.#stretch();
    const ids = [...written.values()].map(({ id }) => id);
    const [first] = ids;
    if (first === undefined) throw new Error(`${component} has no variant`);
    const hasVariants = Object.keys(set.variants).length > 0;
    const id = hasVariants ? script.combine(ids) : first;
    script.run("node.set", {
      ids: [id],
      name: component,
      description: about,
      ...(hasVariants && { fill: "none" }),
    });
    const order = ["text", "slot", "boolean", "instanceSwap"];
    for (const [key, { kind, layers }] of [...slots].toSorted(
      ([, a], [, b]) => order.indexOf(a.kind) - order.indexOf(b.kind),
    )) {
      const [, name = ""] = key.split("\n");
      const [head, ...others] = layers;
      if (kind === "slot") {
        script.run("component.makeSlot", { id: head, name });
        for (const layer of others)
          script.run("component.bindProperty", {
            layer,
            property: name,
            field: "slot",
          });
        continue;
      }
      script.run("component.addProperty", {
        id,
        name,
        type: kind,
        layer: head,
        ...(kind === "boolean" && { default: false }),
      });
      for (const layer of others)
        script.run("component.bindProperty", {
          layer,
          property: name,
          field: {
            text: "characters",
            boolean: "visible",
            instanceSwap: "mainComponent",
          }[kind],
        });
    }
    const tag = /^<(\w+)/.exec(set.code)?.[1];
    script.runLast("codeConnect.set", {
      id,
      template: set.code,
      source: `registry/ui/${part}.tsx`,
      ...(tag === undefined
        ? { language: "raw" }
        : {
            language: "react",
            importPath: `@/components/ui/${part}`,
            name: tag,
          }),
    });
    const switches = [...slots.keys()].flatMap((key) => {
      const [kind, name = ""] = key.split("\n");
      return kind === "boolean" ? [name] : [];
    });
    const result = { id, component, variants: written, switches };
    this.#kit.sets.set(component, result);
    return result;
  }
}
