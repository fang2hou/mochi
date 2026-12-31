import { Calendar, FileText } from "lucide-react";
import type { ReactNode } from "react";
import { Avatar } from "../../registry/ui/avatar";
import { DescriptionList } from "../../registry/ui/metadata";
import { Icon } from "../../registry/ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "../../registry/ui/preview-card";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "プレビューカード", zh: "预览卡片", en: "Preview card" },
  group: "overlays",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    above: "上に表示",
    beside: "横に表示",
    scene: "文中のリンク",
    sceneNote:
      "ホバーまたはフォーカスから少し遅れて表示され、ポインターをカード上に移しても閉じません。",
    person: "森田 遥",
    personLink: "森田さん",
    planningDept: "企画部",
    manager: "プロダクトマネージャー",
    personNote:
      "料金プランの見直しを担当。次回の定例で移行スケジュールを共有する予定です。",
    latest: "直近の会議",
    latestAt: "12月22日の週次定例",
    tasks: "担当タスク",
    threeTasks: "3件、期限超過なし",
    memo: "料金改定の検討メモ",
    document: "ドキュメント",
    memoAt: "12月19日に更新",
    memoNote:
      "年額プランの割引率と、既存契約の据え置き期間について3案を比較しています。",
    author: "作成者",
    comments: "コメント",
    twoOpen: "未解決 2件",
    weekly: "週次定例",
    meeting: "会議",
    weeklyDay: "毎週火曜",
    weeklyTime: "10:00〜10:45",
    lessNote:
      "渡さない要素の余白は自動で詰められ、長いタイトルは2行で切り詰められます。",
    longTitle: "長いタイトル",
    minutes: "議事録",
    minutesTitle:
      "2026年度下期の料金改定に伴う既存契約の移行手順と、お客様へのご案内時期に関する議事録",
    noText: "本文なし",
    noFacts: "名前と所属のみ",
    colleague: "小川 拓海",
    support: "サポート窓口",
    titleOnly: "タイトルのみ",
    noMark: "アイコンなし",
    term: "据え置き期間",
    termNote:
      "料金改定後も、契約中のお客様に旧価格をそのまま適用する期間です。",
    weeklyNote:
      "前回は移行手順の確認まで。サポート窓口の体制は持ち越しになりました。",
    guests: "参加者",
    six: "6名",
    nextOne: "次回",
    nextAt: "12月29日",
    p1: "年額プランの割引率は、",
    p2: "がまとめた",
    p3: "の第2案をもとに進めます。既存契約の扱いは次回の",
    p4: "で決め、決定事項はその日のうちに関係者へ共有します。",
  },
  zh: {
    basic: "基本用法",
    above: "上方弹出",
    beside: "侧边弹出",
    scene: "正文链接预览",
    sceneNote: "鼠标悬停或键盘聚焦链接时弹出，移入卡片后不会自动关闭。",
    person: "林晓雯",
    personLink: "林晓雯",
    planningDept: "策划部",
    manager: "产品经理",
    personNote: "负责这次调价方案，打算在下次例会上同步老合同的过渡安排。",
    latest: "最近的会议",
    latestAt: "12 月 22 日的每周例会",
    tasks: "负责的任务",
    threeTasks: "3 项，都没超期",
    memo: "价格调整备忘",
    document: "文档",
    memoAt: "12 月 19 日更新",
    memoNote: "对比了三套年付折扣和老客户原价过渡期的方案。",
    author: "作者",
    comments: "评论",
    twoOpen: "2 条未解决",
    weekly: "每周例会",
    meeting: "会议",
    weeklyDay: "每周二",
    weeklyTime: "10:00–10:45",
    lessNote: "未传入的部分不会留下空白；标题超过两行会自动截断。",
    longTitle: "长标题截断",
    minutes: "会议纪要",
    minutesTitle:
      "2026 年下半年调价方案落地：老客户合同过渡安排与通知排期会议纪要",
    noText: "不带摘要",
    noFacts: "只显示标题和副标题",
    colleague: "周子涵",
    support: "客户支持",
    titleOnly: "只显示标题",
    noMark: "不带图标或头像",
    term: "原价过渡期",
    termNote: "调价后，老客户仍可按原价续费的一段过渡时间。",
    weeklyNote: "上次对完了老合同的过渡流程，客服排班留到下次再定。",
    guests: "参会人",
    six: "6 人",
    nextOne: "下次",
    nextAt: "12 月 29 日",
    p1: "年付方案的折扣按",
    p2: "在",
    p3: "里列的第二套方案走。老合同怎么过渡，放到下次",
    p4: "上拍板，定下来当天同步给大家。",
  },
  en: {
    basic: "Basic",
    above: "Above the link",
    beside: "Beside the link",
    scene: "Inline links",
    sceneNote:
      "Cards open after a brief hover or focus delay and stay open while your pointer is over them.",
    person: "Maya Reed",
    personLink: "Maya",
    planningDept: "Planning",
    manager: "Product Manager",
    personNote:
      "Updating pricing tiers and sharing the migration plan at Tuesday’s sync.",
    latest: "Last meeting",
    latestAt: "Weekly sync, Dec 22",
    tasks: "Tasks",
    threeTasks: "3, none overdue",
    memo: "Pricing update notes",
    document: "Document",
    memoAt: "Updated Dec 19",
    memoNote:
      "Compares three annual discount options and price-lock periods for current contracts.",
    author: "Author",
    comments: "Comments",
    twoOpen: "2 open",
    weekly: "Weekly sync",
    meeting: "Meeting",
    weeklyDay: "Tuesdays",
    weeklyTime: "10:00–10:45 AM",
    lessNote:
      "Long titles truncate after two lines, and omitted slots leave no extra gap.",
    longTitle: "Long title",
    minutes: "meeting notes",
    minutesTitle:
      "Meeting notes: migrating existing contracts to new pricing and customer communication timeline (H2 2026)",
    noText: "Without text",
    noFacts: "Without metadata",
    colleague: "Owen Clarke",
    support: "Customer support",
    titleOnly: "Title only",
    noMark: "Without icon",
    term: "Price lock",
    termNote:
      "How long existing customers keep their current rate after a price change.",
    weeklyNote:
      "We walked through the migration steps last week, and support ownership is up next.",
    guests: "Attendees",
    six: "6",
    nextOne: "Next",
    nextAt: "Dec 29",
    p1: "We’re going with Option 2 from ",
    p2: "’s ",
    p3: ". We’ll finalize terms for existing contracts at the next ",
    p4: " and notify affected teams the same day.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">
        {t.personLink}
      </PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={<Avatar name={t.person} face="sakura" aria-hidden />}
        >
          <PreviewCardTitle>{t.person}</PreviewCardTitle>
          <PreviewCardMeta items={[t.planningDept, t.manager]} />
        </PreviewCardHeader>
        <PreviewCardText>{t.personNote}</PreviewCardText>
        <DescriptionList
          items={[
            [t.latest, t.latestAt],
            [t.tasks, t.threeTasks],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}

interface LinkedProps {
  readonly to: string;
  readonly mark: ReactNode;
  readonly title: string;
  readonly detail: readonly string[];
  readonly text: string;
  readonly facts: readonly (readonly [string, string])[];
}

function Linked({ to, mark, title, detail, text, facts }: LinkedProps) {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">{to}</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader mark={mark}>
          <PreviewCardTitle>{title}</PreviewCardTitle>
          <PreviewCardMeta items={detail} />
        </PreviewCardHeader>
        <PreviewCardText>{text}</PreviewCardText>
        <DescriptionList items={facts} />
      </PreviewCardContent>
    </PreviewCard>
  );
}

function InAText() {
  const t = useTexts(texts);
  return (
    <p
      style={{
        maxWidth: 560,
        margin: 0,
        lineHeight: "var(--leading-subtitle)",
      }}
    >
      {t.p1}
      <Linked
        to={t.personLink}
        mark={<Avatar name={t.person} face="sakura" aria-hidden />}
        title={t.person}
        detail={[t.planningDept, t.manager]}
        text={t.personNote}
        facts={[
          [t.latest, t.latestAt],
          [t.tasks, t.threeTasks],
        ]}
      />
      {t.p2}
      <Linked
        to={t.memo}
        mark={
          <Avatar name={t.document}>
            <Icon icon={FileText} size={20} />
          </Avatar>
        }
        title={t.memo}
        detail={[t.memoAt]}
        text={t.memoNote}
        facts={[
          [t.author, t.person],
          [t.comments, t.twoOpen],
        ]}
      />
      {t.p3}
      <Linked
        to={t.weekly}
        mark={
          <Avatar name={t.meeting}>
            <Icon icon={Calendar} size={20} />
          </Avatar>
        }
        title={t.weekly}
        detail={[t.weeklyDay, t.weeklyTime]}
        text={t.weeklyNote}
        facts={[
          [t.guests, t.six],
          [t.nextOne, t.nextAt],
        ]}
      />
      {t.p4}
    </p>
  );
}

function Above() {
  const t = useTexts(texts);
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">{t.weekly}</PreviewCardTrigger>
      <PreviewCardContent side="top" align="center">
        <PreviewCardHeader
          mark={
            <Avatar name={t.meeting}>
              <Icon icon={Calendar} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>{t.weekly}</PreviewCardTitle>
          <PreviewCardMeta items={[t.weeklyDay, t.weeklyTime]} />
        </PreviewCardHeader>
        <PreviewCardText>{t.weeklyNote}</PreviewCardText>
        <DescriptionList
          items={[
            [t.guests, t.six],
            [t.nextOne, t.nextAt],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}

function Beside() {
  const t = useTexts(texts);
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">
        {t.personLink}
      </PreviewCardTrigger>
      <PreviewCardContent side="right">
        <PreviewCardHeader
          mark={<Avatar name={t.person} face="sakura" aria-hidden />}
        >
          <PreviewCardTitle>{t.person}</PreviewCardTitle>
          <PreviewCardMeta items={[t.planningDept, t.manager]} />
        </PreviewCardHeader>
        <PreviewCardText>{t.personNote}</PreviewCardText>
        <DescriptionList
          items={[
            [t.latest, t.latestAt],
            [t.tasks, t.threeTasks],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}

function LongTitle() {
  const t = useTexts(texts);
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">{t.minutes}</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={
            <Avatar name={t.document}>
              <Icon icon={FileText} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>{t.minutesTitle}</PreviewCardTitle>
          <PreviewCardMeta items={[t.memoAt]} />
        </PreviewCardHeader>
        <PreviewCardText>{t.memoNote}</PreviewCardText>
        <DescriptionList
          items={[
            [t.author, t.person],
            [t.comments, t.twoOpen],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}

function WithoutText() {
  const t = useTexts(texts);
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">{t.memo}</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={
            <Avatar name={t.document}>
              <Icon icon={FileText} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>{t.memo}</PreviewCardTitle>
          <PreviewCardMeta items={[t.memoAt]} />
        </PreviewCardHeader>
        <DescriptionList
          items={[
            [t.author, t.person],
            [t.comments, t.twoOpen],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}

function NameOnly() {
  const t = useTexts(texts);
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">
        {t.colleague}
      </PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={<Avatar name={t.colleague} face="mugwort" aria-hidden />}
        >
          <PreviewCardTitle>{t.colleague}</PreviewCardTitle>
          <PreviewCardMeta items={[t.support]} />
        </PreviewCardHeader>
      </PreviewCardContent>
    </PreviewCard>
  );
}

function TitleOnly() {
  const t = useTexts(texts);
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">{t.memo}</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={
            <Avatar name={t.document}>
              <Icon icon={FileText} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>{t.memo}</PreviewCardTitle>
        </PreviewCardHeader>
      </PreviewCardContent>
    </PreviewCard>
  );
}

function WithoutMark() {
  const t = useTexts(texts);
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">{t.term}</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader>
          <PreviewCardTitle>{t.term}</PreviewCardTitle>
        </PreviewCardHeader>
        <PreviewCardText>{t.termNote}</PreviewCardText>
      </PreviewCardContent>
    </PreviewCard>
  );
}
export default function PreviewCardDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.sceneNote} of={Basic} />
      <Example title={t.scene} of={InAText} />
      <Example title={t.above} of={Above} />
      <Example title={t.beside} of={Beside} />
      <Example title={t.longTitle} note={t.lessNote} of={LongTitle} />
      <Example title={t.noText} of={WithoutText} />
      <Example title={t.noFacts} of={NameOnly} />
      <Example title={t.titleOnly} of={TitleOnly} />
      <Example title={t.noMark} of={WithoutMark} />
    </Examples>
  );
}
