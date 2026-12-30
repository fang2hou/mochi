// Finds where the styles of an app go in. It asks only where the project leaves it open, and only somebody who can answer.
import { readdirSync, readFileSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { createInterface } from "node:readline/promises";
import { Refusal } from "./library";

const read = (path: string) => readFileSync(path, "utf8");
const isFile = (path: string) =>
  statSync(path, { throwIfNoEntry: false })?.isFile() === true;
const foldersIn = (path: string) =>
  statSync(path, { throwIfNoEntry: false })?.isDirectory() === true
    ? readdirSync(path, { withFileTypes: true }).flatMap((each) =>
        each.isDirectory() ? [join(path, each.name)] : [],
      )
    : [];
const scriptsAt = (paths: readonly string[]) =>
  paths.flatMap((path) =>
    [".tsx", ".jsx", ".ts", ".js"].map((end) => path + end).filter(isFile),
  );
const unique = (paths: readonly string[]) => [...new Set(paths)];

const attribute = (tag: string, name: string) =>
  new RegExp(`\\s${name}\\s*=\\s*["']?([^"'\\s>]+)`, "i").exec(tag)?.[1];

function filesNamedIn(page: string, tag: RegExp, name: string) {
  return [
    ...read(page)
      .replace(/<!--[\s\S]*?-->/g, "")
      .matchAll(tag),
  ]
    .map(([source]) => attribute(source, name)?.split(/[?#]/, 1)[0])
    .flatMap((address) =>
      address === undefined || /^(?:[a-z][\w+.-]*:|\/\/)/i.test(address)
        ? []
        : [join(dirname(page), address.replace(/^\//, ""))],
    )
    .filter(isFile);
}

const pages = () => ["index.html", "src/index.html"].filter(isFile);

function layoutsOfNext(): readonly string[] {
  const apps = ["src/app", "app"];
  const direct = scriptsAt(apps.map((app) => join(app, "layout")));
  // With a group of routes or a language in the address the outermost layout stands one folder deeper.
  return direct.length > 0
    ? direct
    : scriptsAt(apps.flatMap(foldersIn).map((each) => join(each, "layout")));
}

/** The files every page of the app may go through, by the customs of the frameworks. */
export function entriesOf(isNext: boolean): readonly string[] {
  if (isNext)
    return [...layoutsOfNext(), ...scriptsAt(["src/pages/_app", "pages/_app"])];
  const started = pages().flatMap((page) =>
    filesNamedIn(page, /<script\b[^>]*type=["']?module[^>]*>/gi, "src").filter(
      (path) => /\.[cm]?[jt]sx?$/.test(path),
    ),
  );
  return started.length > 0
    ? unique(started)
    : scriptsAt([
        "app/root",
        "src/root",
        "src/routes/__root",
        "src/main",
        "src/index",
      ]).slice(0, 1);
}

/** The sheets of the project that its entry or its page loads. */
export function sheetsOf(entry: string | undefined): readonly string[] {
  const imported =
    entry === undefined
      ? []
      : [
          ...read(entry).matchAll(/^[ \t]*import\s*["']([^"']+\.css)["']/gm),
        ].flatMap(([, path = ""]) =>
          path.startsWith(".")
            ? [join(dirname(entry), path)]
            : /^[@~]\//.test(path)
              ? [join("src", path.slice(2)), path.slice(2)]
              : [],
        );
  return unique([
    ...imported,
    ...pages().flatMap((page) =>
      filesNamedIn(page, /<link\b[^>]*rel=["']?stylesheet[^>]*>/gi, "href"),
    ),
  ]).filter((path) => isFile(path) && !path.endsWith(".module.css"));
}

export const startsTailwind = (path: string) =>
  /@import\s+(?:url\(\s*)?["']tailwindcss(?:["']|\/)/.test(
    read(path).replace(/\/\*[\s\S]*?\*\//g, ""),
  );

async function chosenFrom(question: string, paths: readonly string[]) {
  const io = createInterface({ input: process.stdin, output: process.stderr });
  const leaving = new AbortController();
  io.once("close", () => leaving.abort());
  console.error(
    [question, ...paths.map((path, at) => `  ${at + 1}. ${path}`)].join("\n"),
  );
  try {
    for (;;) {
      const answer = await io.question(`1-${paths.length}: `, {
        signal: leaving.signal,
      });
      const path = paths[Number(answer) - 1];
      if (path !== undefined) return path;
    }
  } catch {
    throw new Refusal("Stopped; nothing was changed.");
  } finally {
    io.close();
  }
}

async function theOne(
  paths: readonly string[],
  options: { readonly question: string; readonly flag: string },
  canAsk: boolean,
): Promise<string | undefined> {
  if (paths.length < 2) return paths[0];
  if (canAsk) return chosenFrom(options.question, paths);
  throw new Refusal(
    `${options.question} There are ${paths.join(" and ")}. Name one with ${options.flag}.`,
  );
}

function named(path: string, end: RegExp, flag: string): string {
  if (isFile(path) && end.test(path)) return join(path);
  throw new Refusal(
    isFile(path)
      ? `${path} is not a file ${flag} can take.`
      : `${path}, given with ${flag}, is not there.`,
  );
}

export interface Wiring {
  /** The file every page goes through; nothing where it was not found. */
  readonly entry: string | undefined;
  /** The sheet that takes the imports in place of the entry. */
  readonly sheet: string | undefined;
  readonly hasTailwind: boolean;
  readonly linked: readonly string[];
  /** Next.js takes the sheets of parts from this router only through its _app. */
  readonly isPagesRouter: boolean;
}

export async function wiringOf(
  given: {
    readonly entry?: string | undefined;
    readonly css?: string | undefined;
  },
  project: {
    readonly packages: { readonly [name: string]: string };
    readonly configuredCss?: string | undefined;
    readonly allSheets: () => Iterable<string>;
  },
  canAsk: boolean,
): Promise<Wiring> {
  const isNext = "next" in project.packages;
  const entry =
    given.entry === undefined
      ? await theOne(
          entriesOf(isNext),
          { question: "Which file does the app start with?", flag: "--entry" },
          canAsk,
        )
      : named(given.entry, /\.[cm]?[jt]sx?$/, "--entry");
  const linked = sheetsOf(entry);
  const close = [project.configuredCss ?? "", ...linked].filter(isFile);
  const near = unique(close.map((path) => join(path))).filter(startsTailwind);
  const sheet =
    given.css === undefined
      ? await theOne(
          near.length > 0 || !("tailwindcss" in project.packages)
            ? near.slice(0, 1)
            : [...project.allSheets()].filter(startsTailwind),
          { question: "Which sheet with Tailwind is it?", flag: "--css" },
          canAsk,
        )
      : named(given.css, /(?<!\.module)\.css$/, "--css");
  return {
    entry,
    sheet,
    hasTailwind: sheet !== undefined && startsTailwind(sheet),
    linked,
    isPagesRouter:
      isNext &&
      (entry === undefined
        ? foldersIn(".").includes("pages") ||
          foldersIn("src").includes("src/pages")
        : /(?:^|[\\/])_app\.\w+$/.test(entry)),
  };
}
