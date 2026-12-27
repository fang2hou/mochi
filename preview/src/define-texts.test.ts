import { expect, test } from "bun:test";
import { defineTexts, keepTexts, textsIn } from "./define-texts";

const english = {
  save: "Save",
  menu: { open: "Open", close: "Close" },
  days: ["Mon", "Tue"],
  answers: { "Is it open?": "Yes" } as Readonly<Record<string, string>>,
};
const texts = defineTexts(
  { ja: english, zh: english, en: english },
  "page.texts",
);

test("a further language lies over the English, and a list is taken whole", () => {
  expect(textsIn(texts, "ko")).toBe(english);
  keepTexts("ko", "page", {
    texts: {
      menu: { open: "열기" },
      days: ["월"],
      answers: { "열었나요?": "네" },
    },
  });
  expect(textsIn(texts, "ko")).toEqual({
    save: "Save",
    menu: { open: "열기", close: "Close" },
    days: ["월"],
    answers: { "열었나요?": "네" },
  });
  expect(textsIn(texts, "ja")).toBe(english);
});

test("an entry of a list has the name of the list before it", () => {
  const title = {
    ja: "ボタン",
    zh: "按钮",
    en: "Button",
    key: "titles.button",
  };
  keepTexts("ko", "frame", { titles: { button: "버튼" } });
  expect(textsIn(title, "ko")).toBe("버튼");
  expect(textsIn({ ...title, key: "titles.card" }, "ko")).toBe("Button");
});
