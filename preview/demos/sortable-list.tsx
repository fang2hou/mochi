import { Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SortableList } from "../../registry/ui/sortable-list";
import { Switch } from "../../registry/ui/switch";
import {
  defineTexts,
  type DemoMeta,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "並べ替えリスト", zh: "可排序列表", en: "Sortable list" },
  group: "data",
};

export const texts = defineTexts({
  ja: {
    agenda: "会議の議題",
    agendaNote:
      "つまみをドラッグするか、つまみにフォーカスして矢印キーで動かします。",
    fixedRow: "動かせない行",
    fixedRowNote: "固定した行はその場に残り、ほかの行だけが入れ替わります。",
    controls: "高さの違う行と操作ボタン",
    scrolling: "スクロールする一覧",
    scrollingNote: "端の近くまでドラッグすると、一覧が続けてスクロールします。",
    agendaName: "議題",
    budget: "来期の予算",
    hiring: "採用の進み具合",
    office: "オフィスの移転",
    questions: "質疑応答",
    min5: "5分",
    min10: "10分",
    min15: "15分",
    min20: "20分",
    columnsName: "書き出す列",
    name: "氏名",
    team: "部署",
    mail: "メールアドレス",
    joined: "入社日",
    firstDayName: "初日の準備",
    laptop: "パソコンの受け取り",
    laptopNote: "3階の窓口で",
    tour: "社内の案内",
    lunch: "チームでランチ",
    lunchNote: "正午に1階で集合",
    required: (step: string) => `「${step}」を必須にする`,
    remove: (step: string) => `「${step}」を削除`,
    visitName: "今日の訪問先",
    station: "駅前の書店",
    bakery: "坂の上のパン屋",
    clinic: "中央クリニック",
    school: "みどり小学校",
    library: "市立図書館",
    florist: "角の花屋",
    museum: "郷土資料館",
    cafe: "川沿いの喫茶店",
  },
  zh: {
    agenda: "会议议程",
    agendaNote: "拖动把手调整顺序，也可以选中把手后用方向键移动。",
    fixedRow: "固定的行",
    fixedRowNote: "固定的行留在原位，只有其他行会互换位置。",
    controls: "高度不同、带操作的行",
    scrolling: "可滚动的列表",
    scrollingNote: "拖到边缘附近时，列表会继续滚动。",
    agendaName: "议程",
    budget: "下季度预算",
    hiring: "招聘进展",
    office: "办公室搬迁",
    questions: "提问环节",
    min5: "5 分钟",
    min10: "10 分钟",
    min15: "15 分钟",
    min20: "20 分钟",
    columnsName: "导出的列",
    name: "姓名",
    team: "部门",
    mail: "邮箱",
    joined: "入职日期",
    firstDayName: "入职第一天",
    laptop: "领取电脑",
    laptopNote: "在三楼服务台",
    tour: "参观办公室",
    lunch: "和团队吃午饭",
    lunchNote: "中午在一楼集合",
    required: (step: string) => `将“${step}”设为必做`,
    remove: (step: string) => `删除“${step}”`,
    visitName: "今天的拜访顺序",
    station: "车站旁的书店",
    bakery: "坡上的面包房",
    clinic: "中心诊所",
    school: "绿地小学",
    library: "市图书馆",
    florist: "街角花店",
    museum: "地方博物馆",
    cafe: "河边咖啡馆",
  },
  en: {
    agenda: "Meeting agenda",
    agendaNote: "Drag a grip, or focus it and use the arrow keys.",
    fixedRow: "Fixed row",
    fixedRowNote: "A fixed row stays put while the others trade places.",
    controls: "Controls and rows of different heights",
    scrolling: "In a scrolling list",
    scrollingNote: "Drag a row near the edge and the list keeps scrolling.",
    agendaName: "Agenda",
    budget: "Budget for next quarter",
    hiring: "Hiring update",
    office: "Office move",
    questions: "Questions",
    min5: "5 min",
    min10: "10 min",
    min15: "15 min",
    min20: "20 min",
    columnsName: "Columns to export",
    name: "Name",
    team: "Team",
    mail: "Email address",
    joined: "Start date",
    firstDayName: "First day",
    laptop: "Pick up the laptop",
    laptopNote: "At the desk on floor 3",
    tour: "Tour of the office",
    lunch: "Lunch with the team",
    lunchNote: "Meet downstairs at noon",
    required: (step: string) => `Make “${step}” required`,
    remove: (step: string) => `Remove “${step}”`,
    visitName: "Today’s visits",
    station: "Bookshop by the station",
    bakery: "Hilltop bakery",
    clinic: "Central clinic",
    school: "Green Lane school",
    library: "City library",
    florist: "Corner florist",
    museum: "Local history museum",
    cafe: "Riverside café",
  },
});

