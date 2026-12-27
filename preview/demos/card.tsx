import { Check, Pencil, Plus } from "lucide-react";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListCell,
  ListItem,
  ListRow,
  ListText,
} from "../../registry/ui/list";
import { ScrollArea } from "../../registry/ui/scroll-area";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "カード", zh: "卡片", en: "Card" },
  group: "layout",
  order: 2,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    actions: "ヘッダーアクション",
    footer: "フッターアクション",
    accent: "アクセント",
    danger: "エラーと警告",
    sizes: "サイズ",
    sizesNote: 'size="large" は余白とタイトルが一回り大きくなります。',
    minutesTitle: "議事録",
    shared: "共有中",
    updated: "12月17日に更新",
    rename: "名前を編集",
    minutesText: "決定事項3件とタスク5件をまとめました。参加者は編集できます。",
    notices: "通知の設定",
    noticesText: "受け取る内容はいつでも変更できます",
    digest:
      "毎朝9時に、その日の予定と期限が近いタスクをまとめてお知らせします。",
    later: "あとで",
    accept: "受け取る",
    nextQuestion: "次の質問",
    skip: "スキップ",
    checked: "確認済み",
    question: "契約の開始日はいつ頃を想定されていますか？",
    open: "要確認の項目",
    mismatch: "見積もりの有効期限が、先方の回答と食い違っています。",
    scene: "カード内のスクロールリスト",
    sceneNote: "ヘッダーを固定したまま、リストだけをスクロールできます。",
    agendaTitle: "議題",
    addItem: "議題を追加",
    count: (count: number) => `${count}件`,
    minutes: (count: number) => `${count}分`,
    i1: "前回のタスクの確認",
    i2: "導入スケジュールのすり合わせ",
    i3: "費用と契約形態",
    i4: "運用体制と問い合わせ窓口",
    i5: "セキュリティ要件の回答",
    i6: "次回の日程",
    sato: "佐藤",
    suzuki: "鈴木",
    tanaka: "田中",
    takahashi: "高橋",
    ito: "伊藤",
  },
  zh: {
    basic: "基本用法",
    actions: "标题栏操作",
    footer: "底部操作",
    accent: "高亮强调",
    danger: "异常警示",
    sizes: "尺寸",
    sizesNote: "设为 large 时，内边距更宽，标题字号也更大。",
    minutesTitle: "会议纪要",
    shared: "已共享",
    updated: "12 月 17 日更新",
    rename: "编辑名称",
    minutesText: "记录了会上定下的 3 件事和 5 项待办，参会人都能编辑。",
    notices: "通知设置",
    noticesText: "随时可以调整推送内容",
    digest: "每天早上 9 点为你汇总当天的日程和快到截止时间的待办。",
    later: "稍后",
    accept: "开启",
    nextQuestion: "待向客户确认",
    skip: "跳过",
    checked: "已确认",
    question: "您希望合同从哪天开始生效？",
    open: "待核对事项",
    mismatch: "报价单有效期与对方回复不一致。",
    scene: "卡片内滚动",
    sceneNote: "标题栏固定不动，只有列表区域滚动，滚动条贴合卡片内侧。",
    agendaTitle: "议题",
    addItem: "添加议题",
    count: (count: number) => `${count} 项`,
    minutes: (count: number) => `${count} 分钟`,
    i1: "确认上次的待办",
    i2: "确定上线排期",
    i3: "费用与合同形式",
    i4: "运营分工与客服对接",
    i5: "回复安全审查要求",
    i6: "下次会议的日期",
    sato: "林晓雯",
    suzuki: "陈宇",
    tanaka: "王思远",
    takahashi: "赵一帆",
    ito: "周可欣",
  },
  en: {
    basic: "Basic",
    actions: "Header actions",
    footer: "Footer actions",
    accent: "Accent",
    danger: "Danger",
    sizes: "Sizes",
    sizesNote: "The large size adds padding and a larger title.",
    minutesTitle: "Meeting notes",
    shared: "Shared",
    updated: "Updated Dec 17",
    rename: "Rename",
    minutesText:
      "Three decisions and five follow-ups. Everyone who attended can edit.",
    notices: "Notifications",
    noticesText: "Change what you receive at any time",
    digest:
      "Get today’s meetings and upcoming deadlines every morning at 9:00 AM.",
    later: "Later",
    accept: "Turn on",
    nextQuestion: "Ask next",
    skip: "Skip",
    checked: "Asked",
    question: "When would you like the contract to start?",
    open: "Unresolved",
    mismatch:
      "The quote expires on a different date than the customer requested.",
    scene: "Agenda",
    sceneNote: "",
    agendaTitle: "Agenda",
    addItem: "Add item",
    count: (count: number) => `${count} items`,
    minutes: (count: number) => `${count} min`,
    i1: "Follow-ups from last time",
    i2: "Agree on the launch schedule",
    i3: "Pricing and contract terms",
    i4: "Support and who to contact",
    i5: "Security review answers",
    i6: "Date of the next meeting",
    sato: "Maya",
    suzuki: "Owen",
    tanaka: "Theo",
    takahashi: "Ines",
    ito: "Ruth",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>{t.minutesTitle}</CardTitle>
        <CardDescription>{t.updated}</CardDescription>
      </CardHeader>
      {t.minutesText}
    </Card>
  );
}

