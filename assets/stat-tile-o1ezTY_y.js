var e={texts:{compared:`전월 대비 변화`,comparedNote:`better는 증가와 감소 중 어느 쪽이 긍정적인지 지정합니다. 생략하면 변화가 중립으로 표시됩니다.`,orders:`주문 수`,returns:`반품 수`,visitors:`방문자 수`,since:`전월 대비`,basic:`기본`,main:`핵심 지표 강조`,noted:`보조 설명 포함`,long:`긴 수치`,loading:`불러오는 중`,mainNote:`그룹 안에서 가장 중요한 지표 하나에만 primary를 전달해 강조하세요.`,loadingNote:`불러오는 동안에도 타일 높이가 유지되어 주변 요소가 밀리지 않습니다.`,figures:`지표 묶음`,month:`이번 달`,made:`작성 문서`,items:`건`,time:`사용 시간`,change:`12% 증가`,hours:`시간`,cost:`이용 요금`,toggle:`로딩 전환`,spent:`₩124,000`},code:{basic:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Basic() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="작성 문서" value="128" unit="건" />
        <StatTile label="사용 시간" value="46.5" unit="시간" />
      </StatGroup>
    </Card>
  );
}`,main:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Main() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="작성 문서" value="128" unit="건" primary />
        <StatTile label="사용 시간" value="46.5" unit="시간" />
      </StatGroup>
    </Card>
  );
}`,"with-note":`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function WithNote() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="사용 시간" note="12% 증가" value="46.5" unit="시간" />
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
          label="주문 수"
          value="264"
          change={<StatChange value={0.12} better="up" note="전월 대비" />}
        />
        <StatTile
          label="반품 수"
          value="19"
          change={<StatChange value={0.08} better="down" note="전월 대비" />}
        />
        <StatTile
          label="방문자 수"
          value="1,820"
          change={<StatChange value={-0.034} note="전월 대비" />}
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
        <StatTile label="작성 문서" value="128" unit="건" />
        <StatTile label="이용 요금" value="₩124,000" wrap />
      </StatGroup>
    </Card>
  );
}`,loading:`import { Card } from "./ui/card";
import { StatGroup, StatTile } from "./ui/stat-tile";

export function Loading() {
  return (
    <Card style={{ width: 620 }}>
      <StatGroup>
        <StatTile label="작성 문서" value={undefined} unit="건" />
        <StatTile label="사용 시간" value={undefined} unit="시간" />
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
          <CardTitle>이번 달</CardTitle>
        </CardHeader>
        <StatGroup>
          <StatTile
            label="작성 문서"
            value={loaded ? "128" : undefined}
            unit="건"
            primary
          />
          <StatTile
            label="사용 시간"
            note="12% 증가"
            value={loaded ? "46.5" : undefined}
            unit="시간"
          />
          <StatTile
            label="이용 요금"
            value={loaded ? "₩124,000" : undefined}
            wrap
          />
        </StatGroup>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setLoaded(!loaded)}>
        로딩 전환
      </Button>
    </div>
  );
}`}};export{e as default};