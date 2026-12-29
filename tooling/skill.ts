import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  buildCatalogue,
  cataloguePage,
  partPage,
  type CataloguePart,
} from "./catalogue";
import { basics } from "../registry/setup/mochi.mjs";
import { groupNames, groups } from "../preview/src/groups";
import { setupCommand } from "./brand";
import { formerFiles, formerTable } from "./former-names";
import { defaultManager } from "./package-managers";
import { partNotes } from "./parts";
import type { RegistryItem } from "./registry-items";
import { themePage } from "./theme-page";

const references = "skill/references";
const entry = "skill/SKILL.md";
const changePage = `${references}/change.md`;

// A page written by hand but for what stands between its two marks.
const withPart = (path: string, name: string, text: string) =>
  readFileSync(join(import.meta.dir, "..", path), "utf8").replace(
    new RegExp(`(<!-- BEGIN:${name}.*-->)[\\s\\S]*(<!-- END:${name} -->)`),
    (_, begin, end) => `${begin}\n\n${text}\n\n${end}`,
  );

export function skillPages(input: {
  readonly items: readonly RegistryItem[];
  readonly files: ReadonlyMap<string, string>;
  readonly demos: ReadonlyMap<string, string>;
}): {
  readonly pages: ReadonlyMap<string, string>;
  readonly problems: readonly string[];
} {
  const { parts, problems } = buildCatalogue({
    ...input,
    notes: partNotes,
    command: (...parts) => setupCommand(defaultManager, ...parts),
  });
  return {
    pages: new Map([
      [entry, withPart(entry, "basics", basics)],
      [
        changePage,
        withPart(changePage, "former", formerTable(formerFiles(input.files))),
      ],
      [
        `${references}/catalogue.md`,
        cataloguePage(parts, {
          ...Object.fromEntries(
            groups.map((group) => [group, groupNames.en[group]]),
          ),
          helper: "Helpers",
        }),
      ],
      [`${references}/themes.md`, themePage()],
      ...parts.map((part: CataloguePart): [string, string] => [
        `${references}/parts/${part.name}.md`,
        partPage(part),
      ]),
    ]),
    problems,
  };
}

export function strayPages(
  root: string,
  pages: ReadonlyMap<string, string>,
): readonly string[] {
  const folder = join(root, references, "parts");
  return (existsSync(folder) ? readdirSync(folder) : [])
    .map((name) => `${references}/parts/${name}`)
    .filter((path) => !pages.has(path));
}
