#!/usr/bin/env node
// Adds parts of mochi to a project with Tailwind v4, connects them with its sheet and leaves a note for its agents.
// It may be run again at any time, straight from the site:
//   bunx mochi@https://mochi.fang2hou.com/setup.tgz [parts…] [--css <sheet>] [--path <folder>] [--page] [--no-agents]
//   bunx mochi@https://mochi.fang2hou.com/setup.tgz rename [files or folders…] [--dry-run]
//   bunx mochi@https://mochi.fang2hou.com/setup.tgz check [--hints]
//   bunx mochi@https://mochi.fang2hou.com/setup.tgz check --page <address>…
// A copy of it in the root of a project goes away once it is done, unless it is told to stay with --keep.
import { spawnSync } from "node:child_process";
import {
  existsSync,
  readdirSync,
  readFileSync,
  realpathSync,
  rmSync,
  statSync,
  writeFileSync,
} from "node:fs";
import { dirname, extname, join, relative, resolve, sep } from "node:path";
import { pathToFileURL } from "node:url";
import { parseArgs } from "node:util";

const repository = "fang2hou/mochi";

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

const begin = "<!-- BEGIN:mochi -->";
const end = "<!-- END:mochi -->";
const site = "https://mochi.fang2hou.com/";

/** What holds for everything built with the parts. The note, the skill and llms.txt take it from here alone. */
export const basics = `- Use a part before writing markup of your own. Read its page or its source before you use it; never guess a prop.
- Tokens only: \`bg-surface\`, \`text-text-2\`, \`border-border-strong\`, \`shadow-floating\`, \`duration-press\` with Tailwind, \`var(--color-surface)\` in a sheet. No hex, no \`gray-500\`; the tokens turn dark by themselves, so \`dark:\` is rarely needed.
- Text takes its size by its role, which grows under a finger: \`text-page\` for the title of a page, \`text-title\` for a section, \`text-heading\` for a heading in it, \`text-body\` for what is read, \`text-note\` for what is beside it, \`text-label\` for a small label. Never a size in px, and never \`text-sm\` and the like, which are Tailwind's own.
- An icon goes through \`Icon\`: 14 or 16 beside text, 20 in a title or beside two lines.
- One \`primary\` button in a view, not one in each card; the others are quieter. The same with \`emphasis="strong"\` of a \`Notice\`: only for the one message that must not be missed.
- A row is clearly laid out from the top left or truly centered, never almost. An icon, avatar, badge, switch or button beside text stands in the middle of all its lines: \`items-center\`, with the lines in one element of the class \`ui-ink-box\`. Only a tick, a bullet or the sign of a \`Notice\` stays on the first line. A text alone in a box or button is in its true middle.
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
 * @returns {string}
 */
export function agentNote(folder, hasPage) {
  return `${begin}

## Interface: mochi

