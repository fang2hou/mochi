// Gives the tokens whose names are also Tailwind's or shadcn's their own ones, in the whole repository. It may be run
// again after newer work has been brought in: `bun tooling/rename-tokens.ts`.
import { $ } from "bun";
import { join } from "node:path";
import { withNewNames } from "../registry/setup/mochi.mjs";

const root = join(import.meta.dir, "..");

// They speak of the old names on purpose.
const speakOfBoth = [
  "registry/setup/",
  "skill/references/tailwind.md",
  "tooling/setup.test.ts",
  "tooling/rename-tokens.ts",
  "tooling/tailwind",
];

type Change = readonly [from: string | RegExp, to: string];

// Where a token stands without its prefix.
const further: Readonly<Record<string, readonly Change[]>> = {
  "skill/scripts/theme-colours.ts": [
    [/(?<!=)"accent"/g, '"accent-ink"'],
    ["/^accent(?:-pressed)?$/", "/^accent-(?:ink|pressed)$/"],
  ],
  "tooling/text-steps.test.ts": [['.get("md")', '.get("body")']],
  "tooling/theme-colours.test.ts": [[/"accent"/g, '"accent-ink"']],
  "preview/src/themes-section.tsx": [['used("accent")', 'used("accent-ink")']],
  "preview/src/tokens-page.tsx": [
    ["(-strong|-pressed)?$)/", "(-ink|-strong|-pressed)?$)/"],
  ],
  "rules/text.md": [
    ["page title `4xl`/32", "page title `page`/32"],
    ["example title `3xl`/28", "example title `title`/28"],
    ["heading in a section `lg`/24", "heading in a section `heading`/24"],
    ["body `md`/22, note `sm`/20", "body `body`/22, note `note`/20"],
    ["small note and label `xs`/18", "small note and label `label`/18"],
    ["code `xs`/20", "code `label`/20"],
    ["prop beside a name `2xs`", "prop beside a name `tiny`"],
  ],
};

const files = (
  await $`git ls-files --cached --others --exclude-standard`.cwd(root).text()
)
  .split("\n")
  .filter((path) => /\.(?:css|tsx?|md|html)$/.test(path))
  .filter((path) => !speakOfBoth.some((each) => path.startsWith(each)));

let changed = 0;
for (const path of files) {
  const file = Bun.file(join(root, path));
  if (!(await file.exists())) continue;
  const before = await file.text();
  const after = (further[path] ?? []).reduce(
    (text, [from, to]) => text.replace(from, to),
    withNewNames(before),
  );
  if (after === before) continue;
  await Bun.write(file, after);
  changed += 1;
}
console.log(`${changed} files changed`);
