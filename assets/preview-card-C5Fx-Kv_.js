var e={texts:{basic:`기본`,above:`링크 위에 표시`,beside:`링크 옆에 표시`,scene:`본문 속 링크`,sceneNote:`포인터를 올리거나 포커스하면 잠시 뒤 열리며, 카드 위에 머무는 동안에는 닫히지 않습니다.`,person:`김서연`,personLink:`서연 님`,planningDept:`기획팀`,manager:`프로덕트 매니저`,personNote:`요금제 개편안을 다듬고 있으며 화요일 정기 회의에서 전환 일정을 공유할 예정입니다.`,latest:`최근 회의`,latestAt:`12월 22일 주간 회의`,tasks:`할 일`,threeTasks:`3건, 지연 없음`,memo:`요금제 개편안`,document:`문서`,memoAt:`12월 18일 수정`,memoNote:`연간 할인안 세 가지와 기존 계약 고객의 요금 동결 기간을 비교합니다.`,author:`작성자`,comments:`댓글`,twoOpen:`미해결 2건`,weekly:`주간 회의`,meeting:`회의`,weeklyDay:`매주 화요일`,weeklyTime:`오전 10:00~10:45`,lessNote:`긴 제목은 두 줄에서 말줄임 처리되며, 비워 둔 영역은 빈틈 없이 붙습니다.`,longTitle:`긴 제목`,minutes:`회의록`,minutesTitle:`회의록: 기존 계약 고객의 신규 요금제 전환 방안과 안내 일정 (2026년 하반기)`,noText:`본문 생략`,noFacts:`메타데이터 생략`,colleague:`박지훈`,support:`고객지원팀`,titleOnly:`제목만 표시`,noMark:`아이콘 생략`,term:`요금 동결`,termNote:`요금이 인상된 뒤에도 기존 고객에게 이전 요율을 그대로 유지해 주는 기간입니다.`,weeklyNote:`지난주에는 전환 절차를 점검했고, 이번 주에는 고객 지원 담당을 정합니다.`,guests:`참석자`,six:`6명`,nextOne:`다음 일정`,nextAt:`12월 29일`,p1:`논의 끝에 `,p2:`이 정리한 `,p3:`의 2안으로 진행하기로 했습니다. 기존 계약 조건은 다음 `,p4:`에서 확정하고 당일에 관련 팀에 안내합니다.`},code:{basic:`import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function Basic() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">서연 님</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={<Avatar name="김서연" face="sakura" aria-hidden />}
        >
          <PreviewCardTitle>김서연</PreviewCardTitle>
          <PreviewCardMeta items={["기획팀", "프로덕트 매니저"]} />
        </PreviewCardHeader>
        <PreviewCardText>
          요금제 개편안을 다듬고 있으며 화요일 정기 회의에서 전환 일정을 공유할
          예정입니다.
        </PreviewCardText>
        <DescriptionList
          items={[
            ["최근 회의", "12월 22일 주간 회의"],
            ["할 일", "3건, 지연 없음"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"in-a-text":`import { Calendar, FileText } from "lucide-react";
import { type ReactNode } from "react";
import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

interface LinkedProps {
  readonly to: string;
  readonly mark: ReactNode;
  readonly title: string;
  readonly detail: readonly string[];
  readonly text: string;
  readonly facts: readonly (readonly [string, string])[];
}

function Linked({ to, mark, title, detail, text, facts }: LinkedProps) {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">{to}</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader mark={mark}>
          <PreviewCardTitle>{title}</PreviewCardTitle>
          <PreviewCardMeta items={detail} />
        </PreviewCardHeader>
        <PreviewCardText>{text}</PreviewCardText>
        <DescriptionList items={facts} />
      </PreviewCardContent>
    </PreviewCard>
  );
}

export function InAText() {
  return (
    <p
      style={{
        maxWidth: 560,
        margin: 0,
        lineHeight: "var(--leading-subtitle)",
      }}
    >
      {"논의 끝에 "}
      <Linked
        to="서연 님"
        mark={<Avatar name="김서연" face="sakura" aria-hidden />}
        title="김서연"
        detail={["기획팀", "프로덕트 매니저"]}
        text="요금제 개편안을 다듬고 있으며 화요일 정기 회의에서 전환 일정을 공유할 예정입니다."
        facts={[
          ["최근 회의", "12월 22일 주간 회의"],
          ["할 일", "3건, 지연 없음"],
        ]}
      />
      {"이 정리한 "}
      <Linked
        to="요금제 개편안"
        mark={
          <Avatar name="문서">
            <Icon icon={FileText} size={20} />
          </Avatar>
        }
        title="요금제 개편안"
        detail={["12월 18일 수정"]}
        text="연간 할인안 세 가지와 기존 계약 고객의 요금 동결 기간을 비교합니다."
        facts={[
          ["작성자", "김서연"],
          ["댓글", "미해결 2건"],
        ]}
      />
      {"의 2안으로 진행하기로 했습니다. 기존 계약 조건은 다음 "}
      <Linked
        to="주간 회의"
        mark={
          <Avatar name="회의">
            <Icon icon={Calendar} size={20} />
          </Avatar>
        }
        title="주간 회의"
        detail={["매주 화요일", "오전 10:00~10:45"]}
        text="지난주에는 전환 절차를 점검했고, 이번 주에는 고객 지원 담당을 정합니다."
        facts={[
          ["참석자", "6명"],
          ["다음 일정", "12월 29일"],
        ]}
      />
      에서 확정하고 당일에 관련 팀에 안내합니다.
    </p>
  );
}`,above:`import { Calendar } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function Above() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">주간 회의</PreviewCardTrigger>
      <PreviewCardContent side="top" align="center">
        <PreviewCardHeader
          mark={
            <Avatar name="회의">
              <Icon icon={Calendar} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>주간 회의</PreviewCardTitle>
          <PreviewCardMeta items={["매주 화요일", "오전 10:00~10:45"]} />
        </PreviewCardHeader>
        <PreviewCardText>
          지난주에는 전환 절차를 점검했고, 이번 주에는 고객 지원 담당을
          정합니다.
        </PreviewCardText>
        <DescriptionList
          items={[
            ["참석자", "6명"],
            ["다음 일정", "12월 29일"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,beside:`import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function Beside() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">서연 님</PreviewCardTrigger>
      <PreviewCardContent side="right">
        <PreviewCardHeader
          mark={<Avatar name="김서연" face="sakura" aria-hidden />}
        >
          <PreviewCardTitle>김서연</PreviewCardTitle>
          <PreviewCardMeta items={["기획팀", "프로덕트 매니저"]} />
        </PreviewCardHeader>
        <PreviewCardText>
          요금제 개편안을 다듬고 있으며 화요일 정기 회의에서 전환 일정을 공유할
          예정입니다.
        </PreviewCardText>
        <DescriptionList
          items={[
            ["최근 회의", "12월 22일 주간 회의"],
            ["할 일", "3건, 지연 없음"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"long-title":`import { FileText } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function LongTitle() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">회의록</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={
            <Avatar name="문서">
              <Icon icon={FileText} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>
            회의록: 기존 계약 고객의 신규 요금제 전환 방안과 안내 일정 (2026년
            하반기)
          </PreviewCardTitle>
          <PreviewCardMeta items={["12월 18일 수정"]} />
        </PreviewCardHeader>
        <PreviewCardText>
          연간 할인안 세 가지와 기존 계약 고객의 요금 동결 기간을 비교합니다.
        </PreviewCardText>
        <DescriptionList
          items={[
            ["작성자", "김서연"],
            ["댓글", "미해결 2건"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"without-text":`import { FileText } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function WithoutText() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">
        요금제 개편안
      </PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={
            <Avatar name="문서">
              <Icon icon={FileText} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>요금제 개편안</PreviewCardTitle>
          <PreviewCardMeta items={["12월 18일 수정"]} />
        </PreviewCardHeader>
        <DescriptionList
          items={[
            ["작성자", "김서연"],
            ["댓글", "미해결 2건"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"name-only":`import { Avatar } from "./ui/avatar";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function NameOnly() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">박지훈</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={<Avatar name="박지훈" face="mugwort" aria-hidden />}
        >
          <PreviewCardTitle>박지훈</PreviewCardTitle>
          <PreviewCardMeta items={["고객지원팀"]} />
        </PreviewCardHeader>
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"title-only":`import { FileText } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardHeader,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function TitleOnly() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">
        요금제 개편안
      </PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={
            <Avatar name="문서">
              <Icon icon={FileText} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>요금제 개편안</PreviewCardTitle>
        </PreviewCardHeader>
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"without-mark":`import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function WithoutMark() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">요금 동결</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader>
          <PreviewCardTitle>요금 동결</PreviewCardTitle>
        </PreviewCardHeader>
        <PreviewCardText>
          요금이 인상된 뒤에도 기존 고객에게 이전 요율을 그대로 유지해 주는
          기간입니다.
        </PreviewCardText>
      </PreviewCardContent>
    </PreviewCard>
  );
}`}};export{e as default};