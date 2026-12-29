// Which classes, tokens and values there are, read from the files themselves.
import { withoutComments } from "../../skill/scripts/source-rules";
import { renamedTokens } from "./mochi.mjs";

export interface Source {
  /** As it is shown. */
  readonly path: string;
  /** Without its comments, every place where it was. */
  readonly text: string;
  readonly isSheet: boolean;
  /** The name of the part, for a file of mochi; nothing for one of the project. */
  readonly part?: string | undefined;
}

export const sourceOf = (path: string, text: string, part?: string): Source => {
  const isSheet = /\.(?:css|scss|less)$/.test(path);
  return { path, text: withoutComments(text, isSheet), isSheet, part };
};

export interface Problem {
  readonly path: string;
  readonly line: number;
  readonly rule: string;
  readonly found: string;
  readonly instead: string;
  /** Nothing like it is known, so it may come from a file that is not here. */
  readonly isUnsure?: boolean;
}

export const lineAt = (text: string, at: number) =>
  text.slice(0, at).split("\n").length;

/** `ui-card__title` and `ui-card--quiet` belong to the block `ui-card`. */
export const blockOf = (name: string) => name.replace(/(?:__|--).*$/, "");

/** Sheets that repeat the classes of others. */
export const isShared = (part: string | undefined) =>
  part === "tailwind" || part === "parts-base";

export interface Names {
  readonly classes: ReadonlySet<string>;
  /** Those of the sheets and those the code of mochi writes, for a sheet of the project to hold on to. */
  readonly handles: ReadonlySet<string>;
  readonly tokens: ReadonlySet<string>;
  readonly ofMochi: ReadonlySet<string>;
  /** The part each block belongs to. */
  readonly homes: ReadonlyMap<string, string>;
  /** Of each `data-` name that mochi writes or asks for, the values. */
  readonly values: ReadonlyMap<string, ReadonlySet<string>>;
  /** The tokens and classes of mochi as it is today, for copies that are older. */
  readonly today: ReadonlySet<string>;
}

const setByBaseUi =
  /^--(?:accordion-panel|active-tab|anchor|available|collapsible-panel|drawer|nested|popup|positioner|scroll-area|toast|transform-origin)/;

const writtenByBaseUi: Readonly<Record<string, string>> = {
  "data-side": "top right bottom left inline-start inline-end none",
  "data-align": "start center end",
  "data-orientation": "horizontal vertical",
  "data-activation-direction": "left right up down none",
  "data-swipe-direction": "left right up down",
};

