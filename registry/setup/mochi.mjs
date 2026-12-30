// Brings parts of mochi into a React project, with Tailwind or without, connects their styles, keeps the copies up to
// date and leaves a note for agents. It is run straight from the site (`start.mjs` beside it):
//   bunx mochi@https://mochi.fang2hou.com/setup.tgz [parts…] [--page] [--dry-run]
//   bunx mochi@https://mochi.fang2hou.com/setup.tgz update [--dry-run]
//   bunx mochi@https://mochi.fang2hou.com/setup.tgz check [--hints] | check --page <address>…
//   bunx mochi@https://mochi.fang2hou.com/setup.tgz rename [files or folders…] [--dry-run]
import { spawnSync } from "node:child_process";
import {
  existsSync,
  readdirSync,
  readFileSync,
  realpathSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { bring, reportOf } from "./install";
import { Refusal } from "./library";
import { looseElements, withLayeredReset } from "./loose-rules";

const repository = "https://github.com/fang2hou/mochi.git";

/** The names that were Tailwind's or shadcn's too, and what they are called now. */
export const renamedTokens = Object.freeze({
  "--text-2xs": "--text-tiny",
  "--text-xs": "--text-label",
  "--text-sm": "--text-note",
  "--text-md": "--text-body",
  "--text-lg": "--text-heading",
  "--text-xl": "--text-lead",
  "--text-2xl": "--text-subtitle",
  "--text-3xl": "--text-title",
  "--text-4xl": "--text-page",
  "--text-5xl": "--text-figure",
  "--leading-2xs": "--leading-tiny",
  "--leading-xs": "--leading-label",
  "--leading-sm": "--leading-note",
  "--leading-md": "--leading-body",
  "--leading-lg": "--leading-heading",
  "--leading-xl": "--leading-lead",
  "--leading-2xl": "--leading-subtitle",
  "--leading-3xl": "--leading-title",
  "--leading-4xl": "--leading-page",
  "--leading-5xl": "--leading-figure",
  "--ease-in": "--ease-leave",
  "--ease-out": "--ease-arrive",
  "--ease-in-out": "--ease-move",
  "--color-accent": "--color-accent-ink",
});

const oldNames = new RegExp(
  `(?<![\\w-])(?:${Object.keys(renamedTokens).join("|")})(?![\\w-])`,
  "g",
);

/** What stands in an `@theme` says what Tailwind's or shadcn's name means, and stays. */
function themeBlocks(source) {
  const blocks = [];
  for (const { index } of source.matchAll(/@theme\b[^{;]*\{/g)) {
    let depth = 0;
    let end = index;
    do {
      end = source.slice(end).search(/[{}]/) + end;
      if (end < index || source[end] === undefined) break;
      depth += source[end] === "{" ? 1 : -1;
      end += 1;
    } while (depth > 0);
    blocks.push([index, end]);
  }
  return blocks;
}

/**
 * @param {string} source
 * @returns {string}
 */
export function withNewNames(source) {
  const blocks = themeBlocks(source);
  return source.replace(oldNames, (name, at) =>
    blocks.some(([from, to]) => at >= from && at < to)
      ? name
      : renamedTokens[name],
  );
}

/**
 * @param {string} sheet
 * @param {string} path
 * @returns {string}
 */
export function withImport(sheet, path) {
  const bare = sheet.replace(/\/\*[\s\S]*?\*\//g, (each) =>
    each.replace(/[^\n]/g, " "),
  );
  if (bare.includes(`"${path}"`) || bare.includes(`'${path}'`)) return sheet;
  const last = [...bare.matchAll(/^[ \t]*@import\b[^;]*;/gm)].at(-1);
  const at = last === undefined ? 0 : last.index + last[0].length;
  const line = `@import "${path}";`;
  return at === 0
    ? `${line}\n${sheet}`
    : `${sheet.slice(0, at)}\n${line}${sheet.slice(at)}`;
}

/**
 * The entry file of an app with the sheets imported in this order, below those that are there already and above the
 * sheets of the project, in the hand of the file.
 * @param {string} source
 * @param {readonly string[]} paths
 * @returns {string}
 */
export function withScriptImports(source, paths) {
  const imports = [
    ...source.matchAll(
      /^import\s*(?:[^"';]*?\sfrom\s*)?(["'])([^"']+)\1(;?).*$/gm,
    ),
  ];
  const own = imports.filter(([, , path]) => paths.includes(path));
  const missing = paths.filter((path) =>
    own.every(([, , present]) => present !== path),
  );
  if (missing.length === 0) return source;
  const [, quote = '"', , end = ";"] = imports[0] ?? [];
  const lines = missing.map((path) => `import ${quote}${path}${quote}${end}`);
  const sheet = imports.find(([, , path]) => path.endsWith(".css"));
  if (own.length === 0 && sheet !== undefined)
    return `${source.slice(0, sheet.index)}${lines.join("\n")}\n${source.slice(sheet.index)}`;
  const last = own.at(-1) ?? imports.at(-1);
  if (last === undefined) {
    const lead = /^\s*(["'])use \w+\1;?[^\n]*\n+/.exec(source)?.[0] ?? "";
    return `${lead}${lines.join("\n")}\n${source.slice(lead.length)}`;
  }
  const at = last.index + last[0].length;
  return `${source.slice(0, at)}\n${lines.join("\n")}${source.slice(at)}`;
}

const begin = "<!-- BEGIN:mochi -->";
const end = "<!-- END:mochi -->";
const site = "https://mochi.fang2hou.com/";

/** What holds for everything built with the parts. The note, the skill and llms.txt take it from here alone. */
export const basics = `- Use a part before writing markup of your own. Read its page or its source before you use it; never guess a prop.
- Tokens only: \`bg-surface\`, \`text-text-2\`, \`border-border-strong\`, \`shadow-floating\`, \`duration-press\` with Tailwind, \`var(--color-surface)\` in a sheet. No hex, no \`gray-500\`; the tokens turn dark by themselves, so \`dark:\` is rarely needed.
- Text takes its size by its role, which grows under a finger: \`text-page\` for the title of a page, \`text-title\` for a section, \`text-heading\` for a heading in it, \`text-body\` for what is read, \`text-note\` for what is beside it, \`text-label\` for a small label. Never a size in px, and never \`text-sm\` and the like, which are Tailwind's own.
- An icon goes through \`Icon\`: 14 or 16 beside text, 20 in a title or beside two lines.
- One \`primary\` button in a view, not one in each card; the others are quieter. The same with \`emphasis="strong"\` of a \`Notice\`: only for the one message that must not be missed.
- A row is clearly laid out from the top left or truly centered, never almost. An avatar, badge, switch or button beside text, or an icon beside a title with its second line, stands in the middle of all its lines: \`items-center\`, with the lines in one element of the class \`ui-ink-box\`. A small icon before running text that can wrap (\`ui-line-sign\`), a tick, a bullet or the sign of a \`Notice\` stays on the first line. A text alone in a box or button is in its true middle.
- In a list of things an icon beside two lines takes \`sign\`, a quiet ground, and so do all icons of that list; in menus and pickers, and where all rows have one line, it is bare.
- A card has one edge on each side: title, fields, rows and buttons begin and end exactly there. A \`ListRow\` keeps 12 px for the ground it gets under the pointer, so it is only for rows that are pressed; one that just holds a button or a switch is a plain row, \`flex items-center gap-3\`.
- Corners one inside the other are parallel: the outer radius is the inner one plus the distance. Use \`rounded-card\`, \`rounded-control\`, \`rounded-button\`; never \`rounded-full\` on a button.
- Nothing stands between facts side by side, no \`·\`, \`/\` or \`|\`: use \`InlineMeta\`, a \`Badge\` or space.`;

/** How one sees that they were kept. */
export const proof = `- After every change of styles run \`bunx mochi@${site}setup.tgz check\` and mend what it calls an error; each line says what to write instead. With \`--page <address>\` it measures the running page.
- Look at every change in a narrow window (390 px) and a wide one, light and dark, with a long text.`;

/**
 * @param {string} folder where the parts are
 * @param {boolean} hasPage whether mochi has the page too
 * @param {boolean} hasTailwind
 * @returns {string}
 */
export function agentNote(folder, hasPage, hasTailwind = true) {
  return `${begin}

## Interface: mochi

The parts are in \`${folder}\`, plain CSS on Base UI${hasTailwind ? `, connected with Tailwind by \`${folder}/tailwind.css\`` : ""}. Only some of them may be here; \`bunx mochi@${site}setup.tgz card switch\` adds the ones it names, with all they need, and \`update\` in place of the names brings all of them up to date; changes made here are kept. The list of parts: ${site}llms.txt

${basics}
${hasPage ? "- The page itself does not scroll; what scrolls is a `ScrollArea`.\n" : ""}${proof}

Read before larger work: [which part](${site}pick.md), [design](${site}design.md), [Tailwind](${site}tailwind.md), and the props of a part in \`${site}parts/<name>.md\`.

${end}`;
}

/**
 * For a file that an agent reads in place of AGENTS.md; Claude Code and Gemini CLI follow the `@`, others the words.
 * @param {string} file
 * @returns {string}
 */
export function agentPointer(file) {
  const path = slashed(relative(dirname(file), "AGENTS.md"));
  return `${begin}

Before any work on the interface, read "Interface: mochi" in this file and follow it:

@${path}

${end}`;
}

/**
 * @param {string} text
 * @param {string} note
 * @returns {string}
 */
export function withNote(text, note) {
  const from = text.indexOf(begin);
  const to = text.indexOf(end, from);
  if (from !== -1 && to !== -1)
    return text.slice(0, from) + note + text.slice(to + end.length);
  return text.trim() === "" ? `${note}\n` : `${text.trimEnd()}\n\n${note}\n`;
}

const skipped = new Set(["node_modules", "dist", "build", "out", "coverage"]);

function* filesIn(path) {
  if (!statSync(path).isDirectory()) {
    yield path;
    return;
  }
  for (const entry of readdirSync(path, { withFileTypes: true })) {
    if (entry.name.startsWith(".") || skipped.has(entry.name)) continue;
    const inside = join(path, entry.name);
    if (entry.isDirectory()) yield* filesIn(inside);
    else if (entry.isFile()) yield inside;
  }
}

const read = (path) => readFileSync(path, "utf8");
const slashed = (path) => path.split(sep).join("/");

let isTrial = false;

function write(path, text, done) {
  if (existsSync(path) && read(path) === text) return;
  if (!isTrial) writeFileSync(path, text);
  if (!done.includes(path)) done.push(path);
}

const startsTailwind = (sheet) =>
  /@import\s+(?:url\()?["']tailwindcss(?:["']|\/)/.test(
    sheet.replace(/\/\*[\s\S]*?\*\//g, ""),
  );

/** The file every page of the app goes through, by the custom of the frameworks. */
function entryOf(wanted) {
  if (wanted !== undefined) {
    if (existsSync(wanted)) return wanted;
    throw new Refusal(`${wanted} is not there.`);
  }
  const page = existsSync("index.html") ? read("index.html") : "";
  const script = [...page.matchAll(/<script\b[^>]*>/g)]
    .filter(([tag]) => /type=["']module["']/.test(tag))
    .map(([tag]) => /src=["']\/?([^"']+)["']/.exec(tag)?.[1])
    .find((path) => path !== undefined && existsSync(path));
  return (
    script ??
    [
      "src/app/layout",
      "app/layout",
      "src/pages/_app",
      "pages/_app",
      "app/root",
      "src/main",
      "src/index",
    ]
      .flatMap((path) =>
        [".tsx", ".jsx", ".ts", ".js"].map((end) => path + end),
      )
      .find((path) => existsSync(path))
  );
}

/** The sheet that brings Tailwind v4 into the project, if there is one. */
function sheetOfTailwind(wanted, config, entry) {
  if (wanted !== undefined) {
    if (existsSync(wanted) && startsTailwind(read(wanted))) return wanted;
    throw new Refusal(`${wanted} does not import "tailwindcss".`);
  }
  const named = config?.tailwind?.css;
  if (named && existsSync(named) && startsTailwind(read(named))) return named;
  const found = [...filesIn(".")].filter(
    (path) => extname(path) === ".css" && startsTailwind(read(path)),
  );
  if (found.length < 2) return found[0];
  const code = entry === undefined ? "" : read(entry);
  const imported = found.filter((path) =>
    code.includes(`/${path.split(/[\\/]/).at(-1)}`),
  );
  if (imported.length === 1) return imported[0];
  throw new Refusal(
    `Several sheets import Tailwind (${found.join(", ")}). Name one with --css.`,
  );
}

const partsAlreadyHere = () =>
  [...filesIn(".")]
    .filter((path) => /(?:^|[\\/])tokens\.css$/.test(path))
    .filter((path) => read(path).includes("--squircle-extent"))
    .map(dirname)[0];

// An alias of the project such as `@/components/ui`, as a folder.
function folderOf(alias) {
  const inside = alias.replace(/^(?:@|~|#)\//, "");
  return inside !== alias && existsSync("src") ? join("src", inside) : inside;
}

const manifest = () =>
  existsSync("package.json") ? JSON.parse(read("package.json")) : {};

const packagesOf = ({ dependencies, devDependencies, peerDependencies }) => ({
  ...peerDependencies,
  ...dependencies,
  ...devDependencies,
});

function firstConfig(sheet) {
  const isNext = "next" in packagesOf(manifest());
  const ui = existsSync("src") ? "src/ui" : "components/ui";
  return {
    $schema: "https://ui.shadcn.com/schema.json",
    style: "new-york",
    rsc: isNext,
    tsx: true,
    tailwind: {
      config: "",
      css: sheet === undefined ? "" : slashed(relative(".", sheet)),
      baseColor: "neutral",
      cssVariables: true,
    },
    aliases: {
      components: ui,
      ui,
      lib: ui,
      hooks: ui,
      utils: `${ui}/utils`,
    },
  };
}

const adding = {
  bun: ["bun", "add"],
  pnpm: ["pnpm", "add"],
  yarn: ["yarn", "add"],
  npm: ["npm", "install"],
};

const lockFiles = {
  bun: ["bun.lock", "bun.lockb"],
  pnpm: ["pnpm-lock.yaml"],
  yarn: ["yarn.lock"],
  npm: ["package-lock.json"],
};

// The package manager of the project or of the repository around it, else the one that has started this script.
function manager() {
  const names = Object.keys(adding);
  for (let folder = resolve("."); ; folder = dirname(folder)) {
    const found = names.find((name) =>
      lockFiles[name].some((file) => existsSync(join(folder, file))),
    );
    if (found !== undefined) return found;
    if (dirname(folder) === folder || existsSync(join(folder, ".git"))) break;
  }
  const caller = process.env.npm_config_user_agent ?? "";
  return (
    names.find((name) => caller.startsWith(`${name}/`)) ??
    (process.versions.bun === undefined ? "npm" : "bun")
  );
}

function install(packages) {
  if (packages.length === 0) return;
  const [command, ...rest] = adding[manager()];
  const isWindows = process.platform === "win32";
  // A shell of Windows takes the ^ of a version for its own.
  const names = isWindows ? packages.map((each) => `"${each}"`) : packages;
  const said = [command, ...rest, ...packages].join(" ");
  console.log(`\n${isTrial ? "Would run" : "Running"}: ${said}`);
  if (isTrial) return;
  const { status } = spawnSync(command, [...rest, ...names], {
    stdio: "inherit",
    shell: isWindows,
  });
  if (status !== 0)
    throw new Refusal(
      `The files are in place, but the packages are not. Run this again: ${said}`,
    );
}

const isSameFile = (one, other) =>
  existsSync(one) &&
  existsSync(other) &&
  realpathSync(one) === realpathSync(other);

const isFile = (path) => existsSync(path) && statSync(path).isFile();

// Each of these is read in place of AGENTS.md where it is there; of a group an agent reads the first or all of them.
const insteadOfAgents = [
  ["CLAUDE.md", ".claude/CLAUDE.md", "CLAUDE.local.md"],
  ["GEMINI.md"],
  ["AGENTS.override.md"],
  [".junie/AGENTS.md"],
  // Zed takes the first alone. Cline and Copilot read AGENTS.md beside theirs.
  [
    ".rules",
    ".cursorrules",
    ".windsurfrules",
    ".clinerules",
    ".github/copilot-instructions.md",
    "AGENT.md",
  ],
];

function writeNotes(folder, hasPage, hasTailwind, done) {
  const agents = existsSync("AGENTS.md") ? read("AGENTS.md") : "";
  write(
    "AGENTS.md",
    withNote(agents, agentNote(folder, hasPage, hasTailwind)),
    done,
  );
  for (const group of insteadOfAgents) {
    const file = group.find(isFile);
    if (file === undefined || isSameFile(file, "AGENTS.md")) continue;
    const text = read(file);
    if (!text.includes(begin) && /@(?:\.{1,2}\/)*AGENTS\.md/.test(text))
      continue;
    write(file, withNote(text, agentPointer(file)), done);
  }
}

const namesIn = (sheet) =>
  new Set([...sheet.matchAll(/(--[\w-]+)\s*:/g)].map(([, name]) => name));

const roles = {
  text: "tiny label note body heading lead subtitle title page",
  radius: "tag tool control section card dialog sheet button",
  shadow: "raised floating compact popover",
};

// Both take a name such as text-note for a color. The file with cn belongs to the project, so it is only told.
function snippetForCn() {
  const packages = packagesOf(manifest());
  const [from, make] =
    "cn" in packages
      ? ["cn/config", "createCn"]
      : "tailwind-merge" in packages
        ? ["tailwind-merge", "extendTailwindMerge"]
        : [];
  if (from === undefined) return undefined;
  const theme = Object.entries(roles)
    .map(
      ([name, list]) => `      ${name}: ${JSON.stringify(list.split(" "))},\n`,
    )
    .join("");
  const name = make === "createCn" ? "cn" : "twMerge";
  const rest =
    name === "cn"
      ? ""
      : "\n// and in cn() this twMerge in place of the one of the package";
  return `Tell cn() the names of mochi, or it drops text-note beside a text color. Where the project defines cn:

import { ${make} } from "${from}";

export const ${name} = ${make}({
  extend: {
    theme: {
${theme}    },
  },
});${rest}
`;
}

/**
 * Whether a rule outside every layer sets the font or the ground of the page.
 * @param {string} css
 * @returns {boolean}
 */
export function setsPage(css) {
  const around = [];
  for (const [, before, mark] of css
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .matchAll(/([^{}]*)([{}])/g)) {
    if (mark === "{") {
      around.push(before.split(";").at(-1).trim());
      continue;
    }
    const selector = around.pop() ?? "";
    if (
      /(?:^|[\s,])(?::root|html|body)$/.test(selector) &&
      !around.some((each) => each.startsWith("@layer")) &&
      /(?:^|[\s;])(?:font|font-family|background|background-color)\s*:/.test(
        before,
      )
    )
      return true;
  }
  return false;
}

function remarksOnTailwind(sheet, folder) {
  const said = [];
  const css = read(sheet);
  const tokens = join(folder, "tokens.css");
  const ours = existsSync(tokens) ? namesIn(read(tokens)) : new Set();
  const shared = [...namesIn(css)].filter((name) => ours.has(name));
  if (shared.length > 0)
    said.push(
      `${sheet} has ${shared.join(", ")} too. Its utilities keep the meaning of your sheet.`,
    );
  if (/@custom-variant\s+dark\b/.test(css))
    said.push(
      `${sheet} has a "dark" variant of its own, which stays. Take it out to have the one of mochi, which also follows color-scheme.`,
    );
  const cn = snippetForCn();
  if (cn !== undefined) said.push(cn);
  const twice = [...filesIn(".")].filter(
    (path) =>
      /\.[jt]sx?$/.test(path) &&
      /import\s+["'][^"']*\/(?:tokens|base|parts-base)\.css["']/.test(
        read(path),
      ),
  );
  if (twice.length > 0)
    said.push(
      `${twice.join(", ")}: take out the import of tokens.css, base.css and parts-base.css, which come with ${sheet} now.`,
    );
  return said;
}

const sheetsOf = (entry) =>
  entry === undefined
    ? []
    : [...read(entry).matchAll(/import\s*["'](\.[^"']+\.css)["']/g)]
        .map(([, path]) => join(dirname(entry), path))
        .filter((path) => existsSync(path));

/** What the project says about bare elements goes before the parts as long as it stands in no layer. */
function settleReset(sheets, done) {
  const said = [];
  for (const path of sheets) {
    const css = read(path);
    const layered = withLayeredReset(css);
    if (layered !== css) {
      write(path, layered, done);
      said.push(
        `${path}: the rule for * stands in @layer base now, or it would take the padding out of every part. Your own classes go before it as they did.`,
      );
    }
    const loose = looseElements(css);
    if (loose.length > 0)
      said.push(
        `${path} draws ${loose.join(", ")} outside a layer, in the parts too, such as the title of a dialog. Put these rules into @layer base { … }, and they hold for the page alone.`,
      );
  }
  return said;
}

function remarkOnPage(hasPage, sheets) {
  if (!hasPage)
    return [
      "The page keeps its own font, size and scrolling. With --page mochi takes it over too.",
    ];
  const setting = sheets.filter((path) => setsPage(read(path)));
  return [
    "mochi has the page too: its font, 14 px, its ground and the height of the window. What scrolls is a ScrollArea, and the element around the app needs height: 100%.",
    ...(setting.length === 0
      ? []
      : [
          `${setting.join(", ")} sets the font or the ground of the page outside a layer, which goes before mochi. Take that out to have the one of the theme.`,
        ]),
  ];
}

const readable = /\.(?:css|scss|less|[cm]?[jt]sx?|mdx?|html|vue|svelte|astro)$/;

function fetchParts(asked, folder, otherFolder, options) {
  console.log("Fetching mochi from GitHub…");
  const outcome = bring({
    ...{ asked, folder, otherFolder, isTrial },
    ...{ from: options.from, commit: options.commit },
    project: [...filesIn(".")]
      .filter((path) => readable.test(path))
      .map((path) => [path, read(path)]),
    packages: packagesOf(manifest()),
  });
  const { commit, date } = outcome;
  const lines = reportOf(outcome, isTrial);
  console.log(
    `\nmochi ${commit.slice(0, 9)} of ${date} in ${slashed(outcome.folder)}${lines.length === 0 ? ": all of it is there and up to date" : isTrial ? ", nothing is written" : ""}`,
  );
  for (const line of lines) console.log(line);
  if ([...outcome.steps.values()].some(({ conflicts }) => conflicts > 0))
    process.exitCode = 1;
  return outcome;
}

function needsReact() {
  const react = packagesOf(manifest()).react;
  if (react === undefined)
    throw new Refusal(
      "No React project here: package.json does not name react. Run this in the folder of the app.",
    );
  const major = Number(/^\D*(\d+)/.exec(react)?.[1] ?? Number.NaN);
  if (major < 19)
    throw new Refusal(`mochi needs React 19, and this project has ${react}.`);
}

function connect(parts, options) {
  needsReact();
  const done = [];
  const existing = existsSync("components.json")
    ? JSON.parse(read("components.json"))
    : undefined;
  const entry = entryOf(options.entry);
  const sheet = sheetOfTailwind(options.css, existing, entry);
  const config = existing ?? firstConfig(sheet);
  const own = folderOf(config.aliases.ui);
  const beside = join(dirname(own), "mochi");
  const known = options.path ?? partsAlreadyHere();
  const code = entry === undefined ? "" : read(entry);
  const imports = (text, name) => text.includes(`/${name}.css`);
  const tookPage =
    options.page || imports(sheet === undefined ? code : read(sheet), "base");
  const base =
    sheet !== undefined ? ["tailwind"] : tookPage ? [] : ["parts-base"];

  const { folder, packages, docs, steps } = fetchParts(
    ["theme", ...base, ...parts],
    known ?? (existing === undefined ? own : beside),
    known === undefined && existing === undefined ? beside : undefined,
    options,
  );
  const hasPage =
    tookPage || (sheet === undefined && !steps.has("parts-base.css"));
  if (existing === undefined)
    write("components.json", `${JSON.stringify(config, null, 2)}\n`, done);

  const extra = parts.filter((part) => /^(?:fonts|theme-)/.test(part));
  const place = sheet ?? entry;
  const names =
    sheet !== undefined
      ? ["tailwind", ...(options.page ? ["base"] : []), ...extra]
      : hasPage
        ? ["tokens", ...extra, "base"]
        : ["parts-base", ...extra];
  const pathOf = (name) => {
    const path = slashed(
      relative(dirname(place ?? "."), join(folder, `${name}.css`)),
    );
    return path.startsWith(".") ? path : `./${path}`;
  };
  if (sheet !== undefined)
    write(
      sheet,
      names.reduce((css, name) => withImport(css, pathOf(name)), read(sheet)),
      done,
    );
  else if (entry !== undefined)
    write(
      entry,
      withScriptImports(
        hasPage ? code.replace(pathOf("parts-base"), pathOf("tokens")) : code,
        names.map(pathOf),
      ),
      done,
    );
  const others = [
    ...new Set([...(sheet === undefined ? [] : [sheet]), ...sheetsOf(entry)]),
  ].filter((path) => resolve(dirname(path)) !== resolve(folder));
  const settled = settleReset(others, done);
  if (!options["no-agents"])
    writeNotes(
      slashed(relative(".", folder)),
      hasPage,
      sheet !== undefined,
      done,
    );
  install(packages);

  if (done.length > 0)
    console.log(`\n${isTrial ? "Would write" : "Written"}: ${done.join(", ")}`);
  const notes = [
    ...(place === undefined
      ? [
          `The entry file of the app was not found. Name it with --entry, or import there: ${names.map((name) => slashed(join(folder, `${name}.css`))).join(", ")}`,
        ]
      : []),
    ...settled,
    ...(sheet === undefined ? [] : remarksOnTailwind(sheet, folder)),
    ...remarkOnPage(hasPage, others),
    ...docs.filter((each) => !each.startsWith("Now run it")),
  ];
  console.log(["", ...notes.map((each) => `- ${each}`)].join("\n"));
}

function update(options) {
  const folder = options.path ?? partsAlreadyHere();
  if (folder === undefined || !existsSync(join(folder, "tokens.css")))
    throw new Refusal(
      "No parts of mochi here yet. Name the ones to add, such as: button dialog",
    );
  const { packages, steps } = fetchParts([], folder, undefined, options);
  install(packages);
  if ([...steps.values()].some(({ kind }) => kind !== "keep"))
    console.log(
      `\n${isTrial ? "Without --dry-run all of this is done." : "Now run the type check, and `check` of this command, which names what your own code asks for and mochi no longer has."}`,
    );
}

function rename(places) {
  const wanted =
    places.length > 0
      ? places
      : ["src", "app", "components", "lib"].filter((each) => existsSync(each));
  let changed = 0;
  for (const path of wanted.flatMap((each) => [...filesIn(each)])) {
    if (!/\.(?:css|scss|[cm]?[jt]sx?|mdx?|html)$/.test(path)) continue;
    const before = read(path);
    const after = withNewNames(before);
    if (after === before) continue;
    changed += 1;
    if (!isTrial) writeFileSync(path, after);
    const now = after.split("\n");
    for (const [index, line] of before.split("\n").entries())
      if (line !== now[index])
        console.log(`${path}:${index + 1}: ${now[index].trim()}`);
  }
  console.log(
    `${changed} files ${isTrial ? "would change" : "changed"}. The classes text-sm, ease-out and the like have Tailwind's own values now; those of mochi are text-note, ease-arrive and so on.`,
  );
}

// It is put into this file on the site.
async function check(showsAll, addresses) {
  const checking = await import("./check").catch(() => undefined);
  if (checking === undefined)
    throw new Refusal(
      "This copy cannot check. Run: bunx mochi@https://mochi.fang2hou.com/setup.tgz check",
    );
  process.exitCode =
    addresses === undefined
      ? checking.check({ showsAll })
      : await checking.look(addresses);
}

const help = `Run it in the folder of a React app.

  <parts…>               add parts by name, or all; those that are there are brought up to date first
  update                 bring all parts up to date and keep what was changed here
  check                  say what breaks the design; --page <address>… measures running pages
  rename [files…]        change the old names of tokens in the project

  --dry-run              only show what would happen
  --commit <commit>      take mochi as it was at a commit
  --page                 let mochi style the whole page
  --no-agents            leave AGENTS.md and the like alone
  --path <folder>        where the parts go
  --css <sheet>          the sheet that imports Tailwind
  --entry <file>         the entry file of the app`;

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      css: { type: "string" },
      entry: { type: "string" },
      path: { type: "string" },
      from: { type: "string", default: repository },
      commit: { type: "string" },
      page: { type: "boolean", default: false },
      "no-agents": { type: "boolean", default: false },
      "dry-run": { type: "boolean", default: false },
      hints: { type: "boolean", default: false },
      help: { type: "boolean", default: false },
    },
  });
  isTrial = values["dry-run"];
  const [first, ...rest] = positionals;
  if (values.help) console.log(help);
  else if (first === "check")
    await check(values.hints, values.page ? rest : undefined);
  else if (first === "rename") rename(rest);
  else if (first === "update") update(values);
  else connect(positionals, values);
}

if (
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
)
  try {
    await main();
  } catch (error) {
    const isKnown =
      error instanceof Refusal ||
      String(error?.code).startsWith("ERR_PARSE_ARGS");
    if (!isKnown) throw error;
    console.error(error.message);
    process.exitCode = 1;
  }
