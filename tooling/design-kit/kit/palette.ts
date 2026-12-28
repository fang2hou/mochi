import type { Variant } from "../description";
import { presetNames } from "../../theme-presets";
import { markedColor } from "../marks";
import type { SeenTokens } from "../seen";
import { clear, type Color, colorOf, hexOf, isSame } from "./colors";
import { apart, followed, type Rule, ruleFor, valueOf } from "./follow";
import { Locals } from "./locals";
import type { Script } from "./script";
import { colorInputs, type StyleIds } from "./style";

type Side = "light" | "dark";

/**
 * What deletes stays red whatever the main colour is, and series and code are told apart by their hues. By chance such a
 * colour may lie on the way from an input, so none of them is asked for a rule.
 */
const hasMeaning = /\b(danger|warning|success|ai|day-off|series|code)\b/;

/**
 * In the dark the library takes a switch from the highlight. Who makes a theme by hand expects the main colour there, as
 * in the light: as deep as a white thumb needs, and still clear of the page.
 */
const switchDepth: Readonly<Record<string, number>> = {
  "dark/color/switch": 0.38,
  "dark/color/switch-hover": 0.3,
};

/** The mode of a collection that takes its values from `Style`. */
export const ownMode = "Your own";
/** The themes of the library stand before those of one's own. */
const presetCount = presetNames.length;

/** A colour of one side: a value for each theme. */
interface ThemeColor {
  readonly side: Side;
  readonly name: string;
  readonly values: readonly string[];
  readonly from?: string;
  /** A share of another colour, and nothing else. */
  readonly shade?: { readonly of: string; readonly share: number };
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

  readonly #isByHand: boolean;

  /** `looks` has the tokens of every theme, the light side before the dark one. Colours the library worked out stay as they are. */
  constructor(looks: readonly SeenTokens[], isByHand = true) {
    this.#isByHand = isByHand;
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
    shade?: ThemeColor["shade"],
  ) {
    for (const [index, side] of (["light", "dark"] as const).entries())
      this.#theme.set(`${side}/${name}`, {
        side,
        name,
        values: values
          .filter((_, look) => look % 2 === index)
          .map((value) => hexOf(value === "" ? clear : colorOf(value))),
        ...(css !== undefined && { from: css }),
        ...(shade !== undefined && { shade }),
      });
    this.#pairs.set(name, {
      light: `light/${name}`,
      dark: `dark/${name}`,
      ...(css !== undefined && { css }),
      about,
    });
  }

  /** A colour of the sheet itself, such as that of a shadow. */
  add(
    name: string,
    values: readonly string[],
    about: string,
    shade?: ThemeColor["shade"],
  ): Named {
    this.#addBothSides(name, values, undefined, about, shade);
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
            { of: light.name, share: light.alpha },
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

  /** A colour in the styles of one's own: the one to be made, then the examples. */
  ownValues = (side: Side, name: string): readonly string[] => {
    const found = this.#theme.get(`${side}/${name}`);
    if (found === undefined) throw new Error(`There is no colour ${name}`);
    return found.values.slice(presetCount);
  };

  #ruleOf({ side, name, values, shade }: ThemeColor): Rule {
    if (shade !== undefined)
      return { kind: "shade", of: `${side}/${shade.of}`, share: shade.share };
    const depth = switchDepth[`${side}/${name}`];
    if (this.#isByHand && depth !== undefined)
      return {
        kind: "mix",
        from: "input dark/main",
        to: "#000000",
        share: depth,
      };
    const own = values.slice(presetCount);
    if (hasMeaning.test(name)) return { kind: "fixed", value: own[0] ?? "" };
    const isLetters = /^color\/on\b/.test(name);
    return ruleFor(
      own,
      new Map(
        Object.entries(colorInputs)
          // Letters on a deep ground are as white as paper by chance, and do not follow it.
          .filter(([input]) => !isLetters || !/ground|surface/.test(input))
          .map(([input, [token]]) => [
            `input ${side}/${input}`,
            this.ownValues(side, token),
          ]),
      ),
    );
  }

  /** What each colour of one's own theme is made of. */
  rules = (): ReadonlyMap<string, Rule> =>
    new Map(
      [...this.#theme].map(([name, color]) => [name, this.#ruleOf(color)]),
    );

  /** How far the examples are from what the library works out for them, 0 to 1, by rules alone. */
  misses = (): readonly number[] => {
    const rules = this.rules();
    return [...this.#theme].map(([name, { side, values }]) => {
      const rule = rules.get(name);
      const own = values.slice(presetCount);
      return Math.max(
        ...own.map((value, index) => {
          const inputOf = (from: string): string => {
            const [, input] = /^input \w+\/(\w+)$/.exec(from) ?? [];
            return input === undefined
              ? (this.#theme.get(from)?.values[presetCount + index] ?? value)
              : (this.ownValues(
                  side,
                  colorInputs[input as keyof typeof colorInputs][0],
                )[index] ?? value);
          };
          return rule === undefined ? 0 : apart(followed(rule, inputOf), value);
        }),
      );
    });
  };

  write(script: Script, presets: readonly string[], style: StyleIds) {
    const themes = [...presets, ownMode];
    const theme = script.collection("Theme", themes);
    const appearance = script.collection("Appearance", ["Light", "Dark"]);
    const ofTheme = new Map<string, string>();
    const rules = this.rules();
    const idOf = (name: string) =>
      name.startsWith("input ")
        ? style.get(name.replace("input ", ""))
        : ofTheme.get(name);
    for (const [name, { values, from, side }] of this.#theme)
      ofTheme.set(
        name,
        script.variable(
          {
            collection: theme,
            name,
            type: "color",
            values: Object.fromEntries([
              ...presets.map((mode, index) => [mode, values[index]]),
              [ownMode, valueOf(rules.get(name) as Rule, idOf)],
            ]),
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
