var e={texts:{basic:`基本用法`,preparing:`即將開始`,ready:`已確認`,scene:`列表載入骨架`,sceneNote:`將骨架尺寸對齊實際資料列與按鈕大小，內容載入完成時才不會產生版面位移。`,show:`顯示內容`,back:`切回載入中`,compare:`疊加比對`,first:`V2 上線啟動會議`,second:`每月營運檢討`,third:`Q3 人力編制討論`,sato:`許雅筑`,takahashi:`陳冠宇`,nakamura:`黃詩涵`,textShape:`段落文字`,rowShape:`列表列`,tableShape:`表格`,cardShape:`卡片`,chartShape:`圖表`,shapesNote:`每種骨架版型的高度皆與右側載入後的內容一致，切換時不會造成版面位移。`,slow:`慢速（1.5 秒）`,quick:`立即完成`,page:`載入轉場時機`,pageNote:`資料若在 0.12 秒內載入完畢就不會閃現骨架；一旦顯示骨架，則至少維持 0.3 秒才淡出。`,text:`我們已決議在下個月上線前先提供兩份報價方案，並附表對照費用與導入時程的差異，週五前會寄給所有相關人員。`,people:[[`許雅筑`,`業務部`],[`陳冠宇`,`工程部`],[`黃詩涵`,`人資部`]],head:[`待辦事項`,`負責人`,`截止日`],rows:[[`寄出報價單`,`雅筑`,`12月4日`],[`建置測試伺服器`,`冠宇`,`12月9日`],[`寄發說明會邀請`,`詩涵`,`12月11日`],[`確認合約條款`,`雅筑`,`12月15日`]],card:`進行中`,cardText:`4 項待辦已完成 2 項，各負責人會在本週確認剩餘進度，並於週二例會回報。`,chart:[`7月`,`8月`,`9月`,`10月`,`11月`,`12月`],bar:`單條組合`,barNote:`Skeleton 是灰條，可設 width、height、radius 組出自訂載入骨架。`},code:{basic:`import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

export function Basic() {
  return (
    <SkeletonGroup style={{ width: 360 }}>
      <SkeletonShape shape="row" />
    </SkeletonGroup>
  );
}`,text:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

export function Text() {
  return (
    <div style={pair}>
      <SkeletonShape shape="text" />
      <p style={paragraph}>
        我們已決議在下個月上線前先提供兩份報價方案，並附表對照費用與導入時程的差異，週五前會寄給所有相關人員。
      </p>
    </div>
  );
}`,rows:`import { Avatar, type AvatarFace } from "./ui/avatar";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Person({
  name,
  team,
  face,
}: {
  readonly name: string;
  readonly team: string;
  readonly face: AvatarFace;
}) {
  return (
    <ListItem>
      <ListRow render={<div />}>
        <Avatar name={name} face={face} aria-hidden />
        <ListText title={name} description={team} />
      </ListRow>
    </ListItem>
  );
}

export function Rows() {
  return (
    <div style={pair}>
      <SkeletonShape shape="row" />
      <List>
        <Person name="許雅筑" team="業務部" face="strawberry" />
        <Person name="陳冠宇" team="工程部" face="matcha" />
        <Person name="黃詩涵" team="人資部" face="chestnut" />
      </List>
    </div>
  );
}`,tasks:`import { SkeletonShape } from "./ui/skeleton-shape";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Task({
  task,
  owner,
  due,
}: {
  readonly task: string;
  readonly owner: string;
  readonly due: string;
}) {
  return (
    <TableRow>
      <TableCell>{task}</TableCell>
      <TableCell>{owner}</TableCell>
      <TableCell>{due}</TableCell>
    </TableRow>
  );
}

export function Tasks() {
  return (
    <div style={pair}>
      <SkeletonShape shape="table" />
      <Table fixed>
        <TableHeader>
          <TableRow>
            <TableHead>待辦事項</TableHead>
            <TableHead>負責人</TableHead>
            <TableHead>截止日</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Task task="寄出報價單" owner="雅筑" due="12月4日" />
          <Task task="建置測試伺服器" owner="冠宇" due="12月9日" />
          <Task task="寄發說明會邀請" owner="詩涵" due="12月11日" />
          <Task task="確認合約條款" owner="雅筑" due="12月15日" />
        </TableBody>
      </Table>
    </div>
  );
}`,summary:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

export function Summary() {
  return (
    <div style={pair}>
      <SkeletonShape shape="card" />
      <Card outlined>
        <CardHeader>
          <CardTitle>進行中</CardTitle>
        </CardHeader>
        <CardDescription style={paragraph}>
          4 項待辦已完成 2 項，各負責人會在本週確認剩餘進度，並於週二例會回報。
        </CardDescription>
      </Card>
    </div>
  );
}`,chart:`import { SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

function Bar({
  name,
  height,
}: {
  readonly name: string;
  readonly height: number;
}) {
  return (
    <li
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        gap: "var(--space-2)",
      }}
    >
      <i
        style={{
          height,
          borderRadius: "var(--radius-button-tiny)",
          cornerShape: "squircle",
          background: "var(--color-border-strong)",
        }}
      />
      {name}
    </li>
  );
}

export function Chart() {
  return (
    <div style={pair}>
      <SkeletonShape shape="chart" />
      <ol
        style={{
          display: "grid",
          gridAutoFlow: "column",
          gridAutoColumns: "minmax(0, 1fr)",
          gap: "var(--space-4)",
          height: 132,
          margin: 0,
          padding: 0,
          color: "var(--color-text-2)",
          fontSize: "var(--text-label)",
          lineHeight: "var(--leading-label)",
          textAlign: "center",
          listStyle: "none",
        }}
      >
        <Bar name="7月" height={52} />
        <Bar name="8月" height={61} />
        <Bar name="9月" height={58} />
        <Bar name="10月" height={74} />
        <Bar name="11月" height={80} />
        <Bar name="12月" height={96} />
      </ol>
    </div>
  );
}`,shapes:`import { Skeleton } from "./ui/skeleton";

export function Shapes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Skeleton width={180} radius="text" />
      <Skeleton width={64} height={20} radius="tag" />
      <Skeleton width={96} height={36} radius="button" />
      <Skeleton width={36} height={36} radius="button" />
      <Skeleton width={180} height={6} radius="full" />
    </div>
  );
}`,"loading-list":`import { useState } from "react";
import { Badge, type BadgeProps } from "./ui/badge";
import { Button } from "./ui/button";
import { DateLabel } from "./ui/date-label";
import { ContentTransition } from "./ui/content-transition";
import { Skeleton } from "./ui/skeleton";
import { TextMorph } from "./ui/text-morph";

const columns = {
  display: "grid",
  gridTemplateColumns: "minmax(0, 1fr) 84px 56px",
  alignItems: "center",
  gap: "var(--space-6)",
  height: 60,
  borderTop: "1px solid var(--color-border)",
} as const;

const list = {
  gridArea: "1 / 1",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Waiting() {
  return (
    <li style={columns}>
      <span>
        <Skeleton
          width="min(180px, 100%)"
          height={12}
          line="var(--leading-body)"
        />
        <Skeleton width={56} height={10} line="var(--leading-label)" />
      </span>
      <Skeleton width={84} height={12} line="var(--leading-body)" />
      <Skeleton width={56} height={20} radius="tag" />
    </li>
  );
}

function Meeting({
  title,
  owner,
  at,
  state,
  tone,
}: {
  readonly title: string;
  readonly owner: string;
  readonly at: number;
  readonly state: string;
  readonly tone: BadgeProps["tone"];
}) {
  return (
    <li style={columns}>
      <span style={{ display: "grid" }}>
        <strong>{title}</strong>
        <span
          style={{
            color: "var(--color-text-3)",
            fontSize: "var(--text-label)",
            lineHeight: "var(--leading-label)",
          }}
        >
          {owner}
        </span>
      </span>
      <DateLabel at={at} />
      <span style={{ display: "flex" }}>
        <Badge tone={tone}>{state}</Badge>
      </span>
    </li>
  );
}

export function LoadingList() {
  const [loading, setLoading] = useState(true);
  const [overlaid, setOverlaid] = useState(false);
  const waiting = (
    <ul style={list}>
      <Waiting />
      <Waiting />
      <Waiting />
    </ul>
  );
  const loaded = (
    <ul style={list}>
      <Meeting
        title="V2 上線啟動會議"
        owner="許雅筑"
        at={new Date(2026, 11, 7).getTime()}
        state="即將開始"
        tone="neutral"
      />
      <Meeting
        title="每月營運檢討"
        owner="陳冠宇"
        at={new Date(2026, 11, 8).getTime()}
        state="已確認"
        tone="success"
      />
      <Meeting
        title="Q3 人力編制討論"
        owner="黃詩涵"
        at={new Date(2026, 11, 9).getTime()}
        state="即將開始"
        tone="neutral"
      />
    </ul>
  );
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        gap: "var(--space-6)",
        width: 520,
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setLoading(!loading)}>
          <TextMorph
            text={loading ? "顯示內容" : "切回載入中"}
            variants={["顯示內容", "切回載入中"]}
            align="center"
          />
        </Button>
        <Button
          tone="ghost"
          aria-pressed={overlaid}
          onClick={() => setOverlaid(!overlaid)}
        >
          疊加比對
        </Button>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "minmax(0, 1fr)" }}>
        {overlaid ? (
          <>
            {waiting}
            {loaded}
          </>
        ) : (
          <ContentTransition value="list" loading={loading} skeleton={waiting}>
            {loaded}
          </ContentTransition>
        )}
      </div>
    </div>
  );
}`,"one-view":`import { useEffect, useState } from "react";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const pair = {
  display: "grid",
  gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))",
  alignItems: "start",
  gap: "var(--space-16)",
  width: "100%",
} as const;

const paragraph = {
  margin: 0,
  color: "var(--color-text)",
  fontSize: "var(--text-body)",
  lineHeight: "var(--leading-body)",
} as const;

function Person({
  name,
  team,
  face,
}: {
  readonly name: string;
  readonly team: string;
  readonly face: AvatarFace;
}) {
  return (
    <ListItem>
      <ListRow render={<div />}>
        <Avatar name={name} face={face} aria-hidden />
        <ListText title={name} description={team} />
      </ListRow>
    </ListItem>
  );
}

export function OneView() {
  const [wait, setWait] = useState<number>();
  useEffect(() => {
    if (wait === undefined) return undefined;
    const timer = window.setTimeout(() => setWait(undefined), wait);
    return () => window.clearTimeout(timer);
  }, [wait]);
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: "100%" }}>
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-4)" }}>
        <Button tone="primary" onClick={() => setWait(1500)}>
          慢速（1.5 秒）
        </Button>
        <Button tone="ghost" onClick={() => setWait(60)}>
          立即完成
        </Button>
      </div>
      <ContentTransition
        value="view"
        loading={wait !== undefined}
        skeleton={
          <SkeletonGroup style={pair}>
            <SkeletonShape shape="card" />
            <SkeletonShape shape="row" />
          </SkeletonGroup>
        }
      >
        <div style={pair}>
          <Card outlined>
            <CardHeader>
              <CardTitle>進行中</CardTitle>
            </CardHeader>
            <CardDescription style={paragraph}>
              4 項待辦已完成 2
              項，各負責人會在本週確認剩餘進度，並於週二例會回報。
            </CardDescription>
          </Card>
          <List>
            <Person name="許雅筑" team="業務部" face="strawberry" />
            <Person name="陳冠宇" team="工程部" face="matcha" />
            <Person name="黃詩涵" team="人資部" face="chestnut" />
          </List>
        </div>
      </ContentTransition>
    </div>
  );
}`}};export{e as default};