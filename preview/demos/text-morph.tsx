import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { TextMorph } from "../../registry/ui/text-morph";
import { Icon } from "../../registry/ui/icon";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "テキストモーフィング", zh: "文本变形", en: "Text morph" },
  group: "motion",
  order: 3,
};

interface MorphTexts {
  readonly figures: string;
  readonly figuresNote: string;
  readonly more: string;
  readonly less: string;
  readonly going: (count: number) => string;
  readonly price: string;
  readonly priceOf: (count: number) => string;
  readonly words: string;
  readonly wordsNote: string;
  readonly next: string;
  readonly states: readonly string[];
  readonly line: string;
  readonly lineNote: string;
  readonly tool: string;
}

const texts = defineTexts<MorphTexts>({
  ja: {
    figures: "数値の更新",
    figuresNote:
      "共通する文字はその場に残し、変化した桁だけを入れ替えます。値が増えると下から、減ると上から現れ、連続クリックでも途切れません。",
    more: "増やす",
    less: "減らす",
    going: (count) => `${count}人が参加`,
    price: "合計",
    priceOf: (count) => `${(count * 1280).toLocaleString("ja")}円`,
    words: "文字列の更新",
    wordsNote: "文字数が変わると、後ろのテキストやボタンも滑らかに動きます。",
    next: "次へ",
    states: [
      "3月12日までに返信",
      "4月5日までに返信",
      "返信を受け取りました",
      "返信は不要です",
    ],
    line: "コマンド文字列",
    lineNote: "共通する部分はその場に残るか、新しい位置へスライドします。",
    tool: "ツール",
  },
  zh: {
    figures: "数字",
    figuresNote:
      "相同字符保持不动，仅变化的数字随增减从下方或上方进入，连续点击不中断。",
    more: "增加",
    less: "减少",
    going: (count) => `${count} 人参加`,
    price: "合计",
    priceOf: (count) => `${(count * 68).toLocaleString("zh")} 元`,
    words: "文字",
    wordsNote: "长度变化时，后续文字与按钮位置平滑过渡。",
    next: "下一个",
    states: [
      "请在 3 月 12 日前回复",
      "请在 4 月 5 日前回复",
      "已收到回复",
      "无需回复",
    ],
    line: "命令",
    lineNote: "相同部分保持原位，或平移到新位置。",
    tool: "工具",
  },
  en: {
    figures: "Numbers",
    figuresNote:
      "Unchanged characters stay in place while changed digits crossfade up as numbers increase and down as they decrease, continuing smoothly if interrupted.",
    more: "More",
    less: "Less",
    going: (count) => `${count} attending`,
    price: "Total",
    priceOf: (count) => `$${(count * 24).toLocaleString("en")}`,
    words: "Text",
    wordsNote:
      "Trailing characters and adjacent controls animate smoothly when the text length changes.",
    next: "Next",
    states: [
      "Reply by March 12",
      "Reply by April 5",
      "Reply received",
      "No reply needed",
    ],
    line: "Command",
    lineNote: "Shared text stays in place or slides to its new position.",
    tool: "Tool",
  },
});

const figure = {
  color: "var(--color-text-strong)",
  fontSize: "var(--text-xl)",
  fontWeight: 700,
} as const;

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

function Figures() {
  const t = useTexts(texts);
  const [count, setCount] = useState(12);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <div style={row}>
        <IconButton
          label={t.less}
          tone="secondary"
          disabled={count === 0}
          onClick={() => setCount(count - 1)}
        >
          <Icon icon={Minus} />
        </IconButton>
        <IconButton
          label={t.more}
          tone="secondary"
          onClick={() => setCount(count + 1)}
        >
          <Icon icon={Plus} />
        </IconButton>
        <TextMorph style={figure} text={t.going(count)} />
      </div>
      <div style={row}>
        <span>{t.price}</span>
        <TextMorph style={figure} text={t.priceOf(count)} />
      </div>
    </div>
  );
}

function Words() {
  const t = useTexts(texts);
  const replies = t.states;
  const [reply, setReply] = useState(0);
  return (
    <div style={{ ...row, justifyContent: "space-between", width: 280 }}>
      <TextMorph text={replies[reply % replies.length] ?? ""} />
      <Button tone="secondary" onClick={() => setReply(reply + 1)}>
        {t.next}
      </Button>
    </div>
  );
}

function Command() {
  const t = useTexts(texts);
  const commands = {
    bun: "bun add --dev typescript",
    pnpm: "pnpm add --save-dev typescript",
    npm: "npm install --save-dev typescript",
  };
  const [tool, setTool] = useState<keyof typeof commands>("bun");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <SegmentedControl
        label={t.tool}
        options={[
          { value: "bun", label: "Bun" },
          { value: "pnpm", label: "pnpm" },
          { value: "npm", label: "npm" },
        ]}
        value={tool}
        onValueChange={setTool}
      />
      <TextMorph render={<code />} text={commands[tool]} />
    </div>
  );
}

export default function TextMorphDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.figures} note={t.figuresNote} of={Figures} />
      <Example title={t.words} note={t.wordsNote} of={Words} />
      <Example title={t.line} note={t.lineNote} of={Command} />
    </Examples>
  );
}