function Agenda() {
  const t = useTexts(texts);
  const [topics, setTopics] = useState([
    { id: "budget", title: t.budget, length: t.min20 },
    { id: "hiring", title: t.hiring, length: t.min10 },
    { id: "office", title: t.office, length: t.min15 },
    { id: "questions", title: t.questions, length: t.min5 },
  ]);
  return (
    <SortableList
      label={t.agendaName}
      items={topics}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setTopics}
      style={{ width: 360 }}
    >
      {({ title, length }) => (
        <>
          <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          <span
            className="ui-tabular"
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              whiteSpace: "nowrap",
            }}
          >
            {length}
          </span>
        </>
      )}
    </SortableList>
  );
}

function FixedRow() {
  const t = useTexts(texts);
  const [columns, setColumns] = useState([
    { id: "name", title: t.name },
    { id: "team", title: t.team },
    { id: "mail", title: t.mail },
    { id: "joined", title: t.joined },
  ]);
  return (
    <SortableList
      label={t.columnsName}
      items={columns}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      isFixed={({ id }) => id === "name"}
      onItemsChange={setColumns}
      style={{ width: 280 }}
    >
      {({ title }) => title}
    </SortableList>
  );
}

function WithControls() {
  const t = useTexts(texts);
  const [steps, setSteps] = useState([
    { id: "laptop", title: t.laptop, note: t.laptopNote, isRequired: true },
    { id: "tour", title: t.tour, isRequired: false },
    { id: "lunch", title: t.lunch, note: t.lunchNote, isRequired: false },
  ]);
  return (
    <SortableList
      label={t.firstDayName}
      items={steps}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setSteps}
      style={{ width: 360 }}
    >
      {({ id, title, note, isRequired }) => (
        <>
          <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
            <span>{title}</span>
            {note !== undefined && (
              <span
                style={{
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                {note}
              </span>
            )}
          </span>
          <Switch
            size="small"
            label={t.required(title)}
            checked={isRequired}
            onCheckedChange={(checked) =>
              setSteps((all) =>
                all.map((each) =>
                  each.id === id ? { ...each, isRequired: checked } : each,
                ),
              )
            }
          />
          <IconButton
            label={t.remove(title)}
            size="compact"
            tone="plain"
            tooltip={false}
            disabled={steps.length === 1}
            onClick={() =>
              setSteps((all) => all.filter((each) => each.id !== id))
            }
          >
            <Icon icon={Trash2} />
          </IconButton>
        </>
      )}
    </SortableList>
  );
}

function Scrolling() {
  const t = useTexts(texts);
  const [visits, setVisits] = useState([
    { id: "station", title: t.station },
    { id: "bakery", title: t.bakery },
    { id: "clinic", title: t.clinic },
    { id: "school", title: t.school },
    { id: "library", title: t.library },
    { id: "florist", title: t.florist },
    { id: "museum", title: t.museum },
    { id: "cafe", title: t.cafe },
  ]);
  return (
    <ScrollArea style={{ width: 320, height: 240 }}>
      <SortableList
        label={t.visitName}
        items={visits}
        itemKey={({ id }) => id}
        itemName={({ title }) => title}
        onItemsChange={setVisits}
        style={{ padding: "var(--space-4) var(--space-8) var(--space-8)" }}
      >
        {({ title }, index) => (
          <>
            <span
              className="ui-tabular"
              style={{ minWidth: "1.2em", color: "var(--color-text-3)" }}
            >
              {index + 1}
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          </>
        )}
      </SortableList>
    </ScrollArea>
  );
}

export default function SortableListDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.agenda} note={t.agendaNote} of={Agenda} />
      <Example title={t.fixedRow} note={t.fixedRowNote} of={FixedRow} />
      <Example title={t.controls} of={WithControls} />
      <Example title={t.scrolling} note={t.scrollingNote} of={Scrolling} />
    </Examples>
  );
}
