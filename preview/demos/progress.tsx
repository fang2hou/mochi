import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  Progress,
  ProgressLabel,
  ProgressValue,
} from "../../registry/ui/progress";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "プログレスバー", zh: "进度条", en: "Progress" },
  group: "display",
  order: 5,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    labelled: "ラベルと現在値",
    empty: "0%",
    barely: "開始直後",
    complete: "完了",
    unknown: "不確定（indeterminate）",
    tones: "トーン",
    importing: "取り込みの進捗",
    edges: "開始時と完了時",
    edgesNote:
      "未開始から完了までと、割合がわからないときの表示を確認できます。",
    loading: "読み込みの進捗",
    scene: "資料の取り込み",
    sceneNote: "数値が変わっても幅は変わりません。",
    files: "資料を取り込んでいます",
    done: (done: number, all: number) => `${all}件中${done}件`,
    back: "1件戻す",
    forward: "1件進める",
  },
  zh: {
    basic: "基本用法",
    labelled: "带标签与数值",
    empty: "未开始",
    barely: "刚开始",
    complete: "已完成",
    unknown: "进度未知",
    tones: "色调",
    importing: "导入进度",
    edges: "边界情况",
    edgesNote: "包含未开始、刚开始、已完成和进度未知四种情况。",
    loading: "加载进度",
    scene: "导入资料",
    sceneNote: "数字变化时宽度不变。",
    files: "正在导入资料",
    done: (done: number, all: number) => `共 ${all} 份，已完成 ${done} 份`,
    back: "减少一份",
    forward: "增加一份",
  },
  en: {
    basic: "Basic",
    labelled: "With label and value",
    empty: "Empty",
    barely: "Near zero",
    complete: "Complete",
    unknown: "Indeterminate",
    tones: "Tones",
    importing: "Import progress",
    edges: "Edge cases",
    edgesNote:
      "Handles 0%, values near zero, 100%, and indeterminate loading cleanly.",
    loading: "Loading progress",
    scene: "Importing files",
    sceneNote:
      "The counter keeps a steady width as numbers update, preventing layout shift.",
    files: "Importing files",
    done: (done: number, all: number) => `${done} of ${all}`,
    back: "Step back",
    forward: "Step forward",
  },
});

function Basic() {
  const t = useTexts(texts);
  return <Progress value={40} label={t.loading} style={{ width: 320 }} />;
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone" wide>
      <Progress tone="success" value={18} label={t.importing} />
      <Progress tone="accent" value={36} label={t.importing} />
      <Progress tone="ai" value={54} label={t.importing} />
      <Progress tone="warning" value={72} label={t.importing} />
      <Progress tone="danger" value={90} label={t.importing} />
    </Variants>
  );
}

function Labelled() {
  const t = useTexts(texts);
  return (
    <div style={{ width: 320 }}>
      <Progress value={45}>
        <ProgressLabel>{t.files}</ProgressLabel>
        <ProgressValue />
      </Progress>
    </div>
  );
}

function Empty() {
  const t = useTexts(texts);
  return (
    <Variants by="value">
      <Progress value={0} label={t.loading} style={{ width: 320 }} />
    </Variants>
  );
}

function BarelyBegun() {
  const t = useTexts(texts);
  return (
    <Variants by="value">
      <Progress value={2} label={t.loading} style={{ width: 320 }} />
    </Variants>
  );
}

function Complete() {
  const t = useTexts(texts);
  return (
    <Variants by="value">
      <Progress value={100} label={t.loading} style={{ width: 320 }} />
    </Variants>
  );
}

function UnknownLength() {
  const t = useTexts(texts);
  return (
    <Variants by="value">
      <Progress value={null} label={t.loading} style={{ width: 320 }} />
    </Variants>
  );
}

function ImportingFiles() {
  const t = useTexts(texts);
  const [finished, setFinished] = useState(3);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <Progress value={finished} max={8}>
        <ProgressLabel>{t.files}</ProgressLabel>
        <ProgressValue>{() => t.done(finished, 8)}</ProgressValue>
      </Progress>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "1fr 1fr",
          gap: "var(--space-4)",
        }}
      >
        <Button
          tone="ghost"
          size="small"
          disabled={finished === 0}
          onClick={() => setFinished(finished - 1)}
        >
          {t.back}
        </Button>
        <Button
          tone="primary"
          size="small"
          disabled={finished === 8}
          onClick={() => setFinished(finished + 1)}
        >
          {t.forward}
        </Button>
      </div>
    </div>
  );
}

export default function ProgressDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.tones} of={Tones} />
      <Example title={t.labelled} of={Labelled} />
      <Example title={t.empty} of={Empty} />
      <Example title={t.barely} of={BarelyBegun} />
      <Example title={t.complete} of={Complete} />
      <Example title={t.unknown} of={UnknownLength} />
      <Example title={t.scene} note={t.sceneNote} of={ImportingFiles} />
    </Examples>
  );
}
