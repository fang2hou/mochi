// Rules of a project for bare elements. Outside a layer they go before every rule of a part, whatever their selector.
import { withoutComments } from "../../skill/scripts/source-rules";

interface Rule {
  readonly from: number;
  readonly to: number;
  readonly selectors: readonly string[];
  readonly body: string;
}

function rulesOf(css: string): readonly Rule[] {
  const text = withoutComments(css, true);
  const rules: Rule[] = [];
  let depth = 0;
  let start = 0;
  let opened = 0;
  for (let at = 0; at < text.length; at++) {
    const char = text[at];
    if (char === "{" && depth++ === 0) opened = at;
    else if (char === ";" && depth === 0) start = at + 1;
    else if (char === "}" && --depth === 0) {
      const from = start + text.slice(start).search(/\S/);
      rules.push({
        from,
        to: at + 1,
        selectors: text
          .slice(from, opened)
          .split(",")
          .map((each) => each.trim()),
        body: text.slice(opened + 1, at),
      });
      start = at + 1;
    }
  }
  return rules;
}

const everything = /^\*?(?:::?(?:before|after))?$/;

function layered(css: string, isMeant: (rule: Rule) => boolean): string {
  return rulesOf(css)
    .filter(isMeant)
    .reduceRight((text, { from, to }) => {
      const rule = text.slice(from, to).replace(/^(?=.)/gm, "  ");
      return `${text.slice(0, from)}@layer base {\n${rule}\n}${text.slice(to)}`;
    }, css);
}

/** The reset for all elements goes into a layer: outside of one it takes the padding out of every part. */
export const withLayeredReset = (css: string): string =>
  layered(
    css,
    ({ selectors, body }) =>
      selectors.every((each) => everything.test(each)) &&
      /[\w-]+\s*:/.test(body.replace(/box-sizing\s*:[^;]*/g, "")),
  );

const inParts =
  /^(?:h[1-6]|p|a|ul|ol|li|dl|dt|dd|button|input|textarea|select|label|fieldset|legend|table|th|td|tr|img|svg|code|pre|kbd|small|strong)(?::[\w-]+)*$/;

/** The elements a part may be made of that such a rule draws. */
export const looseElements = (css: string): readonly string[] => [
  ...new Set(
    rulesOf(css).flatMap(({ selectors }) =>
      selectors.filter((each) => inParts.test(each)),
    ),
  ),
];

/**
 * The same for the rules that draw such elements and nothing else. Only for a project whose own rules stand in no layer:
 * there the page stays as it is. In a layer !important turns the order round, so a rule with it stays.
 */
export const withLayeredElements = (css: string): string =>
  layered(
    css,
    ({ selectors, body }) =>
      selectors.every((each) => inParts.test(each)) &&
      !body.includes("!important"),
  );
