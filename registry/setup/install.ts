// Brings parts into the folder of a project and the copies there up to date, and says what it did.
import { spawnSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, dirname, join } from "node:path";
import { commandUnder, mochiCommand } from "./command";
import { nearest } from "./known-names";
import { type Library, openLibrary, Refusal, repository } from "./library";
import { editionFromNpm, libraryOf, ownEdition } from "./packaged";
import {
  beginningOf,
  type Change,
  changesSince,
  isCopyOf,
  isUndecided,
  packagesToAdd,
  type Place,
  planOf,
  type Step,
} from "./update";
import { gatherPageStyles, inlineStyles, pagesSheet } from "./pages-styles";
import {
  componentIn,
  isScreenFile,
  screenFileIn,
  withPartsAt,
} from "./screens";
import { distTagOf, isEarlier } from "./versions";

const recordName = "mochi.json";
const changesPage = "skill/references/changes.md";

export interface Record {
  /** The version of the package, where the parts came from one. */
  readonly version?: string;
  readonly commit: string;
  readonly files: readonly string[];
  /** The sheets of the parts stand together in one, as the Pages Router of Next.js wants it. */
  readonly pagesStyles?: true;
}

interface Item {
  readonly name: string;
  readonly type?: string;
  readonly registryDependencies?: readonly string[];
  readonly dependencies?: readonly string[];
  readonly files?: readonly {
    readonly path: string;
    readonly target: string;
  }[];
  readonly docs?: string;
}

export function recordIn(folder: string): Record | undefined {
  const path = join(folder, recordName);
  if (!existsSync(path)) return undefined;
  try {
    const record = JSON.parse(readFileSync(path, "utf8")) as Record;
    if (typeof record.commit === "string" && Array.isArray(record.files))
      return record;
  } catch {
    // Said below.
  }
  throw new Refusal(`${path} cannot be read. Mend it, or remove it.`);
}

const read = (path: string) =>
  existsSync(path)
    ? readFileSync(path, "utf8").replaceAll("\r\n", "\n")
    : undefined;

// With the line ends the file has.
function write(path: string, text: string) {
  const isWindows =
    existsSync(path) && readFileSync(path, "utf8").includes("\r\n");
  mkdirSync(dirname(path), { recursive: true });
  writeFileSync(path, isWindows ? text.replaceAll("\n", "\r\n") : text);
}

interface Copy {
  readonly place: Place;
  readonly stored: string;
  /** The first commit in which it was different, for a copy that lags behind. */
  readonly left?: string | undefined;
}

function copiesIn(
  folder: string,
  library: Library,
  theirs: ReadonlyMap<string, string>,
  record: Record | undefined,
): ReadonlyMap<string, Copy> {
  const names = new Set([...library.history.keys(), ...(record?.files ?? [])]);
  const present = [...names].flatMap((name) => {
    const stored = read(join(folder, name));
    return stored === undefined
      ? []
      : [
          {
            name,
            stored,
            mine: /\.tsx?$/.test(name) ? inlineStyles(stored) : stored,
          },
        ];
  });
  const undecided = present.filter(({ mine }) => isUndecided(mine));
  if (undecided.length > 0)
    throw new Refusal(
      `Decide what is marked with <<<<<<< first: ${undecided.map(({ name }) => join(folder, name)).join(", ")}`,
    );
  const then =
    record !== undefined && library.has(record.commit)
      ? library.filesAt(record.commit)
      : new Map<string, string>();
  const pastOf = (name: string) => library.history.get(name) ?? [];
  const differing = present.filter(
    ({ name, mine }) => mine !== theirs.get(name),
  );
  library.read(
    differing.flatMap(({ name }) => [
      ...pastOf(name).map(({ id }) => id),
      ...(then.has(name) ? [then.get(name) ?? ""] : []),
    ]),
  );
  return new Map(
    present.map(({ name, mine, stored }): [string, Copy] => {
      const next = theirs.get(name);
      if (mine === next)
        return [name, { stored, place: { mine, base: next, theirs: next } }];
      const past = pastOf(name);
      const texts = [...library.read(past.map(({ id }) => id)).values()];
      const same = past.findIndex(({ id }) =>
        isCopyOf(mine, library.read([id]).get(id) ?? ""),
      );
      const recorded = then.get(name);
      const near =
        same !== -1
          ? same
          : recorded !== undefined
            ? undefined
            : beginningOf(mine, texts);
      const id = near === undefined ? recorded : past[near]?.id;
      const base = id === undefined ? undefined : library.read([id]).get(id);
      return [
        name,
        {
          stored,
          place: { mine, base, theirs: next },
          left:
            near === undefined || near === 0
              ? undefined
              : past[near - 1]?.commit,
        },
      ];
    }),
  );
}

