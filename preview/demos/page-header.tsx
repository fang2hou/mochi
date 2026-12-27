import { BookOpen, CircleQuestionMark, FileText, Settings } from "lucide-react";
import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button, IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "../../registry/ui/page-header";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ページヘッダー", zh: "页头", en: "Page header" },
  group: "layout",
  order: 11,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    emptyTitle: "未入力のとき",
    loadingTitle: "読み込み中",
    narrowTitle: "長いタイトルの省略",
    places: "ナビゲーションとアクション",
    placesNote: "",
    rename: "タイトルのインライン編集",
    renameNote:
      "タイトルか編集ボタンをクリックして変更でき、Enter で保存、Esc でキャンセルします。",
    narrow: "読み込み中と狭い画面",
    narrowNote: "タイトルが先に省略され、バッジは常に全体が表示されます。",
    help: "ヘルプ",
    settings: "設定",
    title: "導入に向けた打ち合わせ",
    knowledge: "ナレッジ",
    switch: "画面の切り替え",
    all: "すべて",
    preparing: "準備中",
    untitled: "名称未設定",
    long: "来期の採用計画と新入社員研修のスケジュール案",
    check: "要確認",
  },
  zh: {
    basic: "基本用法",
    emptyTitle: "空标题占位",
    loadingTitle: "加载中",
    narrowTitle: "窄屏",
    places: "居中导航",
    placesNote: "标题在左、操作在右，中间放切换视图的导航。",
    rename: "行内重命名",
    renameNote: "点击标题或编辑图标即可改名，按 Enter 保存，Esc 取消。",
    narrow: "加载与窄屏",
    narrowNote: "空间不够时优先省略标题，旁边的状态徽标完整保留。",
    help: "帮助",
    settings: "设置",
    title: "上线准备会",
    knowledge: "知识库",
    switch: "切换页面",
    all: "全部",
    preparing: "准备中",
    untitled: "未命名",
    long: "下一季度各部门招聘名额与新员工培训安排讨论会",
    check: "待确认",
  },
  en: {
    basic: "Basic",
    emptyTitle: "Untitled state",
    loadingTitle: "Loading",
    narrowTitle: "Narrow",
    places: "With navigation and actions",
    placesNote: "",
    rename: "Inline rename",
    renameNote:
      "Click the title or edit button to rename. Enter saves, Esc cancels.",
    narrow: "Loading and narrow",
    narrowNote:
      "In narrow spaces, the title truncates first so the status badge stays readable.",
    help: "Help",
    settings: "Settings",
    title: "Launch plan",
    knowledge: "Docs",
    switch: "Switch view",
    all: "All",
    preparing: "Upcoming",
    untitled: "Untitled",
    long: "Q2 engineering hiring plan and onboarding schedule",
    check: "Needs review",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title={t.knowledge} />
      </PageHeader>
    </div>
  );
}

function FixedPlaces() {
  const t = useTexts(texts);
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title={t.knowledge} />
        <PageHeaderNav aria-label={t.switch}>
          <Button tone="quiet" size="small">
            {t.all}
          </Button>
        </PageHeaderNav>
        <PageHeaderActions>
          <IconButton label={t.help} tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label={t.settings} tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}

function Renaming() {
  const t = useTexts(texts);
  const [title, setTitle] = useState(t.title);
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          status={<Badge tone="accent">{t.preparing}</Badge>}
          maxLength={100}
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}

function Untitled() {
  const t = useTexts(texts);
  const [title, setTitle] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          placeholder={t.untitled}
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}

function Loading() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={FileText} title={undefined} />
      </PageHeader>
    </div>
  );
}

function Narrow() {
  const t = useTexts(texts);
  return (
    <div style={{ width: 520 }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={t.long}
          status={<Badge tone="warning">{t.check}</Badge>}
        />
        <PageHeaderActions>
          <IconButton label={t.help} tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label={t.settings} tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}

export default function PageHeaderDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} flush of={Basic} />
      <Example title={t.places} note={t.placesNote} flush of={FixedPlaces} />
      <Example title={t.rename} note={t.renameNote} flush of={Renaming} />
      <Example title={t.emptyTitle} flush of={Untitled} />
      <Example title={t.loadingTitle} flush of={Loading} />
      <Example title={t.narrowTitle} note={t.narrowNote} flush of={Narrow} />
    </Examples>
  );
}
