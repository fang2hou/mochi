// `check` of the setup: reads the sheets and the components of a project and says what breaks the look, and how it is
// done right. The names of the parts come from the files that are installed, whatever version they are.
import { execFileSync } from "node:child_process";
import { existsSync, readdirSync, readFileSync, statSync } from "node:fs";
import { basename, dirname, join, relative, resolve } from "node:path";
import { review } from "../../skill/scripts/source-rules";
import { insideProblems } from "./inside-rules";
import {
  type Names,
  namesOf,
  type Problem,
  type Source,
  sourceOf,
} from "./known-names";
import { nameProblems } from "./name-rules";
import { look } from "./look";
import { type Excuse, excusedInParts, isExcused } from "./part-excuses";

export { look };

// Written in when the script is put on the site.
declare const partFiles: readonly string[] | undefined;
declare const namesToday: readonly string[] | undefined;

export interface Checked extends Problem {
  readonly isHint: boolean;
}

const skipped =
  /(?:^|\/)(?:node_modules|dist|build|out|coverage|vendor|public|\.[^/]+)\//;
const readable =
  /\.(?:css|scss|less|tsx|jsx|ts|js|mjs|vue|svelte|astro|html|mdx)$/;
const judged = /(?<!\.d|\.test|\.spec|\.stories|\.min)\.(?:css|tsx|jsx|ts|js)$/;
const largest = 1_000_000;

function filesOf(root: string): readonly string[] {
  const walk = (folder: string): readonly string[] =>
    readdirSync(folder, { withFileTypes: true }).flatMap((entry) => {
      const path = join(folder, entry.name);
      if (skipped.test(`${entry.name}/`)) return [];
      return entry.isDirectory() ? walk(path) : entry.isFile() ? [path] : [];
    });
  let listed: readonly string[] = [];
  try {
    listed = execFileSync(
      "git",
      ["ls-files", "-z", "--cached", "--others", "--exclude-standard"],
      {
        cwd: root,
        encoding: "utf8",
        maxBuffer: 1 << 28,
        stdio: ["ignore", "pipe", "ignore"],
      },
    )
      .split("\0")
      .filter((path) => path !== "" && !skipped.test(path))
      .map((path) => join(root, path));
  } catch {
    // Not in a repository.
  }
  return (listed.length > 0 ? listed : walk(root)).filter(
    (path) =>
      readable.test(path) && existsSync(path) && statSync(path).size < largest,
  );
}

