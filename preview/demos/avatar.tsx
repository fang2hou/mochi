import {
  Avatar,
  AvatarFacesProvider,
  AvatarGroup,
} from "../../registry/ui/avatar";
import { type MochiFace, mochiFaces } from "../../registry/ui/avatar-mochi";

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
  group: "text",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    faces: "絵柄一覧",
    facesNote:
      "画像がないときの絵柄です。名前またはIDから決まり、同じ人にはいつも同じ絵柄を表示します。",
    choose: "絵柄の指定と差し替え",
    byId: "IDで決定",
    chosen: "指定した絵柄",
    own: "独自の絵柄",
    failed: "画像の読み込み失敗",
    tonesNote: "画像を読み込めないときは絵柄を表示します。",
    names: "名前の表示",
    namesNote:
      '近くに名前がない場所で名前を読ませたいときは、variant="name" を指定します。',
    image: "画像",
    tones: "トーン",
    sizes: "サイズ",
    sizesNote:
      "高さは48px、36px、32px、28px、24pxの5段階です。角丸は同じ高さのボタンと揃います。",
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
    faces: "全部图案",
    facesNote:
      "没有照片时显示这些图案。图案由 ID 或姓名决定，同一个人始终不变。",
    choose: "指定与替换图案",
    byId: "由 ID 决定",
    chosen: "指定图案",
    own: "自定义图案",
    failed: "图片加载失败",
    tonesNote: "图片加载失败时，会自动显示图案。",
    names: "显示姓名",
    namesNote: '旁边没有姓名、又需要认出是谁时，使用 variant="name"。',
    image: "图片",
    tones: "色调",
    sizes: "尺寸",
    sizesNote: "高度分别为 48、36、32、28、24 px，圆角和同样高度的按钮一致。",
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
    faces: "Default avatars",
    facesNote:
      "Shown when there is no photo. The ID or name picks one, so a person always gets the same avatar.",
    choose: "Choose or replace",
    byId: "From ID",
    chosen: "Chosen",
    own: "Your own",
    failed: "Failed image",
    tonesNote: "If the photo can’t load, the default avatar appears.",
    names: "Names",
    namesNote:
      'Use variant="name" where the name has to be readable and doesn’t appear nearby.',
    image: "Image",
    tones: "Tones",
    sizes: "Sizes",
    sizesNote:
      "Avatars come in 48, 36, 32, 28, and 24 px sizes, matching the corner radius of buttons at the same height.",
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
  return <Avatar name={t.sato} face="strawberry" />;
}

function WithImage() {
  const t = useTexts(texts);
  return <Avatar name={t.takahashi} src={portrait} />;
}

function ImageFails() {
  const t = useTexts(texts);
  return (
    <Avatar name={t.watanabe} face="mugwort" src="data:image/png;base64,AAAA" />
  );
}

function Faces() {
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "repeat(auto-fill, 48px)",
        justifyContent: "center",
        gap: "var(--space-8)",
        width: "min(100%, 368px)",
      }}
    >
      {(Object.keys(mochiFaces) as MochiFace[]).map((face) => (
        <Avatar key={face} size="large" name={face} face={face} />
      ))}
    </div>
  );
}

const ownFaces = {
  ...mochiFaces,
  cookie: (
    <svg viewBox="0 0 48 48">
      <path fill="wheat" d="M0 0h48v48H0z" />
      <circle cx="24" cy="24" r="15" fill="peru" />
      <g fill="saddlebrown">
        <circle cx="18" cy="17" r="2" />
        <circle cx="31" cy="19" r="2" />
        <circle cx="19" cy="24" r="1.6" />
        <circle cx="29" cy="24" r="1.6" />
        <circle cx="17" cy="31" r="2" />
        <circle cx="31" cy="32" r="2" />
      </g>
      <path
        d="M21 28q3 3 6 0"
        fill="none"
        stroke="saddlebrown"
        strokeWidth="1.6"
        strokeLinecap="round"
      />
    </svg>
  ),
};

function Choose() {
  const t = useTexts(texts);
  const column = {
    display: "grid",
    justifyItems: "center",
    gap: "var(--space-4)",
    fontSize: "var(--text-note)",
    lineHeight: "var(--leading-note)",
  } as const;
  return (
    <AvatarFacesProvider faces={ownFaces}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          gap: "var(--space-12)",
        }}
      >
        <span style={column}>
          <Avatar size="large" name={t.sato} identity="maya" />
          {t.byId}
        </span>
        <span style={column}>
          <Avatar size="large" name={t.takahashi} face="matcha" />
          {t.chosen}
        </span>
        <span style={column}>
          <Avatar size="large" name={t.nakamura} face="cookie" />
          {t.own}
        </span>
      </div>
    </AvatarFacesProvider>
  );
}

function Names() {
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Avatar variant="name" name="佐々木 健" />
      <Avatar variant="name" name="林 晓雯" />
      <Avatar variant="name" name="김 민수" />
      <Avatar variant="name" name="Emma Clark" />
      <Avatar variant="name" name="アレクサンドラ" />
    </div>
  );
}

function Tones() {
  const t = useTexts(texts);
  return (
    <Variants by="tone">
      <Avatar variant="name" tone="neutral" name={t.nakamura} />
      <Avatar variant="name" tone="accent" name={t.nakamura} />
      <Avatar variant="name" tone="success" name={t.nakamura} />
      <Avatar variant="name" tone="warning" name={t.nakamura} />
      <Avatar variant="name" tone="danger" name={t.nakamura} />
      <Avatar variant="name" tone="ai" name={t.nakamura} />
    </Variants>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Avatar size="large" name={t.sato} face="strawberry" />
      <Avatar size="regular" name={t.sato} face="strawberry" />
      <Avatar size="small" name={t.sato} face="strawberry" />
      <Avatar size="compact" name={t.sato} face="strawberry" />
      <Avatar size="tiny" name={t.sato} face="strawberry" />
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
        <Avatar size="compact" name={t.sato} face="strawberry" />
        <Avatar size="compact" name={t.takahashi} src={portrait} />
        <Avatar size="compact" name={t.nakamura} face="yuzu" />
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
      <Example title={t.faces} note={t.facesNote} of={Faces} />
      <Example title={t.choose} of={Choose} />
      <Example title={t.image} of={WithImage} />
      <Example title={t.failed} note={t.tonesNote} of={ImageFails} />
      <Example title={t.names} note={t.namesNote} of={Names} />
      <Example title={t.tones} of={Tones} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.scene} note={t.sceneNote} of={MeetingGuests} />
    </Examples>
  );
}