const stringsIn = (code: string) =>
  [...code.matchAll(/(["'`])([\w-]+)\1/g)].map(([, , text = ""]) => text);

function homesOf(sheets: readonly Source[]): ReadonlyMap<string, string> {
  const counts = new Map<string, Map<string, number>>();
  const names = new Set(sheets.map(({ part }) => part ?? ""));
  for (const { text, part = "" } of sheets) {
    if (isShared(part)) continue;
    for (const [, name = ""] of text.matchAll(/\.(ui-[\w-]+)/g)) {
      const block = blockOf(name);
      const own = counts.get(block) ?? new Map<string, number>();
      own.set(part, (own.get(part) ?? 0) + 1);
      counts.set(block, own);
    }
  }
  return new Map(
    [...counts].map(([block, own]) => {
      const name = block.slice(3);
      const most = [...own].sort((a, b) => b[1] - a[1])[0]?.[0] ?? name;
      return [block, names.has(name) ? name : most];
    }),
  );
}

function valuesOf(parts: readonly Source[]) {
  const values = new Map<string, Set<string>>();
  const code = new Map(
    parts.flatMap((each) =>
      each.isSheet ? [] : [[each.part ?? "", each] as const],
    ),
  );
  for (const [name, given] of Object.entries(writtenByBaseUi))
    values.set(name, new Set(given.split(" ")));
  const add = (name: string, given: Iterable<string>) => {
    const known = values.get(name) ?? new Set<string>();
    for (const each of given) known.add(each);
    values.set(name, known);
  };
  for (const { text, isSheet } of parts) {
    for (const [, name = "", value] of text.matchAll(
      /\[(data-[\w-]+)(?:[~^$*|]?=["']?([\w-]+)["']?)?\s*(?:i\s*)?\]/g,
    ))
      add(name, value === undefined ? [] : [value]);
    if (isSheet) continue;
    const written = [
      ...text.matchAll(/(?<![\w-])(data-[a-z][\w-]*)["'\]]*\s*[=:]/g),
    ].map(([, name = ""]) => name);
    if (written.length === 0) continue;
    // The value may come from a type or a helper of a neighbour.
    const near = [...text.matchAll(/from\s*["']\.\/([\w-]+)["']/g)].flatMap(
      ([, name = ""]) => stringsIn(code.get(name)?.text ?? ""),
    );
    for (const name of new Set(written))
      add(name, [...stringsIn(text), ...near]);
  }
  return values;
}

const definedTokens = ({ text, isSheet }: Source): readonly string[] =>
  [
    ...text.matchAll(
      isSheet
        ? /(?:^|[\s;{(])(--[\w-]+)\s*:|@property\s+(--[\w-]+)/g
        : /["'`](--[\w-]+)["'`]/g,
    ),
  ].map(([, name, property]) => name ?? property ?? "");

export function namesOf(
  sources: readonly Source[],
  today: Iterable<string> = [],
): Names {
  const parts = sources.filter(({ part }) => part !== undefined);
  const classes = new Set<string>();
  const handles = new Set<string>();
  for (const { text, isSheet, part } of sources) {
    if (isSheet)
      for (const [, name, movement] of text.matchAll(
        /\.(ui-[\w-]+)|@(?:keyframes|container|utility)\s+(ui-[\w-]+)/g,
      ))
        classes.add(name ?? movement ?? "");
    else if (part !== undefined)
      for (const [name] of text.matchAll(/(?<![\w/@#-])ui-[a-z][\w-]*/g))
        handles.add(name);
  }
  for (const each of classes) handles.add(each);
  return {
    classes,
    handles,
    tokens: new Set(sources.flatMap(definedTokens)),
    ofMochi: new Set(
      parts
        .filter(({ part, isSheet }) => isSheet && part === "tokens")
        .flatMap(definedTokens),
    ),
    homes: homesOf(parts.filter(({ isSheet }) => isSheet)),
    values: valuesOf(parts),
    today: new Set(today),
  };
}

export const isSetElsewhere = (token: string) => setByBaseUi.test(token);

// Letters added, left out, exchanged or in the wrong order.
function distance(one: string, other: string): number {
  let before: readonly number[] = [];
  let row = Array.from({ length: other.length + 1 }, (_, at) => at);
  for (let i = 1; i <= one.length; i++) {
    const next = [i];
    for (let j = 1; j <= other.length; j++) {
      const isSwapped =
        i > 1 &&
        j > 1 &&
        one[i - 1] === other[j - 2] &&
        one[i - 2] === other[j - 1];
      next[j] = Math.min(
        (next[j - 1] ?? 0) + 1,
        (row[j] ?? 0) + 1,
        (row[j - 1] ?? 0) + (one[i - 1] === other[j - 1] ? 0 : 1),
        isSwapped ? (before[j - 2] ?? 0) + 1 : Infinity,
      );
    }
    before = row;
    row = next;
  }
  return row[other.length] ?? 0;
}

const sharedStart = (one: string, other: string): number => {
  let at = 0;
  while (at < one.length && one[at] === other[at]) at++;
  return Math.max(...["-", "_"].map((mark) => one.lastIndexOf(mark, at))) + 1;
};

/** The right name that was most likely meant, where one is close enough for the length of what differs. */
export function nearest(
  name: string,
  among: Iterable<string>,
): string | undefined {
  let best: string | undefined;
  let least = Infinity;
  for (const each of among) {
    const rest = name.length - sharedStart(name, each);
    const most = Math.min(3, Math.max(1, Math.floor(rest / 3)));
    if (Math.abs(each.length - name.length) > most) continue;
    const apart = distance(name, each);
    if (apart > 0 && apart <= most && apart < least) {
      least = apart;
      best = each;
    }
  }
  return best;
}

export const newNameOf = (token: string): string | undefined =>
  (renamedTokens as Readonly<Record<string, string>>)[token];
