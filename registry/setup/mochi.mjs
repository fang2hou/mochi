#!/usr/bin/env node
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
import { dirname, join, relative, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";
import { bring, reportOf } from "./install";
import { Refusal } from "./library";
import { looseElements, withLayeredReset } from "./loose-rules";
import { pagesSheet } from "./pages-styles";
import {
  chooseSetup,
  componentFolder,
  frameworkNames,
  projectPath,
} from "./project";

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
  path = projectPath(path);
  if (existsSync(path) && read(path) === text) return;
  if (!isTrial) writeFileSync(path, text);
  if (!done.includes(path)) done.push(path);
}

function partsAlreadyHere() {
  const found = [...filesIn(".")]
    .filter((path) => /(?:^|[\\/])tokens\.css$/.test(path))
    .filter((path) => read(path).includes("--squircle-extent"))
    .map(dirname);
  if (found.length > 1)
    throw new Refusal(
      `Found several mochi folders (${found.map(slashed).join(", ")}). Choose one with --path.`,
    );
  return found[0];
}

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

function firstConfig(sheet, ui, isRsc) {
  return {
    $schema: "https://ui.shadcn.com/schema.json",
    style: "new-york",
    rsc: isRsc,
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
  for (let folder = process.cwd(); ; folder = dirname(folder)) {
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

function install(packages, copyOnly = false) {
  if (packages.length === 0) return;
  const [command, ...rest] = adding[manager()];
  const isWindows = process.platform === "win32";
  // A shell of Windows takes the ^ of a version for its own.
  const names = isWindows ? packages.map((each) => `"${each}"`) : packages;
  const said = [command, ...rest, ...packages].join(" ");
  if (copyOnly) {
    console.log(`\nPackages not installed in copy-only mode. Run: ${said}`);
    return;
  }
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

/** What the project says about bare elements goes before the parts as long as it stands in no layer. */
function settleReset(sheets, selected, done) {
  const said = [];
  for (const path of sheets) {
    const css = read(path);
    const layered = withLayeredReset(css);
    if (layered !== css) {
      if (path === selected) {
        write(path, layered, done);
        said.push(
          `${path}: ${isTrial ? "would move" : "moved"} the universal reset into @layer base so it does not override component styles.`,
        );
      } else {
        said.push(
          `${path}: move the universal reset into @layer base if it overrides component styles. This stylesheet was not changed.`,
        );
      }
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

function fetchParts(asked, folder, otherFolder, options, nextPages = false) {
  console.log("Fetching mochi from GitHub…");
  const outcome = bring({
    ...{ asked, folder, otherFolder, isTrial, nextPages },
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
  if (outcome.pagesStylesChanged)
    console.log(
      `  ${isTrial ? "Would generate" : "Generated"} ${slashed(join(outcome.folder, pagesSheet))}.`,
    );
  if ([...outcome.steps.values()].some(({ conflicts }) => conflicts > 0))
    process.exitCode = 1;
  return outcome;
}

function needsReact(react) {
  if (react === undefined)
    throw new Refusal(
      "No React project here: package.json does not name react. Run this in the folder of the app.",
    );
  const major = Number(/^\D*(\d+)/.exec(react)?.[1] ?? Number.NaN);
  if (major < 19)
    throw new Refusal(`mochi needs React 19, and this project has ${react}.`);
}

async function connect(parts, options) {
  const project = manifest();
  const packagesInApp = packagesOf(project);
  needsReact(packagesInApp.react);
  const done = [];
  const path =
    options.path === undefined ? undefined : componentFolder(options.path);
  const existing = existsSync("components.json")
    ? JSON.parse(read(projectPath("components.json")))
    : undefined;
  const setup = await chooseSetup(options, {
    packages: packagesInApp,
    commands: Object.values(project.scripts ?? {}),
    configuredCss: existing?.tailwind?.css,
    cssPaths: function* () {
      for (const path of filesIn(".")) if (path.endsWith(".css")) yield path;
    },
  });
  const copyOnly = setup.mode === "copy";
  const { entry, sheet, tailwind, linked } = copyOnly
    ? { entry: undefined, sheet: undefined, tailwind: false, linked: [] }
    : setup;
  const place = sheet ?? entry;
  const own = existing?.aliases?.ui
    ? folderOf(existing.aliases.ui)
    : existsSync("src")
      ? "src/ui"
      : "components/ui";
  const beside = join(dirname(own), "mochi");
  const known = path ?? partsAlreadyHere();
  const destination = componentFolder(
    known ?? (existing === undefined ? own : beside),
  );
  const alternate =
    known === undefined && existing === undefined
      ? componentFolder(beside)
      : undefined;
  for (const file of [sheet, entry])
    if (
      file !== undefined &&
      [destination, alternate].some(
        (folder) => folder !== undefined && file.startsWith(`${folder}${sep}`),
      )
    )
      throw new Refusal(
        `${file} must be outside the managed component folder.`,
      );
  const before = place === undefined ? "" : read(place);
  const imports = (text, name) => text.includes(`/${name}.css`);
  const tookPage = options.page || imports(before, "base");
  const base = tailwind ? ["tailwind"] : tookPage ? [] : ["parts-base"];

  if (!copyOnly && !options["no-agents"]) {
    projectPath("AGENTS.md");
    for (const group of insteadOfAgents) {
      const file = group.find(isFile);
      if (file !== undefined && !isSameFile(file, "AGENTS.md"))
        projectPath(file);
    }
  }
  const { folder, packages, docs, steps, pagesStyles } = fetchParts(
    ["theme", ...base, ...parts],
    destination,
    alternate,
    options,
    setup.mode === "wire" && setup.framework === "next-pages",
  );
  const hasPage = tookPage || (!tailwind && !steps.has("parts-base.css"));
  if (setup.mode === "wire" && existing === undefined)
    write(
      "components.json",
      `${JSON.stringify(firstConfig(tailwind ? sheet : undefined, slashed(folder), setup.framework === "next-app"), null, 2)}\n`,
      done,
    );

  const extra = parts.filter((part) => /^(?:fonts|theme-)/.test(part));
  const names = tailwind
    ? ["tailwind", ...(tookPage ? ["base"] : []), ...extra]
    : hasPage
      ? ["tokens", ...extra, "base"]
      : ["parts-base", ...extra];
  if (pagesStyles) names.push(pagesSheet.slice(0, -4));
  const pathOf = (name) => {
    const path = slashed(
      relative(dirname(place ?? "."), join(folder, `${name}.css`)),
    );
    return path.startsWith(".") ? path : `./${path}`;
  };
  const source =
    hasPage && !tailwind
      ? before.replace(pathOf("parts-base"), pathOf("tokens"))
      : before;
  if (sheet !== undefined)
    write(
      sheet,
      names.reduce((css, name) => withImport(css, pathOf(name)), source),
      done,
    );
  else if (entry !== undefined)
    write(entry, withScriptImports(source, names.map(pathOf)), done);
  const others = [
    ...new Set([...(sheet === undefined ? [] : [sheet]), ...linked]),
  ].filter((file) => dirname(file) !== folder);
  const settled = settleReset(others, sheet, done);
  if (!copyOnly && !options["no-agents"])
    writeNotes(slashed(relative(".", folder)), hasPage, tailwind, done);
  install(packages, copyOnly);

  if (done.length > 0)
    console.log(`\n${isTrial ? "Would write" : "Written"}: ${done.join(", ")}`);
  const notes = [
    setup.mode === "copy"
      ? `Copy only: no app entry, stylesheet, config, or agent notes wired. Load these styles from your app: ${names.map((name) => slashed(join(folder, `${name}.css`))).join(", ")}.`
      : `${frameworkNames[setup.framework]}: ${isTrial ? "would connect" : "connected"} ${names.map((name) => `${name}.css`).join(", ")} in ${slashed(place)}.`,
    ...(sheet !== undefined && !linked.includes(sheet)
      ? [
          `Make sure the app loads ${slashed(sheet)}; setup did not add an import for that app stylesheet.`,
        ]
      : []),
    ...(pagesStyles
      ? [
          `${pagesSheet} loads component styles centrally for the Pages Router. If both Next.js routers use these copies, wire each router's root separately.`,
        ]
      : []),
    ...(copyOnly && !pagesStyles && "next" in packagesInApp
      ? [
          "If you use the Next.js Pages Router, run setup with --framework next-pages to centralize component CSS before rendering.",
        ]
      : []),
    `Import the parts you use from ${slashed(folder)}; setup does not edit your pages.`,
    ...settled,
    ...(tailwind ? remarksOnTailwind(sheet, folder) : []),
    ...(copyOnly ? [] : remarkOnPage(hasPage, others)),
    ...docs.filter((each) => !each.startsWith("Now run it")),
  ];
  console.log(["", ...notes.map((each) => `- ${each}`)].join("\n"));
}

function update(options) {
  const known = options.path ?? partsAlreadyHere();
  const folder = known === undefined ? undefined : componentFolder(known);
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
  --non-interactive      never prompt; fail rather than guess an ambiguous target
  --framework <name>     vite, next-app, next-pages, bun, or custom
  --force                skip detection; give --entry, --html, or --css explicitly
  --copy-only            copy files and record their revision; do not wire or install packages
  --commit <commit>      take mochi as it was at a commit
  --page                 let mochi style the whole page
  --no-agents            leave AGENTS.md and the like alone
  --path <folder>        where the parts go
  --css <sheet>          an existing global stylesheet; Tailwind v4 is detected from its imports
  --entry <file>         an existing JS/TS application entry (root layout or _app for Next.js)
  --html <file>          an existing HTML entry for Vite, Bun, or custom React (instead of --entry)`;

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      css: { type: "string" },
      entry: { type: "string" },
      html: { type: "string" },
      framework: { type: "string" },
      force: { type: "boolean", default: false },
      "copy-only": { type: "boolean", default: false },
      "non-interactive": { type: "boolean", default: false },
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
  else if (first === undefined) console.log(help);
  else await connect(positionals, values);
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
