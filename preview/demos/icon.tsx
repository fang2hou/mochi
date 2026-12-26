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

const texts = defineTexts({
  ja: {
    basic: "基本",
    basicNote:
      "通常はアウトラインアイコンを使い、lucide-react から import します。",
    filled: "塗りつぶし",
    filledNote:
      "有効（オン）の状態を表すときに使い、lucide-extended-react から import します。",
    duotone: "デュオトーン",
    duotoneNote:
      "エンプティステートなどの広い余白がある箇所に 20 px 以上で使い、ライトモードで最も映えます。lucide-extended-react から import します。",
    off: "オフ",
    on: "オン",
    sizes: "サイズ",
    sizesNote:
      "サイズに応じて線幅を自動調整するため、どのサイズでも視覚的な濃さが揃います。",
    optical: "視覚サイズの補正",
    opticalNote:
      "opticalScale prop で余白の多い図柄を拡大し、隣接するアイコンと見た目の大きさを揃えます。",
    before: "補正前",
    after: "補正後",
    own: "専用グリフ",
    ownNote:
      "一時停止や停止など、Lucide にない塗りつぶし形状のグリフを提供します。",
    scene: "録音コントロール",
    sceneNote:
      "アイコンは色付きの背景タイルで囲まず、ボタン内に直接配置します。",
    stop: "録音を終了",
    pause: "一時停止",
    mic: "マイクを確認",
    search: "検索",
  },
  zh: {
    basic: "基本用法",
    basicNote: "默认使用 lucide-react 的线性图标。",
    filled: "填充态",
    filledNote: "填充图标表示已开启状态，来自 lucide-extended-react。",
    duotone: "双色",
    duotoneNote:
      "用于空状态等大面积留白区域，尺寸至少 20 px，浅色模式下效果最佳；同样来自 lucide-extended-react。",
    off: "关闭",
    on: "开启",
    sizes: "尺寸",
    sizesNote: "描边粗细随尺寸调整，各尺寸下视觉字重一致。",
    optical: "视觉修正",
    opticalNote: "放大轮廓偏小的图标，与相邻图标视觉等大。",
    before: "修正前",
    after: "修正后",
    own: "内置图形",
    ownNote: "补充 Lucide 未提供的实心媒体控制图形。",
    scene: "录音操作",
    sceneNote: "图标直接放入按钮内，不要额外套有色底块。",
    stop: "结束录音",
    pause: "暂停",
    mic: "检查麦克风",
    search: "搜索",
  },
  en: {
    basic: "Basic",
    basicNote: "Outline is the rule, and lucide-react has it.",
    filled: "Filled",
    filledNote:
      "Filled says that something is on; these come from lucide-extended-react.",
    duotone: "Duotone",
    duotoneNote:
      "For large, quiet places such as an empty state, from 20 px up and best in the light; also from lucide-extended-react.",
    off: "Off",
    on: "On",
    sizes: "Sizes",
    sizesNote:
      "The stroke changes with the size, so every size looks equally dark.",
    optical: "Optical size",
    opticalNote:
      "Enlarges a slight glyph until it looks as big as its neighbours.",
    before: "Before",
    after: "After",
    own: "Shapes of its own",
    ownNote: "For the solid shapes that Lucide does not have.",
    scene: "Recording controls",
    sceneNote: "Icons sit in the button itself, never on a tinted tile.",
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
      <Button tone="danger" leading={<StopGlyph />}>
        {t.stop}
      </Button>
      <Button tone="ghost" leading={<PauseGlyph />}>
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
