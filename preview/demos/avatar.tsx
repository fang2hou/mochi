import { Avatar, AvatarGroup } from "../../registry/ui/avatar";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "アバター", zh: "头像", en: "Avatar" },
  group: "display",
  order: 4,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    image: "画像",
    tones: "トーン",
    sizes: "サイズ",
    sizesNote:
      "高さは48px、36px、32px、28px、24pxの5段階です。角丸は同じ高さのボタンと揃います。",
    names: "イニシャルと略称",
    tonesNote: "画像を読み込めないときはイニシャルを表示します。",
    failed: "画像のフォールバック",
    scene: "アバターグループ",
    sceneNote: "AvatarGroup は、重ねずに少し間隔を空けて並べます。",
    review: "月次レビュー",
    six: "参加者 6名",
    guests: "参加者",
    others: "ほか3名",
    sato: "佐藤 美咲",
    takahashi: "高橋 健",
    nakamura: "中村 葵",
    watanabe: "渡辺 翔",
  },
  zh: {
    basic: "基本用法",
    image: "图片",
    tones: "色调",
    sizes: "尺寸",
    sizesNote: "高度分别为 48、36、32、28、24 px，圆角和同样高度的按钮一致。",
    names: "姓名简称与缩写",
    tonesNote: "图片加载失败时，会自动显示姓名缩写或简称。",
    failed: "图片加载失败",
    scene: "会议参会人",
    sceneNote: "成组排列时头像之间留有间隙，互不遮挡。",
    review: "月度回顾",
    six: "6 人参加",
    guests: "参会人",
    others: "另外 3 人",
    sato: "林晓雯",
    takahashi: "陈宇",
    nakamura: "王思远",
    watanabe: "吴磊",
  },
  en: {
    basic: "Basic",
    image: "Image",
    tones: "Tones",
    sizes: "Sizes",
    sizesNote:
      "Avatars come in 48, 36, 32, 28, and 24 px sizes, matching the corner radius of buttons at the same height.",
    names: "Names",
    tonesNote: "",
    failed: "Fallback initials",
    scene: "Avatar group",
    sceneNote: "",
    review: "Monthly review",
    six: "6 attendees",
    guests: "Attendees",
    others: "3 more",
    sato: "Maya Reed",
    takahashi: "Owen Clarke",
    nakamura: "Ines Duarte",
    watanabe: "Sam Weber",
  },
});

const portrait = `data:image/svg+xml,${encodeURIComponent(
  '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 48 48"><defs><linearGradient id="g" x2="0" y2="1"><stop stop-color="tan"/><stop offset="1" stop-color="sienna"/></linearGradient></defs><rect width="48" height="48" fill="url(#g)"/><circle cx="24" cy="19" r="8" fill="linen"/><path d="M8 48a16 16 0 0 1 32 0" fill="linen"/></svg>',
)}`;

function Basic() {
  const t = useTexts(texts);
  return <Avatar name={t.sato} />;
}

function WithImage() {
  const t = useTexts(texts);
  return <Avatar name={t.takahashi} src={portrait} />;
}

function ImageFails() {
  const t = useTexts(texts);
  return <Avatar name={t.watanabe} src="data:image/png;base64,AAAA" />;
}

function Names() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Avatar name="佐々木 健" />
      <Avatar name="林 晓雯" />
      <Avatar name="김 민수" />
      <Avatar name="Emma Clark" />
      <Avatar name="アレクサンドラ" />
    </div>
  );
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Avatar tone="neutral" name={t.nakamura} />
      <Avatar tone="accent" name={t.nakamura} />
      <Avatar tone="success" name={t.nakamura} />
      <Avatar tone="warning" name={t.nakamura} />
      <Avatar tone="danger" name={t.nakamura} />
      <Avatar tone="ai" name={t.nakamura} />
    </Variants>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Avatar size="large" name={t.sato} />
      <Avatar size="regular" name={t.sato} />
      <Avatar size="small" name={t.sato} />
      <Avatar size="compact" name={t.sato} />
      <Avatar size="tiny" name={t.sato} />
    </Variants>
  );
}

function MeetingGuests() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: 360,
      }}
    >
      <span className="ui-ink-box">
        <strong>{t.review}</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          {t.six}
        </span>
      </span>
      <AvatarGroup aria-label={t.guests}>
        <Avatar size="compact" name={t.sato} tone="accent" />
        <Avatar size="compact" name={t.takahashi} src={portrait} />
        <Avatar size="compact" name={t.nakamura} tone="success" />
        <Avatar size="compact" aria-label={t.others} role="img">
          +3
        </Avatar>
      </AvatarGroup>
    </div>
  );
}

export default function AvatarDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.image} of={WithImage} />
      <Example title={t.failed} note={t.tonesNote} of={ImageFails} />
      <Example title={t.names} of={Names} />
      <Example title={t.tones} of={Tones} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.scene} note={t.sceneNote} of={MeetingGuests} />
    </Examples>
  );
}
