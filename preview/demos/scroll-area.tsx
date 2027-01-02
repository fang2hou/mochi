import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import {
  List,
  ListCell,
  ListHeader,
  ListItem,
  ListRow,
  ListText,
} from "../../registry/ui/list";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { Switch } from "../../registry/ui/switch";
import { TextMorph } from "../../registry/ui/text-morph";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "スクロールエリア", zh: "滚动区域", en: "Scroll area" },
  group: "layout",
};

export const texts = defineTexts({
  ja: {
    shrinking: "内容が収まるとき",
    coloured: "色付きの背景",
    sideways: "横スクロール",
    wheel: "ホイールで横スクロール",
    wheelNote:
      "縦ホイールだけのマウスでも横に動かせます。端まで進むと、続きはページのスクロールになります。",
    wheelSwitch: "ホイールで横に動かす",
    fades: "縦スクロール",
    fadesNote:
      "本文とスクロールバーは重ならず、続きがある端には最初からフェードが表示されます。",
    header: "固定ヘッダーと横スクロール",
    headerNote:
      "ヘッダーは縦には固定され、横には本文と一緒にスクロールします。",
    p1: "本日の打ち合わせでは、来春の公開に向けた全体の進め方を確認しました。",
    p2: "画面の設計は年内に固め、年明けから開発に入ります。",
    p3: "問い合わせの窓口は一本化し、返信は一営業日以内を目安とします。",
    p4: "費用は月額と初期費用に分け、契約は年度ごとに更新します。",
    p5: "移行の対象は直近三年分とし、それより前の記録は別途保管します。",
    p6: "利用者向けの説明会を二回開き、録画を後日共有します。",
    p7: "公開後の一か月は、毎週木曜日に状況を確認する場を設けます。",
    p8: "次回は設計の初稿をもとに、画面ごとの優先順位を決めます。",
    d1: "受発注システムの刷新",
    d2: "店舗アプリの改修",
    d3: "社内ポータルの移行",
    d4: "分析基盤の構築",
    d5: "予約サイトの多言語化",
    d6: "勤怠管理の見直し",
    d7: "請求書の電子化",
    d8: "在庫連携の自動化",
    d9: "会員基盤の統合",
    d10: "問い合わせ窓口の一本化",
    all: "全文を表示",
    three: "3段落だけ表示",
    sent: "見積もりを送付済み",
    arranging: "日程を調整中",
    active: "進行中",
    preparing: "準備中",
    name: "案件名",
    updated: "更新日",
    owner: "担当",
    progress: "状況",
    state: "状態",
    day: (day: number) => `12月${day}日`,
    teams: ["営業第1部", "営業第2部", "営業第3部"],
  },
  zh: {
    shrinking: "内容高度变化",
    coloured: "有色背景",
    sideways: "横向滚动",
    wheel: "用滚轮横向滚动",
    wheelNote: "只有竖向滚轮的鼠标也能横向滚动；滚到尽头后，继续滚动的是页面。",
    wheelSwitch: "滚轮横向滚动",
    fades: "边缘渐隐与滚动条",
    fadesNote: "上下边缘自动渐隐，右侧为滚动条留出空间，不遮挡正文。",
    header: "吸顶表头与横向滚动",
    headerNote: "纵向滚动时表头固定在顶部，横向滚动时与表格同步移动。",
    p1: "今天的会上定了明年春季上线的大致安排。",
    p2: "界面设计年底前定稿，元旦后开始开发。",
    p3: "统一客户咨询入口，尽量在一个工作日内回复。",
    p4: "费用分为月费和初始费用，合同每年续签。",
    p5: "只迁移最近三年的数据，更早的归档保存。",
    p6: "面向客户办两场说明会，会后提供录像回放。",
    p7: "上线后第一个月，每周四开会跟进情况。",
    p8: "下次开会对照设计初稿，排一下各个页面的开发优先级。",
    d1: "订单系统更新",
    d2: "门店应用改造",
    d3: "内部门户迁移",
    d4: "搭建分析平台",
    d5: "预约网站多语言化",
    d6: "调整考勤管理",
    d7: "发票电子化",
    d8: "库存对接自动化",
    d9: "会员系统整合",
    d10: "统一客服入口",
    all: "显示全文",
    three: "只显示 3 段",
    sent: "报价已发送",
    arranging: "正在协调日程",
    active: "进行中",
    preparing: "准备中",
    name: "项目名称",
    updated: "更新日期",
    owner: "负责部门",
    progress: "进展",
    state: "状态",
    day: (day: number) => `12 月 ${day} 日`,
    teams: ["销售一部", "销售二部", "销售三部"],
  },
  en: {
    shrinking: "Dynamic height",
    coloured: "Tinted background",
    sideways: "Horizontal",
    wheel: "Scroll sideways with the wheel",
    wheelNote:
      "A mouse with only a vertical wheel can move the strip. At either end, the page scrolls on.",
    wheelSwitch: "Wheel scrolls sideways",
    fades: "Fade masks and scrollbar",
    fadesNote: "",
    header: "Sticky header with horizontal scroll",
    headerNote:
      "The header stays pinned at the top while scrolling vertically and moves with the columns horizontally.",
    p1: "Today we reviewed the full roadmap for next spring’s launch.",
    p2: "Design wraps up this year, and engineering starts in January.",
    p3: "Questions go to one address and get an answer within one business day.",
    p4: "Pricing includes a one-time setup fee and a monthly fee, and the contract renews each year.",
    p5: "We’ll migrate the last three years of data and archive older records.",
    p6: "We’ll run two training sessions and share the recordings afterward.",
    p7: "For the first month post-launch, we’ll hold weekly Thursday check-ins.",
    p8: "In our next session, we’ll decide which screens to build first.",
    d1: "Order management system",
    d2: "Store app redesign",
    d3: "Intranet migration",
    d4: "Analytics platform",
    d5: "Booking site localization",
    d6: "Time tracking audit",
    d7: "Paperless invoicing",
    d8: "Automated inventory sync",
    d9: "Unified member portal",
    d10: "Shared support inbox",
    all: "Show all",
    three: "Show three paragraphs",
    sent: "Quote sent",
    arranging: "Scheduling",
    active: "Active",
    preparing: "Upcoming",
    name: "Project",
    updated: "Updated",
    owner: "Owner",
    progress: "Progress",
    state: "Status",
    day: (day: number) => `Dec ${day}`,
    teams: ["Sales team 1", "Sales team 2", "Sales team 3"],
  },
});

