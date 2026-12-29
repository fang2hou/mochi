// Names that stand for nothing: a class in no sheet, a token nobody defines, a value a part does not know.
import {
  isSetElsewhere,
  lineAt,
  type Names,
  nearest,
  newNameOf,
  type Problem,
  type Source,
} from "./known-names";

const olderCopy =
  "this copy is older than the name; `update` of the setup brings it";
const renameHint = "; `rename` of the setup changes all old names";

// From an opening bracket to its partner, over strings and templates.
export function closingOf(text: string, from: number): number {
  let depth = 0;
  let quote = "";
  for (let at = from; at < text.length; at++) {
    const char = text[at] ?? "";
    if (quote !== "") {
      if (char === "\\") at++;
      else if (char === quote) quote = "";
    } else if (/["'`]/.test(char)) quote = char;
    else if (/[({[]/.test(char)) depth++;
    else if (/[)}\]]/.test(char) && --depth === 0) return at;
  }
  return text.length;
}

interface Piece {
  readonly text: string;
  readonly at: number;
}

/** What is said to be a list of classes: in `className` and in the helpers that join them. */
export function classListsOf(code: string): readonly Piece[] {
  return [
    ...code.matchAll(
      /\b(?:className|class)=(?=["'{])|\b(?:cn|clsx|cva|classes|twMerge|cx)(?=\()/g,
    ),
  ].flatMap(({ index, 0: name }) => {
    const from = index + name.length;
    const opening = code[from] ?? "";
    const to = /["']/.test(opening)
      ? code.indexOf(opening, from + 1)
      : closingOf(code, from);
    return to < from ? [] : [{ text: code.slice(from, to + 1), at: from }];
  });
}

const className = /(?<![\w/@#-])ui-[a-z][\w-]*/g;

function classProblems(source: Source, names: Names): readonly Problem[] {
  const isOurs = source.part !== undefined;
  const places: readonly Piece[] = source.isSheet
    ? []
    : isOurs
      ? [{ text: source.text, at: 0 }]
      : [
          ...classListsOf(source.text),
          ...[
            ...source.text.matchAll(
              /\b(?:querySelector(?:All)?|closest|matches)\(\s*(["'`])[^"'`]*\1/g,
            ),
          ].map(({ 0: text, index }) => ({ text, at: index })),
        ];
  const known = isOurs ? names.classes : names.handles;
  const found = new Map<number, Problem>();
  for (const { text, at } of places)
    for (const { 0: name, index } of text.matchAll(className)) {
      const isBegun = text.startsWith("${", index + name.length);
      if (isBegun ? startsOne(name, known) : known.has(name)) continue;
      const isLater = names.today.has(name);
      const near = isLater ? undefined : nearest(name, known);
      found.set(at + index, {
        path: source.path,
        line: lineAt(source.text, at + index),
        rule: "class",
        // A part names classes of parts that are not here.
        isUnsure: near === undefined && !(isLater && !isOurs),
        found: `${name}${isBegun ? "…" : ""} is in no sheet`,
        instead: isLater
          ? `${olderCopy}, or a part that is not here`
          : (near ??
            "a class of the part, or one of your own without the prefix ui-"),
      });
    }
  return [...found.values()];
}

const startsOne = (begun: string, known: ReadonlySet<string>) => {
  for (const each of known) if (each.startsWith(begun)) return true;
  return false;
};

const families =
  /^--(?:color|text|leading|radius|surface-radius|shadow|duration|ease|spring|space|layer|width-dialog|squircle|control|group-gap|fade|glow|menu-gap|size-sign)(?:-|$)/;

function tokenProblems(source: Source, names: Names): readonly Problem[] {
  return [
    ...source.text.matchAll(
      /(?:var\(\s*|-\()(--[a-z][\w-]*)(\$\{)?(?=\s*([,)]?))/g,
    ),
  ].flatMap(({ 1: name = "", 2: goesOn, 3: next, index }) => {
    if (goesOn !== undefined || name.endsWith("-") || isSetElsewhere(name))
      return [];
    const later = names.tokens.has(name) ? undefined : newNameOf(name);
    if (names.tokens.has(name) || (next === "," && later === undefined))
      return [];
    // What a library of the project sets is not for us to judge.
    if (source.part === undefined && !families.test(name)) return [];
    const isLater = later === undefined && names.today.has(name);
    const near = isLater ? olderCopy : (later ?? nearest(name, names.ofMochi));
    return [
      {
        path: source.path,
        line: lineAt(source.text, index),
        rule: "token",
        isUnsure: near === undefined,
        found: `${name} is defined nowhere`,
        instead:
          near === undefined
            ? "a name of tokens.css"
            : `${near}${later === undefined ? "" : renameHint}`,
      },
    ];
  });
}

const colours =
  "bg|text|border(?:-[xytrblse])?|ring|fill|stroke|from|via|to|outline|shadow|decoration|accent|caret|divide";
const utilityFamilies: readonly (readonly [RegExp, readonly string[]])[] = [
  [
    new RegExp(`^(${colours})-([a-z][\\w-]*)$`),
    ["--color-", "--text-", "--shadow-"],
  ],
  [
    /^(rounded(?:-(?:[trblse]|[se]{2}|[tb][lr]))?)-([a-z][\w-]*)$/,
    ["--radius-"],
  ],
  [/^(duration)-([a-z][\w-]*)$/, ["--transition-duration-", "--duration-"]],
  [/^(ease)-([a-z][\w-]*)$/, ["--ease-"]],
  [/^(z)-([a-z][\w-]*)$/, ["--z-index-", "--layer-"]],
];
const ofTailwind =
  /^(?:left|right|center|justify|start|end|wrap|nowrap|balance|pretty|ellipsis|clip|base|current|transparent|inherit|white|black|fixed|local|scroll|origin|cover|contain|none|auto|solid|dashed|dotted|double|hidden|collapse|separate|linear|initial|full|inner|xs|sm|md|lg|xl|\d?xl|[tblrxyse]|[a-z]+-\d{2,3})$/;

function utilityProblems(source: Source, names: Names): readonly Problem[] {
  if (source.isSheet || source.part !== undefined) return [];
  return classListsOf(source.text).flatMap((list) =>
    [
      ...list.text.matchAll(/(?<=["'`\s])[a-z][^\s"'`{}$]*(?=["'`\s])/g),
    ].flatMap(({ 0: written, index }) => {
      const word = written
        .replace(/^.*:(?![^[(]*[\])])/, "")
        .replace(/^!|!$|\/[\w.[\]%]+$/g, "");
      for (const [shape, spaces] of utilityFamilies) {
        const [, kind = "", value = ""] = shape.exec(word) ?? [];
        if (value === "" || ofTailwind.test(value)) continue;
        if (spaces.some((each) => names.tokens.has(each + value))) return [];
        if (names.classes.has(word)) return [];
        const wanted = spaces.slice(
          0,
          kind === "text" ? 2 : kind === "shadow" ? 3 : 1,
        );
        const later = wanted
          .map((each) => newNameOf(each + value)?.slice(each.length))
          .find((each) => each !== undefined);
        const isLater =
          later === undefined &&
          wanted.some((each) => names.today.has(each + value));
        const near =
          later ??
          nearest(
            value,
            wanted.flatMap((each) =>
              [...names.tokens].flatMap((token) =>
                token.startsWith(each) ? token.slice(each.length) : [],
              ),
            ),
          );
        // Without a close name it may be a class of a plugin.
        if (near === undefined && !isLater) return [];
        return [
          {
            path: source.path,
            line: lineAt(source.text, list.at + index),
            rule: "utility",
            found: `${word} names no token`,
            instead: isLater ? olderCopy : `${kind}-${near}`,
          },
        ];
      }
      return [];
    }),
  );
}

const valueInstead = (value: string, known: ReadonlySet<string>) => {
  const near = nearest(value, known);
  return near === undefined ? "a value the part writes itself" : `"${near}"`;
};

function dataProblems(source: Source, names: Names): readonly Problem[] {
  const said: Problem[] = [];
  const judge = (name: string, value: string, at: number) => {
    const known = names.values.get(name);
    if (known === undefined || known.size === 0 || known.has(value)) return;
    if (/^(?:true|false|\d+)$/.test(value)) return;
    said.push({
      path: source.path,
      line: lineAt(source.text, at),
      rule: "value",
      found: `${name}="${value}" is known to no part`,
      instead: valueInstead(value, known),
    });
  };
  if (source.isSheet)
    for (const { 0: compound, index } of source.text.matchAll(
      /\.ui-[\w-]+(?:[.:][\w-]+|\[[^\]]*\])+/g,
    ))
      for (const {
        1: name = "",
        2: value = "",
        index: at,
      } of compound.matchAll(/\[(data-[\w-]+)=["']?([\w-]+)["']?\]/g))
        judge(name, value, index + at);
  else
    for (const { 0: tag, index } of source.text.matchAll(
      /<[a-z]\w*\s(?:[^<>"{}]|"[^"]*"|\{[^{}]*\})*>/g,
    )) {
      if (!/class(?:Name)?="(?:[^"]* )?ui-/.test(tag)) continue;
      for (const { 1: name = "", 2: value = "", index: at } of tag.matchAll(
        /\s(data-[\w-]+)="([\w-]+)"/g,
      ))
        judge(name, value, index + at);
    }
  return said;
}

type Variants = ReadonlyMap<string, ReadonlyMap<string, ReadonlySet<string>>>;

const unionOf = (
  type: string,
  aliases: ReadonlyMap<string, string>,
  depth = 0,
): readonly string[] | undefined => {
  if (depth > 4) return undefined;
  const members = type
    .split("|")
    .map((each) => each.trim())
    .filter((each) => each !== "" && each !== "undefined");
  const found = members.map((each) => {
    const [, text] = /^"([^"]*)"$/.exec(each) ?? [];
    if (text !== undefined) return [text];
    const alias = aliases.get(each);
    return alias === undefined ? undefined : unionOf(alias, aliases, depth + 1);
  });
  return found.some((each) => each === undefined)
    ? undefined
    : found.flatMap((each) => each ?? []);
};

/** Of each part that code can name, the props that take one of a few words. */
export function variantsOf(sources: readonly Source[]): Variants {
  const code = sources.filter((each) => !each.isSheet && each.part);
  const aliases = new Map<string, string>();
  const twice = new Set<string>();
  for (const { text } of code)
    for (const [, name = "", type = ""] of text.matchAll(
      /\btype (\w+)\s*=\s*([^;{}()<>]+);/g,
    )) {
      if (aliases.has(name)) twice.add(name);
      aliases.set(name, type);
    }
  for (const each of twice) aliases.delete(each);

  const variants = new Map<string, ReadonlyMap<string, ReadonlySet<string>>>();
  for (const { text, part = "" } of code)
    for (const { 1: name = "", index } of text.matchAll(
      /\binterface (\w+)Props\b[^{]*\{/g,
    )) {
      if (!new RegExp(`function ${name}(?:<[^(]*>)?\\(`).test(text)) continue;
      const from = text.indexOf("{", index);
      const body = text.slice(from + 1, closingOf(text, from));
      const props = new Map<string, ReadonlySet<string>>();
      for (const [, prop = "", type = ""] of body.matchAll(
        /(?:^|\n) {2}readonly (\w+)\??:\s*([^;{}()]+);/g,
      )) {
        const union = unionOf(type, aliases);
        if (union !== undefined && union.length > 0)
          props.set(prop, new Set(union));
      }
      variants.set(`${part}/${name}`, props);
    }
  return variants;
}

// The attributes of a tag that are plain words, without those of what is handed to it.
function* wordsOf(code: string, from: number) {
  let at = from;
  while (at < code.length) {
    const rest = code.slice(at, at + 200);
    const word = /^\s*([\w-]+)=(?:"([^"]*)"|\{\s*"([^"]*)"\s*\})/.exec(rest);
    if (word !== null) {
      yield { name: word[1] ?? "", value: word[2] ?? word[3] ?? "", at };
      at += word[0].length;
    } else if (/[>]/.test(rest[0] ?? "")) return;
    else if (/[{"'`]/.test(rest[0] ?? "")) {
      const end = /[{]/.test(rest[0] ?? "")
        ? closingOf(code, at)
        : code.indexOf(rest[0] ?? "", at + 1);
      if (end < at) return;
      at = end + 1;
    } else at++;
  }
}

function variantProblems(
  source: Source,
  variants: Variants,
  isPart: (specifier: string, from: string) => boolean,
): readonly Problem[] {
  if (source.isSheet) return [];
  const problems: Problem[] = [];
  for (const [, clause = "", specifier = ""] of source.text.matchAll(
    /import\s+\{([^}]*)\}\s*from\s*["']([^"']+)["']/g,
  )) {
    if (!isPart(specifier, source.path)) continue;
    const part = specifier.replace(/^.*\//, "");
    for (const each of clause.split(",")) {
      const [name = "", own = name] = each.trim().split(/\s+as\s+/);
      const props = variants.get(`${part}/${name}`);
      if (props === undefined || props.size === 0) continue;
      for (const { 0: tag, index } of source.text.matchAll(
        new RegExp(`<${own}(?=[\\s/>])`, "g"),
      ))
        for (const { name: prop, value, at } of wordsOf(
          source.text,
          index + tag.length,
        )) {
          const known = props.get(prop);
          if (known === undefined || known.has(value)) continue;
          problems.push({
            path: source.path,
            line: lineAt(source.text, at + 1),
            rule: "variant",
            found: `<${own} ${prop}="${value}">`,
            instead: [...known].map((word) => `"${word}"`).join(", "),
          });
        }
    }
  }
  return problems;
}

export function nameProblems(
  sources: readonly Source[],
  names: Names,
  isPart: (specifier: string, from: string) => boolean,
): readonly Problem[] {
  const variants = variantsOf(sources);
  return sources.flatMap((source) => [
    ...classProblems(source, names),
    ...tokenProblems(source, names),
    ...utilityProblems(source, names),
    ...dataProblems(source, names),
    ...variantProblems(source, variants, isPart),
  ]);
}
