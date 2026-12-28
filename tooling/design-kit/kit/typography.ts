import type { SeenTokens } from "../seen";
import type { Script } from "./script";
import type { StyleIds } from "./style";

const weightNames = { 400: "regular", 500: "medium", 700: "bold" } as const;
type Weight = keyof typeof weightNames;

const pixels = (tokens: SeenTokens, name: string) => {
  const found = tokens.lengths.find((each) => each.name === name);
  return found === undefined
    ? undefined
    : Math.round(Number.parseFloat(found.value) * 20) / 20;
};

interface Face {
  readonly weight: Weight;
  readonly axis: number;
  readonly scale: number;
}

// Outfit is brought to the height of the other fonts: a little larger and a little lighter than its files say.
async function facesOf(): Promise<readonly Face[]> {
  const [made, sheet] = await Promise.all([
    Bun.file("tooling/make-fonts.py").text(),
    Bun.file("registry/ui/fonts.css").text(),
  ]);
  const axes = /outfit_weights = \{([^}]*)\}/.exec(made)?.[1] ?? "";
  return Object.entries(weightNames).map(([weight, name]) => {
    const axis = new RegExp(`"${name}": (\\d+)`, "i").exec(axes)?.[1];
    const scale = new RegExp(
      `"Outfit";\\s*font-weight: ${weight};[^}]*?size-adjust: ([\\d.]+)%`,
    ).exec(sheet)?.[1];
    if (axis === undefined || scale === undefined)
      throw new Error(`Nothing says how Outfit ${weight} is made`);
    return {
      weight: Number(weight) as Weight,
      axis: Number(axis),
      scale: Number(scale) / 100,
    };
  });
}

/** Code has no size of its own but a wider line: that of the size after it. */
const codeSizes = [["label", "note"]] as const;
const codeWeights = [400, 700] as const;

export interface TextStyle {
  readonly name: string;
  readonly isCode: boolean;
  readonly id: string;
  readonly css: number;
  readonly line: number;
  readonly weight: Weight;
}

export class Typography {
  readonly #mouse: SeenTokens;
  readonly #touch: SeenTokens;
  readonly #faces: readonly Face[];
  readonly styles: TextStyle[] = [];
  readonly #leadings = new Map<string, string>();
  readonly #lines: { readonly high: number; readonly id: string }[] = [];

  private constructor(
    mouse: SeenTokens,
    touch: SeenTokens,
    faces: readonly Face[],
  ) {
    this.#mouse = mouse;
    this.#touch = touch;
    this.#faces = faces;
  }

  static async read(mouse: SeenTokens, touch: SeenTokens) {
    return new Typography(mouse, touch, await facesOf());
  }

