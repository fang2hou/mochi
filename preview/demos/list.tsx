import { FileText, FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListCell,
  ListHeader,
  ListItem,
  ListLabel,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "../../registry/ui/list";
import { ScrollArea } from "../../registry/ui/scroll-area";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "リスト", zh: "列表", en: "List" },
  group: "content",
};

export const texts = defineTexts({
  ja: {
    unread: "未読の行",
    notices: "通知",
    comment: "佐藤美咲さんが予算にコメントしました",
    commentLine: "出張費を3月に回せますか？",
    approved: "休暇申請が承認されました",
    approvedLine: "2月9日から2月13日",
    invited: "高橋健太さんが会議に招待しました",
    invitedLine: "明日10:00",
    markRead: "すべて既読にする",
    basic: "基本",
    compact: "コンパクト表示",
    busy: "処理中の行",
    columns: "カラムとヘッダー",
    rowActions: "行アクション",
    columnsNote: "ListHeader と List に同じ columns を渡します。",
    rowActionsNote: "長いタイトルでも右端のボタンと重なりません。",
    actions: "削除できる文書一覧",
    actionsNote: "",
    choosing: "選択状態",
    own: "行内のコントロール",
    ownNote: "",
    documents: "文書",
    name: "名前",
    updated: "更新日",
    owner: "担当者",
    state: "状態",
    move: "移動",
    remove: "削除",
    undo: "元に戻す",
    recent: "最近の文書",
    weekly: "週次レポート",
    weeklyNote: "毎週月曜日の朝に届きます",
    change: "変更",
    language: "表示言語",
    japanese: "日本語",
    terms: "利用規約",
    termsNote: "行全体がリンクになります",
    d1: "来期の事業計画",
    d2: "採用サイトのリニューアル原稿と撮影写真の差し替え案",
    d3: "顧客アンケートの集計",
    d4: "オフィス移転の進め方",
    d5: "研修資料",
    day1: "12月17日",
    day2: "12月16日",
    day3: "12月12日",
    day4: "12月9日",
    day5: "12月5日",
    sato: "佐藤 美咲",
    suzuki: "鈴木 健太",
    takahashi: "高橋 彩",
    tanaka: "田中 翔",
    ito: "伊藤 直樹",
    public: "公開中",
    draft: "下書き",
    check: "要確認",
    planning: "企画部",
    dev: "開発部",
    press: "広報部",
  },
  zh: {
    unread: "未读行",
    notices: "通知",
    comment: "林舒评论了预算方案",
    commentLine: "差旅费能挪到3月吗？",
    approved: "你的请假申请已通过",
    approvedLine: "2月9日至2月13日",
    invited: "周明邀请你参加会议",
    invitedLine: "明天10:00",
    markRead: "全部标为已读",
    basic: "基本用法",
    compact: "紧凑行高",
    busy: "单行加载中",
    columns: "多列与表头",
    rowActions: "行内操作",
    columnsNote: "表头与行共用同一套列定义。",
    rowActionsNote: "右侧为操作按钮留出固定空间，不会遮挡文字。",
    actions: "带操作的列表",
    actionsNote: "操作按钮不遮挡文字，删除时整行平滑收起。",
    choosing: "选择",
    own: "自定义行内控件",
    ownNote: "",
    documents: "文档",
    name: "名称",
    updated: "更新日期",
    owner: "负责人",
    state: "状态",
    move: "移动",
    remove: "删除",
    undo: "撤销",
    recent: "最近的文档",
    weekly: "每周报告",
    weeklyNote: "每周一早上发送",
    change: "更改",
    language: "显示语言",
    japanese: "中文",
    terms: "服务条款",
    termsNote: "整行都是链接",
    d1: "下一季度业务计划",
    d2: "公司招聘官网文案改版与团队照片更换方案汇总",
    d3: "客户问卷统计",
    d4: "办公室搬迁安排",
    d5: "培训资料",
    day1: "12 月 17 日",
    day2: "12 月 16 日",
    day3: "12 月 12 日",
    day4: "12 月 9 日",
    day5: "12 月 5 日",
    sato: "林晓雯",
    suzuki: "陈宇",
    takahashi: "赵一帆",
    tanaka: "王思远",
    ito: "周可欣",
    public: "已发布",
    draft: "草稿",
    check: "待确认",
    planning: "策划部",
    dev: "研发部",
    press: "公关部",
  },
  en: {
    unread: "Unread rows",
    notices: "Notifications",
    comment: "Maya Reed commented on the budget",
    commentLine: "Can we move the travel costs to March?",
    approved: "Your leave request was approved",
    approvedLine: "Feb 9 to Feb 13",
    invited: "Theo Lang invited you to a meeting",
    invitedLine: "Tomorrow, 10:00 AM",
    markRead: "Mark all as read",
    basic: "Basic",
    compact: "Compact rows",
    busy: "Loading row",
    columns: "Columns and header",
    rowActions: "Row actions",
    columnsNote: "Header and rows share the same column grid.",
    rowActionsNote:
      "Row actions sit in their own column so they never cover the text.",
    actions: "Document list",
    actionsNote: "",
    choosing: "Selection",
    own: "Settings rows",
    ownNote: "Place switches, buttons, or links directly inside a row.",
    documents: "Documents",
    name: "Name",
    updated: "Updated",
    owner: "Owner",
    state: "Status",
    move: "Move",
    remove: "Delete",
    undo: "Undo",
    recent: "Recent documents",
    weekly: "Weekly report",
    weeklyNote: "Arrives every Monday morning",
    change: "Change",
    language: "Language",
    japanese: "English",
    terms: "Terms of use",
    termsNote: "Entire row is a link",
    d1: "Q2 operating plan",
    d2: "Careers site copy and photo refresh",
    d3: "Customer survey results",
    d4: "Office relocation plan",
    d5: "Training material",
    day1: "Dec 17",
    day2: "Dec 16",
    day3: "Dec 12",
    day4: "Dec 9",
    day5: "Dec 5",
    sato: "Maya Reed",
    suzuki: "Owen Clarke",
    takahashi: "Ines Duarte",
    tanaka: "Theo Lang",
    ito: "Ruth Okoye",
    public: "Published",
    draft: "Draft",
    check: "Needs review",
    planning: "Planning",
    dev: "Engineering",
    press: "Communications",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title={t.sato} description={t.planning} />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title={t.suzuki} description={t.dev} />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title={t.takahashi} description={t.press} />
        </ListRow>
      </ListItem>
    </List>
  );
}

function Notifications() {
  const t = useTexts(texts);
  const [read, setRead] = useState<readonly string[]>(["approved"]);
  const open = (id: string) => setRead([...read, id]);
  return (
    <div style={{ display: "grid", gap: "var(--space-4)", width: 360 }}>
      <Button
        tone="ghost"
        size="small"
        style={{ justifySelf: "end" }}
        onClick={() => setRead(["comment", "invited", "approved"])}
      >
        {t.markRead}
      </Button>
      <List aria-label={t.notices}>
        <ListItem>
          <ListRow
            unread={!read.includes("comment")}
            onClick={() => open("comment")}
          >
            <ListText title={t.comment} description={t.commentLine} />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow
            unread={!read.includes("invited")}
            onClick={() => open("invited")}
          >
            <ListText title={t.invited} description={t.invitedLine} />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow
            unread={!read.includes("approved")}
            onClick={() => open("approved")}
          >
            <ListText title={t.approved} description={t.approvedLine} />
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}

function Compact() {
  const t = useTexts(texts);
  return (
    <div style={{ width: 320 }}>
      <ListLabel>{t.recent}</ListLabel>
      <List size="compact">
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title={t.d1} />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title={t.d2} />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title={t.d3} />
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}

function Selected() {
  const t = useTexts(texts);
  const [person, setPerson] = useState("sato");
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow selected={person === "sato"} onClick={() => setPerson("sato")}>
          <ListText title={t.sato} description={t.planning} />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "suzuki"}
          onClick={() => setPerson("suzuki")}
        >
          <ListText title={t.suzuki} description={t.dev} />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "takahashi"}
          onClick={() => setPerson("takahashi")}
        >
          <ListText title={t.takahashi} description={t.press} />
        </ListRow>
      </ListItem>
    </List>
  );
}