const paragraph = {
  margin: 0,
  paddingBlock: "var(--space-4)",
  lineHeight: "var(--leading-heading)",
} as const;

function Basic() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 360, height: 240 }}>
      <ScrollArea style={{ height: "100%" }}>
        <p style={paragraph}>{t.p1}</p>
        <p style={paragraph}>{t.p2}</p>
        <p style={paragraph}>{t.p3}</p>
        <p style={paragraph}>{t.p4}</p>
        <p style={paragraph}>{t.p5}</p>
        <p style={paragraph}>{t.p6}</p>
        <p style={paragraph}>{t.p7}</p>
        <p style={paragraph}>{t.p8}</p>
      </ScrollArea>
    </Card>
  );
}

function Shrinking() {
  const t = useTexts(texts);
  const [all, setAll] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 360, maxWidth: "100%", height: 240 }}>
        <ScrollArea style={{ height: "100%" }}>
          <p style={paragraph}>{t.p1}</p>
          <p style={paragraph}>{t.p2}</p>
          <p style={paragraph}>{t.p3}</p>
          {all && (
            <>
              <p style={paragraph}>{t.p4}</p>
              <p style={paragraph}>{t.p5}</p>
              <p style={paragraph}>{t.p6}</p>
              <p style={paragraph}>{t.p7}</p>
              <p style={paragraph}>{t.p8}</p>
            </>
          )}
        </ScrollArea>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setAll(!all)}>
        <TextMorph
          text={all ? t.three : t.all}
          variants={[t.three, t.all]}
          align="center"
        />
      </Button>
    </div>
  );
}

