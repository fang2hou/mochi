import type { ComponentType } from "react";
import {
  demos as entries,
  items,
  type DemoEntry,
  type ItemEntry,
} from "virtual:preview-index";
import type { LazyModule } from "../../registry/ui/lazy-module";
import type { DemoGroup, ScreenTopic } from "./groups";
import { type SiteLanguage, type Texts, textsIn } from "./language";
import { pageCode } from "./page-code";

export { componentCount } from "virtual:preview-index";
export { groupNames, groups, type DemoGroup } from "./groups";

interface PartMeta {
  readonly title: Texts<string>;
  readonly group: Exclude<DemoGroup, "screens">;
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

const plain = (text: string) => text.toLowerCase().replaceAll(/[\s-]/g, "");

// By the name in any of the languages or in the code; names that begin with the word come first.
export function findDemos(
  word: string,
  language: SiteLanguage,
): readonly Demo[] {
  const needle = plain(word);
  if (needle === "") return demos;
  const names = ({ name, title }: Demo) =>
    [name, title.ja, title.zh, title.en, textsIn(title, language)].map(plain);
  const rank = (demo: Demo) =>
    names(demo).some((name) => name.startsWith(needle)) ? 0 : 1;
  return demos
    .filter((demo) => names(demo).some((name) => name.includes(needle)))
    .sort((a, b) => rank(a) - rank(b));
}
