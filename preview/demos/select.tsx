import { type CSSProperties, useState } from "react";
import {
  BookOpen,
  Calendar,
  FileText,
  Globe,
  Lock,
  UsersRound,
} from "lucide-react";
import { Badge } from "../../registry/ui/badge";
import { Icon } from "../../registry/ui/icon";
import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "../../registry/ui/select";
import {
  Example,
  Examples,
  Variants,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "セレクト", zh: "选择器", en: "Select" },
  group: "choices",
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    placeholder: "プレースホルダー",
    invalid: "エラー",
    disabled: "無効",
    tag: "バッジ付き",
    sizes: "サイズ",
    views: {
      week: "週ごと",
      month: "月ごと",
      quarter: "四半期ごと",
      year: "年ごと",
    },
    period: "表示期間",
    choosePeriod: "期間を選択",
    iconText: "アイコンと説明",
    mine: "自分だけ",
    mineNote: "ほかの人には表示されません",
    team: "チームの全員",
    teamNote: "チームに参加した人が編集できます",
    link: "リンクを知っている人",
    linkNote: "ログインしなくても閲覧できます",
    scope: "公開範囲",
    long: "長い選択肢",
    minutes: "議事録",
    plan: "企画書",
    report: "週次の報告",
    longReport:
      "社外との打ち合わせ後に決定事項とタスクを社内へ共有する報告書テンプレート",
    template: "テンプレート",
    usual: "デフォルト",
    groups: "グループ分け",
    zone: "タイムゾーン",
    asia: "アジア",
    europe: "ヨーロッパ",
    america: "北アメリカ",
    tokyo: "東京、大阪、札幌",
    seoul: "ソウル",
    shanghai: "北京、上海、香港",
    singapore: "シンガポール、クアラルンプール",
    london: "ロンドン、ダブリン",
    paris: "パリ、ベルリン、マドリード",
    newyork: "ニューヨーク、トロント",
    losangeles: "ロサンゼルス、バンクーバー",
    many: "選択肢が多い場合",
    startTime: "開始時刻",
    oclock: "時",
    scene: "複数選択",
    sceneNote:
      "multiple を指定すると複数選べるようになり、選択してもメニューは閉じません。",
    filter: "種類で絞り込む",
    all: "すべての種類",
    comma: "、",
    document: "文書",
    event: "予定",
    note: "ノート",
    noOptions: "選択肢なし",
    place: "場所",
    choosePlace: "場所を選択",
    noPlace: "利用できる場所がありません",
    north: "北館 3階 会議室",
    south: "南館 1階 応接室",
    online: "オンライン",
    light: "ライト",
    standard: "スタンダード",
    enterprise: "エンタープライズ",
    p3: "3名",
    p20: "20名",
    p100: "100名",
    unlimited: "無制限",
    perMonth: "1か月あたり",
    price: "料金",
    storage: "容量",
    people: "人数",
    nextBill: "次回の請求",
    prices: {
      light: "¥980",
      standard: "¥2,400",
      team: "¥7,800",
      enterprise: "¥24,000",
    },
    compare: "プランの比較",
    compareNote:
      "各選択肢の料金や人数が列で揃って並ぶため、開いたまま数値を比較できます。",
    teamPlan: "チーム",
    contract: "契約プラン",
    basicNote:
      "単純な一覧は options に配列で渡し、グループ化・複数選択・カスタム行では SelectItem を並べます。",
  },
  zh: {
    basic: "基本用法",
    placeholder: "占位提示",
    invalid: "校验未通过",
    disabled: "禁用",
    tag: "带徽标",
    sizes: "尺寸",
    views: { week: "按周", month: "按月", quarter: "按季度", year: "按年" },
    period: "查看周期",
    choosePeriod: "选择周期",
    iconText: "带图标和说明",
    mine: "仅自己",
    mineNote: "其他人看不到",
    team: "团队所有人",
    teamNote: "团队成员可编辑",
    link: "获得链接的人",
    linkNote: "无需登录即可查看",
    scope: "可见范围",
    long: "长选项",
    minutes: "会议纪要",
    plan: "策划案",
    report: "周报",
    longReport:
      "和客户开完会后发在公司内部的详细报告，整理会上定下的事和后续待办",
    template: "模板",
    usual: "默认",
    groups: "分组",
    zone: "时区",
    asia: "亚洲",
    europe: "欧洲",
    america: "北美洲",
    tokyo: "东京、大阪、札幌",
    seoul: "首尔",
    shanghai: "北京、上海、香港",
    singapore: "新加坡、吉隆坡",
    london: "伦敦、都柏林",
    paris: "巴黎、柏林、马德里",
    newyork: "纽约、多伦多",
    losangeles: "洛杉矶、温哥华",
    many: "大量选项",
    startTime: "开始时间",
    oclock: ":00",
    scene: "多选筛选",
    sceneNote: "多选时点选后菜单不会收起，可以连续勾选。",
    filter: "按类型筛选",
    all: "全部类型",
    comma: "、",
    document: "文档",
    event: "日程",
    note: "笔记",
    noOptions: "无可用选项",
    place: "地点",
    choosePlace: "选择地点",
    noPlace: "暂无可用地点",
    north: "北区 3 楼会议室",
    south: "南区 1 楼接待室",
    online: "线上",
    light: "轻量版",
    standard: "标准版",
    enterprise: "企业版",
    p3: "3 人",
    p20: "20 人",
    p100: "100 人",
    unlimited: "不限",
    perMonth: "每月",
    price: "价格",
    storage: "容量",
    people: "人数",
    nextBill: "下次账单",
    prices: {
      light: "¥980",
      standard: "¥2,400",
      team: "¥7,800",
      enterprise: "¥24,000",
    },
    compare: "套餐对比",
    compareNote: "选项内的多列数据会自动对齐，方便对比。",
    teamPlan: "团队版",
    contract: "套餐",
    basicNote:
      "简单列表可向 options 传数组；分组、多选或自定义行请写 SelectItem。",
  },
  en: {
    basic: "Basic",
    placeholder: "Placeholder",
    invalid: "Invalid",
    disabled: "Disabled",
    tag: "With badge",
    sizes: "Sizes",
    views: {
      week: "Weekly",
      month: "Monthly",
      quarter: "Quarterly",
      year: "Yearly",
    },
    period: "Timeframe",
    choosePeriod: "Select timeframe",
    iconText: "Icon and description",
    mine: "Only me",
    mineNote: "Visible only to you",
    team: "Team members",
    teamNote: "All team members can edit",
    link: "Anyone with the link",
    linkNote: "Anyone can view without signing in",
    scope: "Visibility",
    long: "Long options",
    minutes: "Meeting notes",
    plan: "Proposal",
    report: "Weekly report",
    longReport:
      "Customer QBR follow-up: executive summary, key decisions, and action items",
    template: "Template",
    usual: "Default",
    groups: "Groups",
    zone: "Time zone",
    asia: "Asia",
    europe: "Europe",
    america: "North America",
    tokyo: "Tokyo, Osaka, Sapporo",
    seoul: "Seoul",
    shanghai: "Beijing, Shanghai, Hong Kong",
    singapore: "Singapore, Kuala Lumpur",
    london: "London, Dublin",
    paris: "Paris, Berlin, Madrid",
    newyork: "New York, Toronto",
    losangeles: "Los Angeles, Vancouver",
    many: "Scrollable list",
    startTime: "Start time",
    oclock: ":00",
    scene: "Multi-select filter",
    sceneNote:
      "In multi-select mode, the menu stays open while you pick options.",
    filter: "Filter by type",
    all: "All types",
    comma: ", ",
    document: "Documents",
    event: "Events",
    note: "Notes",
    noOptions: "Empty state",
    place: "Location",
    choosePlace: "Select location",
    noPlace: "No locations available",
    north: "North wing, floor 3",
    south: "South wing, floor 1",
    online: "Online",
    light: "Starter",
    standard: "Standard",
    enterprise: "Enterprise",
    p3: "3",
    p20: "20",
    p100: "100",
    unlimited: "Unlimited",
    perMonth: "Per month",
    price: "Price",
    storage: "Storage",
    people: "Seats",
    nextBill: "Next bill",
    prices: {
      light: "¥980",
      standard: "¥2,400",
      team: "¥7,800",
      enterprise: "¥24,000",
    },
    compare: "Plan comparison",
    compareNote:
      "Pass column values in the options array to line up metrics like seats, storage, and price.",
    teamPlan: "Team",
    contract: "Plan",
    basicNote:
      "Pass a plain list to options. For groups, multi-select, or custom rows, render SelectItem children instead.",
  },
});

