import { existsSync, readdirSync, readFileSync } from "node:fs";
import { join } from "node:path";
import {
  buildCatalogue,
  cataloguePage,
  partPage,
  screenRows,
  type CataloguePart,
} from "./catalogue";
import { basics } from "../registry/setup/mochi.mjs";
import { groupNames, groups, screenTopics } from "../preview/src/groups";
import { setupCommand } from "./brand";
import { formerFiles, formerTable } from "./former-names";
import { defaultManager } from "./package-managers";
import { partNotes } from "./parts";
import { isScreen, type RegistryItem } from "./registry-items";
import type { ScreenSource } from "./screens";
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
  readonly screens: ReadonlyMap<string, ScreenSource>;
}): {
  readonly pages: ReadonlyMap<string, string>;
  readonly problems: readonly string[];
} {
  const { parts, problems } = buildCatalogue({
    ...input,
    items: input.items.filter((item) => !isScreen(item)),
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
        cataloguePage(
          parts,
          {
            ...Object.fromEntries(
              groups.map((group) => [group, groupNames.en[group]]),
            ),
            helper: "Helpers",
          },
          screenRows(
            input.items.filter(isScreen),
            input.screens,
            screenTopics.map((topic) => [topic, groupNames.en[topic]]),
          ),
        ),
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

/** What was written once for a part or a screen that is gone. */
export const strayFiles = (
  root: string,
  written: ReadonlySet<string>,
): readonly string[] =>
  [`${references}/parts`, "registry/screens"]
    .flatMap((folder) =>
      (existsSync(join(root, folder))
        ? readdirSync(join(root, folder))
        : []
      ).map((name) => `${folder}/${name}`),
    )
    .filter((path) => !written.has(path));
