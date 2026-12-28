import { dayOf, isoOf } from "../../registry/ui/calendar-days";
import { useState } from "react";
import { Button } from "../../registry/ui/button";
import {
  AreaChart,
  BarChart,
  LineChart,
  PieChart,
  Sparkline,
} from "../../registry/ui/chart";
import { StateStrip, type StripDay } from "../../registry/ui/state-strip";
import { StatGroup, StatTile } from "../../registry/ui/stat-tile";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "../../registry/ui/table";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "チャート", zh: "图表", en: "Chart" },
  group: "content",
};

export const texts = defineTexts({
  ja: {
    strip: "日ごとの稼働状況",
    stripNote:
      "すべての日を表示する幅がない場合は、直近の日だけが表示されます。",
    signIn: "サインイン",
    sync: "ファイル同期",
    up: "正常稼働",
    slow: "性能低下",
    down: "サービス停止",
    slowFor: "3時間10分の性能低下",
    downFor: "42分間のサービス停止",
    bars: "棒グラフ",
    barsNote:
      "xKey で横軸のキーを、config で系列を指定します。Date はページの言語に合わせて表記されます。",
    grouped: "集合棒グラフ",
    groupedNote:
      "各系列は色だけでなく模様でも区別でき、矢印キーでデータ間を移動できます。",
    stacked: "積み上げ棒グラフ",
    lines: "折れ線グラフ",
    linesNote:
      "系列ごとに異なるマーカーが付き、valueFormat には Intl.NumberFormat のオプションを渡せます。",
    area: "面グラフ",
    areaNote:
      'style: "currency" を指定すると、大きな金額の目盛りが自動で省略表記になります。',
    shares: "構成比",
    sharesNote: "リングの横に各項目の数値と割合が並びます。",
    newValues: "値の更新",
    newValuesNote:
      "データが変わるとグラフ全体を描き直さず、各点が元の位置から新しい位置へ動きます。",
    inTiles: "数値カード内",
    inRows: "テーブル行内",
    belowZero: "マイナスの値",
    onTheWay: "読み込み中",
    noData: "データなし",
    oneValue: "単一の値",
    ordersByMonth: "月別の注文件数",
    ordersByChannel: "販売チャネル別の注文件数",
    salesByMonth: "月別の売上高",
    replyTime: "平均返信時間",
    orders: "注文件数",
    sales: "売上高",
    web: "オンラインストア",
    shop: "店舗",
    phone: "電話",
    partner: "代理店",
    chat: "チャット",
    mail: "メール",
    visitors: "訪問者数",
    returns: "返品数",
    channel: "チャネル",
    lastWeeks: "過去6週間",
    balance: "会員数の増減",
    showThisYear: "今年を表示",
    showLastYear: "昨年を表示",
    toggleLoading: "読み込み状態を切り替え",
    currency: "JPY",
    scale: 100,
  },
  zh: {
    strip: "每日运行状态",
    stripNote: "空间不足以容纳全部天数时，仅显示最近的日期。",
    signIn: "登录",
    sync: "文件同步",
    up: "运行正常",
    slow: "性能下降",
    down: "服务中断",
    slowFor: "性能下降3小时10分钟",
    downFor: "服务中断42分钟",
    bars: "柱状图",
    barsNote:
      "xKey 指定横轴字段，config 定义数据系列，Date 会按页面语言格式化。",
    grouped: "分组柱状图",
    groupedNote: "每个系列除颜色外还有独立的纹理，可用方向键在数据点之间移动。",
    stacked: "堆叠柱状图",
    lines: "折线图",
    linesNote:
      "每条折线有各自的数据点标记，valueFormat 支持传入 Intl.NumberFormat 的配置项。",
    area: "面积图",
    areaNote: '设置 style: "currency" 后，坐标轴会自动缩写大额数值。',
    shares: "占比环图",
    sharesNote: "环图旁会列出各项的数值与百分比。",
    newValues: "动态数值",
    newValuesNote:
      "数据更新时各数据点会从原位置平滑过渡，而不是重新绘制整张图表。",
    inTiles: "用于指标卡片",
    inRows: "用于表格行",
    belowZero: "负值",
    onTheWay: "加载中",
    noData: "无数据",
    oneValue: "单个数值",
    ordersByMonth: "月度订单量",
    ordersByChannel: "各销售渠道订单量",
    salesByMonth: "月度销售额",
    replyTime: "平均回复时长",
    orders: "订单量",
    sales: "销售额",
    web: "网店",
    shop: "门店",
    phone: "电话",
    partner: "经销商",
    chat: "在线客服",
    mail: "邮件",
    visitors: "访客数",
    returns: "退货量",
    channel: "渠道",
    lastWeeks: "最近 6 周",
    balance: "会员净增",
    showThisYear: "查看今年",
    showLastYear: "查看去年",
    toggleLoading: "切换加载状态",
    currency: "CNY",
    scale: 7,
  },
  en: {
    strip: "Daily status",
    stripNote:
      "When there isn’t room for every day, only the latest days are shown.",
    signIn: "Sign-in",
    sync: "File sync",
    up: "Operational",
    slow: "Degraded",
    down: "Outage",
    slowFor: "Slow for 3 h 10 min",
    downFor: "Down for 42 min",
    bars: "Bar chart",
    barsNote:
      "xKey sets the field along the axis and config defines the series; Date values follow the page locale.",
    grouped: "Grouped bars",
    groupedNote:
      "Each series pairs its color with a distinct pattern, and arrow keys move from point to point.",
    stacked: "Stacked bars",
    lines: "Line chart",
    linesNote:
      "Each line uses its own marker shape, and valueFormat accepts Intl.NumberFormat options.",
    area: "Area chart",
    areaNote:
      'With style: "currency", the axis shortens large amounts automatically.',
    shares: "Part-to-whole",
    sharesNote: "Each slice’s amount and percentage sit beside the ring.",
    newValues: "Updating values",
    newValuesNote:
      "Incoming data moves each point from where it stood instead of redrawing from scratch.",
    inTiles: "In stat cards",
    inRows: "In table rows",
    belowZero: "Negative values",
    onTheWay: "Loading state",
    noData: "Empty state",
    oneValue: "Single data point",
    ordersByMonth: "Orders by month",
    ordersByChannel: "Orders by sales channel",
    salesByMonth: "Sales by month",
    replyTime: "Average reply time",
    orders: "Orders",
    sales: "Sales",
    web: "Online store",
    shop: "Retail stores",
    phone: "Phone",
    partner: "Resellers",
    chat: "Live chat",
    mail: "Email",
    visitors: "Visitors",
    returns: "Returns",
    channel: "Channel",
    lastWeeks: "Last 6 weeks",
    balance: "Net member change",
    showThisYear: "Show this year",
    showLastYear: "Show last year",
    toggleLoading: "Toggle loading",
    currency: "USD",
    scale: 1,
  },
});

