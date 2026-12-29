// What is inside a part is its own: it may be drawn in another way tomorrow. From outside there are its props, its
// tokens and its root, which stands where its parent wants it.
import { blocksOf } from "../../skill/scripts/source-rules";
import {
  blockOf,
  isShared,
  lineAt,
  type Names,
  type Problem,
  type Source,
} from "./known-names";
import { classListsOf } from "./name-rules";

/** The places a part keeps for what its caller brings: how far that stands from the edge is the caller's to say. */
export const offered: ReadonlySet<string> = new Set([
  "ui-collapsible__content",
  "ui-accordion__content",
  "ui-scroll-area__viewport",
]);

export const splitAt = (selector: string, mark: RegExp): readonly string[] => {
  const pieces = [""];
  let depth = 0;
  for (const char of selector) {
    if (/[([]/.test(char)) depth++;
    if (/[)\]]/.test(char)) depth--;
    if (depth === 0 && mark.test(char)) pieces.push("");
    else pieces[pieces.length - 1] += char;
  }
  return pieces.map((each) => each.trim()).filter(Boolean);
};

const withoutAsides = (selector: string): string => {
  const at = selector.search(/:(?:has|not)\(/);
  if (at === -1) return selector;
  let depth = 0;
  let end = selector.indexOf("(", at);
  do {
    if (selector[end] === "(") depth++;
    if (selector[end] === ")") depth--;
    end++;
  } while (depth > 0 && end < selector.length);
  return withoutAsides(
    `${selector.slice(0, at)}${/^$|[\s>+~,(]$/.test(selector.slice(0, at)) ? "*" : ""}${selector.slice(end)}`,
  );
};

/** The classes of each element a rule paints, without those it only looks at on the way. */
export const paintedBy = (selector: string): readonly (readonly string[])[] =>
  splitAt(withoutAsides(selector), /,/).flatMap((each) => {
    const last = splitAt(each, /[\s>+~]/).at(-1) ?? "";
    const inner = /:(?:is|where)\(/.test(last)
      ? [...last.matchAll(/:(?:is|where)\(((?:[^()]|\([^()]*\))*)\)/g)].flatMap(
          ([, list = ""]) => paintedBy(list),
        )
      : [];
    const own = last.replace(/:(?:is|where)\((?:[^()]|\([^()]*\))*\)/g, "");
    return [
      [...own.matchAll(/\.([\w-]+)/g)].map(([, name = ""]) => name),
      ...inner,
    ];
  });

const isInside = (name: string) => name.includes("__") && !offered.has(name);

export function insideProblems(
  source: Source,
  names: Names,
): readonly Problem[] {
  // The sheet for Tailwind is made from the others.
  if (isShared(source.part)) return [];
  const homeOf = (name: string) => names.homes.get(blockOf(name));
  const isForeign = (name: string) => {
    const home = homeOf(name);
    return isInside(name) && home !== undefined && home !== source.part;
  };
  // A class of one's own beside it came in by `className`, which the part offers.
  const isOwn = (name: string) =>
    !name.startsWith("ui-") ||
    homeOf(name) === undefined ||
    homeOf(name) === source.part;
  const problem = (name: string, at: number, verb: string): Problem => ({
    path: source.path,
    line: lineAt(source.text, at),
    rule: "inside",
    found: `${name} ${verb} ${homeOf(name)}`,
    instead: `className on that piece, or a prop or a token of ${homeOf(name)}`,
  });
  if (source.isSheet)
    return blocksOf(source.text).flatMap(({ selector, at, declarations }) =>
      selector.startsWith("@") || declarations.length === 0
        ? []
        : [
            ...new Set(
              paintedBy(selector).flatMap((classes) =>
                classes.some(isOwn) ? [] : classes.filter(isForeign),
              ),
            ),
          ].map((name) => problem(name, at, "is painted, an inside of")),
    );
  // A file that brings the sheet of another part draws with it, as the toast does with the notice.
  const brings = new Set(
    [...source.text.matchAll(/import\s*["']\.\/([\w-]+)\.css["']/g)].map(
      ([, name = ""]) => name,
    ),
  );
  const lists =
    source.part === undefined
      ? classListsOf(source.text)
      : [{ text: source.text, at: 0 }];
  const said = new Map<string, Problem>();
  for (const list of lists)
    for (const { 0: name, index } of list.text.matchAll(
      /(?<![\w./@#-])ui-[a-z][\w-]*/g,
    ))
      if (isForeign(name) && !brings.has(homeOf(name) ?? "") && !said.has(name))
        said.set(
          name,
          problem(name, list.at + index, "is written, an inside of"),
        );
  return [...said.values()];
}
