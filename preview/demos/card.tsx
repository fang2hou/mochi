import { Check, Heart, Pencil, Plus } from "lucide-react";
import { HeartFilled } from "lucide-extended-react";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardFooter,
  CardHeader,
  CardLink,
  CardMedia,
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
import { InlineMeta } from "../../registry/ui/metadata";
import { Price } from "../../registry/ui/price";
import { Rating } from "../../registry/ui/rating";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { Toggle } from "../../registry/ui/toggle";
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
    lines: "行数の制限",
    linesNote:
      "linesに1や2を指定すると、あふれた部分が省略記号になります。省略された全文はツールチップで読めます。",
    moveTitle:
      "総務部とデザイン部とサポート部の3階オフィスへの移転スケジュール",
    moveText:
      "段ボールは木曜日に届きます。名前と階を書いて、金曜日の夕方までに廊下へ出してください。",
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
    goods: "商品",
    goodsNote:
      "タイトルのCardLinkでカード全体がクリック可能になり、内部のボタンもそのまま動作します。",
    shirt: "ゆったりリネンシャツ",
    save: "お気に入りに追加",
    amount: 6800,
    before: 8500,
    article: "記事",
    articleTitle: "目が疲れにくいデスクライトの置き方",
    articleDate: "12月12日",
    articleTime: "読了約6分",
    event: "イベント",
    eventTitle: "古いランプを自分で直すワークショップ",
    eventAt: "1月22日（木）18:30",
    eventPlace: "蔵前アトリエ",
    eventSeats: "残り4席",
    eventJoin: "参加申込",
    currency: "JPY",
  },
  zh: {
    basic: "基本用法",
    actions: "标题栏操作",
    footer: "底部操作",
    accent: "高亮强调",
    danger: "异常警示",
    sizes: "尺寸",
    sizesNote: "设为 large 时，内边距更宽，标题字号也更大。",
    lines: "限制行数",
    linesNote:
      "用 lines 指定 1 行或几行，放不下的部分显示省略号，悬停时可查看全文。",
    moveTitle: "行政部、设计部和客服部搬到三楼新办公室的时间和注意事项",
    moveText: "纸箱周四送到。请在箱子上写好姓名和楼层，周五下班前放到走廊里。",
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
    goods: "商品",
    goodsNote: "标题中的CardLink让整张卡片都可点击，内部的按钮仍可正常操作。",
    shirt: "宽松亚麻衬衫",
    save: "加入收藏",
    amount: 299,
    before: 399,
    article: "文章",
    articleTitle: "台灯怎么放，眼睛才不容易累",
    articleDate: "12月12日",
    articleTime: "阅读需6分钟",
    event: "活动",
    eventTitle: "亲手修好旧台灯",
    eventAt: "1月22日（周四）18:30",
    eventPlace: "梧桐街手作工坊",
    eventSeats: "仅剩4个名额",
    eventJoin: "报名",
    currency: "CNY",
  },
  en: {
    basic: "Basic",
    actions: "Header actions",
    footer: "Footer actions",
    accent: "Accent",
    danger: "Danger",
    sizes: "Sizes",
    sizesNote: "The large size adds padding and a larger title.",
    lines: "Line limits",
    linesNote:
      "Set lines to 1 or more to truncate with an ellipsis. A tooltip shows the full text.",
    moveTitle:
      "Design, support, and office teams are moving to the third floor in January",
    moveText:
      "Boxes arrive on Thursday. Write your name and floor on each one and leave them in the hallway by Friday evening.",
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
    goods: "Product",
    goodsNote:
      "CardLink on the title makes the whole card clickable while buttons inside it still work.",
    shirt: "Relaxed linen shirt",
    save: "Save for later",
    amount: 68,
    before: 85,
    article: "Article",
    articleTitle: "Where to place a desk lamp so your eyes don’t tire",
    articleDate: "Dec 12",
    articleTime: "6 min read",
    event: "Event",
    eventTitle: "Repair your own lamp",
    eventAt: "Thu, Jan 22, 6:30 PM",
    eventPlace: "Pine Street Workshop",
    eventSeats: "4 seats left",
    eventJoin: "Sign up",
    currency: "USD",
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
      <Card size="small">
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

function Lines() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: "var(--space-8)",
      }}
    >
      <Card size="small" style={{ width: 200 }}>
        <CardTitle lines={1} trailing={<Badge leading={null}>3</Badge>}>
          {t.moveTitle}
        </CardTitle>
        <CardDescription lines={1}>{t.moveText}</CardDescription>
      </Card>
      <Card size="small" style={{ width: 200 }}>
        <CardTitle lines={2}>{t.moveTitle}</CardTitle>
        <CardDescription lines={2}>{t.moveText}</CardDescription>
      </Card>
      <Card size="small" style={{ width: 200 }}>
        <CardTitle lines="free">{t.moveTitle}</CardTitle>
        <CardDescription>{t.moveText}</CardDescription>
      </Card>
    </div>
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