export interface Listed extends Item {
  readonly title?: string;
  readonly description?: string;
  readonly categories?: readonly string[];
}

/** A whole screen and not a part. */
export const isScreen = ({ type }: Listed) => type === "registry:block";

/** All that can be added, with what each is for. */
export function partsToAdd(from?: string): readonly Listed[] {
  const own = from === undefined ? ownEdition() : undefined;
  const library =
    own === undefined ? openLibrary(from ?? repository) : libraryOf(own);
  try {
    return [...itemsAt(library).values()];
  } finally {
    library.close();
  }
}

function itemsAt(library: Library): ReadonlyMap<string, Item> {
  const { items } = JSON.parse(
    library.textAt(library.commit, "registry.json") ?? '{"items":[]}',
  ) as { readonly items: readonly Item[] };
  return new Map(items.map((item) => [item.name, item]));
}

function itemsAsked(
  names: readonly string[],
  items: ReadonlyMap<string, Item>,
): readonly Item[] {
  const asked = new Map<string, Item>();
  const open = [...names];
  for (let name = open.pop(); name !== undefined; name = open.pop()) {
    if (asked.has(name)) continue;
    const item = items.get(name);
    if (item === undefined) {
      // A commit from before that sheet has the whole page or nothing.
      if (name === "parts-base") continue;
      const close = nearest(name, items.keys());
      const near =
        close !== undefined
          ? [close]
          : [...items.keys()].filter(
              (each) => each.includes(name) || name.includes(each),
            );
      throw new Refusal(
        `mochi has no part or screen ${name}.${near.length === 0 ? ` ${mochiCommand("npm", "list")} shows all.` : ` Did you mean ${near.slice(0, 5).join(", ")}?`}`,
      );
    }
    asked.set(name, item);
    open.push(
      ...(item.registryDependencies ?? []).map((each) => basename(each)),
    );
  }
  return [...asked.values()];
}

const manifestIn = (folder: string) => {
  const path = join(folder, "package.json");
  return existsSync(path)
    ? (JSON.parse(readFileSync(path, "utf8")) as {
        readonly version?: string;
        readonly dependencies?: { readonly [name: string]: string };
        readonly devDependencies?: { readonly [name: string]: string };
      })
    : undefined;
};

/**
 * The version of a package the project names, itself or in the repository around it, as it is installed. One that lies
 * there only because another package needs it goes with that one, so it does not count.
 */
function versionIn(manifest: { readonly [name: string]: string }) {
  return (name: string) => {
    let wanted = manifest[name];
    let installed: string | undefined;
    for (let folder = process.cwd(); ; folder = dirname(folder)) {
      installed ??= manifestIn(join(folder, "node_modules", name))?.version;
      const { dependencies, devDependencies } = manifestIn(folder) ?? {};
      wanted ??= dependencies?.[name] ?? devDependencies?.[name];
      if (dirname(folder) === folder || existsSync(join(folder, ".git"))) break;
    }
    return wanted === undefined ? undefined : (installed ?? wanted);
  };
}

const isCommitted = (path: string) => {
  const { status, stdout } = spawnSync("git", ["status", "--porcelain", path], {
    encoding: "utf8",
  });
  return status === 0 && stdout.trim() === "";
};

