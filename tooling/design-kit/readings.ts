import type { Readings } from "./kit/drawn";
import { type Look, looks, type OpenStage } from "./open-stage";
import { ownStyle, type Style } from "./own";
import type { SeenIcon, SeenSet, SeenTokens } from "./seen";

const folder = "node_modules/.cache/design-kit/readings";

const light = { theme: "ink", isDark: false } as const;
const dark = { theme: "ink", isDark: true } as const;

const always = [
  "bun.lock",
  "registry/ui/*",
  "skill/scripts/*.ts",
  "tooling/theme-presets.ts",
  "tooling/design-kit/{description,marks,open-stage,own}.ts",
  "tooling/design-kit/stage/*",
];

/** What the browser says about the tokens and the parts, kept until something changes on which it depends. */
export class Reader {
  readonly #stage: OpenStage;
  readonly #own: Style;
  readonly #states = new Map<string, Promise<string>>();

  constructor(stage: OpenStage, own: Style) {
    this.#stage = stage;
    this.#own = own;
  }

  #stateOf(files: string) {
    const known = this.#states.get(files);
    if (known !== undefined) return known;
    const state = (async () => {
      const hash = new Bun.CryptoHasher("sha256");
      for (const pattern of [...always, files])
        for (const name of [...new Bun.Glob(pattern).scanSync()].toSorted())
          hash.update(name).update(await Bun.file(name).arrayBuffer());
      return hash.digest("hex");
    })();
    this.#states.set(files, state);
    return state;
  }

  async #kept<Result>(
    name: string,
    files: string,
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
    files: string,
    read: (look: Look) => Promise<Result>,
  ) {
    const all: Result[] = [];
    for (const look of looks)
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
    const files = "tooling/design-kit/parts/*";
    const stage = this.#stage;
    return {
      inLooks: await this.#inLooks<SeenTokens>("tokens", files, stage.tokens),
      icons: await this.#kept<readonly SeenIcon[]>("icons", files, stage.icons),
      touch: await this.#kept("touch", files, stage.touchTokens),
    };
  }

  async part(part: string): Promise<Readings> {
    const stage = this.#stage;
    const files = `tooling/design-kit/parts/${part}.tsx`;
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
    const real = await this.#inLooks<readonly SeenSet[]>(
      part,
      files,
      async (look) => {
        await show();
        return stage.read(look, false);
      },
    );
    return { part, marked, real, corners };
  }
}