function Bars() {
  const t = useTexts(texts);
  return (
    <BarChart
      label={t.ordersByMonth}
      xKey="month"
      xFormat={{ month: "short" }}
      config={{ orders: { label: t.orders } }}
      data={[
        { month: new Date(2026, 0), orders: 186 },
        { month: new Date(2026, 1), orders: 245 },
        { month: new Date(2026, 2), orders: 237 },
        { month: new Date(2026, 3), orders: 173 },
        { month: new Date(2026, 4), orders: 309 },
        { month: new Date(2026, 5), orders: 264 },
      ]}
    />
  );
}

function Grouped() {
  const t = useTexts(texts);
  return (
    <BarChart
      label={t.ordersByMonth}
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: t.web },
        shop: { label: t.shop },
        phone: { label: t.phone },
      }}
      data={[
        { month: new Date(2026, 0), web: 186, shop: 120, phone: 48 },
        { month: new Date(2026, 1), web: 245, shop: 132, phone: 52 },
        { month: new Date(2026, 2), web: 237, shop: 151, phone: 40 },
        { month: new Date(2026, 3), web: 173, shop: 190, phone: 37 },
        { month: new Date(2026, 4), web: 309, shop: 164, phone: 45 },
      ]}
    />
  );
}

function Stacked() {
  const t = useTexts(texts);
  return (
    <BarChart
      stacked
      label={t.ordersByMonth}
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: t.web },
        shop: { label: t.shop },
        phone: { label: t.phone },
      }}
      data={[
        { month: new Date(2026, 0), web: 186, shop: 120, phone: 48 },
        { month: new Date(2026, 1), web: 245, shop: 132, phone: 52 },
        { month: new Date(2026, 2), web: 237, shop: 151, phone: 40 },
        { month: new Date(2026, 3), web: 173, shop: 190, phone: 37 },
        { month: new Date(2026, 4), web: 309, shop: 164, phone: 45 },
        { month: new Date(2026, 5), web: 264, shop: 178, phone: 61 },
      ]}
    />
  );
}