const quotedImports = (text: string) =>
  [
    ...text.matchAll(
      /(?:@import|@plugin|@config|\bimport)\s*(?:url\()?\s*["']([^"'.][^"']*)["']/g,
    ),
  ].map(([, specifier = ""]) => specifier);

// The sheets of packages that the project brings in, so that their names count too.
function sheetsOfPackages(root: string, texts: readonly string[]) {
  const found = new Map<string, string>();
  const missing = new Set<string>();
  const take = (specifier: string, from: string) => {
    if (/^(?:https?:|\/|@\/|~|#|virtual:)/.test(specifier)) return;
    const base = join(from, "node_modules", specifier);
    const path = [base, `${base}.css`, join(base, "index.css")].find(
      (each) => each.endsWith(".css") && existsSync(each),
    );
    if (path === undefined) {
      missing.add(specifier);
      return;
    }
    if (found.has(path)) return;
    const text = readFileSync(path, "utf8");
    found.set(path, text);
    for (const each of quotedImports(text)) take(each, from);
    for (const [, near = ""] of text.matchAll(
      /@import\s*["'](\.[^"']+\.css)["']/g,
    )) {
      const beside = join(dirname(path), near);
      if (existsSync(beside)) found.set(beside, readFileSync(beside, "utf8"));
    }
  };
  for (const text of texts)
    for (const each of quotedImports(text))
      if (/^@?[\w-]/.test(each)) take(each, root);
  return { found, missing };
}

const isParts = (path: string, text: string) =>
  basename(path) === "tokens.css" && text.includes("--squircle-extent");

const excuse = /\bmochi-ok:?\s*\S/;

/** Problems a comment `mochi-ok: <why>` on the same line or the one above does not excuse. */
export const withoutExcused = <Each extends Problem>(
  problems: readonly Each[],
  textOf: (path: string) => string,
): readonly Each[] => {
  const lines = new Map<string, readonly string[]>();
  return problems.filter(({ path, line }) => {
    const own = lines.get(path) ?? textOf(path).split("\n");
    lines.set(path, own);
    return ![own[line - 1], own[line - 2]].some((each) =>
      excuse.test(each ?? ""),
    );
  });
};

/** All the rules over files that are read already. */
export function problemsOf(
  sources: readonly Source[],
  names: Names,
  isPart: (specifier: string, from: string) => boolean,
  excuses: readonly Excuse[],
): readonly Checked[] {
  const isPartFile = new Set(
    sources.filter(({ part }) => part !== undefined).map(({ path }) => path),
  );
  const certain = [
    ...nameProblems(sources, names, isPart),
    ...sources.flatMap((source) => insideProblems(source, names)),
  ].map((each) => ({ ...each, isHint: false }));
  const byHand = sources.flatMap(({ path, text }) =>
    review(path, text).map(({ line, rule, found, instead }) => ({
      ...{ path, line, rule, found, instead },
      isHint: !isPartFile.has(path),
    })),
  );
  return [...certain, ...byHand].filter((each) => !isExcused(each, excuses));
}

export function checkFolder(root: string): readonly Checked[] | undefined {
  const texts = new Map(
    filesOf(root).map((path) => [
      relative(root, path).replaceAll("\\", "/"),
      readFileSync(path, "utf8"),
    ]),
  );
  const folders = [...texts]
    .filter(([path, text]) => isParts(path, text))
    .map(([path]) => dirname(path));
  if (folders.length === 0) return undefined;
  const known =
    typeof partFiles === "undefined" ? undefined : new Set(partFiles);
  const partOf = (path: string) =>
    folders.includes(dirname(path)) &&
    (known === undefined || known.has(basename(path)))
      ? basename(path).replace(/\.\w+$/, "")
      : undefined;
  const all = [...texts].map(([path, text]) =>
    sourceOf(path, text, partOf(path)),
  );
  const packages = sheetsOfPackages(root, [...texts.values()]);
  const names = namesOf(
    [
      ...all,
      ...[...packages.found].map(([path, text]) => sourceOf(path, text)),
    ],
    typeof namesToday === "undefined" ? [] : namesToday,
  );
  const isPart = (specifier: string, from: string) => {
    const place = specifier.startsWith(".")
      ? relative(root, resolve(root, dirname(from), specifier)).replaceAll(
          "\\",
          "/",
        )
      : specifier.replace(/^[@~#]\//, "");
    const folder = dirname(place);
    return folders.some(
      (each) =>
        (each === folder ||
          (!specifier.startsWith(".") && each.endsWith(`/${folder}`))) &&
        [".tsx", ".ts"].some(
          (end) =>
            partOf(`${each}/${basename(place)}${end}`) !== undefined &&
            texts.has(`${each}/${basename(place)}${end}`),
        ),
    );
  };
  const problems = problemsOf(
    all.filter(({ path }) => judged.test(path)),
    names,
    isPart,
    excusedInParts,
  )
    // A part names tokens and classes of parts that are not installed.
    .filter((each) => !(each.isUnsure && partOf(each.path) !== undefined))
    .map((each) =>
      each.isUnsure ||
      // A sheet that could not be read may define it.
      (packages.missing.size > 0 && /^(?:token|utility)$/.test(each.rule))
        ? { ...each, isHint: true }
        : each,
    );
  return withoutExcused(problems, (path) => texts.get(path) ?? "");
}

const inOrder = (a: Problem, b: Problem) =>
  a.path.localeCompare(b.path) || a.line - b.line;

const hintsShown = 20;

export function linesFor(
  problems: readonly Checked[],
  { showsAll = false } = {},
): readonly string[] {
  const lineOf = ({ path, line, rule, found, instead }: Problem) =>
    `${path}:${line}  ${rule}  ${found} → ${instead}`;
  const errors = problems.filter(({ isHint }) => !isHint).sort(inOrder);
  const hints = problems.filter(({ isHint }) => isHint).sort(inOrder);
  const shown = showsAll ? hints : hints.slice(0, hintsShown);
  return [
    ...errors.map(lineOf),
    ...shown.map((each) => `hint  ${lineOf(each)}`),
    ...(shown.length < hints.length
      ? [`hint  ${hints.length - shown.length} more; --hints shows all`]
      : []),
    `${errors.length} ${errors.length === 1 ? "error" : "errors"}, ${hints.length} ${hints.length === 1 ? "hint" : "hints"}`,
  ];
}

/** Prints what it finds and returns the exit code: 1 for errors, 2 where there is nothing of mochi. */
export function check(options: { readonly showsAll: boolean }): number {
  const problems = checkFolder(process.cwd());
  if (problems === undefined) {
    console.error(
      "No folder with the parts of mochi here: its tokens.css was not found. Run this in the root of the project.",
    );
    return 2;
  }
  for (const line of linesFor(problems, options)) console.log(line);
  return problems.some(({ isHint }) => !isHint) ? 1 : 0;
}
