import { expect, test } from "bun:test";
import { completeLanguages } from "../preview/src/languages";
import { visitsOf } from "./site-visits";

test("a part is opened in four languages, and every language gets its share", () => {
  const parts = Array.from({ length: 9 }, (_, index) => `part-${index}`);
  const visits = visitsOf(parts, ["chat"], () => true, completeLanguages);
  const routesIn = (language: string) =>
    visits.filter((each) => each.language === language);
  for (const part of parts)
    expect(visits.filter(({ route }) => route === part)).toHaveLength(4);
  for (const language of completeLanguages) {
    expect(routesIn(language).some(({ route }) => route === "chat")).toBe(true);
    expect(
      routesIn(language).filter(({ route }) => parts.includes(route)).length,
    ).toBeGreaterThanOrEqual(3);
  }
  expect(new Set(visits.map((each) => JSON.stringify(each))).size).toBe(
    visits.length,
  );
});
