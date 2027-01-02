var e={texts:{strip:`每日運作狀態`,stripNote:`空間不足以容納所有天數時，僅會顯示最近的日期。`,signIn:`登入`,sync:`檔案同步`,up:`運作正常`,slow:`效能降低`,down:`服務中斷`,slowFor:`效能降低3小時10分鐘`,downFor:`服務中斷42分鐘`,bars:`長條圖`,barsNote:`xKey 指定橫軸欄位，config 定義資料數列，Date 會依頁面語言顯示。`,grouped:`分組長條圖`,groupedNote:`各數列除了顏色外還有專屬紋理，並可用方向鍵在資料點之間移動。`,stacked:`堆疊長條圖`,lines:`折線圖`,linesNote:`每條線都有不同的節點標記，valueFormat 可傳入 Intl.NumberFormat 的設定選項。`,area:`面積圖`,areaNote:`設定 style: "currency" 時，座標軸會自動縮寫大筆金額。`,shares:`比例環狀圖`,sharesNote:`環狀圖旁會一併列出各項目的數值與百分比。`,newValues:`數值更新`,newValuesNote:`資料變動時，各資料點會從原本的位置移動到新位置，不會整張重繪。`,inTiles:`用於數據卡片`,inRows:`用於表格列`,belowZero:`負值`,onTheWay:`載入中`,noData:`無資料`,oneValue:`單一數值`,ordersByMonth:`每月訂單數`,ordersByChannel:`各銷售通路訂單數`,salesByMonth:`每月營業額`,replyTime:`平均回覆時間`,orders:`訂單數`,sales:`營業額`,web:`線上商店`,shop:`實體門市`,phone:`電話`,partner:`經銷商`,chat:`即時客服`,mail:`電子郵件`,visitors:`訪客數`,returns:`退貨數`,channel:`通路`,lastWeeks:`最近 6 週`,balance:`會員人數增減`,showThisYear:`顯示今年`,showLastYear:`顯示去年`,toggleLoading:`切換載入狀態`,currency:`TWD`,scale:30},code:{bars:`import { BarChart } from "./ui/chart";

export function Bars() {
  return (
    <BarChart
      label="每月訂單數"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{ orders: { label: "訂單數" } }}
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
}`,grouped:`import { BarChart } from "./ui/chart";

export function Grouped() {
  return (
    <BarChart
      label="每月訂單數"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: "線上商店" },
        shop: { label: "實體門市" },
        phone: { label: "電話" },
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
}`,stacked:`import { BarChart } from "./ui/chart";

export function Stacked() {
  return (
    <BarChart
      stacked
      label="每月訂單數"
      xKey="month"
      xFormat={{ month: "short" }}
      config={{
        web: { label: "線上商店" },
        shop: { label: "實體門市" },
        phone: { label: "電話" },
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
}`,lines:`import { LineChart } from "./ui/chart";

export function Lines() {
  return (
    <LineChart
      label="平均回覆時間"
      xKey="week"
      valueFormat={{ style: "unit", unit: "minute", unitDisplay: "narrow" }}
      config={{
        chat: { label: "即時客服" },
        mail: { label: "電子郵件" },
        phone: { label: "電話" },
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
}`,area:`import { AreaChart } from "./ui/chart";

export function Area() {
  return (
    <AreaChart
      label="每月營業額"
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{
        style: "currency",
        currency: "TWD",
        maximumFractionDigits: 0,
      }}
      config={{ sales: { label: "營業額" } }}
      data={[
        { month: new Date(2026, 0), sales: 41200 * 30 },
        { month: new Date(2026, 1), sales: 38600 * 30 },
        { month: new Date(2026, 2), sales: 52900 * 30 },
        { month: new Date(2026, 3), sales: 49100 * 30 },
        { month: new Date(2026, 4), sales: 63400 * 30 },
        { month: new Date(2026, 5), sales: 71800 * 30 },
      ]}
    />
  );
}`,shares:`import { PieChart } from "./ui/chart";

export function Shares() {
  return (
    <PieChart
      label="各銷售通路訂單數"
      dataKey="orders"
      nameKey="channel"
      totalLabel="訂單數"
      config={{
        web: { label: "線上商店" },
        shop: { label: "實體門市" },
        phone: { label: "電話" },
        partner: { label: "經銷商" },
      }}
      data={[
        { channel: "web", orders: 1414 },
        { channel: "shop", orders: 935 },
        { channel: "phone", orders: 283 },
        { channel: "partner", orders: 168 },
      ]}
    />
  );
}`,"new-values":`import { useState } from "react";
import { Button } from "./ui/button";
import { LineChart } from "./ui/chart";

export function NewValues() {
  const [isLastYear, setLastYear] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLastYear(!isLastYear)}
      >
        {isLastYear ? "顯示今年" : "顯示去年"}
      </Button>
      <LineChart
        label="每月訂單數"
        xKey="month"
        xFormat={{ month: "short" }}
        config={{ web: { label: "線上商店" }, shop: { label: "實體門市" } }}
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
}`,"in-tiles":`import { Sparkline } from "./ui/chart";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function InTiles() {
  return (
    <StatGroup style={{ width: "100%", maxWidth: 560 }}>
      <StatTile
        primary
        label="訂單數"
        value="264"
        note={
          <Sparkline
            label="訂單數"
            data={[186, 245, 237, 173, 309, 264]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label="訪客數"
        value="1,820"
        note={
          <Sparkline
            form="area"
            label="訪客數"
            data={[1210, 1340, 1290, 1475, 1660, 1820]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
      <StatTile
        label="退貨數"
        value="9"
        note={
          <Sparkline
            form="bar"
            label="退貨數"
            data={[14, 11, 16, 12, 8, 9]}
            style={{ width: 72, height: 24 }}
          />
        }
      />
    </StatGroup>
  );
}`,"in-rows":`import { Sparkline } from "./ui/chart";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

export function InRows() {
  return (
    <Table style={{ width: 420 }}>
      <TableHeader>
        <TableRow>
          <TableHead>通路</TableHead>
          <TableHead>最近 6 週</TableHead>
          <TableHead numeric>訂單數</TableHead>
        </TableRow>
      </TableHeader>
      <TableBody>
        <TableRow>
          <TableHead scope="row">線上商店</TableHead>
          <TableCell>
            <Sparkline label="線上商店" data={[31, 38, 35, 46, 52, 61]} />
          </TableCell>
          <TableCell numeric>263</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">實體門市</TableHead>
          <TableCell>
            <Sparkline label="實體門市" data={[44, 40, 42, 37, 39, 36]} />
          </TableCell>
          <TableCell numeric>238</TableCell>
        </TableRow>
        <TableRow>
          <TableHead scope="row">電話</TableHead>
          <TableCell>
            <Sparkline label="電話" data={[9, 12, 7, 10, 11, 10]} />
          </TableCell>
          <TableCell numeric>59</TableCell>
        </TableRow>
      </TableBody>
    </Table>
  );
}`,"status-days":`import { dayOf, isoOf } from "./ui/calendar-days";
import { StateStrip, type StripDay } from "./ui/state-strip";

const daysBefore = (count: number) => {
  const day = new Date();
  day.setDate(day.getDate() - count);
  return isoOf(dayOf(day));
};

export function StatusDays() {
  const states = {
    up: { label: "運作正常", tone: "success" },
    slow: { label: "效能降低", tone: "warning" },
    down: { label: "服務中斷", tone: "danger" },
  } as const;
  const signIn = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before === 12)
      return { day, state: "slow", note: "效能降低3小時10分鐘" };
    if (before === 41) return { day, state: "down", note: "服務中斷42分鐘" };
    return { day, state: "up" };
  });
  const sync = Array.from({ length: 90 }, (_, index): StripDay => {
    const before = 89 - index;
    const day = daysBefore(before);
    if (before > 74) return { day, state: null };
    return before === 5 || before === 6
      ? { day, state: "slow", note: "效能降低3小時10分鐘" }
      : { day, state: "up" };
  });
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 640 }}>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">登入</span>
        <StateStrip label="登入" data={signIn} config={states} />
      </div>
      <div style={{ display: "grid", gap: "var(--space-3)" }}>
        <span className="ui-label">檔案同步</span>
        <StateStrip label="檔案同步" data={sync} config={states} />
      </div>
    </div>
  );
}`,"below-zero":`import { BarChart } from "./ui/chart";

export function BelowZero() {
  return (
    <BarChart
      label="會員人數增減"
      xKey="month"
      xFormat={{ month: "short" }}
      valueFormat={{ signDisplay: "exceptZero" }}
      config={{ change: { label: "會員人數增減" } }}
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
}`,"on-the-way":`import { useState } from "react";
import { Button } from "./ui/button";
import { BarChart } from "./ui/chart";

export function OnTheWay() {
  const [isLoading, setLoading] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <Button
        tone="ghost"
        style={{ justifySelf: "start" }}
        onClick={() => setLoading(!isLoading)}
      >
        切換載入狀態
      </Button>
      <BarChart
        loading={isLoading}
        label="每月訂單數"
        height={200}
        xKey="month"
        xFormat={{ month: "short" }}
        config={{ orders: { label: "訂單數" } }}
        data={[
          { month: new Date(2026, 0), orders: 186 },
          { month: new Date(2026, 1), orders: 245 },
          { month: new Date(2026, 2), orders: 237 },
          { month: new Date(2026, 3), orders: 173 },
        ]}
      />
    </div>
  );
}`,"no-data":`import { LineChart } from "./ui/chart";

export function NoData() {
  return (
    <LineChart
      label="每月訂單數"
      height={180}
      xKey="month"
      config={{ orders: { label: "訂單數" } }}
      data={[]}
    />
  );
}`,"one-value":`import { LineChart } from "./ui/chart";

export function OneValue() {
  return (
    <LineChart
      label="每月訂單數"
      height={180}
      xKey="month"
      xFormat={{ month: "long" }}
      config={{ orders: { label: "訂單數" } }}
      data={[{ month: new Date(2026, 5), orders: 264 }]}
    />
  );
}`}};export{e as default};