The parts are in \`${folder}\`, plain CSS on Base UI, connected with Tailwind by \`${folder}/tailwind.css\`. Only some of them may be here; \`bunx mochi@${site}setup.tgz card switch\` adds the ones it names, with all they need. The list of parts: ${site}llms.txt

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

function write(path, text, done) {
  if (existsSync(path) && read(path) === text) return;
  writeFileSync(path, text);
  done.push(path);
}

class Refusal extends Error {}

const startsTailwind = (sheet) =>
  /@import\s+(?:url\()?["']tailwindcss(?:["']|\/)/.test(
    sheet.replace(/\/\*[\s\S]*?\*\//g, ""),
  );

function sheetOfTailwind(wanted, config) {
  const named = wanted ?? config?.tailwind?.css;
  if (named !== undefined && named !== "") {
    if (existsSync(named) && startsTailwind(read(named))) return named;
    throw new Refusal(`${named} does not import "tailwindcss".`);
  }
  const found = [...filesIn(".")].filter(
    (path) => extname(path) === ".css" && startsTailwind(read(path)),
  );
  if (found.length === 1) return found[0];
  throw new Refusal(
    found.length === 0
      ? 'No sheet imports "tailwindcss". Install Tailwind v4 first: https://tailwindcss.com/docs/installation'
      : `Several sheets import Tailwind (${found.join(", ")}). Name one with --css.`,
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

const packagesOf = ({ dependencies, devDependencies }) => ({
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
      css: slashed(relative(".", sheet)),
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

const runners = {
  bun: ["bunx", "--bun"],
  pnpm: ["pnpm", "dlx"],
  npm: ["npx", "--yes"],
};

const lockFiles = {
  bun: ["bun.lock", "bun.lockb"],
  pnpm: ["pnpm-lock.yaml"],
  npm: ["package-lock.json"],
};

// The package manager of the project, else the one that has started this script.
function manager() {
  const names = Object.keys(runners);
  const caller = process.env.npm_config_user_agent ?? "";
  return (
    names.find((name) => lockFiles[name].some((file) => existsSync(file))) ??
    names.find((name) => caller.startsWith(`${name}/`)) ??
    (process.versions.bun === undefined ? "npm" : "bun")
  );
}

// The CLI asks before it replaces a file somebody has changed. The answer is always no.
function add(items, folder, from) {
  const [command, ...rest] = runners[manager()];
  const { status } = spawnSync(
    command,
    [
      ...rest,
      "shadcn@latest",
      "add",
      ...items.map((item) => `${from}/${item}`),
      "--yes",
      ...(folder === undefined ? [] : ["--path", folder]),
    ],
    {
      input: "n\n".repeat(500),
      stdio: ["pipe", "inherit", "inherit"],
      shell: process.platform === "win32",
    },
  );
  if (status !== 0)
    throw new Refusal(
      "The shadcn CLI stopped, see above. Nothing was connected.",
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

function writeNotes(folder, hasPage, done) {
  const agents = existsSync("AGENTS.md") ? read("AGENTS.md") : "";
  write("AGENTS.md", withNote(agents, agentNote(folder, hasPage)), done);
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

function remarks(sheet, folder, hasPage) {
  const said = [];
  const css = read(sheet);
  const ours = namesIn(read(join(folder, "tokens.css")));
  const shared = [...namesIn(css)].filter((name) => ours.has(name));
  if (shared.length > 0)
    said.push(
      `${sheet} has ${shared.join(", ")} too. Its utilities keep the meaning of your sheet.`,
    );
  if (/@custom-variant\s+dark\b/.test(css))
    said.push(
      `${sheet} has a "dark" variant of its own, which stays. Take it out to have the one of mochi, which also follows color-scheme.`,
    );
  if (hasPage && setsPage(css))
    said.push(
      `${sheet} sets the font or the ground of the page outside a layer, which goes before mochi. Take that out to have the one of the theme.`,
    );
  const cn = snippetForCn();
  if (cn !== undefined) said.push(cn);
  const twice = [...filesIn(".")].filter(
    (path) =>
      /\.[jt]sx?$/.test(path) &&
      /import\s+["'][^"']*\/(?:tokens|base)\.css["']/.test(read(path)),
  );
  if (twice.length > 0)
    said.push(
      `${twice.join(", ")}: take out the import of tokens.css and base.css, which come with ${sheet} now.`,
    );
  said.push(
    hasPage
      ? "mochi has the page too: its font, 14 px, its ground and the height of the window. What scrolls is a ScrollArea."
      : "The page keeps its own font, size and scrolling. With --page mochi takes it over too.",
  );
  return said;
}

function connect(parts, options) {
  const done = [];
  const existing = existsSync("components.json")
    ? JSON.parse(read("components.json"))
    : undefined;
  const sheet = sheetOfTailwind(options.css, existing);
  const config = existing ?? firstConfig(sheet);
  const own = folderOf(config.aliases.ui);
  const folder =
    options.path ??
    partsAlreadyHere() ??
    (existing === undefined ? own : join(dirname(own), "mochi"));
  if (existing === undefined)
    write("components.json", `${JSON.stringify(config, null, 2)}\n`, done);

  add(
    ["tailwind", ...parts],
    resolve(folder) === resolve(own) ? undefined : slashed(folder),
    options.from,
  );

  const sheets = [
    "tailwind",
    ...(options.page ? ["base"] : []),
    ...parts.filter((part) => /^(?:fonts|theme-)/.test(part)),
  ];
  const text = sheets.reduce((css, name) => {
    const path = slashed(relative(dirname(sheet), join(folder, `${name}.css`)));
    return withImport(css, path.startsWith(".") ? path : `./${path}`);
  }, read(sheet));
  write(sheet, text, done);
  const hasPage = /@import[^;]*\/base\.css["']/.test(text);
  if (!options["no-agents"])
    writeNotes(slashed(relative(".", folder)), hasPage, done);

  console.log(
    done.length === 0
      ? "\nmochi is connected already; nothing was changed."
      : `\nmochi is connected. Written: ${done.join(", ")}`,
  );
  for (const each of remarks(sheet, folder, hasPage)) console.log(`- ${each}`);
}

function rename(places, isTrial) {
  const wanted =
    places.length > 0
      ? places
      : ["src", "app", "components", "lib"].filter((each) => existsSync(each));
  let changed = 0;
  for (const path of wanted.flatMap((each) => [...filesIn(each)])) {
    if (!/\.(?:css|scss|[cm]?[jt]sx?|mdx?|html)$/.test(path)) continue;
    if (resolve(path) === resolve(process.argv[1])) continue;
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

// Brought by the shadcn CLI, the script lies among the files of the project.
function leave() {
  const own = realpathSync(process.argv[1]);
  if (dirname(own) === realpathSync(".")) rmSync(own);
}

// It stands beside this file in the repository and is put into it on the site; the copy the shadcn CLI brings has none.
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

async function main() {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    options: {
      css: { type: "string" },
      path: { type: "string" },
      from: { type: "string", default: repository },
      page: { type: "boolean", default: false },
      "no-agents": { type: "boolean", default: false },
      "dry-run": { type: "boolean", default: false },
      keep: { type: "boolean", default: false },
      hints: { type: "boolean", default: false },
    },
  });
  if (positionals[0] === "check") {
    await check(values.hints, values.page ? positionals.slice(1) : undefined);
    return;
  }
  if (positionals[0] === "rename")
    rename(positionals.slice(1), values["dry-run"]);
  else connect(positionals, values);
  if (!values.keep && !values["dry-run"]) leave();
}

if (
  process.argv[1] !== undefined &&
  import.meta.url === pathToFileURL(realpathSync(process.argv[1])).href
)
  try {
    await main();
  } catch (error) {
    if (!(error instanceof Refusal)) throw error;
    console.error(error.message);
    process.exitCode = 1;
  }
