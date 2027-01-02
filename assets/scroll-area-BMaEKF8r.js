var e={texts:{shrinking:`動態高度`,coloured:`有色背景`,sideways:`水平捲動`,wheel:`用滾輪橫向捲動`,wheelNote:`只有直向滾輪的滑鼠也能橫向捲動；捲到盡頭後，繼續捲動的是頁面。`,wheelSwitch:`滾輪橫向捲動`,fades:`漸層遮罩與捲軸`,fadesNote:``,header:`固定表頭與雙向捲動`,headerNote:`垂直捲動時表頭會固定在頂端，水平捲動時則會跟著欄位同步移動。`,p1:`今天我們完整檢視了明年春季上線的產品時程表。`,p2:`設計稿預計年底前定案，工程開發會在 1 月啟動。`,p3:`客戶提問統一寄到單一窗口信箱，並於一個工作日內回覆。`,p4:`收費包含一次性建置費與月費，合約採每年續約制。`,p5:`我們會匯入近三年的歷史資料，更早的紀錄則轉為封存備查。`,p6:`上線前會舉辦兩場教育訓練，會後提供錄影檔供同仁回看。`,p7:`正式上線後的第一個月，每週四固定召開進度檢視會議。`,p8:`下次會議將決定第一階段優先開發的畫面清單。`,d1:`訂單管理系統`,d2:`門市 App 改版`,d3:`內部入口網搬遷`,d4:`營運分析平台`,d5:`預約網站多語系化`,d6:`出勤打卡稽核`,d7:`電子發票整合`,d8:`庫存自動同步`,d9:`會員中心整合`,d10:`客服共用信箱`,all:`顯示全部`,three:`只顯示前三段`,sent:`已寄報價單`,arranging:`排程協調中`,active:`進行中`,preparing:`準備中`,name:`專案名稱`,updated:`更新日期`,owner:`負責人`,progress:`進度`,state:`狀態`,day:e=>`12月${e}日`,teams:[`業務一課`,`業務二課`,`業務三課`]},code:{basic:`import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";

const paragraph = {
  margin: 0,
  paddingBlock: "var(--space-4)",
  lineHeight: "var(--leading-heading)",
} as const;

export function Basic() {
  return (
    <Card style={{ width: 360, height: 240 }}>
      <ScrollArea style={{ height: "100%" }}>
        <p style={paragraph}>今天我們完整檢視了明年春季上線的產品時程表。</p>
        <p style={paragraph}>設計稿預計年底前定案，工程開發會在 1 月啟動。</p>
        <p style={paragraph}>
          客戶提問統一寄到單一窗口信箱，並於一個工作日內回覆。
        </p>
        <p style={paragraph}>收費包含一次性建置費與月費，合約採每年續約制。</p>
        <p style={paragraph}>
          我們會匯入近三年的歷史資料，更早的紀錄則轉為封存備查。
        </p>
        <p style={paragraph}>
          上線前會舉辦兩場教育訓練，會後提供錄影檔供同仁回看。
        </p>
        <p style={paragraph}>
          正式上線後的第一個月，每週四固定召開進度檢視會議。
        </p>
        <p style={paragraph}>下次會議將決定第一階段優先開發的畫面清單。</p>
      </ScrollArea>
    </Card>
  );
}`,shrinking:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";
import { TextMorph } from "./ui/text-morph";

const paragraph = {
  margin: 0,
  paddingBlock: "var(--space-4)",
  lineHeight: "var(--leading-heading)",
} as const;

export function Shrinking() {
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
          <p style={paragraph}>今天我們完整檢視了明年春季上線的產品時程表。</p>
          <p style={paragraph}>設計稿預計年底前定案，工程開發會在 1 月啟動。</p>
          <p style={paragraph}>
            客戶提問統一寄到單一窗口信箱，並於一個工作日內回覆。
          </p>
          {all && (
            <>
              <p style={paragraph}>
                收費包含一次性建置費與月費，合約採每年續約制。
              </p>
              <p style={paragraph}>
                我們會匯入近三年的歷史資料，更早的紀錄則轉為封存備查。
              </p>
              <p style={paragraph}>
                上線前會舉辦兩場教育訓練，會後提供錄影檔供同仁回看。
              </p>
              <p style={paragraph}>
                正式上線後的第一個月，每週四固定召開進度檢視會議。
              </p>
              <p style={paragraph}>
                下次會議將決定第一階段優先開發的畫面清單。
              </p>
            </>
          )}
        </ScrollArea>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setAll(!all)}>
        <TextMorph
          text={all ? "只顯示前三段" : "顯示全部"}
          variants={["只顯示前三段", "顯示全部"]}
          align="center"
        />
      </Button>
    </div>
  );
}`,"on-colour":`import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";

