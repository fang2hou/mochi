import { Smartphone, Tablet } from "lucide-react";
import { useState } from "react";
import { ResizableFrame } from "../../registry/ui/resizable-frame";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Surface } from "../../registry/ui/surface";
import {
  Advice,
  type DemoMeta,
  defineTexts,
  DemoDo,
  DemoDont,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "リサイズフレーム", zh: "可调尺寸框", en: "Resizable frame" },
  group: "layout",
};

export const texts = defineTexts({
  ja: {
    basic: "幅",
    basicNote:
      "端のハンドルをドラッグして幅を変えられ、ダブルクリックすると元の幅に戻ります。",
    both: "幅と高さ",
    height: "高さ",
    limits: "最小サイズと最大サイズ",
    limitsNote:
      "サイズの範囲は minSize と maxSize で制限し、ドラッグ時に吸着する位置は snaps で指定します。",
    controlled: "サイズの制御",
    disabled: "無効状態",
    advice: "良い例と避けたい例",
    doText:
      "さまざまな幅にコンポーネントがどう適応するかを試せる場面で使います。",
    dontText:
      "アプリの画面を複数の領域に分割する用途には使わず、リサイズパネルを選んでください。",
    letterTitle: "チームランチの日程変更",
    letterText:
      "今週木曜日に予定していたチームランチですが、リリース作業と重なったため金曜日の12時半に変更します。お店は変わらず駅前のイタリアンを予約しています。都合がつかない方は水曜日までに佐藤まで知らせてください。",
    device: "デバイスサイズ",
    phone: "スマホ",
    tablet: "タブレット",
    projects: "プロジェクト",
  },
  zh: {
    basic: "宽度",
    basicNote: "拖拽边缘的手柄即可改变宽度，双击可恢复初始宽度。",
    both: "宽度与高度",
    height: "高度",
    limits: "最小与最大尺寸",
    limitsNote:
      "可通过 minSize 和 maxSize 限制尺寸范围，并用 snaps 设置拖拽时的吸附尺寸。",
    controlled: "受控尺寸",
    disabled: "禁用状态",
    advice: "使用建议",
    doText: "用于让读者亲自体验组件在不同宽度下的自适应表现。",
    dontText: "不要用它来划分应用界面的工作区，这类布局请改用分割面板。",
    letterTitle: "团队聚餐改期通知",
    letterText:
      "原定本周四中午的团队聚餐因与发版时间冲突，改到周五12点半举行。餐厅还是之前订好的南山路云南菜馆，包间已经重新确认。如果时间有冲突，请在周三下班前告诉林薇以便调整人数。",
    device: "设备尺寸",
    phone: "手机",
    tablet: "平板",
    projects: "项目",
  },
  en: {
    basic: "Width",
    basicNote:
      "Drag the handle on the edge to change the width, or double-click it to restore the initial width.",
    both: "Width and height",
    height: "Height",
    limits: "Minimum and maximum size",
    limitsNote:
      "Use minSize and maxSize to bound the dimensions, and snaps to set the sizes where dragging catches.",
    controlled: "Controlled size",
    disabled: "Disabled state",
    advice: "Guidelines",
    doText:
      "Use it to let readers test how a component adapts across different widths.",
    dontText:
      "Do not use it to divide panes inside an application; use Resizable panels for that instead.",
    letterTitle: "New day for team lunch",
    letterText:
      "We are moving Thursday’s team lunch to Friday at 12:30 pm so it does not overlap with the release. Our table at the taco spot on Market Street is still booked.",
    device: "Device size",
    phone: "Phone",
    tablet: "Tablet",
    projects: "Projects",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <ResizableFrame
      defaultSize={{ width: 420 }}
      minSize={{ width: 200 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>{t.letterTitle}</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>{t.letterText}</p>
    </ResizableFrame>
  );
}

function Both() {
  const t = useTexts(texts);
  return (
    <ResizableFrame
      axis="both"
      defaultSize={{ width: 360, height: 200 }}
      minSize={{ width: 200, height: 120 }}
      maxSize={{ height: 360 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>{t.letterTitle}</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>{t.letterText}</p>
    </ResizableFrame>
  );
}

function Height() {
  const t = useTexts(texts);
  return (
    <ResizableFrame
      axis="height"
      defaultSize={{ width: 360, height: 160 }}
      minSize={{ height: 96 }}
      maxSize={{ height: 280 }}
    >
      <ScrollArea style={{ height: "100%" }}>
        <div style={{ padding: "var(--space-10)" }}>
          <strong>{t.letterTitle}</strong>
          <p style={{ margin: "var(--space-3) 0 0" }}>{t.letterText}</p>
          <p style={{ margin: "var(--space-3) 0 0" }}>{t.letterText}</p>
        </div>
      </ScrollArea>
    </ResizableFrame>
  );
}

function Limits() {
  const t = useTexts(texts);
  return (
    <ResizableFrame
      defaultSize={{ width: 320 }}
      minSize={{ width: 240 }}
      maxSize={{ width: 480 }}
      snaps={{ width: [240, 320, 400, 480] }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>{t.letterTitle}</strong>
      <p style={{ margin: "var(--space-3) 0 0" }}>{t.letterText}</p>
    </ResizableFrame>
  );
}

function Controlled() {
  const t = useTexts(texts);
  const [width, setWidth] = useState(390);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <SegmentedControl
        label={t.device}
        options={[
          { value: "390", label: t.phone, icon: Smartphone },
          { value: "640", label: t.tablet, icon: Tablet },
        ]}
        value={width === 390 ? "390" : width === 640 ? "640" : undefined}
        onValueChange={(next) => setWidth(Number(next))}
      />
      <ResizableFrame
        size={{ width }}
        onSizeChange={(size) => setWidth(size.width ?? width)}
        minSize={{ width: 240 }}
        style={{ padding: "var(--space-10)" }}
      >
        <strong>{t.letterTitle}</strong>
        <p style={{ margin: "var(--space-3) 0 0" }}>{t.letterText}</p>
      </ResizableFrame>
    </div>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <ResizableFrame
      disabled
      defaultSize={{ width: 320 }}
      style={{ padding: "var(--space-10)" }}
    >
      <strong>{t.letterTitle}</strong>
    </ResizableFrame>
  );
}

function Panes({ label }: { readonly label: string }) {
  return (
    <div style={{ display: "flex", width: "100%" }}>
      <ResizableFrame
        nudge={false}
        defaultSize={{ width: 140 }}
        style={{ height: 140, padding: "var(--space-8)" }}
      >
        <strong>{label}</strong>
      </ResizableFrame>
      <Surface
        outlined
        radius="section"
        style={{ flex: 1, minWidth: 0, height: 140 }}
      />
    </div>
  );
}

export default function ResizableFrameDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.both} of={Both} />
      <Example title={t.height} of={Height} />
      <Example title={t.limits} note={t.limitsNote} of={Limits} />
      <Example title={t.controlled} of={Controlled} />
      <Example title={t.disabled} of={Disabled} />
      <Advice title={t.advice}>
        <DemoDo note={t.doText}>
          <Basic />
        </DemoDo>
        <DemoDont note={t.dontText}>
          <Panes label={t.projects} />
        </DemoDont>
      </Advice>
    </Examples>
  );
}
