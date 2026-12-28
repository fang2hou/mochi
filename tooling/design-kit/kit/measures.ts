import type { Variant } from "../description";
import {
  cornerIndexOf,
  cornerScales,
  lengthNamed,
  lengthsOf,
  type MarkedLength,
  mochiCorners,
} from "../marks";
import { cornerNames } from "../own";
import type { SeenTokens } from "../seen";
import { Locals } from "./locals";
import { ownMode } from "./palette";
import type { Script } from "./script";
import type { StyleIds } from "./style";

export interface Length {
  readonly value: number;
  /** Nothing for no length at all. */
  readonly name: (() => string) | undefined;
}

export const zero: Length = { value: 0, name: undefined };

/** What a length of a part follows: how dense or how round everything is, or nothing. */
type Kind = "control" | "room" | "corner" | "none";

interface Local {
  readonly value: number;
  readonly about: string;
  readonly kind: Kind;
  /** The corner in every other scale. */
  readonly corners?: readonly number[];
}

const groupOf = (css: string) =>
  /^--(surface-radius|[a-z]+)-(.+)$/.exec(css)?.slice(1).join("/") ?? css;

const scopeOf = (role: string) =>
  /radius/.test(role)
    ? ["CORNER_RADIUS"]
    : /^(space|control|group|menu)|gap|padding/.test(role)
      ? ["GAP"]
      : /^line/.test(role)
        ? ["STROKE_FLOAT"]
        : /leading/.test(role)
          ? ["LINE_HEIGHT"]
          : ["WIDTH_HEIGHT"];

const tidy = (value: number) => {
  const half = Math.round(value * 2) / 2;
  return Math.abs(half - value) < 0.04 ? half : Math.round(value * 100) / 100;
};

const lines = { 1: "line/thin", 1.5: "line/strong", 2: "line/focus" } as const;

export const densities = ["Regular", "Compact", "Roomy"] as const;

/** A control loses or gains 4 px, a small one 2; room by a quarter, and what is 5 px or less stays. */
export function inDensities(kind: "control" | "room", value: number) {
  const step = value > 48 ? 8 : value >= 24 ? 4 : 2;
  return kind === "control"
    ? [value, value - step, value + step]
    : [value, Math.round(value * 0.75), Math.round(value * 1.25)];
}

const leastRoom = 6;

const kindOf = (place: string, value: number): Kind => {
  const role = place.split("/").at(-1) ?? "";
  const isRoot = place.split("/").length === 2;
  if (/^(padding|gap)/.test(role)) return value < leastRoom ? "none" : "room";
  if (/min-height$/.test(role) || (isRoot && /^(height|width)$/.test(role)))
    return value >= 20 && value <= 64 ? "control" : "none";
  return "none";
};

/** The lengths: those with a token in `Size`, those a part writes in its own sheet in `Parts`. */
export class Measures {
  readonly #tokens: readonly (MarkedLength & { readonly corner: number })[];
  readonly #locals = new Locals<Local>();
  readonly #ids = new Map<string, string>();

