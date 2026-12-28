import type { Readings } from "./kit/drawn";
import { type Desk, type Look, looks, type OpenStage } from "./open-stage";
import { ownStyle, type Style } from "./own";
import type { SeenIcon, SeenTokens } from "./seen";

const folder = "node_modules/.cache/design-kit/readings";

const light = { theme: "ink", isDark: false } as const;
const dark = { theme: "ink", isDark: true } as const;

const library = "registry/ui";
const descriptions = "tooling/design-kit/parts";

const forTokens = [
  "bun.lock",
  `${library}/{base,tokens,theme-*}.css`,
  "skill/scripts/*.ts",
  "tooling/theme-presets.ts",
  "tooling/design-kit/{marks,open-stage,own}.ts",
  "tooling/design-kit/stage/tokens.ts",
];

const forDrawings = [
  ...forTokens,
  `${library}/{agent-icons,payment-icons,state-sign,icon,part}.{tsx,ts,css}`,
  `${library}/fonts.css`,
  "tooling/design-kit/description.ts",
  "tooling/design-kit/kit/paths.ts",
  "tooling/design-kit/stage/*",
];

/** The files of the library a part is made of, and the descriptions of the parts it may hold. */
async function filesOf(part: string): Promise<readonly string[]> {
  const found = new Set<string>([`${descriptions}/${part}.tsx`]);
  for (const file of found) {
    const text = await Bun.file(file).text();
    for (const [, name = ""] of text.matchAll(
      /"(?:\.\.\/\.\.\/\.\.\/registry\/ui|\.)\/([\w.-]+)"/g,
    ))
      for (const each of [
        `${library}/${name}`,
        `${library}/${name}.ts`,
        `${library}/${name}.tsx`,
        `${descriptions}/${name}.tsx`,
      ])
        if (await Bun.file(each).exists()) found.add(each);
  }
  return [...found];
}

/** What the browser says about the tokens and the parts, kept until something changes on which it depends. */
export class Reader {
  readonly #stage: OpenStage;
  readonly #own: Style;
  readonly #states = new Map<string, Promise<string>>();

  /** A draft that nobody keeps needs the colours of one theme alone. */
  readonly #isDraft: boolean;

  constructor(stage: OpenStage, own: Style, isDraft: boolean) {
    this.#isDraft = isDraft;
    this.#stage = stage;
    this.#own = own;
  }

  #stateOf(files: readonly string[]) {
    const key = files.join();
    const known = this.#states.get(key);
    if (known !== undefined) return known;
    const state = (async () => {
      const hash = new Bun.CryptoHasher("sha256");
      for (const pattern of files)
        for (const name of [...new Bun.Glob(pattern).scanSync()].toSorted())
          hash.update(name).update(await Bun.file(name).arrayBuffer());
      return hash.digest("hex");
    })();
    this.#states.set(key, state);
    return state;
  }

  async #kept<Result>(
    name: string,
    files: readonly string[],
    read: () => Promise<Result>,
    given: unknown = "",
  ): Promise<Result> {
    const state = new Bun.CryptoHasher("sha256")
      .update(await this.#stateOf(files))
      .update(JSON.stringify(given))
      .digest("hex")
      .slice(0, 24);
    const file = Bun.file(`${folder}/${name}-${state}.json`);
    if (await file.exists()) return (await file.json()) as Result;
    const text = JSON.stringify(await read());
    await Bun.write(file, text);
    // Read back, so that the first build and those after it start from the very same.
    return JSON.parse(text) as Result;
  }

  /** One reading for each look. Only that of one's own style depends on its decisions. */
  async #inLooks<Result>(
    name: string,
    files: readonly string[],
    read: (look: Look) => Promise<Result>,
    count: number = looks.length,
  ) {
    const all: Result[] = [];
    for (const look of looks.slice(0, count))
      all.push(
        await this.#kept(
          `${name}-${look.theme}-${look.isDark ? "dark" : "light"}`,
          files,
          () => read(look),
          look.theme === ownStyle.className ? this.#own : "",
        ),
      );
    return all;
  }

  async tokens() {
    const icons = [...forDrawings, `${library}/*.tsx`, `${descriptions}/*`];
    const stage = this.#stage;
    return {
      inLooks: await this.#inLooks<SeenTokens>(
        "tokens",
        forTokens,
        stage.tokens,
      ),
      icons: await this.#kept<readonly SeenIcon[]>("icons", icons, stage.icons),
      touch: await this.#kept("touch", forTokens, stage.touchTokens),
    };
  }

  /** Reads parts side by side, one in each tab. What cannot be read is told by `fail`. */
  async parts(
    names: readonly string[],
    fail: (part: string, reason: unknown) => void,
  ): Promise<readonly Readings[]> {
    const found = new Map<string, Readings>();
    const waiting = [...names];
    const desks = names.length > 1 ? await this.#stage.desks() : [this.#stage];
    await Promise.all(
      desks.map(async (desk) => {
        for (;;) {
          const part = waiting.shift();
          if (part === undefined) return;
          try {
            found.set(part, await this.#part(part, desk));
          } catch (error) {
            fail(part, error);
          }
        }
      }),
    );
    return names.flatMap((name) => found.get(name) ?? []);
  }

  async #part(part: string, stage: Desk): Promise<Readings> {
    const files = [...forDrawings, ...(await filesOf(part))];
    let isShown = false;
    const show = async () => {
      if (!isShown) await stage.show(part);
      isShown = true;
    };
    const { marked, corners } = await this.#kept(part, files, async () => {
      await show();
      return {
        marked: [
          await stage.read(light, true),
          await stage.read(dark, true),
        ] as const,
        corners: await stage.readCorners(),
      };
    });
    const read = async (look: Look) => {
      await show();
      return stage.read(look, false);
    };
    if (this.#isDraft) {
      const [light = [], dark = []] = await this.#inLooks(part, files, read, 2);
      return {
        part,
        marked,
        corners,
        real: looks.map(({ isDark }) => (isDark ? dark : light)),
      };
    }
    const real = await this.#inLooks(part, files, read);
    return { part, marked, real, corners };
  }
}
