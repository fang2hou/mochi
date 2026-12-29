import { Minus, Play, Plus } from "lucide-react";
import { useState } from "react";
import { Button, IconButton } from "../../registry/ui/button";
import { TextMorph } from "../../registry/ui/text-morph";
import { Icon, PauseGlyph } from "../../registry/ui/icon";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "テキストモーフィング", zh: "字符过渡", en: "Text morph" },
  group: "motion",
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
  readonly room: string;
  readonly roomNote: string;
  readonly align: string;
  readonly body: string;
  readonly heading: string;
  readonly numbered: string;
  readonly quote: string;
  readonly change: string;
  readonly recording: string;
  readonly recordingNote: string;
  readonly pause: string;
  readonly resume: string;
  readonly end: string;
}

export const texts = defineTexts<MorphTexts>({
  ja: {
    figures: "数値の更新",
    figuresNote: "変わらない桁はその場に残し、変わった数字だけを入れ替えます。",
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
    lineNote: "",
    tool: "ツール",
    room: "幅を保つテキスト",
    align: "揃え位置",
    body: "本文",
    heading: "見出し",
    numbered: "番号付きリスト",
    quote: "引用",
    change: "切り替える",
    pause: "一時停止",
    resume: "録音を再開",
    end: "会議を終了",
    recording: "録音コントロール",
    recordingNote: "ラベルが変わっても、隣のボタンは動きません。",
    roomNote:
      "variants に全候補を渡すと最長の幅が保たれ、隣の要素がずれません。クリックで文言が切り替わります。",
  },
  zh: {
    figures: "数字",
    figuresNote: "相同的数字保持不动，只滚动变化的那几位，连点也很顺畅。",
    more: "增加",
    less: "减少",
    going: (count) => `${count} 人参加`,
    price: "合计",
    priceOf: (count) => `${(count * 68).toLocaleString("zh")} 元`,
    words: "文字",
    wordsNote: "字数变化时，后面的文字和按钮会跟着平滑移动。",
    next: "下一个",
    states: [
      "请在 3 月 12 日前回复",
      "请在 4 月 5 日前回复",
      "已收到回复",
      "无需回复",
    ],
    line: "命令",
    lineNote: "相同的词组保留不重绘，平滑移到新位置。",
    tool: "工具",
    room: "宽度稳定文本",
    align: "对齐方式",
    body: "正文",
    heading: "标题",
    numbered: "编号列表",
    quote: "引用",
    change: "切换",
    pause: "暂停",
    resume: "继续录音",
    end: "结束会议",
    recording: "录音操作",
    recordingNote: "按钮文字长短变化时，旁边的按钮不会被挤动。",
    roomNote:
      "将全部文案传入 variants 即可保持最长项宽度，不挤动相邻元素。点击可切换文案。",
  },
  en: {
    figures: "Numbers",
    figuresNote:
      "Unchanged digits stay put while updated ones roll up or down.",
    more: "More",
    less: "Less",
    going: (count) => `${count} attending`,
    price: "Total",
    priceOf: (count) => `$${(count * 24).toLocaleString("en")}`,
    words: "Text",
    wordsNote:
      "Surrounding text and buttons slide smoothly when the label changes length.",
    next: "Next",
    states: [
      "Reply by March 12",
      "Reply by April 5",
      "Reply received",
      "No reply needed",
    ],
    line: "Command",
    lineNote: "",
    tool: "Tool",
    room: "Stable-width text",
    align: "Alignment",
    body: "Body",
    heading: "Heading",
    numbered: "Numbered list",
    quote: "Quote",
    change: "Change",
    pause: "Pause",
    resume: "Resume recording",
    end: "End meeting",
    recording: "Recording controls",
    recordingNote:
      "Switching between Pause and Resume recording never shifts the End meeting button beside it.",
    roomNote:
      "Pass all strings to variants to keep the longest width so adjacent items stay put. Click to change the text.",
  },
});

const figure = {
  color: "var(--color-text-strong)",
  fontSize: "var(--text-lead)",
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

function StableWidth() {
  const t = useTexts(texts);
  const views = [t.body, t.heading, t.numbered, t.quote];
  const [view, setView] = useState(0);
  return (
    <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
      <TextMorph text={views[view] ?? ""} variants={views} />
    </Button>
  );
}

function Alignment() {
  const t = useTexts(texts);
  const views = [t.body, t.heading, t.numbered, t.quote];
  const [view, setView] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <Variants by="align">
        <TextMorph text={views[view] ?? ""} variants={views} align="start" />
        <TextMorph text={views[view] ?? ""} variants={views} align="center" />
        <TextMorph text={views[view] ?? ""} variants={views} align="end" />
      </Variants>
      <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
        {t.change}
      </Button>
    </div>
  );
}

function Recording() {
  const t = useTexts(texts);
  const [running, setRunning] = useState(false);
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Button
        tone="primary"
        leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
        onClick={() => setRunning(!running)}
      >
        <TextMorph
          text={running ? t.pause : t.resume}
          variants={[t.pause, t.resume]}
          align="center"
        />
      </Button>
      <Button tone="ghost">{t.end}</Button>
    </div>
  );
}

export default function TextMorphDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.figures} note={t.figuresNote} of={Figures} />
      <Example title={t.words} note={t.wordsNote} of={Words} />
      <Example title={t.room} note={t.roomNote} of={StableWidth} />
      <Example title={t.align} of={Alignment} />
      <Example title={t.line} note={t.lineNote} of={Command} />
      <Example title={t.recording} note={t.recordingNote} of={Recording} />
    </Examples>
  );
}
