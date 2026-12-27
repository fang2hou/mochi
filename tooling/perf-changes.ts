import { basename, join } from "node:path";
import { $ } from "bun";
import { importsOf, resolveSibling } from "./registry-contracts";

const library = "registry/ui";
const isTest = (file: string) => /\.test\.tsx?$/.test(file);
const partOf = (file: string) => file.replace(/\.[^.]+$/, "");

export interface Changes {
  readonly changed: readonly string[];
  // They have not changed themselves but take along something that has.
  readonly touched: readonly string[];
}

export function changesIn(
  files: ReadonlyMap<string, string>,
  changedFiles: readonly string[],
): Changes {
  const names = new Set(files.keys());
  const importers = new Map<string, string[]>();
  for (const [file, source] of files)
    for (const specifier of importsOf(source)) {
      const target = specifier.startsWith("./")
        ? resolveSibling(specifier, names)
        : undefined;
      if (target !== undefined)
        importers.set(target, [...(importers.get(target) ?? []), file]);
    }
  const reached = new Set(changedFiles);
  for (const file of reached)
    for (const importer of importers.get(file) ?? []) reached.add(importer);
  const changed = new Set(changedFiles.map(partOf));
  return {
    changed: [...changed],
    touched: [...new Set([...reached].map(partOf))].filter(
      (name) => !changed.has(name),
    ),
  };
}

export async function changesAgainstMain(): Promise<Changes> {
  const base = (await $`git merge-base origin/main HEAD`.text()).trim();
  const [known, added] = await Promise.all([
    $`git diff --name-only ${base} -- ${library}`.text(),
    $`git ls-files --others --exclude-standard -- ${library}`.text(),
  ]);
  const changedFiles = `${known}${added}`
    .split("\n")
    .filter((file) => file !== "" && !isTest(file))
    .map((file) => basename(file));
  const files = new Map<string, string>();
  for (const file of new Bun.Glob("*.{ts,tsx,css}").scanSync(library))
    if (!isTest(file))
      files.set(file, await Bun.file(join(library, file)).text());
  return changesIn(files, changedFiles);
}
