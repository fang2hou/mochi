import type { Kit } from "./components";

type Layers = Readonly<Record<string, number>>;

export interface Built {
  readonly id: number;
  readonly texts?: Layers;
  readonly shown?: Layers;
  readonly slots?: Layers;
}

type Choice = Readonly<Record<string, string>>;

interface Plan {
  readonly name: string;
  readonly about: string;
  /** The frame it stands in, which lays nothing out by itself. */
  readonly parent: number;
  /** Each variant and where it stands. Without properties it is one component. */
  readonly variants: readonly {
    readonly choice: Choice;
    readonly at: readonly [x: number, y: number];
  }[];
  readonly build: (
    choice: Choice,
    root: Readonly<Record<string, unknown>>,
    parent: number,
  ) => Built;
}

const nameOf = (choice: Choice) =>
  Object.entries(choice)
    .map(([name, value]) => `${name}=${value}`)
    .join(", ");

/** Components that are drawn here and stand for no part of the code. */
export class Pieces {
  readonly #kit: Kit;
  readonly #made = new Map<string, ReadonlyMap<string, number>>();

  constructor(kit: Kit) {
    this.#kit = kit;
  }

  make({ name, about, parent, variants, build }: Plan): number {
    const { script } = this.#kit;
    const made = new Map<string, number>();
    const properties = new Map<string, { kind: string; layers: number[] }>();
    for (const { choice, at } of variants) {
      const [x, y] = at;
      const { id, texts, shown, slots } = build(
        choice,
        { type: "component", x, y },
        parent,
      );
      script.run("node.set", { ids: [id], name: nameOf(choice) || name });
      script.close(id);
      made.set(nameOf(choice), id);
      for (const [kind, layers] of [
        ["text", texts],
        ["slot", slots],
        ["boolean", shown],
      ] as const)
        for (const [property, layer] of Object.entries(layers ?? {})) {
          const known = properties.get(property) ?? { kind, layers: [] };
          known.layers.push(layer);
          properties.set(property, known);
        }
    }
    script.flush();
    const ids = [...made.values()];
    const [first = 0] = ids;
    const isSet = variants.some(({ choice }) => Object.keys(choice).length > 0);
    const id = isSet ? script.combine(ids) : first;
    script.run("node.set", {
      ids: [id],
      name,
      description: about,
      ...(isSet && { fill: "none", stroke: "none" }),
    });
    for (const [property, { kind, layers }] of properties) {
      const [head, ...others] = layers;
      if (kind === "slot")
        script.run("component.makeSlot", { id: head, name: property });
      else
        script.run("component.addProperty", {
          id,
          name: property,
          type: kind,
          layer: head,
        });
      const field = { text: "characters", boolean: "visible", slot: "slot" };
      for (const layer of others)
        script.run("component.bindProperty", {
          layer,
          property,
          field: field[kind as keyof typeof field],
        });
    }
    this.#made.set(name, made);
    return id;
  }

  use(
    parent: number,
    name: string,
    choice: Choice = {},
    properties: Readonly<Record<string, string | boolean>> = {},
    props: Readonly<Record<string, unknown>> = {},
  ): number {
    const { script } = this.#kit;
    const main = this.#made.get(name)?.get(nameOf(choice));
    if (main === undefined)
      throw new Error(`There is no ${name} with ${nameOf(choice)}`);
    const id = script.instance(main, { parent });
    if (Object.keys(props).length > 0)
      script.run("node.set", { ids: [id], ...props });
    if (Object.keys(properties).length > 0)
      script.runLast("instance.setProperties", { ids: [id], properties });
    return id;
  }
}
