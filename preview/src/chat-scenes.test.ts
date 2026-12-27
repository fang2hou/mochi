import { expect, test } from "bun:test";
import { type Script, withFigures } from "./chat-script";
import { expenseTexts } from "./expense-texts";
import { meetingTexts } from "./meeting-texts";
import { shoppingTexts } from "./shopping-texts";
import { proposalTexts } from "./proposal-texts";
import { supplierTexts } from "./supplier-texts";
import { tripTexts } from "./trip-texts";

const languages = ["ja", "zh", "en"] as const;

function questionsAfter(script: Script): readonly string[] {
  const { next = [], approval, inquiry } = script;
  return [
    ...next,
    ...(inquiry === undefined ? [] : questionsAfter(inquiry.then)),
    ...(approval === undefined
      ? []
      : [approval.then, approval.instead].flatMap(questionsAfter)),
  ];
}

test("a scene has an answer to every question it offers", () => {
  for (const texts of [
    expenseTexts,
    supplierTexts,
    tripTexts,
    meetingTexts,
    shoppingTexts,
    proposalTexts,
  ])
    for (const language of languages) {
      const { ask, scripts } = texts[language];
      const offered = [ask, ...Object.values(scripts).flatMap(questionsAfter)];
      expect(offered.filter((each) => scripts[each] === undefined)).toEqual([]);
    }
});

test("the lines of a receipt add up to its amount", () => {
  for (const language of languages)
    for (const { lines, amount } of expenseTexts[language].receipts)
      expect(lines.reduce((sum, [, price]) => sum + price, 0)).toBeCloseTo(
        amount,
      );
});

test("the lower budget has room for the care or the language, the higher one for both", () => {
  for (const language of languages) {
    const { prices, budgets } = proposalTexts[language];
    const base = prices.build + prices.booking + prices.photos;
    expect(base + prices.care).toBeLessThanOrEqual(budgets.said);
    expect(base + prices.language).toBeGreaterThan(budgets.said);
    expect(base + prices.care + prices.language).toBeLessThanOrEqual(
      budgets.noted,
    );
  }
});

test("what a work came to stands in the script after it", () => {
  const script = { text: "**{sum}** and {other}", next: ["{sum}"] };
  expect(withFigures(script, { sum: "$12" })).toEqual({
    text: "**$12** and {other}",
    next: ["$12"],
  });
});
