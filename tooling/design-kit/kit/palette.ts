import type { Variant } from "../description";
import { markedColor } from "../marks";
import type { SeenTokens } from "../seen";
import { clear, type Color, colorOf, hexOf, isSame } from "./colors";
import { Locals } from "./locals";
import type { Script } from "./script";

type Side = "light" | "dark";

/** A colour of one side: a value for each theme. */
interface ThemeColor {
  readonly side: Side;
  readonly name: string;
  readonly values: readonly string[];
  readonly from?: string;
}

interface Pair {
  readonly light: string;
  readonly dark: string;
  readonly css?: string;
  readonly about: string;
}

interface LocalColor {
  readonly light: string | readonly string[];
  readonly dark: string | readonly string[];
}

export type Named = () => string;

const everyColor = ["ALL_FILLS", "STROKE_COLOR", "EFFECT_COLOR"];

const scopesOf = (name: string) =>
  name.startsWith("color/border")
    ? ["STROKE_COLOR", "SHAPE_FILL", "FRAME_FILL"]
    : /^color\/(text|on|code)\b/.test(name)
      ? ["TEXT_FILL", "SHAPE_FILL", "STROKE_COLOR"]
      : name.startsWith("color/")
        ? everyColor
        : [];

const familyOf = (name: string) => name.split("-")[0] ?? name;

/** `--color-accent-tint` is `color/accent/tint` where at least three tokens begin alike. */
export function colorNames(tokens: readonly string[]) {
  const plain = tokens.map((token) => token.replace("--color-", ""));
  const count = (family: string) =>
    plain.filter((name) => familyOf(name) === family).length;
  return new Map(
    tokens.map((token, index) => {
      const name = plain[index] ?? "";
      const family = familyOf(name);
      return [
        token,
        `color/${name !== family && count(family) >= 3 ? `${family}/${name.slice(family.length + 1)}` : name}`,
      ];
    }),
  );
}

/**
 * The colours in two collections. `Theme` has each colour twice, for the light and the dark side, with a mode for each
 * theme; `Appearance` has it once and takes one of the two, by its mode. So theme and side are chosen apart.
 */
export class Palette {
  readonly #theme = new Map<string, ThemeColor>();
  readonly #pairs = new Map<string, Pair>();
  readonly #locals = new Locals<LocalColor>();
  readonly #marks: readonly string[];
  readonly #ids = new Map<string, string>();
  readonly #real: readonly ReadonlyMap<string, string>[];

