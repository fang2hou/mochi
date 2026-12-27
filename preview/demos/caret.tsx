import { useEffect, useRef, useState } from "react";
import { attachTextareaCaret } from "../../registry/ui/caret";
import { useAutoHeight } from "../../registry/ui/use-auto-height";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "キャレット", zh: "输入光标", en: "Caret" },
  group: "motion",
  order: 2,
};

export const texts = defineTexts({
  ja: {
    caret: "基本",
    caretNote: "幅2pxの文字カーソルです。入力内容に合わせて枠が伸びます。",
    start: "公開日は3月10日とし、\n説明会を2月中に2回開きます。",
    memo: "メモ",
  },
  zh: {
    caret: "输入光标",
    caretNote: "宽 2 px，用于在自定义编辑区域里绘制输入光标。",
    start: "3 月 10 日正式发布，\n2 月内举办两场说明会。",
    memo: "备忘",
  },
  en: {
    caret: "Text caret",
    caretNote:
      "Caret draws a 2 px cursor inside a field that grows as you type.",
    start: "We launch on March 10\nand run two customer briefings in February.",
    memo: "Notes",
  },
});

function Basic() {
  const t = useTexts(texts);
  const field = useRef<HTMLTextAreaElement>(null);
  const [value, setValue] = useState(t.start);
  const [focused, setFocused] = useState(false);
  useAutoHeight(field, value);
  useEffect(() => {
    const element = field.current;
    return element === null ? undefined : attachTextareaCaret(element);
  }, []);
  return (
    <div
      style={{
        position: "relative",
        width: 420,
        maxWidth: "100%",
        padding: "var(--space-6) var(--space-7)",
        borderRadius: "var(--surface-radius-control)",
        cornerShape: "squircle",
        boxShadow: focused
          ? "inset 0 0 0 1.5px var(--color-accent-ink)"
          : "inset 0 0 0 1px var(--color-border-strong)",
      }}
    >
      <textarea
        ref={field}
        aria-label={t.memo}
        rows={1}
        value={value}
        onChange={(event) => setValue(event.target.value)}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        style={{
          display: "block",
          width: "100%",
          padding: 0,
          border: 0,
          background: "none",
          color: "inherit",
          caretColor: "transparent",
          font: "inherit",
          lineHeight: "var(--leading-heading)",
          outline: "none",
          resize: "none",
        }}
      />
    </div>
  );
}

export default function CaretDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.caret} note={t.caretNote} of={Basic} />
    </Examples>
  );
}
