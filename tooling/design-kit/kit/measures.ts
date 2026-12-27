import type { Variant } from "../description";
import { lengthNamed, lengthsOf, type MarkedLength } from "../marks";
import type { SeenTokens } from "../seen";
import { Locals } from "./locals";
import type { Script } from "./script";

export interface Length {
  readonly value: number;
  /** Nothing for no length at all. */
  readonly name: (() => string) | undefined;
}

export const zero: Length = { value: 0, name: undefined };

const groupOf = (css: string) =>
  /^--(surface-radius|[a-z]+)-(.+)$/.exec(css)?.slice(1).join("/") ?? css;

const scopeOf = (role: string) =>
  /radius/.test(role)
    ? ["CORNER_RADIUS"]
    : /^(space|control|group|menu)|gap|padding/.test(role)
      ? ["GAP"]
      : /line-width/.test(role)
        ? ["STROKE_FLOAT"]
        : /leading/.test(role)
          ? ["LINE_HEIGHT"]
          : ["WIDTH_HEIGHT"];

const tidy = (value: number) => {
  const half = Math.round(value * 2) / 2;
  return Math.abs(half - value) < 0.04 ? half : Math.round(value * 100) / 100;
};

/** The lengths: those with a token in `Size`, those a part writes in its own sheet in `Parts`. */
export class Measures {
  readonly #tokens: readonly MarkedLength[];
  readonly #locals = new Locals<{ value: number; about: string }>();
  readonly #ids = new Map<string, string>();

  constructor(tokens: SeenTokens) {
    this.#tokens = lengthsOf(tokens);
  }

  /** What a designer takes from the panel. The sizes and lines of text are in `Type`. */
  get tokens(): readonly {
    readonly name: string;
    readonly css: string;
    readonly value: number;
  }[] {
    return this.#tokens
      .filter(({ name }) => !/^--(text|leading)-/.test(name))
      .map(({ name, value }) => ({
        name: groupOf(name),
        css: name,
        value: Math.min(value, 9999),
      }));
  }

  /** The token a marked length comes from. */
  tokenOf(value: number): string | undefined {
    return lengthNamed(this.#tokens, value)?.name;
  }

  of(place: string, variant: Variant, marked: number, border = 0): Length {
    const parts = [marked, border].filter((each) => each > 0.01);
    const total = marked + border;
    if (Math.abs(total) < 0.01) return zero;
    const [only] = parts;
    const token =
      parts.length === 1 && only !== undefined
        ? lengthNamed(this.#tokens, only)
        : undefined;
    if (token !== undefined)
      return {
        value: Math.min(token.value, 9999),
        name: () => groupOf(token.name),
      };
    const value = tidy(total);
    const about = parts
      .map((each) => {
        const { name } = lengthNamed(this.#tokens, each) ?? {};
        return name === undefined ? `${tidy(each)}px` : `var(${name})`;
      })
      .join(" + ");
    this.#locals.note(place, variant, String(value), { value, about });
    return { value, name: () => this.#locals.nameOf(place, variant) };
  }

  write(script: Script) {
    const size = script.collection("Size", ["Value"]);
    for (const { name, css, value } of this.tokens)
      this.#ids.set(
        name,
        script.variable(
          { collection: size, name, type: "number", value },
          {
            description: /radius/.test(css)
              ? `${css}, without the reach a squircle needs in the browser.`
              : css,
            scopes: scopeOf(name),
            codeSyntax: { WEB: `var(${css})` },
          },
        ),
      );
    const parts = script.collection("Parts", ["Value"]);
    for (const [name, { value, about }] of this.#locals.settle())
      this.#ids.set(
        name,
        script.variable(
          { collection: parts, name, type: "number", value },
          {
            description: `${about} in the sheet of the part.`,
            scopes: [],
          },
        ),
      );
  }

  id(name: string): string {
    const id = this.#ids.get(name);
    if (id === undefined) throw new Error(`There is no length ${name}`);
    return id;
  }
}