function Shirt({ color }: { readonly color: string }) {
  return (
    <svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="200" height="160" fill="var(--color-subtle)" />
      <path
        fill={color}
        d="M82 30 58 42 36 74l20 14 8-10v58h72V78l8 10 20-14-22-32-24-12c-4 8-10 12-18 12s-14-4-18-12Z"
      />
      <path
        fill="none"
        stroke="#00000038"
        strokeWidth="2"
        strokeLinecap="round"
        d="M100 42v94M82 30l18 26 18-26M64 78l2-14M136 78l-2-14"
      />
    </svg>
  );
}

function Product() {
  const t = useTexts(texts);
  return (
    <Card size="small" outlined style={{ width: 220 }}>
      <CardMedia ratio={5 / 4}>
        <Shirt color="#a9b9a0" />
        <CardActions>
          <Toggle
            label={t.save}
            size="small"
            pressedIcon={<Icon icon={HeartFilled} />}
          >
            <Icon icon={Heart} />
          </Toggle>
        </CardActions>
      </CardMedia>
      <CardTitle>
        <CardLink href="#/card/product">{t.shirt}</CardLink>
      </CardTitle>
      <Rating value={4.3} count={128} size="small" />
      <Price amount={t.amount} before={t.before} currency={t.currency} />
    </Card>
  );
}

function Desk() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="180" fill="#35404a" />
      <path fill="#f3d07d" opacity="0.34" d="M176 62 92 180h190Z" />
      <path fill="#1f262c" d="M0 142h320v38H0Z" />
      <path
        fill="none"
        stroke="#d9d3c5"
        strokeWidth="5"
        strokeLinecap="round"
        d="M242 140V92l-52-38"
      />
      <path
        fill="#d9d3c5"
        d="M160 58c4-18 34-26 44-10l-22 26ZM222 140h40v5h-40Z"
      />
    </svg>
  );
}

function Article() {
  const t = useTexts(texts);
  return (
    <Card outlined style={{ width: 320 }}>
      <CardMedia ratio={16 / 9}>
        <Desk />
      </CardMedia>
      <h3
        style={{
          margin: 0,
          color: "var(--color-text-strong)",
          fontSize: "var(--text-subtitle)",
          lineHeight: "var(--leading-subtitle)",
        }}
      >
        <CardLink href="#/card/article">{t.articleTitle}</CardLink>
      </h3>
      <InlineMeta items={[t.articleDate, t.articleTime]} />
    </Card>
  );
}

function Lamps() {
  return (
    <svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="160" fill="#c96f4a" />
      <g fill="none" stroke="#3e2c18" strokeWidth="4">
        <path d="M80 0v52M160 0v82M240 0v40" />
      </g>
      <path
        fill="#f6e6c0"
        d="M52 80a28 28 0 0 1 56 0ZM126 116a34 34 0 0 1 68 0ZM216 64a24 24 0 0 1 48 0Z"
      />
    </svg>
  );
}

function EventCard() {
  const t = useTexts(texts);
  return (
    <Card outlined style={{ width: 320 }}>
      <CardMedia ratio={2}>
        <Lamps />
      </CardMedia>
      <CardHeader>
        <CardTitle>
          <CardLink href="#/card/event-card">{t.eventTitle}</CardLink>
        </CardTitle>
        <CardDescription>{t.eventAt}</CardDescription>
        <CardDescription>{t.eventPlace}</CardDescription>
      </CardHeader>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Badge>{t.eventSeats}</Badge>
        <Button tone="primary" size="small">
          {t.eventJoin}
        </Button>
      </div>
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
      <Example title={t.lines} note={t.linesNote} ground="desk" of={Lines} />
      <Example title={t.accent} ground="desk" of={Accent} />
      <Example title={t.danger} ground="desk" of={Danger} />
      <Example title={t.goods} note={t.goodsNote} ground="desk" of={Product} />
      <Example title={t.article} ground="desk" of={Article} />
      <Example title={t.event} ground="desk" of={EventCard} />
      <Example title={t.scene} note={t.sceneNote} ground="desk" of={Agenda} />
    </Examples>
  );
}