// What a merge changes can be had back from the history of the project, or from here.
function keepOriginals(paths: readonly string[]): string | undefined {
  const open = paths.filter((path) => !isCommitted(path));
  if (open.length === 0) return undefined;
  const place = join(
    "node_modules/.cache/mochi",
    new Date().toISOString().replace(/[:.]/g, "-"),
  );
  for (const path of open) {
    mkdirSync(dirname(join(place, path)), { recursive: true });
    copyFileSync(path, join(place, path));
  }
  return place;
}

export interface Wish {
  readonly asked: readonly string[];
  /** Where the parts are, and where they go when files of others have their names there. */
  readonly folder: string;
  readonly otherFolder?: string | undefined;
  /** Where the app has its components; the screens go into a folder there. */
  readonly components?: string;
  /** A repository to read in place of what the package brings, and a commit of it. */
  readonly from?: string | undefined;
  readonly commit?: string | undefined;
  /** Every source of the project, with its path. */
  readonly project: readonly (readonly [string, string])[];
  readonly packages: { readonly [name: string]: string };
  readonly isTrial: boolean;
  readonly nextPages?: boolean;
}

export interface Screen {
  readonly file: string;
  readonly component: string;
  /** One that was there already belongs to the app. */
  readonly isNew: boolean;
}

export interface Outcome {
  readonly folder: string;
  readonly version: string | undefined;
  readonly commit: string;
  readonly date: string;
  readonly since: string | undefined;
  readonly steps: ReadonlyMap<string, Step>;
  readonly originals: string | undefined;
  readonly changes: readonly Change[];
  readonly packages: readonly string[];
  readonly screens: readonly Screen[];
  readonly docs: readonly string[];
  readonly pagesStyles: boolean;
  readonly pagesStylesChanged: boolean;
}

export const nameOf = ({
  version,
  commit,
}: Pick<Library, "version" | "commit">) =>
  `mochi ${version ?? commit.slice(0, 9)}`;

function earliest(library: Library, commits: readonly string[]) {
  const dates = commits.map((each) => ({ each, date: library.dateOf(each) }));
  return dates.sort((a, b) => a.date.localeCompare(b.date))[0]?.each;
}

/** Whether a copy came by another way, such as the shadcn CLI, and in a version the package does not know. */
function hasStrangers(
  folder: string,
  library: Library,
  record: Record | undefined,
): boolean {
  if (record === undefined && !existsSync(join(folder, "tokens.css")))
    return false;
  const recorded = new Set(
    record !== undefined && library.has(record.commit) ? record.files : [],
  );
  const theirs = library.filesAt(library.commit);
  return [...theirs].some(([name, id]) => {
    const mine = recorded.has(name) ? undefined : read(join(folder, name));
    if (mine === undefined) return false;
    const text = library.read([id]).get(id) ?? "";
    return (
      !isCopyOf(inlineStyles(mine), text) &&
      beginningOf(mine, [text]) !== undefined
    );
  });
}

async function libraryFor({ from, commit, folder }: Wish): Promise<Library> {
  const own = ownEdition();
  const fromGit = (wanted?: string) => {
    console.log("Fetching mochi from GitHub…");
    return openLibrary(from ?? repository, wanted);
  };
  if (own === undefined || from !== undefined || commit !== undefined)
    return fromGit(commit);
  const record = recordIn(folder);
  if (record?.version !== undefined && isEarlier(own.version, record.version))
    throw new Refusal(
      `The parts here are of mochi ${record.version}, and this is ${own.version}. Run ${commandUnder(distTagOf(record.version), "npm", "update")}`,
    );
  const isSame = record?.version === own.version;
  if (record?.version !== undefined && !isSame)
    console.log(`Fetching mochi ${record.version} from npm to compare…`);
  const library = libraryOf(
    own,
    record?.version === undefined || isSame
      ? undefined
      : await editionFromNpm(record.version),
  );
  const isKnown = record === undefined || library.has(record.commit);
  return isKnown && !hasStrangers(folder, library, record)
    ? library
    : { ...fromGit(own.commit), version: own.version };
}

