import type { ComponentType } from "react";
import {
  demos as entries,
  items,
  type DemoEntry,
  type ItemEntry,
} from "virtual:preview-index";
import type { LazyModule } from "../../registry/ui/lazy-module";
import { chatCode } from "./chat-code";
import {
  type PartGroup,
  type ScreenTopic,
  screenTopics,
  sideGroupOf,
} from "./groups";
import { findPages } from "./find-pages";
import { type SiteLanguage, type Texts, textsIn } from "./language";
import { pageCode } from "./page-code";
import type { Purposes } from "./purposes";
import { sharedPages } from "./shared-pages";
import { frameTexts } from "./texts";

export { componentCount } from "virtual:preview-index";
export { groupNames, screenTopics, zoneNames, zones } from "./groups";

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

const filed = entries.map((entry): Demo => {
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

const [firstTopic] = screenTopics;
const sceneOfChat = scenes["../scenes/chat.tsx"];

// The one screen without a file of its own here: its page is a whole app.
const chat: Demo = {
  name: "chat",
  title: {
    ja: frameTexts.ja.chat,
    zh: frameTexts.zh.chat,
    en: frameTexts.en.chat,
    key: "frameTexts.chat",
  },
  group: "screens",
  topic: firstTopic,
  inFrames: false,
  parts: [],
  code: chatCode,
  scene: sceneOfChat && pageCode(sceneOfChat, "scenes/chat"),
  item: undefined,
};

const before = filed.findIndex(({ topic }) => topic === firstTopic);

export const demos: readonly Demo[] = filed.toSpliced(before, 0, chat);

export const isScreen = (demo: Demo) => demo.group === "screens";

const pageOfPart = (part: string) => sharedPages[part]?.split("/")[0] ?? part;

// The parts with a page of their own that a screen is made of, in the order of the sidebar.
export function partsOf(screen: Demo): readonly Demo[] {
  const names = new Set(screen.parts.map(pageOfPart));
  return demos.filter((demo) => !isScreen(demo) && names.has(demo.name));
}

export const screensWith = (part: Demo): readonly Demo[] =>
  demos.filter((demo) => isScreen(demo) && partsOf(demo).includes(part));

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