  constructor(tokens: SeenTokens) {
    this.#tokens = lengthsOf(tokens).map((token, index) => ({
      ...token,
      corner: cornerIndexOf(token.name, tokens.lengths[index]?.value ?? ""),
    }));
  }

  /** What a designer takes from the panel. The sizes and lines of text are in `Type`. */
  get tokens(): readonly {
    readonly name: string;
    readonly css: string;
    readonly value: number;
    readonly corner: number;
  }[] {
    return this.#tokens
      .filter(({ name }) => !/^--(text|leading)-/.test(name))
      .map(({ name, value, corner }) => ({
        name: groupOf(name),
        css: name,
        value: Math.min(value, 9999),
        corner,
      }));
  }

  of(
    place: string,
    variant: Variant,
    marked: number,
    { border = 0, keepsSize = false } = {},
  ): Length {
    const parts = [marked, border].filter((each) => each > 0.01);
    const total = marked + border;
    if (Math.abs(total) < 0.01) return zero;
    const [only] = parts;
    const line = lines[tidy(total) as keyof typeof lines];
    if (/line-width$/.test(place) && line !== undefined)
      return { value: tidy(total), name: () => line };
    const token =
      parts.length === 1 && only !== undefined
        ? lengthNamed(this.#tokens, only)
        : undefined;
    // The lines of text are in `Type`, for a box that is as high as one only their number counts.
    if (token !== undefined && !/^--(text|leading)-/.test(token.name))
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
    return this.#note(place, variant, {
      value,
      about: `${about} in the sheet of the part.`,
      kind: keepsSize ? "none" : kindOf(place, value),
    });
  }

  /** `marked` is the corner as it is drawn; `others` the same one in the other scales. */
  corner(
    place: string,
    variant: Variant,
    marked: number,
    others: readonly number[],
  ): Length {
    if (marked < 0.01) return zero;
    const token = lengthNamed(this.#tokens, marked);
    // A box too low for its token in one scale may have room for it in the others, so the token itself will do.
    if (token !== undefined)
      return {
        value: Math.min(token.value, 9999),
        name: () => groupOf(token.name),
      };
    return this.#note(place, variant, {
      value: tidy(marked),
      about:
        "As round as the height of its box allows, or parallel to the corner inside it.",
      kind: marked > 999 ? "none" : "corner",
      corners: others.map(tidy),
    });
  }

  #note(place: string, variant: Variant, local: Local): Length {
    this.#locals.note(place, variant, JSON.stringify(local), local);
    return {
      value: local.value,
      name: () => this.#locals.nameOf(place, variant),
    };
  }

  write(script: Script, style: StyleIds) {
    const locals = this.#locals.settle();
    const fitted = new Map<string, Local>();
    const steps = {
      control: new Set<number>(),
      room: new Set<number>(),
    };
    for (const local of locals.values())
      if (local.kind === "corner") fitted.set(this.#fittedName(local), local);
      else if (local.kind !== "none") steps[local.kind].add(local.value);
    for (const { name, value } of this.tokens)
      if (/^(space|group)\//.test(name) && value >= leastRoom)
        steps.room.add(value);

    const corners = script.collection("Corners", [
      "Mochi",
      ...cornerScales.map(({ name }) => name),
      ownMode,
    ]);
    const cornerIds = new Map<string, string>();
    const corner = (
      name: string,
      values: readonly number[],
      nearest: number,
      description: string,
    ) =>
      cornerIds.set(
        name,
        script.variable(
          {
            collection: corners,
            name,
            type: "number",
            values: {
              Mochi: values[0],
              ...Object.fromEntries(
                cornerScales.map((scale, index) => [
                  scale.name,
                  values[index + 1],
                ]),
              ),
              [ownMode]: { alias: style.get(`corner/${cornerNames[nearest]}`) },
            },
          },
          { description, scopes: [] },
        ),
      );
    for (const [index, name] of cornerNames.entries())
      corner(
        name,
        [
          mochiCorners[index] ?? 0,
          ...cornerScales.map(({ values }) => values[index] ?? 0),
        ],
        index,
        "What the names in Size point to.",
      );
    for (const [name, { value, corners: others = [] }] of [...fitted].toSorted(
      ([, a], [, b]) => a.value - b.value,
    )) {
      const distances = mochiCorners.map((each) => Math.abs(each - value));
      corner(
        name,
        [value, ...others],
        distances.indexOf(Math.min(...distances)),
        "A corner between two of the steps: that of a ring around a control, or of a box too low for its step.",
      );
    }

    const density = script.collection("Density", densities);
    const stepIds = new Map<string, string>();
    for (const kind of ["control", "room"] as const)
      for (const value of [...steps[kind]].toSorted((a, b) => a - b))
        stepIds.set(
          `${kind}/${value}`,
          script.variable(
            {
              collection: density,
              name: `${kind}/${String(value).replace(".", "_")}`,
              type: "number",
              values: Object.fromEntries(
                inDensities(kind, value).map((each, index) => [
                  densities[index],
                  each,
                ]),
              ),
            },
            {
              description: `${kind === "control" ? "The height of a control" : "Room"} that is ${value} px in the regular density.`,
              scopes: [],
            },
          ),
        );

    const size = script.collection("Size", ["Value"]);
    const named = (
      name: string,
      value: number | { readonly alias: string | undefined },
      description: string,
      css?: string,
    ) =>
      this.#ids.set(
        name,
        script.variable(
          { collection: size, name, type: "number", value },
          {
            description,
            scopes: scopeOf(name),
            ...(css !== undefined && { codeSyntax: { WEB: `var(${css})` } }),
          },
        ),
      );
    for (const { name, css, value, corner: index } of this.tokens) {
      const step = stepIds.get(`room/${value}`);
      const cornerId = cornerIds.get(cornerNames[index] ?? "");
      named(
        name,
        cornerId !== undefined
          ? { alias: cornerId }
          : /^(space|group)\//.test(name) && step !== undefined
            ? { alias: step }
            : value,
        /radius/.test(css)
          ? `${css}, without the reach a squircle needs in the browser.`
          : css,
        css,
      );
    }
    named(
      "line/thin",
      { alias: style.get("line/thin") },
      "Lines at rest, 1px in the sheets.",
    );
    named(
      "line/strong",
      { alias: style.get("line/strong") },
      "The line of a field one types in, 1.5px in the sheets.",
    );
    named("line/focus", 2, "The ring of the focus, 2px in the sheets.");

    const parts = script.collection("Parts", ["Value"]);
    for (const [name, local] of locals) {
      const id =
        local.kind === "corner"
          ? cornerIds.get(this.#fittedName(local))
          : local.kind === "none"
            ? undefined
            : stepIds.get(`${local.kind}/${local.value}`);
      this.#ids.set(
        name,
        script.variable(
          {
            collection: parts,
            name,
            type: "number",
            value: id === undefined ? local.value : { alias: id },
          },
          { description: local.about, scopes: [] },
        ),
      );
    }
    return { corners, density };
  }

  #fittedName = ({ value, corners = [] }: Local) =>
    `between/${[value, ...corners].map((each) => String(each).replace(".", "_")).join("-")}`;

  id(name: string): string {
    const id = this.#ids.get(name);
    if (id === undefined) throw new Error(`There is no length ${name}`);
    return id;
  }
}