function Basic() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label={t.place}
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}

function Placeholder() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ];
  const [room, setRoom] = useState<string>();
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label={t.place}
        placeholder={t.choosePlace}
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}

function NoOptions() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", width: 240 }}>
      <Select
        label={t.place}
        placeholder={t.noPlace}
        value={undefined}
        options={[]}
        onValueChange={() => undefined}
      />
    </div>
  );
}

function Disabled() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ];
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label={t.place}
        disabled
        value="north"
        onValueChange={() => undefined}
        options={rooms}
      />
    </div>
  );
}

function Sizes() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ];
  const [room, setRoom] = useState("north");
  return (
    <Variants by="size" wide>
      <Select
        size="large"
        label={t.place}
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="regular"
        label={t.place}
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="small"
        label={t.place}
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="compact"
        label={t.place}
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
    </Variants>
  );
}

function Invalid() {
  const t = useTexts(texts);
  return (
    <Select items={{ week: t.views.week, month: t.views.month }}>
      <SelectTrigger
        aria-label={t.period}
        data-invalid=""
        style={{ width: 180 }}
      >
        <SelectValue placeholder={t.choosePeriod} />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">{t.views.week}</SelectItem>
        <SelectItem value="month">{t.views.month}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function Descriptions() {
  const t = useTexts(texts);
  return (
    <Select
      items={{ private: t.mine, team: t.team, public: t.link }}
      defaultValue="team"
    >
      <SelectTrigger aria-label={t.scope} style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="private" icon={Lock} description={t.mineNote}>
          {t.mine}
        </SelectItem>
        <SelectItem value="team" icon={UsersRound} description={t.teamNote}>
          {t.team}
        </SelectItem>
        <SelectItem
          value="public"
          icon={Globe}
          description={t.linkNote}
          disabled
        >
          {t.link}
        </SelectItem>
      </SelectContent>
    </Select>
  );
}

function WithTag() {
  const t = useTexts(texts);
  return (
    <Select
      items={{ minutes: t.minutes, plan: t.plan, report: t.report }}
      defaultValue="minutes"
    >
      <SelectTrigger aria-label={t.template} style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="minutes" tag={<Badge>{t.usual}</Badge>}>
          {t.minutes}
        </SelectItem>
        <SelectItem value="plan">{t.plan}</SelectItem>
        <SelectItem value="report">{t.report}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function LongOption() {
  const t = useTexts(texts);
  return (
    <Select
      items={{ report: t.report, long: t.longReport }}
      defaultValue="long"
    >
      <SelectTrigger aria-label={t.template} style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="report">{t.report}</SelectItem>
        <SelectItem value="long">{t.longReport}</SelectItem>
      </SelectContent>
    </Select>
  );
}

function Groups() {
  const t = useTexts(texts);
  return (
    <Select
      items={{
        tokyo: t.tokyo,
        seoul: t.seoul,
        shanghai: t.shanghai,
        singapore: t.singapore,
        london: t.london,
        paris: t.paris,
        newyork: t.newyork,
        losangeles: t.losangeles,
      }}
      defaultValue="tokyo"
    >
      <SelectTrigger aria-label={t.zone} style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>{t.asia}</SelectGroupLabel>
          <SelectItem value="tokyo">{t.tokyo}</SelectItem>
          <SelectItem value="seoul">{t.seoul}</SelectItem>
          <SelectItem value="shanghai">{t.shanghai}</SelectItem>
          <SelectItem value="singapore">{t.singapore}</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>{t.europe}</SelectGroupLabel>
          <SelectItem value="london">{t.london}</SelectItem>
          <SelectItem value="paris">{t.paris}</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>{t.america}</SelectGroupLabel>
          <SelectItem value="newyork">{t.newyork}</SelectItem>
          <SelectItem value="losangeles">{t.losangeles}</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}

function ManyOptions() {
  const t = useTexts(texts);
  const hours = Object.fromEntries(
    Array.from({ length: 24 }, (_, hour) => [`h${hour}`, hour + t.oclock]),
  );
  return (
    <Select items={hours} defaultValue="h9">
      <SelectTrigger aria-label={t.startTime} style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        style={{ "--option-popup-height": "260px" } as CSSProperties}
      >
        {Object.entries(hours).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

function Plans() {
  const t = useTexts(texts);
  const plans = [
    { value: "light", label: t.light, cells: [t.prices.light, "10 GB", t.p3] },
    {
      value: "standard",
      label: t.standard,
      tag: t.usual,
      cells: [t.prices.standard, "100 GB", t.p20],
    },
    {
      value: "team",
      label: t.teamPlan,
      cells: [t.prices.team, "500 GB", t.p100],
    },
    {
      value: "enterprise",
      label: t.enterprise,
      cells: [t.prices.enterprise, "2 TB", t.unlimited],
    },
  ];
  const [plan, setPlan] = useState("standard");
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <div style={{ display: "grid" }}>
        <strong>{t.contract}</strong>
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          {t.nextBill} {chosen?.cells[0]}
        </span>
      </div>
      <div style={{ display: "grid", width: 220 }}>
        <Select
          label={t.contract}
          align="end"
          value={plan}
          options={plans}
          columns={{ unit: t.perMonth, names: [t.price, t.storage, t.people] }}
          onValueChange={setPlan}
        />
      </div>
    </div>
  );
}

function Multiple() {
  const t = useTexts(texts);
  const kinds = { document: t.document, event: t.event, note: t.note };
  return (
    <Select multiple defaultValue={["document", "event"]} items={kinds}>
      <SelectTrigger
        aria-label={t.filter}
        leading={<Icon icon={FileText} />}
        style={{ width: 280 }}
      >
        <SelectValue>
          {(chosen: readonly (keyof typeof kinds)[]) =>
            chosen.length === 0
              ? t.all
              : chosen.map((kind) => kinds[kind]).join(t.comma)
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="document" icon={FileText}>
          {t.document}
        </SelectItem>
        <SelectItem value="event" icon={Calendar}>
          {t.event}
        </SelectItem>
        <SelectItem value="note" icon={BookOpen}>
          {t.note}
        </SelectItem>
      </SelectContent>
    </Select>
  );
}
export default function SelectDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.placeholder} of={Placeholder} />
      <Example title={t.noOptions} of={NoOptions} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.invalid} of={Invalid} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.iconText} of={Descriptions} />
      <Example title={t.tag} of={WithTag} />
      <Example title={t.long} of={LongOption} />
      <Example title={t.groups} of={Groups} />
      <Example title={t.many} of={ManyOptions} />
      <Example title={t.scene} note={t.sceneNote} of={Multiple} />
      <Example title={t.compare} note={t.compareNote} of={Plans} />
    </Examples>
  );
}
