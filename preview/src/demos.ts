import type { ComponentType } from "react";
import {
  demos as entries,
  items,
  type DemoEntry,
  type ItemEntry,
} from "virtual:preview-index";
import type { LazyModule } from "../../registry/ui/lazy-module";
import { type PartGroup, type ScreenTopic, sideGroupOf } from "./groups";
import { findPages } from "./find-pages";
import { type SiteLanguage, type Texts, textsIn } from "./language";
import { pageCode } from "./page-code";
import type { Purposes } from "./purposes";
import { sharedPages } from "./shared-pages";

export { componentCount } from "virtual:preview-index";
export { groupNames, zoneNames, zones } from "./groups";

interface PartMeta {
  readonly title: Texts<string>;
  readonly group: PartGroup;
}

interface ScreenMeta {
  readonly title: Texts<string>;
  readonly group: "screens";
  readonly topic: ScreenTopic;
}

export type DemoMeta = PartMeta | ScreenMeta;

export interface Demo extends Omit<DemoEntry, "title"> {
  readonly title: Texts<string>;
  readonly code: LazyModule<ComponentType>;
  // What its tile on the opening page shows; without one the tile shows the page of the examples.
  readonly scene: LazyModule<ComponentType> | undefined;
  readonly item: ItemEntry | undefined;
}

const loaders = import.meta.glob<{ readonly default: ComponentType }>(
  "../demos/*.tsx",
);

const scenes = import.meta.glob<{ readonly default: ComponentType }>(
  "../scenes/*.tsx",
);

const missing = () =>
  Promise.reject(new Error("The demo file has no default export"));

export const demos: readonly Demo[] = entries.map((entry) => {
  const scene = scenes[`../scenes/${entry.name}.tsx`];
  return {
    ...entry,
    title: { ...entry.title, key: `titles.${entry.name}` },
    code: pageCode(
      loaders[`../demos/${entry.name}.tsx`] ?? missing,
      entry.name,
    ),
    scene:
      scene === undefined ? undefined : pageCode(scene, `scenes/${entry.name}`),
    item: items.find((item) => item.name === entry.name),
  };
});

export const isScreen = (demo: Demo) => demo.group === "screens";

const byGroup = Map.groupBy(demos, sideGroupOf);

export const demosIn = (group: string): readonly Demo[] =>
  byGroup.get(group) ?? [];

// Parts without a page of their own, by the page they stand on.
const guestsOf: Readonly<Record<string, readonly string[] | undefined>> =
  Object.groupBy(
    Object.keys(sharedPages),
    (part) => sharedPages[part]?.split("/")[0] ?? "",
  );

// By a name, by another word for the thing or by what it is for, in the language of the page and in English.
export function findDemos(
  word: string,
  language: SiteLanguage,
  purposes: readonly (Purposes | undefined)[],
): readonly Demo[] {
  const found = findPages(
    demos.map(({ name, title }) => {
      const known = purposes.flatMap((each) => each?.[name] ?? []);
      return {
        name,
        names: [
          name,
          title.ja,
          title.zh,
          title.en,
          textsIn(title, language),
          ...(guestsOf[name] ?? []),
        ],
        words: known.flatMap(({ words }) => words),
        uses: known.map(({ use }) => use),
      };
    }),
    word,
  );
  return found.flatMap(
    (name) => demos.find((demo) => demo.name === name) ?? [],
  );
}
