import { expect, test } from "bun:test";
import { languageOfBrowser, languages, languagesInMenu } from "./languages";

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