const paragraph = {
  margin: 0,
  paddingBlock: "var(--space-4)",
  lineHeight: "var(--leading-heading)",
} as const;

export function OnColour() {
  return (
    <Card tone="accent" style={{ width: 360, height: 240 }}>
      <ScrollArea style={{ height: "100%" }}>
        <p style={paragraph}>今天我們完整檢視了明年春季上線的產品時程表。</p>
        <p style={paragraph}>設計稿預計年底前定案，工程開發會在 1 月啟動。</p>
        <p style={paragraph}>
          客戶提問統一寄到單一窗口信箱，並於一個工作日內回覆。
        </p>
        <p style={paragraph}>收費包含一次性建置費與月費，合約採每年續約制。</p>
        <p style={paragraph}>
          我們會匯入近三年的歷史資料，更早的紀錄則轉為封存備查。
        </p>
        <p style={paragraph}>
          上線前會舉辦兩場教育訓練，會後提供錄影檔供同仁回看。
        </p>
        <p style={paragraph}>
          正式上線後的第一個月，每週四固定召開進度檢視會議。
        </p>
        <p style={paragraph}>下次會議將決定第一階段優先開發的畫面清單。</p>
      </ScrollArea>
    </Card>
  );
}`,sideways:`import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { ScrollArea } from "./ui/scroll-area";

export function Sideways() {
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
          <Badge>訂單管理系統</Badge>
          <Badge>門市 App 改版</Badge>
          <Badge>內部入口網搬遷</Badge>
          <Badge>營運分析平台</Badge>
          <Badge>預約網站多語系化</Badge>
          <Badge>出勤打卡稽核</Badge>
          <Badge>電子發票整合</Badge>
          <Badge>庫存自動同步</Badge>
        </div>
      </ScrollArea>
    </Card>
  );
}`,"with-wheel":`import { useState } from "react";
import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import { FormControlLabel } from "./ui/form-control-label";
import { ScrollArea } from "./ui/scroll-area";
import { Switch } from "./ui/switch";

export function WithWheel() {
  const [isOn, setIsOn] = useState(true);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 360 }}>
      <FormControlLabel
        control={<Switch checked={isOn} onCheckedChange={setIsOn} />}
      >
        滾輪橫向捲動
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
            <Badge>訂單管理系統</Badge>
            <Badge>門市 App 改版</Badge>
            <Badge>內部入口網搬遷</Badge>
            <Badge>營運分析平台</Badge>
            <Badge>預約網站多語系化</Badge>
            <Badge>出勤打卡稽核</Badge>
            <Badge>電子發票整合</Badge>
            <Badge>庫存自動同步</Badge>
          </div>
        </ScrollArea>
      </Card>
    </div>
  );
}`,projects:`import { Badge } from "./ui/badge";
import { Card } from "./ui/card";
import {
  List,
  ListCell,
  ListHeader,
  ListItem,
  ListRow,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const layout = {
  columns: "minmax(200px, 2fr) 120px 140px 220px 96px",
};

export function Projects() {
  const teams = ["業務一課", "業務二課", "業務三課"];
  const projects = [
    "訂單管理系統",
    "門市 App 改版",
    "內部入口網搬遷",
    "營運分析平台",
    "預約網站多語系化",
    "出勤打卡稽核",
    "電子發票整合",
    "庫存自動同步",
    "會員中心整合",
    "客服共用信箱",
  ];
  return (
    <Card style={{ width: 720, height: 380 }}>
      <ScrollArea
        horizontal
        style={{ height: "100%" }}
        header={
          <ListHeader {...layout}>
            <span>專案名稱</span>
            <span>更新日期</span>
            <span>負責人</span>
            <span>進度</span>
            <span>狀態</span>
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
                  <ListCell>{\`12月\${index + 3}日\`}</ListCell>
                  <ListCell>{teams[index % 3]}</ListCell>
                  <ListCell>{active ? "已寄報價單" : "排程協調中"}</ListCell>
                  <ListCell>
                    <Badge size="row" tone={active ? "success" : "neutral"}>
                      {active ? "進行中" : "準備中"}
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
}`}};export{e as default};