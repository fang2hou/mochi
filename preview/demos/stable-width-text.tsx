import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import { Icon, PauseGlyph } from "../../registry/ui/icon";
import { StableWidthText } from "../../registry/ui/stable-width-text";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "幅を保つテキスト",
    zh: "宽度稳定文本",
    en: "Stable-width text",
  },
  group: "display",
  order: 3,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    change: "切り替える",
    align: "揃え位置",
    alignNote:
      "候補の中で最も長い文字列の幅に固定されます。クリックすると表示が切り替わります。",
    body: "本文",
    heading: "見出し",
    numbered: "番号付きリスト",
    quote: "引用",
    scene: "録音コントロール",
    sceneNote: "ラベルが変わっても、隣のボタンは動きません。",
    pause: "一時停止",
    resume: "録音を再開",
    end: "会議を終了",
  },
  zh: {
    basic: "基本用法",
    change: "切换",
    align: "对齐方式",
    alignNote: "按这组文案中最长的一条固定宽度；点击可预览切换效果。",
    body: "正文",
    heading: "标题",
    numbered: "编号列表",
    quote: "引用",
    scene: "录音操作",
    sceneNote: "按钮文字长短变化时，旁边的按钮不会被挤动。",
    pause: "暂停",
    resume: "继续录音",
    end: "结束会议",
  },
  en: {
    basic: "Basic",
    change: "Change",
    align: "Alignment",
    alignNote:
      "The container stays as wide as its longest label; click the button to cycle through values.",
    body: "Body",
    heading: "Heading",
    numbered: "Numbered list",
    quote: "Quote",
    scene: "Recording controls",
    sceneNote:
      "Switching between Pause and Resume recording never shifts the End meeting button beside it.",
    pause: "Pause",
    resume: "Resume recording",
    end: "End meeting",
  },
});

function Basic() {
  const t = useTexts(texts);
  const views = [t.body, t.heading, t.numbered, t.quote];
  const [view, setView] = useState(0);
  return (
    <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
      <StableWidthText current={views[view] ?? ""} variants={views} />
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
        <StableWidthText
          current={views[view] ?? ""}
          variants={views}
          align="start"
        />
        <StableWidthText
          current={views[view] ?? ""}
          variants={views}
          align="center"
        />
        <StableWidthText
          current={views[view] ?? ""}
          variants={views}
          align="end"
        />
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
        <StableWidthText
          current={running ? t.pause : t.resume}
          variants={[t.pause, t.resume]}
          align="center"
        />
      </Button>
      <Button tone="ghost">{t.end}</Button>
    </div>
  );
}

export default function StableWidthTextDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.alignNote} of={Basic} />
      <Example title={t.align} of={Alignment} />
      <Example title={t.scene} note={t.sceneNote} of={Recording} />
    </Examples>
  );
}
