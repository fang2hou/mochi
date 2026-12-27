import { expect, test } from "bun:test";
import { questionsAfter, type Script, withFigures } from "./chat-script";
import { type FurtherPage, laidOver, type Texts } from "./define-texts";
import { expenseTexts } from "./expense-texts";
import { completeLanguages, isWrittenLanguage } from "./languages";
import { meetingTexts } from "./meeting-texts";
import { shoppingTexts } from "./shopping-texts";
import { proposalTexts } from "./proposal-texts";
import { supplierTexts } from "./supplier-texts";
import { tripTexts } from "./trip-texts";

const languages = ["ja", "zh", "en"] as const;

interface Scripts {
  readonly ask: string;
  readonly scripts: Readonly<Record<string, Script>>;
  // Of the proposal alone.
  readonly quotes?: unknown;
  readonly findings?: unknown;
}

// Each with the values its questions and its works hand on.
const scenes = {
  expenses: [{ expenseTexts }, "sum withoutTaxi"],
  supplier: [{ supplierTexts }, "terms"],
  trip: [{ tripTexts }, "out back hotel sum refund home"],
  meeting: [{ meetingTexts }, "start taken when"],
  shopping: [
    { shoppingTexts },
    "early cups goods shop name colour quantity place address sum store day",
  ],
  proposal: [{ proposalTexts }, "budget heard sum contact"],
} as const;

const inAllLanguages = await Promise.all(
  completeLanguages.flatMap((language) =>
    Object.entries(scenes).map(async ([scene, [named, figures]]) => {
      const texts = Object.values(named)[0] as Texts<Scripts>;
      const further = isWrittenLanguage(language)
        ? undefined
        : ((await import(`../texts/${language}/chat-${scene}.ts`)) as {
            readonly default: FurtherPage;
          });
      const { ask, scripts, quotes, findings } = (
        isWrittenLanguage(language)
          ? texts[language]
          : laidOver(texts.en, further?.default[Object.keys(named)[0] ?? ""])
      ) as Scripts;
      const questions = [
        ask,
        ...Object.values(scripts).flatMap(questionsAfter),
      ];
      const values = Object.fromEntries(
        figures.split(" ").map((each) => [each, "1"]),
      );
      return { language, scene, scripts, questions, values, quotes, findings };
    }),
  ),
);

test("a scene has an answer to every question it offers", () => {
  for (const { scripts, questions } of inAllLanguages)
    expect(questions.filter((each) => scripts[each] === undefined)).toEqual([]);
});

test("a question belongs to one scene", () => {
  for (const language of completeLanguages) {
    const questions = inAllLanguages
      .filter((each) => each.language === language)
      .flatMap((each) => [...new Set(each.questions)]);
    expect(new Set(questions).size).toBe(questions.length);
  }
});

test("no script of a scene names a value that nothing hands to it", () => {
  const lacking = inAllLanguages.flatMap(
    ({ language, scene, scripts, values }) =>
      Object.entries(scripts)
        .filter(([, script]) =>
          /\{\w+\}/.test(
            JSON.stringify(withFigures(script, values) ?? "{value}"),
          ),
        )
        .map(([name]) => `${language} ${scene} ${name}`),
  );
  expect(lacking).toEqual([]);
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

test("the quotes of the proposal name no value but its amounts", () => {
  for (const { quotes, findings } of inAllLanguages)
    expect(
      withFigures({ quotes, findings }, { said: "1", noted: "2" }),
    ).toBeDefined();
});

test("a script is shown with all of its values or not at all", () => {
  const inquiry = { questions: [], then: { text: "{answer}" } };
  const script = { text: "**{sum}**", next: ["{sum}"], inquiry };
  expect(withFigures(script, { sum: "$12" })).toEqual({
    text: "**$12**",
    next: ["$12"],
    inquiry,
  });
  expect(withFigures(script, {})).toBeUndefined();
});