  /** `looks` has the tokens of every theme, the light side before the dark one. */
  constructor(looks: readonly SeenTokens[]) {
    const [first] = looks;
    if (first === undefined) throw new Error("There are no tokens");
    const names = colorNames(first.colors.map(({ name }) => name));
    const goldNames = new Map(
      first.goldColors.map(({ name }) => [
        name,
        `color/on-gold/${name.replace("--color-", "")}`,
      ]),
    );
    this.#marks = [
      ...first.colors.map(({ name }) => names.get(name) ?? ""),
      ...first.goldColors.map(({ name }) => goldNames.get(name) ?? ""),
    ];
    const valued = looks.map(
      ({ colors, goldColors }) =>
        new Map([
          ...colors.map(
            ({ name, value }) => [names.get(name) ?? "", value] as const,
          ),
          ...goldColors.map(
            ({ name, value }) => [goldNames.get(name) ?? "", value] as const,
          ),
        ]),
    );
    this.#real = valued;
    const css = new Map(
      [...names, ...goldNames].map(([token, name]) => [name, token]),
    );
    for (const name of this.#marks)
      this.#addBothSides(
        name,
        valued.map((look) => look.get(name) ?? ""),
        css.get(name),
        name.startsWith("color/on-gold/")
          ? "The same token on a gold ground (`ui-gold-ground`)."
          : "",
      );
  }

  get tokens(): readonly string[] {
    return this.#marks;
  }

  /** The colours that come from a token, in the order of the sheet. */
  names = (): readonly string[] =>
    [...this.#pairs.keys()].filter((name) => name.startsWith("color/"));

  /** The value in each look, as it is in the file. */
  valuesOf = (name: string) =>
    this.#real.map((look) => hexOf(colorOf(look.get(name) ?? "")));

  #addBothSides(
    name: string,
    values: readonly string[],
    css: string | undefined,
    about: string,
  ) {
    for (const [index, side] of (["light", "dark"] as const).entries())
      this.#theme.set(`${side}/${name}`, {
        side,
        name,
        values: values
          .filter((_, look) => look % 2 === index)
          .map((value) => hexOf(value === "" ? clear : colorOf(value))),
        ...(css !== undefined && { from: css }),
      });
    this.#pairs.set(name, {
      light: `light/${name}`,
      dark: `dark/${name}`,
      ...(css !== undefined && { css }),
      about,
    });
  }

  /** A colour of the sheet itself, such as that of a shadow. */
  add(name: string, values: readonly string[], about: string): Named {
    this.#addBothSides(name, values, undefined, about);
    return () => name;
  }

  #tokenOf(color: Color) {
    const index = this.#marks.findIndex((_, each) =>
      isSame(color, markedColor(each)),
    );
    return index < 0
      ? undefined
      : { name: this.#marks[index] ?? "", alpha: color.alpha };
  }

  /** `marked` is what the browser says with marks, light and dark; `real` without them, in every look. */
  of(
    place: string,
    variant: Variant,
    marked: readonly (string | undefined)[],
    real: readonly (string | undefined)[],
  ): Named {
    const [light, dark] = marked.map((each) =>
      each === undefined ? undefined : this.#tokenOf(colorOf(each)),
    );
    const isWhole = light?.alpha === 1 && dark?.alpha === 1;
    if (light !== undefined && dark !== undefined) {
      if (isWhole && light.name === dark.name) return () => light.name;
      if (!isWhole && light.name === dark.name && light.alpha === dark.alpha) {
        const share = Math.round(light.alpha * 100);
        const name = `shade/${light.name.replace(/^color\//, "").replaceAll("/", "-")}/${share}`;
        if (!this.#pairs.has(name))
          this.add(
            name,
            real.map((each) => each ?? ""),
            `${share} % of ${light.name}, over the ground of what is pointed at or pressed.`,
          );
        return () => name;
      }
    }
    const sides = [light, dark].map((token, index) =>
      isWhole && token !== undefined
        ? `${index === 0 ? "light" : "dark"}/${token.name}`
        : real
            .filter((_, look) => look % 2 === index)
            .map((each) => hexOf(each === undefined ? clear : colorOf(each))),
    );
    const value: LocalColor = { light: sides[0] ?? [], dark: sides[1] ?? [] };
    this.#locals.note(place, variant, JSON.stringify(value), value);
    return () => this.#locals.nameOf(place, variant);
  }

  settle() {
    for (const [name, { light, dark }] of this.#locals.settle()) {
      const own = (side: Side, value: string | readonly string[]) => {
        if (typeof value === "string") return value;
        this.#theme.set(`${side}/${name}`, { side, name, values: value });
        return `${side}/${name}`;
      };
      this.#pairs.set(name, {
        light: own("light", light),
        dark: own("dark", dark),
        about: "Worked out in the sheet of the part.",
      });
    }
  }

  write(script: Script, themes: readonly string[]) {
    const theme = script.collection("Theme", themes);
    const appearance = script.collection("Appearance", ["Light", "Dark"]);
    const ofTheme = new Map<string, string>();
    for (const [name, { values, from, side }] of this.#theme)
      ofTheme.set(
        name,
        script.variable(
          {
            collection: theme,
            name,
            type: "color",
            values: Object.fromEntries(
              themes.map((mode, index) => [mode, values[index]]),
            ),
          },
          {
            description:
              from === undefined
                ? `The ${side} side.`
                : `The ${side} side of ${from}.`,
            scopes: [],
            hiddenFromPublishing: true,
          },
        ),
      );
    for (const [name, { light, dark, css, about }] of this.#pairs)
      this.#ids.set(
        name,
        script.variable(
          {
            collection: appearance,
            name,
            type: "color",
            values: {
              Light: { alias: ofTheme.get(light) },
              Dark: { alias: ofTheme.get(dark) },
            },
          },
          {
            description: [css, about].filter(Boolean).join(". "),
            scopes: scopesOf(name),
            ...(css !== undefined && { codeSyntax: { WEB: `var(${css})` } }),
          },
        ),
      );
    return { theme, appearance };
  }

  id(name: string): string {
    const id = this.#ids.get(name);
    if (id === undefined) throw new Error(`There is no colour ${name}`);
    return id;
  }
}
