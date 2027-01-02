import { type LazyModule, lazyModule } from "../../registry/ui/lazy-module";
import type { SiteLanguage } from "./languages";
import type { PartProps } from "./part-entry";

export type PartList = Readonly<Record<string, PartProps>>;

const listFrom = (load: () => Promise<{ readonly parts: PartList }>) =>
  lazyModule(() => load().then(({ parts }) => parts));

// The props of all parts, in one language each.
export const partLists: Readonly<Record<SiteLanguage, LazyModule<PartList>>> = {
  ja: listFrom(() => import("virtual:preview-parts/ja")),
  zh: listFrom(() => import("virtual:preview-parts/zh")),
  en: listFrom(() => import("virtual:preview-parts/en")),
  ko: listFrom(() => import("virtual:preview-parts/ko")),
  "zh-Hant": listFrom(() => import("virtual:preview-parts/zh-Hant")),
  fr: listFrom(() => import("virtual:preview-parts/fr")),
};
