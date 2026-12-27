import type { SeenTokens } from "../seen";
import type { Palette } from "./palette";
import type { Script } from "./script";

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
): ReadonlyMap<string, string> {
  return new Map(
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
      return [name, style];
    }),
  );
}
