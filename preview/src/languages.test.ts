import { expect, test } from "bun:test";
import {
  completeLanguages,
  languageOfBrowser,
  languages,
  languagesInMenu,
  rowFrom,
  rowPlaces,
  rowWith,
  type SiteLanguage,
} from "./languages";

const all = languagesInMenu("?languages=all");

test("the menu lists every language once, relatives side by side", () => {
  const menu = ["zh", "zh-Hant", "ja", "ko", "en", "fr"];
  expect(languagesInMenu("?lang=ja")).toEqual(menu as SiteLanguage[]);
  expect([...all].sort()).toEqual([...completeLanguages].sort());
});

test("a browser gets its script, or the language in the script there is", () => {
  expect(languageOfBrowser(["zh-TW"], all)).toBe("zh-Hant");
  expect(languageOfBrowser(["zh-TW"], languages)).toBe("zh");
  expect(languageOfBrowser(["zh-CN"], all)).toBe("zh");
});

test("the first preferred language that is offered counts", () => {
  expect(languageOfBrowser(["fr-CA", "en-GB"], languages)).toBe("en");
  expect(languageOfBrowser(["fr-CA", "en-GB"], all)).toBe("fr");
  expect(languageOfBrowser(["not a tag", "de"], languages)).toBeUndefined();
});

const rowAfter = (...chosen: readonly SiteLanguage[]) =>
  chosen.reduce<readonly SiteLanguage[]>(rowWith, languages).join(" ");

test("Korean or French stands first until another language than English is chosen", () => {
  expect(rowAfter("ko")).toBe("ko zh en");
  expect(rowAfter("ko", "en")).toBe("ko zh en");
  expect(rowAfter("ko", "zh")).toBe("ja zh en");
  expect(rowAfter("ko", "ja")).toBe("ja zh en");
  expect(rowAfter("ko", "fr", "en")).toBe("fr zh en");
});

test("Traditional Chinese stays until Simplified Chinese is chosen", () => {
  expect(rowAfter("zh-Hant", "ja")).toBe("ja zh-Hant en");
  expect(rowAfter("ko", "zh-Hant")).toBe("ja zh-Hant en");
  expect(rowAfter("zh-Hant", "ko", "en")).toBe("ko zh-Hant en");
  expect(rowAfter("zh-Hant", "zh")).toBe("ja zh en");
});

test("a row that was kept comes back only when it is whole", () => {
  expect(rowFrom("fr zh-Hant en")).toEqual(["fr", "zh-Hant", "en"]);
  expect(rowFrom("en zh ja")).toEqual(languages);
  expect(rowFrom(null)).toEqual(languages);
});

test("every language has one place in the row", () => {
  expect(rowPlaces.flat().sort()).toEqual([...all].sort());
});