function OnColour() {
  const t = useTexts(texts);
  return (
    <Card tone="accent" style={{ width: 360, height: 240 }}>
      <ScrollArea style={{ height: "100%" }}>
        <p style={paragraph}>{t.p1}</p>
        <p style={paragraph}>{t.p2}</p>
        <p style={paragraph}>{t.p3}</p>
        <p style={paragraph}>{t.p4}</p>
        <p style={paragraph}>{t.p5}</p>
        <p style={paragraph}>{t.p6}</p>
        <p style={paragraph}>{t.p7}</p>
        <p style={paragraph}>{t.p8}</p>
      </ScrollArea>
    </Card>
  );
}

function Sideways() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 360 }}>
      <ScrollArea horizontal>
        <div
          style={{
            display: "flex",
            gap: "var(--group-gap)",
            width: "max-content",
          }}
        >
          <Badge>{t.d1}</Badge>
          <Badge>{t.d2}</Badge>
          <Badge>{t.d3}</Badge>
          <Badge>{t.d4}</Badge>
          <Badge>{t.d5}</Badge>
          <Badge>{t.d6}</Badge>
          <Badge>{t.d7}</Badge>
          <Badge>{t.d8}</Badge>
        </div>
      </ScrollArea>
    </Card>
  );
}

function WithWheel() {
  const t = useTexts(texts);
  const [isOn, setIsOn] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <FormControlLabel
        control={<Switch checked={isOn} onCheckedChange={setIsOn} />}
      >
        {t.wheelSwitch}
      </FormControlLabel>
      <Card>
        <ScrollArea horizontal wheelSideways={isOn}>
          <div
            style={{
              display: "flex",
              gap: "var(--group-gap)",
              width: "max-content",
            }}
          >
            <Badge>{t.d1}</Badge>
            <Badge>{t.d2}</Badge>
            <Badge>{t.d3}</Badge>
            <Badge>{t.d4}</Badge>
            <Badge>{t.d5}</Badge>
            <Badge>{t.d6}</Badge>
            <Badge>{t.d7}</Badge>
            <Badge>{t.d8}</Badge>
          </div>
        </ScrollArea>
      </Card>
    </div>
  );
}

const layout = {
  columns: "minmax(200px, 2fr) 120px 140px 220px 96px",
};

function Projects() {
  const t = useTexts(texts);
  const teams = t.teams;
  const projects = [
    t.d1,
    t.d2,
    t.d3,
    t.d4,
    t.d5,
    t.d6,
    t.d7,
    t.d8,
    t.d9,
    t.d10,
  ];
  return (
    <Card style={{ width: 720, height: 380 }}>
      <ScrollArea
        horizontal
        style={{ height: "100%" }}
        header={
          <ListHeader {...layout}>
            <span>{t.name}</span>
            <span>{t.updated}</span>
            <span>{t.owner}</span>
            <span>{t.progress}</span>
            <span>{t.state}</span>
          </ListHeader>
        }
      >
        <List divided {...layout}>
          {projects.map((project, index) => {
            const active = index % 2 === 0;
            return (
              <ListItem key={project}>
                <ListRow>
                  <ListText title={project} />
                  <ListCell>{t.day(index + 3)}</ListCell>
                  <ListCell>{teams[index % 3]}</ListCell>
                  <ListCell>{active ? t.sent : t.arranging}</ListCell>
                  <ListCell>
                    <Badge size="row" tone={active ? "success" : "neutral"}>
                      {active ? t.active : t.preparing}
                    </Badge>
                  </ListCell>
                </ListRow>
              </ListItem>
            );
          })}
        </List>
      </ScrollArea>
    </Card>
  );
}

export default function ScrollAreaDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.fades} note={t.fadesNote} ground="desk" of={Basic} />
      <Example title={t.shrinking} ground="desk" of={Shrinking} />
      <Example title={t.coloured} ground="desk" of={OnColour} />
      <Example title={t.sideways} ground="desk" of={Sideways} />
      <Example
        title={t.wheel}
        note={t.wheelNote}
        ground="desk"
        of={WithWheel}
      />
      <Example
        title={t.header}
        note={t.headerNote}
        ground="desk"
        of={Projects}
      />
    </Examples>
  );
}
