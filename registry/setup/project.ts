import { lstatSync, readFileSync, realpathSync, statSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";
import { createInterface } from "node:readline";
import { Refusal } from "./library";

export const frameworkNames = {
  vite: "Vite",
  "next-app": "Next.js (App Router)",
  "next-pages": "Next.js (Pages Router)",
  bun: "Bun full-stack",
  custom: "Other React (force setup with explicit paths)",
} as const;

type Framework = keyof typeof frameworkNames;
const frameworks = Object.keys(frameworkNames) as Framework[];
const scripts = /\.[cm]?[jt]sx?$/i;
const styles = /(?<!\.module)\.css$/i;
const htmlFiles = /\.html?$/i;
const extensions = ["tsx", "ts", "jsx", "js"];
const read = (path: string) => readFileSync(path, "utf8");

function outside(root: string, file: string): boolean {
  const fromRoot = relative(root, file);
  return (
    isAbsolute(fromRoot) || fromRoot === ".." || fromRoot.startsWith(`..${sep}`)
  );
}

export function projectPath(path: string): string {
  const root = realpathSync(".");
  const target = resolve(root, path);
  if (!path.trim() || target === root || outside(root, target))
    throw new Refusal(
      `${path || "(empty path)"} must name a location inside this app.`,
    );
  const local = relative(root, target);
  let parent = root;
  for (const piece of local.split(sep)) {
    if (!isDirectory(parent))
      throw new Refusal(`${parent} is not a directory.`);
    parent = join(parent, piece);
    const info = lstatSync(parent, { throwIfNoEntry: false });
    if (info === undefined) break;
    if (info.isSymbolicLink())
      throw new Refusal(
        `${parent} is a symbolic link. Name the actual path inside this app instead.`,
      );
  }
  return local;
}

export function componentFolder(path: string): string {
  const folder = projectPath(path);
  for (let parent = folder; parent !== "."; parent = dirname(parent)) {
    const info = statSync(parent, { throwIfNoEntry: false });
    if (info !== undefined && !info.isDirectory())
      throw new Refusal(`${parent} is not a directory.`);
  }
  return folder;
}

const isFile = (path: string) =>
  statSync(path, { throwIfNoEntry: false })?.isFile() === true;
const isDirectory = (path: string) =>
  statSync(path, { throwIfNoEntry: false })?.isDirectory() === true;

function filePath(path: string, extension: RegExp, kind: string): string {
  const file = projectPath(path);
  if (!extension.test(file) || !isFile(file))
    throw new Refusal(`${path} must be an existing ${kind} in this app.`);
  return file;
}

function toFile(path: string, extension: RegExp): string[] {
  if (
    !extension.test(path) ||
    outside(resolve("."), resolve(path)) ||
    !isFile(path)
  )
    return [];
  try {
    return [projectPath(path)];
  } catch (error) {
    if (!(error instanceof Refusal)) throw error;
    return [];
  }
}

const next = (framework: Framework) =>
  framework === "next-app" || framework === "next-pages";

function nextDirectory(framework: "next-app" | "next-pages") {
  const name = framework === "next-app" ? "app" : "pages";
  return isDirectory(name) ? name : join("src", name);
}

function nextEntries(framework: "next-app" | "next-pages"): string[] {
  const file = framework === "next-app" ? "layout" : "_app";
  return extensions.flatMap((extension) =>
    toFile(join(nextDirectory(framework), `${file}.${extension}`), scripts),
  );
}

interface Evidence {
  readonly packages: Readonly<Record<string, string>>;
  readonly commands: readonly string[];
  readonly configuredCss?: string | undefined;
  readonly cssPaths: () => Iterable<string>;
}

function detect({ packages, commands }: Evidence): Framework[] {
  const found: Framework[] = [];
  if ("next" in packages) {
    const app = isDirectory(nextDirectory("next-app"));
    const pages = isDirectory(nextDirectory("next-pages"));
    if (app || !pages) found.push("next-app");
    if (pages) found.push("next-pages");
  }
  if ("vite" in packages) found.push("vite");
  if (
    found.length === 0 &&
    ["src/index.html", "index.html"].some(isFile) &&
    (isFile("bunfig.toml") ||
      commands.some((command) =>
        /\bbun\s+(?:(?:--hot|--watch)\s+)*(?:run\s+)?(?:\.\/)?(?:src\/)?index\.[hjt]/.test(
          command,
        ),
      ))
  )
    found.push("bun");
  return found;
}

function attribute(tag: string, name: string): string | undefined {
  const values = new RegExp(
    `\\s${name}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s>]+))`,
    "i",
  ).exec(tag);
  return values?.[1] ?? values?.[2] ?? values?.[3];
}

function htmlPaths(
  html: string,
  tag: RegExp,
  attr: string,
  value: string,
  path: string,
  extension: RegExp,
) {
  return [
    ...read(html)
      .replace(/<!--[\s\S]*?-->/g, "")
      .matchAll(tag),
  ].flatMap(([source]) => {
    const address = attribute(source, path);
    if (
      attribute(source, attr)?.toLowerCase() !== value ||
      !address ||
      /^(?:[a-z][\w+.-]*:|\/\/)/i.test(address)
    )
      return [];
    const local = (address.split(/[?#]/, 1)[0] ?? "").replace(/^\//, "");
    return toFile(join(dirname(html), local), extension);
  });
}

const unique = (paths: readonly string[]) => [...new Set(paths)];

export function appStyles(entry?: string, html?: string): string[] {
  return unique([
    ...(entry === undefined
      ? []
      : [
          ...read(entry).matchAll(/^[ \t]*import\s*["'](\.[^"']+\.css)["']/gm),
        ].flatMap(([, path]) =>
          toFile(join(dirname(entry), path ?? ""), styles),
        )),
    ...(html === undefined
      ? []
      : htmlPaths(
          html,
          /<link\b[^>]*>/gi,
          "rel",
          "stylesheet",
          "href",
          styles,
        )),
  ]);
}

export const usesTailwind = (path: string) =>
  /@import\s+(?:url\(\s*)?["']tailwindcss(?:["']|\/)/.test(
    read(path).replace(/\/\*[\s\S]*?\*\//g, ""),
  );

interface Choice<T> {
  readonly value: T;
  readonly label: string;
}

function terminal() {
  const io = createInterface({ input: process.stdin, output: process.stderr });
  const lines = io[Symbol.asyncIterator]();
  async function ask(question: string): Promise<string> {
    io.setPrompt(`${question}: `);
    io.prompt();
    const line = await lines.next();
    if (line.done)
      throw new Refusal("Setup cancelled; no project files were changed.");
    return line.value.trim();
  }
  return {
    close: () => io.close(),
    async choose<T>(
      question: string,
      choices: readonly Choice<T>[],
      first?: T,
    ): Promise<T> {
      console.error(`\n${question}`);
      choices.forEach(({ value, label }, index) =>
        console.error(
          `  ${index + 1}. ${label}${first === value ? " (default)" : ""}`,
        ),
      );
      for (;;) {
        const answer = await ask("Choice");
        if (answer === "" && first !== undefined) return first;
        const option = choices[Number(answer) - 1];
        if (/^\d+$/.test(answer) && option !== undefined) return option.value;
      }
    },
    async file(
      question: string,
      extension: RegExp,
      kind: string,
    ): Promise<string> {
      for (;;) {
        const path = await ask(`${question} (empty to cancel)`);
        if (!path)
          throw new Refusal("Setup cancelled; no project files were changed.");
        try {
          return filePath(path, extension, kind);
        } catch (error) {
          if (!(error instanceof Refusal)) throw error;
          console.error(error.message);
        }
      }
    },
  };
}

const choicesOf = (paths: readonly string[]) =>
  paths.map((path) => ({ value: path, label: path }));
const single = <T>(choices: readonly T[]) =>
  choices.length === 1 ? choices[0] : undefined;

export type SetupTarget =
  | { readonly mode: "copy" }
  | {
      readonly mode: "wire";
      readonly framework: Framework;
      readonly entry: string | undefined;
      readonly sheet: string | undefined;
      readonly tailwind: boolean;
      readonly linked: readonly string[];
    };

interface Options {
  readonly framework?: string | undefined;
  readonly force?: boolean;
  readonly "copy-only"?: boolean;
  readonly "non-interactive"?: boolean;
  readonly "dry-run"?: boolean;
  readonly entry?: string | undefined;
  readonly html?: string | undefined;
  readonly css?: string | undefined;
}

export async function chooseSetup(
  options: Options,
  evidence: Evidence,
): Promise<SetupTarget> {
  const { framework: wanted, force } = options;
  if (options["copy-only"]) {
    if (
      force ||
      [wanted, options.entry, options.html, options.css].some(
        (value) => value !== undefined,
      )
    )
      throw new Refusal(
        "Use --copy-only without --framework, --force, --entry, --html, or --css.",
      );
    return { mode: "copy" };
  }
  if (wanted !== undefined && !Object.hasOwn(frameworkNames, wanted))
    throw new Refusal(
      `Unknown framework ${wanted}. Choose ${frameworks.join(", ")}.`,
    );
  if (options.entry !== undefined && options.html !== undefined)
    throw new Refusal("Choose either --entry or --html, not both.");
  if (wanted === "custom" && !force)
    throw new Refusal(
      "Use --framework custom with --force and an explicit --entry, --html, or --css.",
    );

  const found = wanted === undefined && !force ? detect(evidence) : [];
  const detected = single(found);
  let framework =
    (wanted as Framework | undefined) ?? (force ? "custom" : detected);
  const explicit =
    options.entry !== undefined ||
    options.html !== undefined ||
    options.css !== undefined;
  const io =
    process.stdin.isTTY &&
    process.stderr.isTTY &&
    !process.env["CI"] &&
    !options["non-interactive"] &&
    !options["dry-run"]
      ? terminal()
      : undefined;

  try {
    if (
      framework === undefined ||
      (io !== undefined && wanted === undefined && !force)
    ) {
      const message =
        detected !== undefined
          ? `Detected ${frameworkNames[detected]}. Select the framework for this setup.`
          : found.length === 0
            ? "Could not detect a supported React framework."
            : `Found more than one framework or router: ${found.map((name) => frameworkNames[name]).join(", ")}.`;
      if (io === undefined)
        throw new Refusal(
          `${message} Pass --framework for a known convention, --copy-only, or --force with --entry, --html, or --css.`,
        );
      const selected = await io.choose<Framework | "copy" | "cancel">(
        message,
        [
          ...frameworks.map((value) => ({
            value,
            label: frameworkNames[value],
          })),
          {
            value: "copy",
            label: "Copy files only; wire styles and install packages manually",
          },
          { value: "cancel", label: "Cancel" },
        ],
        detected ?? "cancel",
      );
      if (selected === "cancel")
        throw new Refusal("Setup cancelled; no project files were changed.");
      if (selected === "copy") return { mode: "copy" };
      framework = selected;
    }
    if (force && !explicit && io === undefined)
      throw new Refusal(
        "--force needs an explicit --entry, --html, or --css in noninteractive mode.",
      );
    if (next(framework) && options.html !== undefined)
      throw new Refusal(
        `${frameworkNames[framework]} does not use an HTML entry. Use --entry or --css.`,
      );

    let entry =
      options.entry === undefined
        ? undefined
        : filePath(options.entry, scripts, "JS or TS application entry");
    let html =
      options.html === undefined
        ? undefined
        : filePath(options.html, htmlFiles, "HTML file");
    const writtenSheet =
      options.css === undefined
        ? undefined
        : filePath(options.css, styles, "global CSS file (not a CSS module)");
    const manualPaths = framework === "custom" || force === true;

    if (
      entry === undefined &&
      html === undefined &&
      !next(framework) &&
      writtenSheet === undefined
    ) {
      const pages = manualPaths
        ? []
        : (framework === "vite"
            ? ["index.html"]
            : ["src/index.html", "index.html"]
          ).flatMap((path) => toFile(path, htmlFiles));
      html = single(pages);
      if (io !== undefined) {
        const selected = await io.choose(
          "Where does the app start?",
          [
            ...choicesOf(pages),
            { value: "html", label: "Enter an existing HTML path" },
            {
              value: "entry",
              label: "Enter an existing JS or TS application entry",
            },
            {
              value: "css",
              label:
                "Wire an existing global CSS file without selecting an entry",
            },
          ],
          html,
        );
        if (selected === "html")
          html = await io.file("HTML path", htmlFiles, "HTML file");
        else if (selected === "entry")
          entry = await io.file(
            "Entry path",
            scripts,
            "JS or TS application entry",
          );
        else if (selected === "css") {
          const sheet = await io.file(
            "Global CSS path",
            styles,
            "global CSS file (not a CSS module)",
          );
          return {
            mode: "wire",
            framework,
            entry: undefined,
            sheet,
            tailwind: usesTailwind(sheet),
            linked: [],
          };
        } else html = selected;
      } else if (pages.length > 1) {
        throw new Refusal(
          `Found multiple HTML entries (${pages.join(", ")}). Pass --html or --entry.`,
        );
      }
    }

    const entries =
      html !== undefined
        ? unique(
            htmlPaths(
              html,
              /<script\b[^>]*>/gi,
              "type",
              "module",
              "src",
              scripts,
            ),
          )
        : framework === "next-app" || framework === "next-pages"
          ? nextEntries(framework)
          : [];
    if (entry === undefined) {
      entry = single(entries);
      if (
        io !== undefined &&
        (entries.length > 0 || html !== undefined || next(framework))
      ) {
        const pick = await io.choose(
          `Select the application entry${html === undefined ? "" : ` for ${html}`}`,
          [
            ...choicesOf(entries),
            { value: "entry", label: "Enter another existing JS or TS entry" },
          ],
          manualPaths && html === undefined ? undefined : entry,
        );
        entry =
          pick === "entry"
            ? await io.file("Entry path", scripts, "JS or TS application entry")
            : pick;
      } else if (entries.length > 1) {
        throw new Refusal(
          `Found multiple application entries (${entries.join(", ")}). Pass --entry.`,
        );
      }
    }
    if ((html !== undefined || next(framework)) && entry === undefined)
      throw new Refusal(
        html !== undefined
          ? `No local module entry found in ${html}. Pass --entry instead.`
          : `No existing ${framework === "next-app" ? "root layout (app/layout)" : "custom App (pages/_app)"} found. Create one in your app or pass --entry.`,
      );
    if (entry === undefined && writtenSheet === undefined)
      throw new Refusal(
        "No application entry found. Pass --entry, --html, --css, or use --copy-only.",
      );

    const linked = appStyles(entry, html);
    let sheet = writtenSheet;
    if (sheet === undefined && (!manualPaths || io !== undefined)) {
      const configured = evidence.configuredCss
        ? toFile(evidence.configuredCss, styles)
        : [];
      const close = unique([...linked, ...configured]);
      const tailwind = close.filter(usesTailwind);
      const candidates =
        tailwind.length > 0 ||
        manualPaths ||
        !("tailwindcss" in evidence.packages)
          ? tailwind
          : unique(
              [...evidence.cssPaths()].flatMap((path) => toFile(path, styles)),
            ).filter(usesTailwind);
      sheet = single(candidates);
      if (io !== undefined) {
        const selected = await io.choose(
          "Where should mochi add the shared styles?",
          [
            ...choicesOf(unique([...close, ...candidates])),
            { value: "entry", label: `Import from ${entry}` },
            { value: "css", label: "Enter another existing global stylesheet" },
          ],
          sheet ?? (candidates.length === 0 ? "entry" : undefined),
        );
        sheet =
          selected === "css"
            ? await io.file(
                "Global CSS path",
                styles,
                "global CSS file (not a CSS module)",
              )
            : selected === "entry"
              ? undefined
              : selected;
      } else if (candidates.length > 1) {
        throw new Refusal(
          `Found multiple Tailwind v4 stylesheets (${candidates.join(", ")}). Pass --css.`,
        );
      }
    }
    return {
      mode: "wire",
      framework,
      entry,
      sheet,
      tailwind: sheet !== undefined && usesTailwind(sheet),
      linked,
    };
  } finally {
    io?.close();
  }
}