function Lines() {
  const t = useTexts(texts);
  return (
    <LineChart
      label={t.replyTime}
      xKey="week"
      valueFormat={{ style: "unit", unit: "minute", unitDisplay: "narrow" }}
      config={{
        chat: { label: t.chat },
        mail: { label: t.mail },
        phone: { label: t.phone },
      }}
      data={[
        { week: new Date(2026, 3, 6), chat: 12, mail: 48, phone: 26 },
        { week: new Date(2026, 3, 13), chat: 14, mail: 44, phone: 24 },
        { week: new Date(2026, 3, 20), chat: 9, mail: 51, phone: 27 },
        { week: new Date(2026, 3, 27), chat: 8, mail: 39, phone: 21 },
        { week: new Date(2026, 4, 4), chat: 11, mail: 33, phone: 22 },
        { week: new Date(2026, 4, 11), chat: 7, mail: 30, phone: 18 },
        { week: new Date(2026, 4, 18), chat: 6, mail: 28, phone: 19 },
      ]}
    />
  );
}

function Area() {
  const t = useTexts(texts);
  return (
    <AreaChart
      label={t.salesByMonth}
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{
        style: "currency",
        currency: t.currency,
        maximumFractionDigits: 0,
      }}
      config={{ sales: { label: t.sales } }}
      data={[
        { month: new Date(2026, 0), sales: 41200 * t.scale },
        { month: new Date(2026, 1), sales: 38600 * t.scale },
        { month: new Date(2026, 2), sales: 52900 * t.scale },
        { month: new Date(2026, 3), sales: 49100 * t.scale },
        { month: new Date(2026, 4), sales: 63400 * t.scale },
        { month: new Date(2026, 5), sales: 71800 * t.scale },
      ]}
    />
  );
}

function Shares() {
  const t = useTexts(texts);
  return (
    <PieChart
      label={t.ordersByChannel}
      dataKey="orders"
      nameKey="channel"
      totalLabel={t.orders}
      config={{
        web: { label: t.web },
        shop: { label: t.shop },
        phone: { label: t.phone },
        partner: { label: t.partner },
      }}
      data={[
        { channel: "web", orders: 1414 },
        { channel: "shop", orders: 935 },
        { channel: "phone", orders: 283 },
        { channel: "partner", orders: 168 },
      ]}
    />
  );
}

function NewValues() {
  const t = useTexts(texts);
  const [isLastYear, setLastYear] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLastYear(!isLastYear)}
      >
        {isLastYear ? t.showThisYear : t.showLastYear}
      </Button>
      <LineChart
        label={t.ordersByMonth}
        xKey="month"
        xFormat={{ month: "short" }}
        config={{ web: { label: t.web }, shop: { label: t.shop } }}
        data={
          isLastYear
            ? [
                { month: new Date(2026, 0), web: 92, shop: 148 },
                { month: new Date(2026, 1), web: 104, shop: 139 },
                { month: new Date(2026, 2), web: 98, shop: 167 },
                { month: new Date(2026, 3), web: 131, shop: 158 },
                { month: new Date(2026, 4), web: 126, shop: 171 },
                { month: new Date(2026, 5), web: 152, shop: 163 },
              ]
            : [
                { month: new Date(2026, 0), web: 186, shop: 120 },
                { month: new Date(2026, 1), web: 245, shop: 132 },
                { month: new Date(2026, 2), web: 237, shop: 151 },
                { month: new Date(2026, 3), web: 273, shop: 140 },
                { month: new Date(2026, 4), web: 309, shop: 164 },
                { month: new Date(2026, 5), web: 364, shop: 178 },
              ]
        }
      />
    </div>
  );
}