  write(script: Script, style: StyleIds) {
    const type = script.collection("Type", ["Mouse", "Touch"]);
    const familyOf = (name: string, input: string, description: string) =>
      script.variable(
        {
          collection: type,
          name,
          type: "string",
          value: { alias: style.get(input) },
        },
        { description, scopes: ["FONT_FAMILY"] },
      );
    const reading = familyOf("font/body", "type/reading", "--font-body");
    const figures = familyOf(
      "font/figure",
      "type/figures",
      "Large figures. --font-body in the library.",
    );
    const weights = new Map(
      this.#faces.map(({ weight, axis }) => [
        weight,
        script.variable(
          {
            collection: type,
            name: `weight/${weightNames[weight]}`,
            type: "number",
            value: axis,
          },
          {
            description: `font-weight: ${weight}. The site draws it at ${axis} of the axis of Outfit.`,
            scopes: ["FONT_WEIGHT"],
            codeSyntax: { WEB: String(weight) },
          },
        ),
      ]),
    );
    const code = familyOf(
      "font/code",
      "type/code",
      "Code. The monospace font of the system in the library.",
    );
    const sizes = this.#mouse.lengths.filter(({ name }) =>
      name.startsWith("--text-"),
    );
    const leadings = this.#leadings;
    let line: string | undefined;
    for (const { name: css } of sizes) {
      const name = css.replace("--text-", "");
      const [size, touched] = [this.#mouse, this.#touch].map(
        (tokens) => pixels(tokens, css) ?? 0,
      ) as [number, number];
      const leading = `--leading-${name}`;
      const [high, higher] = [this.#mouse, this.#touch].map((tokens) =>
        pixels(tokens, leading),
      );
      // A size without a line of its own stands on that of the size before it.
      if (high !== undefined && higher !== undefined)
        line = script.variable(
          {
            collection: type,
            name: `leading/${name}`,
            type: "number",
            values: { Mouse: high, Touch: higher },
          },
          {
            description: leading,
            scopes: ["LINE_HEIGHT"],
            codeSyntax: { WEB: `var(${leading})` },
          },
        );
      if (line !== undefined) leadings.set(name, line);
      if (line !== undefined && high !== undefined)
        this.#lines.push({ high, id: line });
      const before = this.styles.at(-1)?.line;
      const lineHeight = high ?? before ?? size * 1.5;
      for (const { weight, axis, scale } of this.#faces) {
        const drawn = Math.round(size * scale * 100) / 100;
        const variable = script.variable(
          {
            collection: type,
            name: `text/${name}/${weightNames[weight]}`,
            type: "number",
            values: {
              Mouse: drawn,
              Touch: Math.round(touched * scale * 100) / 100,
            },
          },
          {
            description: `${css}, ${size} px in code. The site draws Outfit ${Math.round((scale - 1) * 1000) / 10} % larger at this weight, so that it is as high as its other fonts.`,
            scopes: ["FONT_SIZE"],
            codeSyntax: { WEB: `var(${css})` },
          },
        );
        const id = script.style({
          type: "text",
          name: `${name}/${weightNames[weight]}`,
          description: `${css} / ${high === undefined ? `${lineHeight}px` : leading}, ${weight}. ${size} / ${lineHeight} px in code.`,
          value: {
            fontFamily: "Outfit",
            fontSize: drawn,
            fontWeight: axis,
            fontVariations: { wght: axis },
            lineHeight,
            features: { tnum: true, liga: false },
          },
        });
        const bound: Readonly<Record<string, string | undefined>> = {
          fontFamily: name === "figure" ? figures : reading,
          fontWeight: weights.get(weight),
          fontSize: variable,
          lineHeight: line,
        };
        for (const [field, to] of Object.entries(bound))
          script.run("style.bind", { style: id, field, variable: to });
        this.styles.push({
          name: `${name}/${weightNames[weight]}`,
          isCode: false,
          id,
          css: size,
          line: lineHeight,
          weight,
        });
      }
    }
    this.#writeCode(script, type, code);
  }

  #writeCode(script: Script, type: string, fontFamily: string) {
    for (const [name, wide] of codeSizes) {
      const at = (tokens: SeenTokens, css: string) => pixels(tokens, css) ?? 0;
      const size = at(this.#mouse, `--text-${name}`);
      const line = at(this.#mouse, `--leading-${wide}`);
      const fontSize = script.variable(
        {
          collection: type,
          name: `text/${name}/code`,
          type: "number",
          values: { Mouse: size, Touch: at(this.#touch, `--text-${name}`) },
        },
        {
          description: `--text-${name}, for code.`,
          scopes: ["FONT_SIZE"],
          codeSyntax: { WEB: `var(--text-${name})` },
        },
      );
      for (const weight of codeWeights) {
        const own = `code/${name}/${weightNames[weight]}`;
        const id = script.style({
          type: "text",
          name: own,
          description: `Code: --text-${name} / --leading-${wide}, ${weight}.`,
          value: {
            fontFamily: "Menlo",
            fontSize: size,
            fontWeight: weight,
            ...(weight === 700 && { fontStyle: "Bold" }),
            lineHeight: line,
          },
        });
        for (const [field, variable] of Object.entries({
          fontFamily,
          fontSize,
          lineHeight: this.#leadings.get(wide),
        }))
          script.run("style.bind", { style: id, field, variable });
        this.styles.push({
          name: own,
          isCode: true,
          id,
          css: size,
          line,
          weight,
        });
      }
    }
  }

  styleOf(size: number, weight: number, isCode = false): TextStyle {
    // A `strong` in bold words asks for 900, and the browser draws it with the 700 face.
    const face = isCode ? (weight < 600 ? 400 : 700) : Math.min(weight, 700);
    const found = this.styles.find(
      (each) =>
        Math.abs(each.css - size) < 0.05 &&
        each.weight === face &&
        each.isCode === isCode,
    );
    if (found === undefined)
      throw new Error(
        `There is no text style of ${size} px at ${weight}${isCode ? " for code" : ""}`,
      );
    return found;
  }

  /** The line of another size, for a text that stands on it. */
  leadingOf(line: number): string | undefined {
    return this.#lines.find(({ high }) => Math.abs(high - line) < 0.05)?.id;
  }

  named(name: string): TextStyle {
    const found = this.styles.find((each) => each.name === name);
    if (found === undefined) throw new Error(`There is no text style ${name}`);
    return found;
  }
}
