var e={texts:{basic:`기본`,preparing:`예정`,ready:`확정`,scene:`목록 로딩`,sceneNote:`실제 들어올 행과 컨트롤 크기에 맞춰 스켈레톤 길이를 잡아 두면 데이터가 채워질 때 레이아웃 밀림이 없습니다.`,show:`실제 내용 보기`,back:`로딩 상태로 전환`,compare:`겹쳐서 비교`,first:`V2 출시 킥오프`,second:`월간 실적 리뷰`,third:`3분기 인력 운영 회의`,sato:`김서연`,takahashi:`박지훈`,nakamura:`이수빈`,textShape:`텍스트 블록`,rowShape:`목록 행`,tableShape:`테이블`,cardShape:`카드`,chartShape:`차트`,shapesNote:`각 플레이스홀더가 실제 텍스트 높이와 정확히 맞물려 내용이 채워질 때 레이아웃 밀림이 없습니다.`,slow:`느리게 (1.5초)`,quick:`즉시`,page:`로딩 전환 타이밍`,pageNote:`0.12초 안에 불러오면 스켈레톤을 띄우지 않아 깜빡임을 막고, 한 번 표시되면 최소 0.3초 동안 유지됩니다.`,text:`다음 달 출시에 앞서 견적서 두 가지 안을 먼저 보내기로 했습니다. 비용과 구축 기간 차이를 표로 정리해 금요일까지 참석자 전원에게 공유합니다.`,people:[[`김서연`,`영업팀`],[`박지훈`,`개발팀`],[`이수빈`,`인사팀`]],head:[`할 일`,`담당자`,`마감일`],rows:[[`견적서 발송`,`김서연`,`12월 4일`],[`서버 환경 구성`,`박지훈`,`12월 9일`],[`설명회 초대장 발송`,`이수빈`,`12월 11일`],[`계약서 문구 검토`,`김서연`,`12월 15일`]],card:`진행 중`,cardText:`네 가지 할 일 중 두 건을 마쳤습니다. 남은 항목은 각 담당자가 이번 주에 검토해 화요일에 공유합니다.`,chart:[`7월`,`8월`,`9월`,`10월`,`11월`,`12월`],bar:`개별 막대`,barNote:`Skeleton은 회색 막대이며 width·height·radius로 맞춤 스켈레톤을 조합합니다.`},code:{basic:`import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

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
        다음 달 출시에 앞서 견적서 두 가지 안을 먼저 보내기로 했습니다. 비용과
        구축 기간 차이를 표로 정리해 금요일까지 참석자 전원에게 공유합니다.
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
        <Person name="김서연" team="영업팀" face="strawberry" />
        <Person name="박지훈" team="개발팀" face="matcha" />
        <Person name="이수빈" team="인사팀" face="chestnut" />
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
            <TableHead>할 일</TableHead>
            <TableHead>담당자</TableHead>
            <TableHead>마감일</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          <Task task="견적서 발송" owner="김서연" due="12월 4일" />
          <Task task="서버 환경 구성" owner="박지훈" due="12월 9일" />
          <Task task="설명회 초대장 발송" owner="이수빈" due="12월 11일" />
          <Task task="계약서 문구 검토" owner="김서연" due="12월 15일" />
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
          <CardTitle>진행 중</CardTitle>
        </CardHeader>
        <CardDescription style={paragraph}>
          네 가지 할 일 중 두 건을 마쳤습니다. 남은 항목은 각 담당자가 이번 주에
          검토해 화요일에 공유합니다.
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
        <Bar name="7월" height={52} />
        <Bar name="8월" height={61} />
        <Bar name="9월" height={58} />
        <Bar name="10월" height={74} />
        <Bar name="11월" height={80} />
        <Bar name="12월" height={96} />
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
        title="V2 출시 킥오프"
        owner="김서연"
        at={new Date(2026, 11, 7).getTime()}
        state="예정"
        tone="neutral"
      />
      <Meeting
        title="월간 실적 리뷰"
        owner="박지훈"
        at={new Date(2026, 11, 8).getTime()}
        state="확정"
        tone="success"
      />
      <Meeting
        title="3분기 인력 운영 회의"
        owner="이수빈"
        at={new Date(2026, 11, 9).getTime()}
        state="예정"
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
            text={loading ? "실제 내용 보기" : "로딩 상태로 전환"}
            variants={["실제 내용 보기", "로딩 상태로 전환"]}
            align="center"
          />
        </Button>
        <Button
          tone="ghost"
          aria-pressed={overlaid}
          onClick={() => setOverlaid(!overlaid)}
        >
          겹쳐서 비교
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
          느리게 (1.5초)
        </Button>
        <Button tone="ghost" onClick={() => setWait(60)}>
          즉시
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
              <CardTitle>진행 중</CardTitle>
            </CardHeader>
            <CardDescription style={paragraph}>
              네 가지 할 일 중 두 건을 마쳤습니다. 남은 항목은 각 담당자가 이번
              주에 검토해 화요일에 공유합니다.
            </CardDescription>
          </Card>
          <List>
            <Person name="김서연" team="영업팀" face="strawberry" />
            <Person name="박지훈" team="개발팀" face="matcha" />
            <Person name="이수빈" team="인사팀" face="chestnut" />
          </List>
        </div>
      </ContentTransition>
    </div>
  );
}`}};export{e as default};