function InTiles() {
  const t = useTexts(texts);
  return (
    <StatGroup style={{ width: "100%", maxWidth: 560 }}>
      <StatTile
        primary
        label={t.orders}
        value="264"
        note={
          <Sparkline
            label={t.orders}
            data={[186, 245, 237, 173, 309, 264]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label={t.visitors}
        value="1,820"
        note={
          <Sparkline
            form="area"
            label={t.visitors}
            data={[1210, 1340, 1290, 1475, 1660, 1820]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label={t.returns}
        value="9"
        note={
          <Sparkline
            form="bar"
            label={t.returns}
            data={[14, 11, 16, 12, 8, 9]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
    </StatGroup>
  );
}

const daysBefore = (count: number) => {
  const day = new Date();
  day.setDate(day.getDate() - count);
  return isoOf(dayOf(day));
};

function StatusDays() {
  const t = useTexts(texts);
  const states = {
    up: { label: t.up, tone: "success" },
    slow: { label: t.slow, tone: "warning" },
    down: { label: t.down, tone: "danger" },
  } as const;
  const signIn = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before === 12) return { day, state: "slow", note: t.slowFor };
    if (before === 41) return { day, state: "down", note: t.downFor };
    return { day, state: "up" };
  });
  const sync = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before > 74) return { day, state: null };
    return before === 5 || before === 6
      ? { day, state: "slow", note: t.slowFor }
      : { day, state: "up" };
  });
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">{t.signIn}</span>
        <StateStrip label={t.signIn} data={signIn} config={states} />
      </div>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">{t.sync}</span>
        <StateStrip label={t.sync} data={sync} config={states} />
      </div>
    </div>
  );
}

function InRows() {
  const t = useTexts(texts);
  return (
    <Table style={{ width: 420 }}>
      <TableHeader>
        <TableRow>
          <TableHead>{t.channel}</TableHead>
          <TableHead>{t.lastWeeks}</TableHead>
          <TableHead numeric>{t.orders}</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">{t.web}</TableHead>
          <TableCell>
            <Sparkline label={t.web} data={[31, 38, 35, 46, 52, 61]} />
          </TableCell>
          <TableCell numeric>263</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">{t.shop}</TableHead>
          <TableCell>
            <Sparkline label={t.shop} data={[44, 40, 42, 37, 39, 36]} />
          </TableCell>
          <TableCell numeric>238</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">{t.phone}</TableHead>
          <TableCell>
            <Sparkline label={t.phone} data={[9, 12, 7, 10, 11, 10]} />
          </TableCell>
          <TableCell numeric>59</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}

function BelowZero() {
  const t = useTexts(texts);
  return (
    <BarChart
      label={t.balance}
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{ signDisplay: "exceptZero" }}
      config={{ change: { label: t.balance } }}
      data={[
        { month: new Date(2026, 0), change: 14 },
        { month: new Date(2026, 1), change: 22 },
        { month: new Date(2026, 2), change: -8 },
        { month: new Date(2026, 3), change: -15 },
        { month: new Date(2026, 4), change: 9 },
        { month: new Date(2026, 5), change: 31 },
      ]}
    />
  );
}

function OnTheWay() {
  const t = useTexts(texts);
  const [isLoading, setLoading] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLoading(!isLoading)}
      >
        {t.toggleLoading}
      </Button>
      <BarChart
        loading={isLoading}
        label={t.ordersByMonth}
        height={200}
        xKey="month"
        xFormat={{ month: "short" }}
        config={{ orders: { label: t.orders } }}
        data={[
          { month: new Date(2026, 0), orders: 186 },
          { month: new Date(2026, 1), orders: 245 },
          { month: new Date(2026, 2), orders: 237 },
          { month: new Date(2026, 3), orders: 173 },
        ]}
      />
    </div>
  );
}

function NoData() {
  const t = useTexts(texts);
  return (
    <LineChart
      label={t.ordersByMonth}
      height={180}
      xKey="month"
      config={{ orders: { label: t.orders } }}
      data={[]}
    />
  );
}

function OneValue() {
  const t = useTexts(texts);
  return (
    <LineChart
      label={t.ordersByMonth}
      height={180}
      xKey="month"
      xFormat={{ month: "long" }}
      config={{ orders: { label: t.orders } }}
      data={[{ month: new Date(2026, 5), orders: 264 }]}
    />
  );
}

export default function ChartDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.bars} note={t.barsNote} of={Bars} />
      <Example title={t.grouped} note={t.groupedNote} of={Grouped} />
      <Example title={t.stacked} of={Stacked} />
      <Example title={t.lines} note={t.linesNote} of={Lines} />
      <Example title={t.area} note={t.areaNote} of={Area} />
      <Example title={t.shares} note={t.sharesNote} of={Shares} />
      <Example title={t.newValues} note={t.newValuesNote} of={NewValues} />
      <Example title={t.inTiles} of={InTiles} />
      <Example title={t.inRows} of={InRows} />
      <Example title={t.strip} note={t.stripNote} of={StatusDays} />
      <Example title={t.belowZero} of={BelowZero} />
      <Example title={t.onTheWay} of={OnTheWay} />
      <Example title={t.noData} of={NoData} />
      <Example title={t.oneValue} of={OneValue} />
    </Examples>
  );
}