function Busy() {
  const t = useTexts(texts);
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow busy>
          <ListText title={t.d1} />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title={t.d3} />
        </ListRow>
      </ListItem>
    </List>
  );
}

const layout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr)",
  arrow: true,
};

function Columns() {
  const t = useTexts(texts);
  return (
    <div style={{ width: 640 }}>
      <ListHeader {...layout}>
        <span>{t.name}</span>
        <span>{t.updated}</span>
        <span>{t.owner}</span>
      </ListHeader>
      <List divided {...layout}>
        <ListItem>
          <ListRow>
            <ListText title={t.d1} />
            <ListCell className="ui-tabular">{t.day1}</ListCell>
            <ListCell>{t.sato}</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title={t.d3} />
            <ListCell className="ui-tabular">{t.day3}</ListCell>
            <ListCell>{t.takahashi}</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title={t.d4} />
            <ListCell className="ui-tabular">{t.day4}</ListCell>
            <ListCell>{t.tanaka}</ListCell>
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}

function Actions() {
  const t = useTexts(texts);
  return (
    <List size="compact" actions={1} style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title={t.d1} />
        </ListRow>
        <ListRowActions>
          <IconButton label={t.remove} tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title={t.d2} />
        </ListRow>
        <ListRowActions>
          <IconButton label={t.remove} tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
    </List>
  );
}

function Settings() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 560 }}>
      <List divided>
        <ListItem>
          <ListRow render={<div />}>
            <ListText title={t.weekly} description={t.weeklyNote} />
            <Button tone="ghost" size="small">
              {t.change}
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<div />}>
            <ListText title={t.language} description={t.japanese} />
            <Button tone="ghost" size="small">
              {t.change}
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<a href="#list" />}>
            <ListText title={t.terms} description={t.termsNote} />
          </ListRow>
        </ListItem>
      </List>
    </Card>
  );
}

