var e={texts:{compared:`較上月變化`,comparedNote:`better用來指定上升或下降何者為佳。未指定時，變化會以中性呈現。`,orders:`訂單數`,returns:`退貨數`,visitors:`訪客數`,since:`較上月`,basic:`基本用法`,main:`主要指標`,noted:`附加說明`,long:`較長數值`,loading:`載入中`,mainNote:`傳入 primary 強調關鍵指標，同一組內最多標示一項。`,loadingNote:`載入時會維持原有高度，不會造成周圍內容版面位移。`,figures:`指標群組`,month:`本月概況`,made:`新增文件`,items:`份`,time:`使用時數`,change:`成長 12%`,hours:`小時`,cost:`費用`,toggle:`切換載入狀態`,spent:`NT$12,400`},code:{basic:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Basic() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="新增文件" value="128" unit="份" />
        <StatTile label="使用時數" value="46.5" unit="小時" />
      </StatGroup>
    </Card>
  );
}`,main:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Main() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="新增文件" value="128" unit="份" primary />
        <StatTile label="使用時數" value="46.5" unit="小時" />
      </StatGroup>
    </Card>
  );
}`,"with-note":`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function WithNote() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="使用時數" note="成長 12%" value="46.5" unit="小時" />
      </StatGroup>
    </Card>
  );
}`,compared:`import { Card } from "./ui/card";
import { StatChange } from "./ui/stat-change";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Compared() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile
          label="訂單數"
          value="264"
          change={<StatChange value={0.12} better="up" note="較上月" />}
        />
        <StatTile
          label="退貨數"
          value="19"
          change={<StatChange value={0.08} better="down" note="較上月" />}
        />
        <StatTile
          label="訪客數"
          value="1,820"
          change={<StatChange value={-0.034} note="較上月" />}
        />
      </StatGroup>
    </Card>
  );
}`,"long-value":`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function LongValue() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="新增文件" value="128" unit="份" />
        <StatTile label="費用" value="NT$12,400" wrap />
      </StatGroup>
    </Card>
  );
}`,loading:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Loading() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="新增文件" value={undefined} unit="份" />
        <StatTile label="使用時數" value={undefined} unit="小時" />
      </StatGroup>
    </Card>
  );
}`,month:`import { useState } from "react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Month() {
  const [loaded, setLoaded] = useState(true);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card style={{ width: 620, maxWidth: "100%" }}>
        <CardHeader>
          <CardTitle>本月概況</CardTitle>
        </CardHeader>
        <StatGroup>
          <StatTile
            label="新增文件"
            value={loaded ? "128" : undefined}
            unit="份"
            primary
          />
          <StatTile
            label="使用時數"
            note="成長 12%"
            value={loaded ? "46.5" : undefined}
            unit="小時"
          />
          <StatTile
            label="費用"
            value={loaded ? "NT$12,400" : undefined}
            wrap
          />
        </StatGroup>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setLoaded(!loaded)}>
        切換載入狀態
      </Button>
    </div>
  );
}`}};export{e as default};