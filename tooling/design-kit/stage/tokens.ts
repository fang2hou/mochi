import type { SeenToken, SeenTokens } from "../seen";

const goldGround = ".ui-gold-ground";

function* rulesIn(rules: CSSRuleList): Generator<CSSStyleRule> {
  for (const rule of rules)
    if (rule instanceof CSSStyleRule) yield rule;
    else if (rule instanceof CSSLayerBlockRule) yield* rulesIn(rule.cssRules);
}

const allRules = () =>
  [...document.styleSheets].flatMap((sheet) => [...rulesIn(sheet.cssRules)]);

const namesIn = (selects: (selector: string) => boolean, start: string) => {
  const names = new Set<string>();
  for (const { selectorText, style } of allRules())
    if (selects(selectorText))
      for (const name of style) if (name.startsWith(start)) names.add(name);
  return [...names];
};

const isRoot = (selector: string) => /(^|,\s*):root(\s*,|$)/.test(selector);
const isGold = (selector: string) =>
  selector.split(/,\s*/).includes(goldGround);

function probe<Result>(
  classes: string,
  read: (element: HTMLElement) => Result,
): Result {
  const element = document.createElement("div");
  element.className = classes;
  document.body.append(element);
  const result = read(element);
  element.remove();
  return result;
}

const valuesOf = (
  names: readonly string[],
  property: "color" | "box-shadow" | "text-indent",
  classes = "",
): readonly SeenToken[] =>
  probe(classes, (element) =>
    names.flatMap((name) => {
      element.style.setProperty(property, `var(${name})`);
      const value = getComputedStyle(element).getPropertyValue(property);
      const isLength = CSS.supports(
        "text-indent",
        getComputedStyle(element).getPropertyValue(name),
      );
      return property === "text-indent" && !isLength ? [] : [{ name, value }];
    }),
  );

const isColor = (name: string) => CSS.supports("color", name);

export const colorNames = () =>
  namesIn(isRoot, "--color-").filter((name) => !isColor(name));

export const goldNames = () => namesIn(isGold, "--color-");

const lengths =
  /^--(radius|surface-radius|size|space|text|leading|width|control|group|menu)-/;

export const lengthNames = () =>
  namesIn((selector) => selector === ":root", "--").filter((name) =>
    lengths.test(name),
  );

/** Every token as it is worked out on the side and in the theme the page has now. */
export const readTokens = (): SeenTokens => ({
  colors: valuesOf(colorNames(), "color"),
  goldColors: valuesOf(goldNames(), "color", goldGround.slice(1)),
  lengths: valuesOf(lengthNames(), "text-indent"),
  shadows: valuesOf(namesIn(isRoot, "--shadow-"), "box-shadow"),
});