const documentColumns = {
  columns: "minmax(160px, 2fr) 104px minmax(96px, 1fr) 80px",
  actions: 2,
  arrow: true,
};

function Documents() {
  const t = useTexts(texts);
  const documents = [
    {
      title: t.d1,
      date: t.day1,
      owner: t.sato,
      state: t.public,
      tone: "success" as const,
    },
    {
      title: t.d2,
      date: t.day2,
      owner: t.suzuki,
      state: t.draft,
      tone: "neutral" as const,
    },
    {
      title: t.d3,
      date: t.day3,
      owner: t.takahashi,
      state: t.check,
      tone: "warning" as const,
    },
    {
      title: t.d4,
      date: t.day4,
      owner: t.tanaka,
      state: t.draft,
      tone: "neutral" as const,
    },
    {
      title: t.d5,
      date: t.day5,
      owner: t.ito,
      state: t.public,
      tone: "success" as const,
    },
  ];
  const [gone, setGone] = useState<readonly string[]>([]);
  const [leaving, setLeaving] = useState<string>();
  const remove = (title: string) => {
    setLeaving(title);
    window.setTimeout(() => {
      setGone((now) => [...now, title]);
      setLeaving(undefined);
    }, listLeaveMs);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card
        style={{
          display: "flex",
          flexDirection: "column",
          width: 860,
          maxWidth: "100%",
          height: 380,
        }}
      >
        <CardHeader>
          <CardTitle>{t.documents}</CardTitle>
        </CardHeader>
        <ScrollArea
          horizontal
          header={
            <ListHeader {...documentColumns}>
              <span>{t.name}</span>
              <span>{t.updated}</span>
              <span>{t.owner}</span>
              <span>{t.state}</span>
            </ListHeader>
          }
        >
          <List divided {...documentColumns}>
            {documents
              .filter(({ title }) => !gone.includes(title))
              .map(({ title, date, owner, state, tone }) => (
                <ListItem key={title} leaving={leaving === title}>
                  <ListRow>
                    <ListText title={title} />
                    <ListCell className="ui-tabular">{date}</ListCell>
                    <ListCell>{owner}</ListCell>
                    <ListCell>
                      <Badge size="row" tone={tone}>
                        {state}
                      </Badge>
                    </ListCell>
                  </ListRow>
                  <ListRowActions>
                    <IconButton label={t.move} tone="plain" size="compact">
                      <Icon icon={FolderInput} />
                    </IconButton>
                    <IconButton
                      label={t.remove}
                      tone="plain"
                      size="compact"
                      onClick={() => remove(title)}
                    >
                      <Icon icon={Trash2} />
                    </IconButton>
                  </ListRowActions>
                </ListItem>
              ))}
          </List>
        </ScrollArea>
      </Card>
      <Button
        tone="ghost"
        size="small"
        disabled={gone.length === 0}
        onClick={() => setGone([])}
      >
        {t.undo}
      </Button>
    </div>
  );
}

export default function ListDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.compact} of={Compact} />
      <Example title={t.choosing} of={Selected} />
      <Example title={t.unread} of={Notifications} />
      <Example title={t.busy} of={Busy} />
      <Example title={t.columns} note={t.columnsNote} of={Columns} />
      <Example title={t.rowActions} note={t.rowActionsNote} of={Actions} />
      <Example title={t.own} note={t.ownNote} ground="desk" of={Settings} />
      <Example
        title={t.actions}
        note={t.actionsNote}
        ground="desk"
        of={Documents}
      />
    </Examples>
  );
}
