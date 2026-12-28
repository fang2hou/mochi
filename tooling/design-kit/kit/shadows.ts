import type { SeenTokens } from "../seen";
import { ownMode, type Palette } from "./palette";
import type { Script } from "./script";
import type { StyleIds } from "./style";

const colorAt = /^[a-z]+\([^)]*\)/;

const partsOf = (value: string) => {
  const color = colorAt.exec(value)?.[0] ?? "";
  const [x = 0, y = 0, blur = 0, spread = 0] = value
    .slice(color.length)
    .trim()
    .split(" ")
    .map(Number.parseFloat);
  return { color, x, y, blur, spread };
};

const isFar = (css: string) => /popover|compact/.test(css);

const nameOf = (css: string) => css.slice(2).replace("-", "/");

export function addShadowColors(
  palette: Palette,
  looks: readonly SeenTokens[],
) {
  for (const { name } of looks[0]?.shadows ?? [])
    palette.add(
      nameOf(name),
      looks.map(
        ({ shadows }) =>
          partsOf(shadows.find((each) => each.name === name)?.value ?? "")
            .color,
      ),
      `The colour of var(${name}).`,
    );
}

export function writeShadows(
  script: Script,
  palette: Palette,
  tokens: SeenTokens,
  styleIds: StyleIds,
): { readonly id: string; readonly styles: ReadonlyMap<string, string> } {
  const depths = script.collection("Shadows", [
    "Regular",
    "Soft",
    "None",
    ownMode,
  ]);
  const depth = (
    css: string,
    what: "drop" | "blur",
    value: number,
    about: string,
  ) =>
    script.variable(
      {
        collection: depths,
        name: `${nameOf(css).replace("shadow/", "")}/${what}`,
        type: "number",
        values: {
          Regular: value,
          Soft: Math.round(value * (what === "drop" ? 0.5 : 0.6)),
          None: 0,
          // What hardly rises from the page keeps its own shadow.
          [ownMode]: isFar(css)
            ? { alias: styleIds.get(`shadow/${what}`) }
            : value,
        },
      },
      { description: about, scopes: ["EFFECT_FLOAT"] },
    );
  const styles = new Map(
    tokens.shadows.map(({ name, value }) => {
      const { x, y, blur, spread } = partsOf(value);
      const style = script.style({
        type: "effect",
        name: nameOf(name),
        description: `var(${name})`,
        value: [
          {
            type: "dropShadow",
            color: "#000000",
            offset: [x, y],
            radius: blur,
            spread,
          },
        ],
      });
      script.run("style.bind", {
        style,
        field: "effects/0/color",
        variable: palette.id(nameOf(name)),
      });
      for (const [field, what, length] of [
        ["offsetY", "drop", y],
        ["radius", "blur", blur],
      ] as const)
        script.run("style.bind", {
          style,
          field: `effects/0/${field}`,
          variable: depth(name, what, length, `The ${what} of var(${name}).`),
        });
      return [name, style] as const;
    }),
  );
  return { id: depths, styles };
}
