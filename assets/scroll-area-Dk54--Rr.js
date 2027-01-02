var e={texts:{shrinking:`유동적인 높이`,coloured:`배경색 적용`,sideways:`가로 스크롤`,wheel:`휠로 가로 스크롤`,wheelNote:`세로 휠만 있는 마우스로도 옆으로 움직일 수 있습니다. 끝에 닿으면 페이지가 이어서 스크롤됩니다.`,wheelSwitch:`휠로 가로 스크롤`,fades:`페이드 마스크와 스크롤바`,fadesNote:``,header:`고정 헤더와 가로 스크롤`,headerNote:`세로로 스크롤할 때는 헤더가 상단에 고정되고, 가로로 스크롤할 때는 열과 함께 움직입니다.`,p1:`오늘 회의에서는 내년 봄 출시를 앞둔 전체 로드맵을 점검했습니다.`,p2:`디자인은 연내에 마무리하고 개발은 1월부터 착수합니다.`,p3:`문의 창구는 단일 메일 주소로 일원화하며 영업일 기준 하루 안에 답변합니다.`,p4:`요금은 초기 구축비와 월 이용료로 구성되고 계약은 1년 단위로 갱신됩니다.`,p5:`최근 3년 치 데이터를 이관하고 그 이전 기록은 별도로 보관 처리합니다.`,p6:`사용자 교육은 두 차례 진행하며 종료 후 녹화본을 공유합니다.`,p7:`출시 후 첫 한 달 동안은 매주 목요일에 정기 점검 회의를 엽니다.`,p8:`다음 회의에서는 우선 개발할 화면 순서를 확정하기로 했습니다.`,d1:`주문 관리 시스템`,d2:`매장 앱 개편`,d3:`사내 인트라넷 이전`,d4:`데이터 분석 플랫폼`,d5:`예약 사이트 다국어 적용`,d6:`근태 기록 점검`,d7:`전자 세금계산서 전환`,d8:`재고 자동 연동`,d9:`통합 회원 포털`,d10:`고객 문의 공용 메일함`,all:`전체 보기`,three:`세 문단만 보기`,sent:`견적 발송`,arranging:`일정 조율 중`,active:`진행 중`,preparing:`예정`,name:`프로젝트`,updated:`수정일`,owner:`담당`,progress:`진행률`,state:`상태`,day:e=>`12월 ${e}일`,teams:[`영업1팀`,`영업2팀`,`영업3팀`]},code:{basic:`import { Card } from "./ui/card";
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
        <p style={paragraph}>
          오늘 회의에서는 내년 봄 출시를 앞둔 전체 로드맵을 점검했습니다.
        </p>
        <p style={paragraph}>
          디자인은 연내에 마무리하고 개발은 1월부터 착수합니다.
        </p>
        <p style={paragraph}>
          문의 창구는 단일 메일 주소로 일원화하며 영업일 기준 하루 안에
          답변합니다.
        </p>
        <p style={paragraph}>
          요금은 초기 구축비와 월 이용료로 구성되고 계약은 1년 단위로
          갱신됩니다.
        </p>
        <p style={paragraph}>
          최근 3년 치 데이터를 이관하고 그 이전 기록은 별도로 보관 처리합니다.
        </p>
        <p style={paragraph}>
          사용자 교육은 두 차례 진행하며 종료 후 녹화본을 공유합니다.
        </p>
        <p style={paragraph}>
          출시 후 첫 한 달 동안은 매주 목요일에 정기 점검 회의를 엽니다.
        </p>
        <p style={paragraph}>
          다음 회의에서는 우선 개발할 화면 순서를 확정하기로 했습니다.
        </p>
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
          <p style={paragraph}>
            오늘 회의에서는 내년 봄 출시를 앞둔 전체 로드맵을 점검했습니다.
          </p>
          <p style={paragraph}>
            디자인은 연내에 마무리하고 개발은 1월부터 착수합니다.
          </p>
          <p style={paragraph}>
            문의 창구는 단일 메일 주소로 일원화하며 영업일 기준 하루 안에
            답변합니다.
          </p>
          {all && (
            <>
              <p style={paragraph}>
                요금은 초기 구축비와 월 이용료로 구성되고 계약은 1년 단위로
                갱신됩니다.
              </p>
              <p style={paragraph}>
                최근 3년 치 데이터를 이관하고 그 이전 기록은 별도로 보관
                처리합니다.
              </p>
              <p style={paragraph}>
                사용자 교육은 두 차례 진행하며 종료 후 녹화본을 공유합니다.
              </p>
              <p style={paragraph}>
                출시 후 첫 한 달 동안은 매주 목요일에 정기 점검 회의를 엽니다.
              </p>
              <p style={paragraph}>
                다음 회의에서는 우선 개발할 화면 순서를 확정하기로 했습니다.
              </p>
            </>
          )}
        </ScrollArea>
      </Card>
      <Button tone="ghost" size="small" onClick={() => setAll(!all)}>
        <TextMorph
          text={all ? "세 문단만 보기" : "전체 보기"}
          variants={["세 문단만 보기", "전체 보기"]}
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
        <p style={paragraph}>
          오늘 회의에서는 내년 봄 출시를 앞둔 전체 로드맵을 점검했습니다.
        </p>
        <p style={paragraph}>
          디자인은 연내에 마무리하고 개발은 1월부터 착수합니다.
        </p>
        <p style={paragraph}>
          문의 창구는 단일 메일 주소로 일원화하며 영업일 기준 하루 안에
          답변합니다.
        </p>
        <p style={paragraph}>
          요금은 초기 구축비와 월 이용료로 구성되고 계약은 1년 단위로
          갱신됩니다.
        </p>
        <p style={paragraph}>
          최근 3년 치 데이터를 이관하고 그 이전 기록은 별도로 보관 처리합니다.
        </p>
        <p style={paragraph}>
          사용자 교육은 두 차례 진행하며 종료 후 녹화본을 공유합니다.
        </p>
        <p style={paragraph}>
          출시 후 첫 한 달 동안은 매주 목요일에 정기 점검 회의를 엽니다.
        </p>
        <p style={paragraph}>
          다음 회의에서는 우선 개발할 화면 순서를 확정하기로 했습니다.
        </p>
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
          <Badge>주문 관리 시스템</Badge>
          <Badge>매장 앱 개편</Badge>
          <Badge>사내 인트라넷 이전</Badge>
          <Badge>데이터 분석 플랫폼</Badge>
          <Badge>예약 사이트 다국어 적용</Badge>
          <Badge>근태 기록 점검</Badge>
          <Badge>전자 세금계산서 전환</Badge>
          <Badge>재고 자동 연동</Badge>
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
        휠로 가로 스크롤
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
            <Badge>주문 관리 시스템</Badge>
            <Badge>매장 앱 개편</Badge>
            <Badge>사내 인트라넷 이전</Badge>
            <Badge>데이터 분석 플랫폼</Badge>
            <Badge>예약 사이트 다국어 적용</Badge>
            <Badge>근태 기록 점검</Badge>
            <Badge>전자 세금계산서 전환</Badge>
            <Badge>재고 자동 연동</Badge>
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
  const teams = ["영업1팀", "영업2팀", "영업3팀"];
  const projects = [
    "주문 관리 시스템",
    "매장 앱 개편",
    "사내 인트라넷 이전",
    "데이터 분석 플랫폼",
    "예약 사이트 다국어 적용",
    "근태 기록 점검",
    "전자 세금계산서 전환",
    "재고 자동 연동",
    "통합 회원 포털",
    "고객 문의 공용 메일함",
  ];
  return (
    <Card style={{ width: 720, height: 380 }}>
      <ScrollArea
        horizontal
        style={{ height: "100%" }}
        header={
          <ListHeader {...layout}>
            <span>프로젝트</span>
            <span>수정일</span>
            <span>담당</span>
            <span>진행률</span>
            <span>상태</span>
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
                  <ListCell>{\`12월 \${index + 3}일\`}</ListCell>
                  <ListCell>{teams[index % 3]}</ListCell>
                  <ListCell>{active ? "견적 발송" : "일정 조율 중"}</ListCell>
                  <ListCell>
                    <Badge size="row" tone={active ? "success" : "neutral"}>
                      {active ? "진행 중" : "예정"}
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