import type { SiteLanguage } from "./languages";

// The least widths at which every row of the sidebar is read in full, measured by `check:site`, with room for the few
// pixels the edge gives under the hand. In Japanese, English and French the English names would take too much of it: they come
// and go on all rows at once, by `side-group.css`.
export const leastSideWidths: Readonly<Record<SiteLanguage, number>> = {
  ja: 268,
  zh: 288,
  "zh-Hant": 288,
  en: 292,
  ko: 298,
  fr: 290,
};
