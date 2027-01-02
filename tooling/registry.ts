import { Glob } from "bun";
import { rmSync } from "node:fs";
import { join } from "node:path";
import englishPurposes from "../preview/purposes/en";
import type { Purposes } from "../preview/src/purposes";
import { withTextsWritten } from "../preview/source-text";
import { screenPath } from "./brand";
import { contractProblems, sceneProblems } from "./registry-contracts";
import { formerFiles, formerUses } from "./former-names";
import {
  buildItems,
  demoMetaOf,
  registryJson,
  type DemoMeta,
} from "./registry-items";
import { unexplainedProps } from "./prop-notes";
import { screenOf, type ScreenSource } from "./screens";
import { skillPages, strayFiles } from "./skill";
import { partsBaseSheet, tailwindSheet } from "./tailwind";

const root = join(import.meta.dir, "..");
const purposes: Purposes = englishPurposes;
const mode = process.argv[2];

async function sources(folder: string, pattern: string) {
  const found = new Map<string, string>();
  for await (const name of new Glob(pattern).scan(join(root, folder)))
    found.set(name, await Bun.file(join(root, folder, name)).text());
  return found;
}

const files = await sources("registry/ui", "*");
const written = [
  ["parts-base.css", partsBaseSheet(files.get("base.css") ?? "")],
  ["tailwind.css", tailwindSheet(files.get("tokens.css") ?? "")],
] as const;
for (const [name, text] of written) files.set(name, text);
const problems = [...contractProblems(files)];

const demos = new Map<string, DemoMeta>();
const demoSources = new Map<string, string>();
const screens = new Map<string, Promise<ScreenSource>>();
for (const [file, source] of await sources("preview/demos", "*.tsx")) {
  const name = file.replace(/\.tsx$/, "");
  const inEnglish = await withTextsWritten(file, source, "en");
  demoSources.set(name, inEnglish);
  const meta = demoMetaOf(source);
  if (meta === undefined)
    problems.push(
      `preview/demos/${file}: meta needs a title in ja, zh and en, and a group`,
    );
  else {
    demos.set(name, meta);
    if (meta.group === "screens")
      screens.set(
        name,
        screenOf(join(root, "preview/demos", file), source, {
          use: purposes[name]?.use ?? meta.title.en,
          inEnglish,
        }),
      );
  }
}

problems.push(
  ...unexplainedProps(files),
  ...formerUses(files, formerFiles(files)),
  ...formerUses(demoSources, formerFiles(files)),
  ...sceneProblems(await sources("preview/scenes", "*"), new Set(demos.keys())),
);

const manifest = (await Bun.file(join(root, "package.json")).json()) as {
  readonly dependencies: Readonly<Record<string, string>>;
  readonly devDependencies: Readonly<Record<string, string>>;
};
const wholeScreens = new Map(
  await Promise.all(
    [...screens]
      .sort(([a], [b]) => a.localeCompare(b))
      .map(async ([name, screen]) => [name, await screen] as const),
  ),
);
const items = buildItems({
  files,
  demos,
  screens: wholeScreens,
  versions: { ...manifest.devDependencies, ...manifest.dependencies },
});
const skill = skillPages({
  items,
  files,
  demos: demoSources,
  screens: wholeScreens,
});
problems.push(...skill.problems);

async function formatted(path: string, text: string) {
  const formatter = Bun.spawn(["bun", "fmt", "--stdin-filepath", path], {
    cwd: root,
    stdin: "pipe",
    stdout: "pipe",
  });
  await formatter.stdin.write(text);
  await formatter.stdin.end();
  return new Response(formatter.stdout).text();
}

const outputs = await Promise.all(
  [
    ["registry.json", registryJson(items)] as const,
    ...written.map(([name, text]) => [`registry/ui/${name}`, text] as const),
    ...[...wholeScreens].map(
      ([name, { code }]) => [screenPath(name), code] as const,
    ),
    ...skill.pages,
  ].map(async ([path, text]) => [path, await formatted(path, text)] as const),
);
const strays = strayFiles(root, new Set(outputs.map(([path]) => path)));

if (mode === "--check") {
  const stale = [...strays];
  for (const [path, text] of outputs)
    if (
      (await Bun.file(join(root, path))
        .text()
        .catch(() => "")) !== text
    )
      stale.push(path);
  if (stale.length > 0)
    problems.push(`${stale.join(", ")}: stale, run \`mise run registry\``);
}

for (const problem of problems) console.error(problem);
if (problems.length > 0) process.exit(1);

if (mode === undefined) {
  for (const path of strays) rmSync(join(root, path));
  await Promise.all(
    outputs.map(([path, text]) => Bun.write(join(root, path), text)),
  );
}
console.log(
  mode === undefined
    ? `registry.json, ${wholeScreens.size} screens and ${skill.pages.size} pages of the skill: written from ${files.size} files`
    : `registry/ui: ${files.size} files keep the contracts`,
);
