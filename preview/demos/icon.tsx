import {
  BellFilled,
  BookmarkFilled,
  FolderOpenDuotone,
  InboxDuotone,
  PinFilled,
  SearchXDuotone,
  StarFilled,
} from "lucide-extended-react";
import {
  Bell,
  Bookmark,
  ChevronDown,
  Mic,
  Pin,
  Search,
  Settings,
  Star,
  X,
} from "lucide-react";
import { Button, IconButton } from "../../registry/ui/button";
import { Icon, PauseGlyph, StopGlyph } from "../../registry/ui/icon";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "アイコン", zh: "图标", en: "Icon" },
  group: "basics",
  order: 2,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote: "通常は lucide-react のアウトラインアイコンを使います。",
    filled: "塗りつぶし",
    filledNote:
      "オンの状態には lucide-extended-react の塗りつぶしアイコンを使います。",
    duotone: "デュオトーン",
    duotoneNote:
      "lucide-extended-react のアイコンです。空の状態など余白の広い場所に20px以上で使い、ライトモードに適しています。",
    off: "オフ",
    on: "オン",
    sizes: "サイズ",
    sizesNote:
      "サイズに合わせて線の太さが自動調整され、どの大きさでも同じ印象に見えます。",
    optical: "見た目の大きさを揃える",
    opticalNote:
      "小さく見えるアイコンは opticalScale で拡大し、隣のアイコンと大きさを揃えます。",
    before: "補正前",
    after: "補正後",
    own: "内蔵アイコン",
    ownNote: "Lucide にない塗りつぶしアイコンを使いたいときに選びます。",
    scene: "録音コントロール",
    sceneNote: "アイコンに色付きの背景は敷かず、ボタンの中にそのまま置きます。",
    stop: "録音を終了",
    pause: "一時停止",
    mic: "マイクを確認",
    search: "検索",
  },
  zh: {
    basic: "基本用法",
    basicNote: "默认使用 lucide-react 的线性图标。",
    filled: "填充图标",
    filledNote:
      "表示已开启或已选中时，使用 lucide-extended-react 里的填充图标。",
    duotone: "双色图标",
    duotoneNote:
      "适合空状态等留白较大的地方，同样来自 lucide-extended-react；至少用 20 px，浅色模式下效果最好。",
    off: "关闭",
    on: "开启",
    sizes: "尺寸",
    sizesNote: "线条粗细随尺寸自动调整，不同大小看起来粗细一致。",
    optical: "视觉修正",
    opticalNote:
      "轮廓显小的图标可传入 opticalScale（如 1.15）微调大小，让它和旁边的图标看起来一样大。",
    before: "修正前",
    after: "修正后",
    own: "内置图标",
    ownNote:
      "提供 Lucide 没有的实心暂停（PauseGlyph）和实心停止（StopGlyph）两个图标。",
    scene: "录音操作",
    sceneNote: "图标直接放入按钮内，不要在外部叠加彩色背景。",
    stop: "结束录音",
    pause: "暂停",
    mic: "检查麦克风",
    search: "搜索",
  },
  en: {
    basic: "Basic",
    basicNote: "Use outline icons from lucide-react by default.",
    filled: "Filled",
    filledNote:
      "Use filled icons from lucide-extended-react for active states.",
    duotone: "Duotone",
    duotoneNote:
      "Use duotone icons from lucide-extended-react at 20 px or larger for subtle spots like empty states, especially in light mode.",
    off: "Off",
    on: "On",
    sizes: "Sizes",
    sizesNote:
      "Stroke width adjusts at each size so icons keep an even visual weight.",
    optical: "Optical sizing",
    opticalNote:
      "Pass opticalScale (such as 1.15) to enlarge a visually small icon so it matches its neighbors.",
    before: "Before",
    after: "After",
    own: "Custom glyphs",
    ownNote:
      "Use PauseGlyph and StopGlyph for solid filled pause and stop icons.",
    scene: "Recording controls",
    sceneNote:
      "Put icons straight inside buttons rather than placing them on a tinted tile.",
    stop: "Stop recording",
    pause: "Pause",
    mic: "Check microphone",
    search: "Search",
  },
});

function Basic() {
  return <Icon icon={Search} />;
}

function Sizes() {
  return (
    <Variants by="size">
      <Icon icon={Settings} size={12} />
      <Icon icon={Settings} size={14} />
      <Icon icon={Settings} size={16} />
      <Icon icon={Settings} size={20} />
      <Icon icon={Settings} size={24} />
    </Variants>
  );
}

function Filled() {
  const t = useTexts(texts);
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-6)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <span>{t.off}</span>
        <Icon icon={Pin} size={20} />
        <Icon icon={Star} size={20} />
        <Icon icon={Bookmark} size={20} />
        <Icon icon={Bell} size={20} />
      </div>
      <div style={row}>
        <span>{t.on}</span>
        <Icon icon={PinFilled} size={20} />
        <Icon icon={StarFilled} size={20} />
        <Icon icon={BookmarkFilled} size={20} />
        <Icon icon={BellFilled} size={20} />
      </div>
    </div>
  );
}

function Duotone() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Icon icon={InboxDuotone} size={24} />
      <Icon icon={FolderOpenDuotone} size={24} />
      <Icon icon={SearchXDuotone} size={24} />
    </div>
  );
}

function OpticalSize() {
  const t = useTexts(texts);
  const row = {
    display: "flex",
    alignItems: "center",
    gap: "var(--space-6)",
  } as const;
  return (
    <div style={{ display: "grid", gap: "var(--space-6)" }}>
      <div style={row}>
        <span>{t.before}</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} />
        <Icon icon={ChevronDown} size={20} />
      </div>
      <div style={row}>
        <span>{t.after}</span>
        <Icon icon={Settings} size={20} />
        <Icon icon={X} size={20} opticalScale={1.15} />
        <Icon icon={ChevronDown} size={20} opticalScale={1.1} />
      </div>
    </div>
  );
}

function OwnShapes() {
  return (
    <Variants by="size">
      <PauseGlyph size={16} />
      <PauseGlyph size={20} />
      <PauseGlyph size={24} />
      <StopGlyph size={20} />
    </Variants>
  );
}

function RecordingControls() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <Button tone="secondary" leading={<StopGlyph size={16} />}>
        {t.stop}
      </Button>
      <Button tone="secondary" leading={<PauseGlyph size={16} />}>
        {t.pause}
      </Button>
      <Button tone="secondary" leading={<Icon icon={Mic} />}>
        {t.mic}
      </Button>
      <IconButton label={t.search}>
        <Icon icon={Search} size={20} />
      </IconButton>
    </div>
  );
}

export default function IconDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.filled} note={t.filledNote} of={Filled} />
      <Example title={t.duotone} note={t.duotoneNote} of={Duotone} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.optical} note={t.opticalNote} of={OpticalSize} />
      <Example title={t.own} note={t.ownNote} of={OwnShapes} />
      <Example title={t.scene} note={t.sceneNote} of={RecordingControls} />
    </Examples>
  );
}
