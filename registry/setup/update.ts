// Decides what becomes of each file of a copy: which are the project's own by now, which give way to the later version.
import { spawnSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { Refusal } from "./library";

const lead = /^(?:\s*(?:(["'])use client\1;?|\/\/[^\n]*|\/\*[\s\S]*?\*\/))*\s*/;

const headOf = (text: string) => lead.exec(text)?.[0] ?? "";

// The shadcn CLI drops what a file begins with: the directive in a project without server components, a comment always.
const formsOf = (text: string): readonly string[] => [
  text,
  text.slice(headOf(text).length),
  text.replace(/^\s*(["'])use client\1;?\s*/, ""),
  text.replace(/^(?:\s*(?:\/\/[^\n]*|\/\*[\s\S]*?\*\/))+\s*/, ""),
];

const strings = /("(?:[^"\\\n]|\\.)*"|'(?:[^'\\\n]|\\.)*'|`(?:[^`\\]|\\.)*`)/;

// Without what a formatter decides, for one with other widths and signs; what stands in quotes stays as it is.
const plain = (text: string) =>
  text
    .split(strings)
    .map((piece, index) =>
      index % 2 === 1
        ? piece.replace(/^'([^"']*)'$/, '"$1"')
        : piece
            .replace(/[\s;]+/g, " ")
            .replace(/,\s*(?=[)\]}>])/g, "")
            .replace(/ (?=\W|$)|(?<=\W|^) /g, "")
            // Around markup of several lines, and before the first of several types.
            .replace(/\((?=<)|(?<=>)\)|(?<=[=:(<])\|(?!\|)/g, ""),
    )
    .join("");

/** Whether nobody has changed a copy of this version, whatever the shadcn CLI or a formatter has done to it. */
export function isCopyOf(copy: string, version: string): boolean {
  if (copy === version) return true;
  const own = copy.trim();
  const forms = formsOf(version);
  if (forms.some((form) => form.trim() === own)) return true;
  const short = plain(own);
  return forms.some((form) => plain(form.trim()) === short);
}

function linesApart(one: readonly string[], other: readonly string[]): number {
  const count = new Map<string, number>();
  const add = (line: string, by: number) =>
    count.set(line, (count.get(line) ?? 0) + by);
  for (const line of one) add(line, 1);
  for (const line of other) add(line, -1);
  return [...count.values()].reduce((sum, each) => sum + Math.abs(each), 0);
}

/** Which version a copy began as: the one it differs from least, or none where it has little in common with any. */
export function beginningOf(
  copy: string,
  versions: readonly string[],
): number | undefined {
  const linesOf = (text: string) =>
    text.split("\n").flatMap((line) => plain(line) || []);
  const own = linesOf(copy);
  let found: number | undefined;
  let least = Number.POSITIVE_INFINITY;
  versions.forEach((version, index) => {
    const lines = linesOf(version);
    const apart = linesApart(own, lines);
    if (apart >= least) return;
    least = apart;
    found = apart < (own.length + lines.length) / 2 ? index : undefined;
  });
  return found;
}

export interface Merged {
  readonly text: string;
  readonly conflicts: number;
}

export function merged(
  mine: string,
  base: string,
  theirs: string,
  name = "mochi",
): Merged {
  const isBare = headOf(mine) === "" && headOf(base) !== "";
  const cut = (text: string) =>
    isBare ? text.slice(headOf(text).length) : text;
  const folder = mkdtempSync(join(tmpdir(), "mochi-merge-"));
  try {
    const paths = Object.entries({
      mine: cut(mine),
      base: cut(base),
      theirs: cut(theirs),
    }).map(([file, text]) => {
      const path = join(folder, file);
      writeFileSync(path, text);
      return path;
    });
    const { status, stdout } = spawnSync(
      "git",
      [
        ...["merge-file", "-p", "-L", "yours", "-L", "before", "-L", name],
        ...paths,
      ],
      { encoding: "utf8", maxBuffer: 1 << 28 },
    );
    if (status === null || status > 127)
      throw new Refusal(
        "Files you changed have changed in mochi too, and merging them needs git: https://git-scm.com. Nothing was written.",
      );
    return {
      text: (isBare ? headOf(theirs) : "") + stdout,
      conflicts: status,
    };
  } finally {
    rmSync(folder, { recursive: true, force: true });
  }
}

/** Lines of a merge that nobody has decided yet. */
export const isUndecided = (text: string) =>
  /^<{7} yours$/m.test(text) && /^>{7} /m.test(text);

export interface Place {
  readonly mine?: string | undefined;
  /** What the copy began as; nothing for a file that is not from mochi. */
  readonly base?: string | undefined;
  readonly theirs?: string | undefined;
}

export type Step =
  | { readonly kind: "add" | "replace"; readonly text: string }
  | ({ readonly kind: "merge" } & Merged)
  | { readonly kind: "remove" }
  | {
      readonly kind: "keep";
      /** `changed` has nothing new in mochi, `gone` is in it no more, `foreign` never was. */
      readonly why: "current" | "changed" | "gone" | "foreign";
    };

const importsOf = (text: string) =>
  [...text.matchAll(/(?:from|import)\s*\(?\s*["']\.\/([\w.-]+)["']/g)].map(
    ([, name = ""]) => name,
  );

/** The names a file of the project may mean, by the last piece of every path in it. */
const pathsIn = (text: string) =>
  [...text.matchAll(/["'(][^"'()\s]*\/([\w.-]+)["')]/g)].map(
    ([, name = ""]) => name,
  );

function reach(
  from: Iterable<string>,
  textOf: (name: string) => string | undefined,
): ReadonlySet<string> {
  const reached = new Set<string>();
  const find = (name: string) =>
    [name, `${name}.tsx`, `${name}.ts`].find(
      (each) => textOf(each) !== undefined,
    );
  const open = [...from];
  for (let name = open.pop(); name !== undefined; name = open.pop()) {
    const file = find(name);
    if (file === undefined || reached.has(file)) continue;
    reached.add(file);
    open.push(...importsOf(textOf(file) ?? ""));
  }
  return reached;
}

function decide({ mine, base, theirs }: Place, name: string): Step {
  if (mine === undefined) return { kind: "add", text: theirs ?? "" };
  if (theirs !== undefined && isCopyOf(mine, theirs))
    return { kind: "keep", why: "current" };
  if (base === undefined) return { kind: "keep", why: "foreign" };
  if (theirs === undefined) return { kind: "keep", why: "gone" };
  if (isCopyOf(mine, base)) return { kind: "replace", text: theirs };
  if (base === theirs) return { kind: "keep", why: "changed" };
  return { kind: "merge", ...merged(mine, base, theirs, name) };
}

export interface Plan {
  readonly places: ReadonlyMap<string, Place>;
  readonly asked: Iterable<string>;
  /** The texts of all other files of the project. */
  readonly project: Iterable<string>;
  /** How the later version is called where a merge has to be decided by hand. */
  readonly name?: string;
}

export function planOf({
  places,
  asked,
  project,
  name = "mochi",
}: Plan): ReadonlyMap<string, Step> {
  const steps = new Map(
    [...places].map(([file, place]) => [file, decide(place, name)] as const),
  );
  const before = (file: string) => places.get(file)?.mine;
  const after = (file: string) => {
    const step = steps.get(file);
    return step !== undefined && "text" in step ? step.text : before(file);
  };
  const inProject = new Set([...project].flatMap(pathsIn));
  const isInProject = (file: string) =>
    inProject.has(file) || inProject.has(file.replace(/\.tsx?$/, ""));
  const present = [...places.keys()].filter(
    (file) => before(file) !== undefined,
  );
  const imported = new Set(
    present.flatMap((file) => importsOf(before(file) ?? "")),
  );
  const isImported = (file: string) =>
    imported.has(file) || imported.has(file.replace(/\.tsx?$/, ""));
  const isGone = (file: string) => places.get(file)?.theirs === undefined;
  const roots = present.filter(
    (file) => isInProject(file) || (!isImported(file) && !isGone(file)),
  );
  const neededBefore = reach(roots, before);
  const needed = reach([...roots, ...asked], after);

  const plan = new Map<string, Step>();
  for (const [file, step] of steps) {
    const { mine, base } = places.get(file) ?? {};
    const isNeeded = needed.has(file);
    if (step.kind === "add") {
      if (isNeeded) plan.set(file, step);
    } else if (
      !isNeeded &&
      (neededBefore.has(file) || isGone(file)) &&
      mine !== undefined &&
      base !== undefined &&
      isCopyOf(mine, base)
    )
      plan.set(file, { kind: "remove" });
    else plan.set(file, step);
  }
  return plan;
}

export interface Change {
  readonly date: string;
  readonly parts: readonly string[];
  readonly text: string;
}

const changeLine = /^- (\d{4}-\d{2}-\d{2}) (`[\w-]+`(?:, `[\w-]+`)*): (.+)$/;

/**
 * Of the page of changes, what a copy meets that comes from an earlier commit. A line from before there was a page names
 * its pull request, which stands in the subject of the commit.
 */
export function changesSince(
  page: string,
  earlier: {
    readonly date: string;
    readonly page?: string | undefined;
    readonly subjects?: string;
  },
  parts: ReadonlySet<string>,
): readonly Change[] {
  const known = new Set(earlier.page?.split("\n"));
  return page.split("\n").flatMap((line) => {
    const [, date = "", names = "", text = ""] = changeLine.exec(line) ?? [];
    if (date === "" || date < earlier.date || known.has(line)) return [];
    const request = / \(#\d+\)$/.exec(text)?.[0] ?? "";
    if (request !== "" && earlier.subjects?.includes(request)) return [];
    const own = [...names.matchAll(/[\w-]+/g)].map(([name]) => name);
    return own.some((name) => parts.has(name))
      ? [
          {
            date,
            parts: own,
            text: text.slice(0, text.length - request.length),
          },
        ]
      : [];
  });
}

const numbersOf = (version: string) =>
  /(\d+)\.(\d+)\.(\d+)/.exec(version)?.slice(1).map(Number);

const isOlder = (one: readonly number[], other: readonly number[]) => {
  const at = one.findIndex((each, index) => each !== other[index]);
  return at !== -1 && (one[at] ?? 0) < (other[at] ?? 0);
};

export const isEarlier = (version: string, other: string) =>
  isOlder(numbersOf(version) ?? [], numbersOf(other) ?? []);

/** The npm packages to install, such as `motion@^14.0.0`: those the project lacks or has in an earlier version. */
export function packagesToAdd(
  needed: Iterable<string>,
  versionOf: (name: string) => string | undefined,
): readonly string[] {
  return [...new Set(needed)].sort().filter((each) => {
    const at = each.lastIndexOf("@");
    const own = versionOf(at > 0 ? each.slice(0, at) : each);
    if (own === undefined) return true;
    const [has, wants] = [
      numbersOf(own),
      numbersOf(at > 0 ? each.slice(at) : ""),
    ];
    return has !== undefined && wants !== undefined && isOlder(has, wants);
  });
}