export async function bring(wish: Wish): Promise<Outcome> {
  const library = await libraryFor(wish);
  try {
    const ids = library.filesAt(library.commit);
    const texts = library.read(ids.values());
    const theirs = new Map(
      [...ids].map(([name, id]) => [name, texts.get(id) ?? ""]),
    );
    const items = itemsAt(library);
    const asked = itemsAsked(wish.asked, items);
    const askedFiles = asked.flatMap(({ files = [] }) =>
      files
        .filter(({ target }) => target.startsWith("@ui/"))
        .map(({ target }) => target.slice(4)),
    );

    const plan = (folder: string) => {
      const record = recordIn(folder);
      const copies = copiesIn(folder, library, theirs, record);
      const places = new Map<string, Place>(
        [...theirs].map(([name, text]) => [name, { theirs: text }]),
      );
      for (const [name, { place }] of copies) places.set(name, place);
      const steps = planOf({
        places,
        asked: askedFiles,
        project: wish.project.flatMap(([path, text]) =>
          dirname(path) === join(folder) &&
          (copies.has(basename(path)) || basename(path) === pagesSheet)
            ? []
            : [text],
        ),
        name: nameOf(library),
      });
      return { folder, record, copies, steps };
    };
    let { folder, record, copies, steps } = plan(wish.folder);
    if (
      wish.otherFolder !== undefined &&
      [...steps.values()].some(
        (step) => step.kind === "keep" && step.why === "foreign",
      )
    )
      ({ folder, record, copies, steps } = plan(wish.otherFolder));

    const screens = asked.flatMap(({ files = [] }) =>
      files
        .filter(({ target }) => isScreenFile(target))
        .map(({ path, target }) => {
          const file = screenFileIn(wish.components ?? "components", target);
          const code = library.textAt(library.commit, path) ?? "";
          return {
            file,
            component: componentIn(code),
            isNew: !existsSync(file),
            text: withPartsAt(code, file, folder),
          };
        }),
    );

    const left = [...copies.values()].flatMap(({ left: each }) => each ?? []);
    const firstLeft = earliest(library, left);
    const since =
      record !== undefined && library.has(record.commit)
        ? record.commit
        : firstLeft === undefined
          ? undefined
          : `${firstLeft}^`;
    const stays = [...steps].flatMap(([name, step]) =>
      step.kind === "remove" ||
      (step.kind === "keep" && (step.why === "foreign" || step.why === "gone"))
        ? []
        : [name],
    );
    const present = new Set(
      [...copies.keys()].map((name) => name.replace(/\.\w+$/, "")),
    );
    const changes =
      since === undefined
        ? []
        : changesSince(
            library.textAt(library.commit, changesPage) ?? "",
            {
              date: library.dateOf(since),
              page: library.textAt(since, changesPage),
              subjects: library.subjectsTo(since),
            },
            present,
          );
    const kept = new Set(stays);
    const packages = packagesToAdd(
      [...items.values()].flatMap((item) =>
        item.files?.some(({ target }) => kept.has(target.slice(4))) === true ||
        (isScreen(item) && asked.includes(item))
          ? (item.dependencies ?? [])
          : [],
      ),
      versionIn(wish.packages),
    );

    const pagesStyles = wish.nextPages === true || record?.pagesStyles === true;
    const pagesPath = join(folder, pagesSheet);
    let pages: string | undefined;
    if (pagesStyles) {
      const previousPages = read(pagesPath);
      const gathered = gatherPageStyles(
        folder,
        steps,
        (name) => copies.get(name)?.stored,
        previousPages,
      );
      steps = gathered.steps;
      if (gathered.sheet !== previousPages) pages = gathered.sheet;
    }
    const written: Record = {
      ...(library.version === undefined ? {} : { version: library.version }),
      commit: library.commit,
      files: stays.sort(),
      ...(pagesStyles ? { pagesStyles } : {}),
    };
    let originals: string | undefined;
    if (!wish.isTrial) {
      originals = keepOriginals(
        [...steps].flatMap(([name, { kind }]) =>
          kind === "merge" ? [join(folder, name)] : [],
        ),
      );
      for (const [name, step] of steps) {
        const path = join(folder, name);
        if (step.kind === "remove") rmSync(path);
        else if ("text" in step) write(path, step.text);
      }
      for (const { files = [] } of asked)
        for (const { path, target } of files)
          if (target.startsWith("~/") && !existsSync(target.slice(2)))
            write(target.slice(2), library.textAt(library.commit, path) ?? "");
      for (const { file, text, isNew } of screens) if (isNew) write(file, text);
      if (pages !== undefined) write(pagesPath, pages);
      write(join(folder, recordName), `${JSON.stringify(written, null, 2)}\n`);
    }
    return {
      folder,
      version: library.version,
      commit: library.commit,
      date: library.date,
      since:
        since === undefined
          ? undefined
          : `${since.endsWith("^") ? "" : `${since.slice(0, 9)}, `}${library.dateOf(since)}`,
      steps,
      originals,
      changes,
      packages,
      screens,
      docs: asked.flatMap(({ docs }) => docs ?? []),
      pagesStyles,
      pagesStylesChanged: pages !== undefined,
    };
  } finally {
    library.close();
  }
}

