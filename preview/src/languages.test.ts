import { expect, test } from "bun:test";
import {
  languageOfBrowser,
  languages,
  languagesInMenu,
  rowPlaces,
  rowWith,
} from "./languages";

const all = [...languages, ...languagesInMenu("?languages=all")];

test("the menu holds only languages with texts unless the address asks for all", () => {
  expect(languagesInMenu("?lang=ja")).toEqual(["ko", "zh-Hant", "fr"]);
  expect(languagesInMenu("?languages=all")).toEqual(["ko", "zh-Hant", "fr"]);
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

test("a chosen language takes its own place in the row and no other", () => {
  const korean = rowWith(languages, "ko");
  expect(korean).toEqual(["ko", "zh", "en"]);
  const both = rowWith(korean, "zh-Hant");
  expect(both).toEqual(["ko", "zh-Hant", "en"]);
  expect(rowWith(both, "en")).toEqual(both);
  expect(rowWith(both, "fr")).toEqual(["fr", "zh-Hant", "en"]);
  expect(rowWith(both, "zh")).toEqual(["ko", "zh", "en"]);
});

test("every language has one place in the row", () => {
  expect(rowPlaces.flat().sort()).toEqual([...all].sort());
});
