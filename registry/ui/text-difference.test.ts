import { expect, test } from "bun:test";
import { differenceOf } from "./text-difference";

const drawn = (before: string, after: string, locale?: string) =>
  differenceOf(before, after, locale)
    .map(({ kind, text }) =>
      kind === "same" ? text : `${kind === "gone" ? "-" : "+"}[${text}]`,
    )
    .join("");

test("only the words that change are marked", () => {
  expect(drawn("Online on April 23.", "Online on May 21.")).toBe(
    "Online on -[April 23]+[May 21].",
  );
});

test("a sentence without spaces is cut into words", () => {
  expect(drawn("4月23日に公開します。", "5月21日に公開します。", "ja")).toBe(
    "-[4月23日]+[5月21日]に公開します。",
  );
  expect(
    drawn("2月22日までにください。", "3月22日までにください。", "ja"),
  ).toBe("-[2月22日]+[3月22日]までにください。");
});

test("a sentence with little in common is exchanged as a whole", () => {
  expect(
    drawn("One day of photos at the inn.", "They send 20 photos at least."),
  ).toBe("-[One day of photos at the inn.]+[They send 20 photos at least.]");
});

test("a passage comes or goes as a whole", () => {
  expect(drawn("", "New.")).toBe("+[New.]");
  expect(drawn("Old one.", "")).toBe("-[Old one.]");
  expect(drawn("Same.", "Same.")).toBe("Same.");
});
