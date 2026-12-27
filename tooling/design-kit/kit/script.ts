export type Id = number | string;

export interface Step {
  readonly command: string;
  readonly params: Readonly<Record<string, unknown>>;
  readonly expected?: Id;
}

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

  run(command: string, params: Step["params"], expected?: Id) {
    this.#steps.push({ command, params, ...(expected && { expected }) });
  }

  /** For what makes ids nobody counts, such as another icon in an instance. */
  runLast(command: string, params: Step["params"]) {
    this.#last.push({ command, params });
  }

  create(params: Step["params"], command = "node.create"): number {
    this.#lastId += 1;
    this.run(command, { select: false, ...params }, this.#lastId);
    return this.#lastId;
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

interface Answer {
  readonly ok: boolean;
  readonly result?: { readonly id?: Id; readonly ids?: readonly Id[] };
}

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
  for (const [index, { expected, command }] of steps.entries())
    if (expected !== undefined && answers[index]?.result?.id !== expected)
      throw new Error(
        `Step ${index} (${command}) made ${answers[index]?.result?.id} and not ${expected}`,
      );
  return answers;
}