function HeaderActions() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle trailing={<Badge tone="success">{t.shared}</Badge>}>
          {t.minutesTitle}
        </CardTitle>
        <CardDescription>{t.updated}</CardDescription>
        <CardActions>
          <IconButton label={t.rename} tone="plain" size="small">
            <Icon icon={Pencil} />
          </IconButton>
        </CardActions>
      </CardHeader>
      {t.minutesText}
    </Card>
  );
}

function WithFooter() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>{t.notices}</CardTitle>
        <CardDescription>{t.noticesText}</CardDescription>
      </CardHeader>
      {t.digest}
      <CardFooter>
        <Button tone="ghost">{t.later}</Button>
        <Button tone="primary">{t.accept}</Button>
      </CardFooter>
    </Card>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size" wide>
      <Card size="regular">
        <CardHeader>
          <CardTitle>{t.notices}</CardTitle>
          <CardDescription>{t.noticesText}</CardDescription>
        </CardHeader>
        {t.digest}
      </Card>
      <Card size="large">
        <CardHeader>
          <CardTitle>{t.notices}</CardTitle>
          <CardDescription>{t.noticesText}</CardDescription>
        </CardHeader>
        {t.digest}
      </Card>
    </Variants>
  );
}

function Accent() {
  const t = useTexts(texts);
  return (
    <Card tone="accent" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>{t.nextQuestion}</CardTitle>
        <CardActions>
          <Button tone="surface" size="small">
            {t.skip}
          </Button>
          <Button tone="primary" size="small" leading={<Icon icon={Check} />}>
            {t.checked}
          </Button>
        </CardActions>
      </CardHeader>
      {t.question}
    </Card>
  );
}

function Danger() {
  const t = useTexts(texts);
  return (
    <Card tone="danger" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>{t.open}</CardTitle>
      </CardHeader>
      {t.mismatch}
    </Card>
  );
}

function Agenda() {
  const t = useTexts(texts);
  const agenda = [
    { title: t.i1, person: t.sato, length: 10 },
    { title: t.i2, person: t.suzuki, length: 20 },
    { title: t.i3, person: t.tanaka, length: 15 },
    { title: t.i4, person: t.takahashi, length: 15 },
    { title: t.i5, person: t.ito, length: 10 },
    { title: t.i6, person: t.sato, length: 5 },
  ];
  return (
    <Card
      style={{
        display: "flex",
        flexDirection: "column",
        width: 460,
        height: 340,
      }}
    >
      <CardHeader>
        <CardTitle
          trailing={
            <Badge className="ui-tabular">{t.count(agenda.length)}</Badge>
          }
        >
          {t.agendaTitle}
        </CardTitle>
        <CardActions>
          <Button tone="secondary" size="small" leading={<Icon icon={Plus} />}>
            {t.addItem}
          </Button>
        </CardActions>
      </CardHeader>
      <ScrollArea>
        <List size="compact" columns="minmax(0, 1fr) 64px 56px">
          {agenda.map(({ title, person, length }) => (
            <ListItem key={title}>
              <ListRow>
                <ListText title={title} />
                <ListCell>{person}</ListCell>
                <ListCell className="ui-tabular">{t.minutes(length)}</ListCell>
              </ListRow>
            </ListItem>
          ))}
        </List>
      </ScrollArea>
    </Card>
  );
}

export default function CardDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} ground="desk" of={Basic} />
      <Example title={t.actions} ground="desk" of={HeaderActions} />
      <Example title={t.footer} ground="desk" of={WithFooter} />
      <Example title={t.sizes} note={t.sizesNote} ground="desk" of={Sizes} />
      <Example title={t.accent} ground="desk" of={Accent} />
      <Example title={t.danger} ground="desk" of={Danger} />
      <Example title={t.scene} note={t.sceneNote} ground="desk" of={Agenda} />
    </Examples>
  );
}