const kinds = [
  ["add", "added"],
  ["replace", "brought up to date"],
  ["remove", "removed, no longer used"],
] as const;

/** What was done, or in a trial would be done, file by file where there is something to know. */
export function reportOf(
  { folder, steps, screens, changes, since, originals }: Outcome,
  isTrial: boolean,
): readonly string[] {
  const lines: string[] = [];
  const of = (kind: Step["kind"]) =>
    [...steps].filter(([, step]) => step.kind === kind).map(([name]) => name);
  for (const [kind, words] of kinds) {
    const names = of(kind);
    if (names.length === 0) continue;
    lines.push(
      `  ${names.length} ${names.length === 1 ? "file" : "files"} ${words}${isTrial || names.length <= 6 ? `: ${names.join(", ")}` : ""}`,
    );
  }
  const listPaths = (words: string, paths: readonly string[]) => {
    if (paths.length > 0)
      lines.push(words, ...paths.map((each) => `    ${each}`));
  };
  const list = (words: string, names: readonly string[]) =>
    listPaths(
      words,
      names.map((each) => join(folder, each)),
    );
  const screensThat = (isNew: boolean) =>
    screens.filter((each) => each.isNew === isNew).map(({ file }) => file);
  listPaths("  Screens added, yours from now on:", screensThat(true));
  listPaths(
    "  Screens that are there already, left as they are:",
    screensThat(false),
  );
  const merges = [...steps].flatMap(([name, step]) =>
    step.kind === "merge" ? [{ name, conflicts: step.conflicts }] : [],
  );
  const kept = (why: string) =>
    [...steps].flatMap(([name, step]) =>
      step.kind === "keep" && step.why === why ? [name] : [],
    );
  list(
    "  Changed by you, and the later version merged in:",
    merges.filter(({ conflicts }) => conflicts === 0).map(({ name }) => name),
  );
  list(
    "  Changed by you, nothing new in mochi, left as they are:",
    kept("changed"),
  );
  list("  No longer in mochi and yours from now on:", kept("gone"));
  list(
    "  Not from mochi, though it has a file of that name; left as they are:",
    kept("foreign"),
  );
  const open = merges.filter(({ conflicts }) => conflicts > 0);
  if (open.length > 0)
    lines.push(
      `  NOT MERGED. ${isTrial ? "These would hold" : "These hold"} your lines and those of mochi between <<<<<<< and >>>>>>>, to decide by hand:`,
      ...open.map(
        ({ name, conflicts }) =>
          `    ${join(folder, name)}  ${conflicts} ${conflicts === 1 ? "place" : "places"}`,
      ),
    );
  if (originals !== undefined)
    lines.push(`  Your files as they were before the merge: ${originals}`);
  if (changes.length > 0)
    lines.push(
      "",
      `Look at these in your own code; they changed since ${since}:`,
      ...changes.map(({ parts, text }) => `  - ${parts.join(", ")}: ${text}`),
    );
  return lines;
}
