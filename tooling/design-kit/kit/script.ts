export type Id = number | string;

export interface Step {
  readonly command: string;
  readonly params: Readonly<Record<string, unknown>>;
  /** The ids it makes, in the order in which it makes them. */
  readonly expected?: readonly Id[];
}

type Making = Record<string, unknown> & { children?: Making[] };

/** A layer whose children are still made in the same step, with every layer that may get one: the last, and those around it. */
interface Tree {
  readonly ids: Id[];
  readonly open: { readonly id: Id; readonly making: Making }[];
}

/** They touch a layer that is there and change nothing for those that come after it. */
const keepsOpen = ["variable.setMode", "vector.fillRule"];

/** Collects the commands of a file. Ids are counted here as the program counts them, and compared after the run. */
export class Script {
  readonly #steps: Step[] = [];
  readonly #last: Step[] = [];
  readonly #bound = new Map<string, Id[]>();
  readonly #within = new Map<number, number>();
  #lastId = 1;
  #lastVariable = 0;
  #lastCollection = 0;
  #lastStyle = 0;
  #tree: Tree | undefined;

  run(command: string, params: Step["params"], expected?: Id) {
    if (!keepsOpen.includes(command)) this.#tree = undefined;
    this.#steps.push({
      command,
      params,
      ...(expected && { expected: [expected] }),
    });
  }

  /** For what makes ids nobody counts, such as another icon in an instance. */
  runLast(command: string, params: Step["params"]) {
    this.#last.push({ command, params });
  }

  /** The program goes over the whole file after every step, so a layer is made in the step of the one around it. */
  create({ parent, ...params }: Step["params"]): number {
    this.#lastId += 1;
    const id = this.#lastId;
    const making: Making = {
      ...("path" in params && { type: "vector" }),
      ...params,
    };
    const at =
      this.#tree?.open.findLastIndex((each) => each.id === parent) ?? -1;
    const holder = this.#tree?.open[at];
    if (this.#tree !== undefined && holder !== undefined) {
      (holder.making.children ??= []).push(making);
      this.#tree.ids.push(id);
      this.#tree.open.splice(at + 1, Infinity, { id, making });
      return id;
    }
    const ids = [id];
    this.#tree = { ids, open: [{ id, making }] };
    const step = {
      select: false,
      ...(parent !== undefined && { parent }),
    };
    this.#steps.push({
      command: "node.create",
      params: Object.assign(making, step),
      expected: ids,
    });
    return id;
  }

  page(name: string): number {
    this.#lastId += 1;
    this.run("page.add", { name }, this.#lastId);
    this.run("page.select", { id: this.#lastId });
    return this.#lastId;
  }

  /** Says how many layers a component has, which every instance of it makes anew. */
  close(component: number) {
    this.#within.set(component, this.#lastId - component);
  }

  instance(component: number, params: Step["params"] = {}): number {
    const inside = this.#within.get(component);
    if (inside === undefined)
      throw new Error(`The component ${component} is not finished`);
    const id = this.#lastId + 1;
    this.run("instance.create", { component, ...params }, id);
    this.#lastId = id + inside;
    return id;
  }

  combine(ids: readonly number[]): number {
    this.#lastId += 1;
    this.run("component.combineVariants", { ids }, this.#lastId);
    return this.#lastId;
  }

  collection(name: string, modes: readonly string[]): string {
    this.#lastCollection += 1;
    const id = `VariableCollectionId:${this.#lastCollection}`;
    this.run("variable.createCollection", { name, modes }, id);
    return id;
  }

  variable(params: Step["params"], more: Step["params"]): string {
    this.#lastVariable += 1;
    const id = `VariableID:${this.#lastVariable}`;
    this.run("variable.create", params, id);
    this.run("variable.update", { variable: id, ...more });
    return id;
  }

  style(params: Step["params"]): string {
    this.#lastStyle += 1;
    const id = `S:${this.#lastStyle}`;
    this.run("style.create", params, id);
    return id;
  }

  /** Bindings of the same kind go into one command. */
  bind(id: Id, field: string, variable: string) {
    const key = `${field}\n${variable}`;
    this.#bound.set(key, [...(this.#bound.get(key) ?? []), id]);
  }

  dress(id: Id, style: string) {
    this.bind(id, "", style);
  }

  flush() {
    // A style first, or it would take the place of what is bound to the layer itself.
    const all = [...this.#bound].sort(
      ([a], [b]) => Number(b.startsWith("\n")) - Number(a.startsWith("\n")),
    );
    for (const [key, ids] of all) {
      const [field, to] = key.split("\n");
      if (field === "") this.run("style.apply", { ids, style: to });
      else this.run("variable.bind", { ids, field, variable: to });
    }
    this.#bound.clear();
  }

  steps(): readonly Step[] {
    this.flush();
    return [...this.#steps, ...this.#last];
  }
}

interface Made {
  readonly id?: Id;
  readonly children?: readonly Made[];
}

interface Answer {
  readonly ok: boolean;
  readonly result?: Made & { readonly ids?: readonly Id[] };
}

const idsOf = ({ id, children = [] }: Made): readonly (Id | undefined)[] => [
  id,
  ...children.flatMap(idsOf),
];

export async function runScript(
  steps: readonly Step[],
  out: string | undefined,
  from?: string,
): Promise<readonly Answer[]> {
  const file = `node_modules/.cache/design-kit/script-${process.pid}.json`;
  await Bun.write(
    file,
    JSON.stringify(steps.map(({ command, params }) => ({ command, params }))),
  );
  const child = Bun.spawn(
    [
      "figcraft-cli",
      "run",
      file,
      ...(from === undefined ? [] : ["--in", from]),
      ...(out === undefined
        ? []
        : ["--out", out, ...(from === out ? ["--in-place"] : [])]),
    ],
    { stdout: "pipe", stderr: "pipe" },
  );
  const [text, faults] = await Promise.all([
    new Response(child.stdout).text(),
    new Response(child.stderr).text(),
  ]);
  if ((await child.exited) !== 0)
    throw new Error(
      `${faults}\n${/step (\d+)/.exec(faults)?.[1] !== undefined ? JSON.stringify(steps[Number(/step (\d+)/.exec(faults)?.[1])]).slice(0, 600) : ""}`,
    );
  await Bun.file(file).delete();
  const answers = text
    .trim()
    .split("\n")
    .map((line) => JSON.parse(line) as Answer);
  for (const [index, { expected, command }] of steps.entries()) {
    if (expected === undefined) continue;
    const made = idsOf(answers[index]?.result ?? {});
    const wrong = expected.findIndex((id, at) => made[at] !== id);
    if (wrong >= 0)
      throw new Error(
        `Step ${index} (${command}) made ${made[wrong]} and not ${expected[wrong]}`,
      );
  }
  return answers;
}
