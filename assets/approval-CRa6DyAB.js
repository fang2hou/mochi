var e={texts:{allowed:`승인됨`,allowedAlways:`항상 허용됨`,refused:`거절됨`,scene:`기본 실행 승인`,sceneNote:`클릭 한 번으로 승인하거나 거절할 수 있고, 다른 지시를 직접 입력해 보낼 수도 있습니다.`,instead:`예: 이번 달 데이터만 반영해 주세요`,again:`다시 요청`,mail:`미납 세금계산서가 있는 거래처 세 곳에 안내 메일을 보낼게요.`,mailFacts:[[`받는 사람`,`거래처 세 곳 재무 담당자`],[`제목`,`11월분 세금계산서 정산 안내`],[`발송 시각`,`오늘 오후 3시`]],always:`항상 허용 옵션`,alwaysNote:`매번 확인할 필요가 없는 반복 작업에는 항상 허용 옵션을 함께 제공합니다.`,command:`매출 요약표를 갱신하기 위해 이 명령을 실행할게요.`,consent:`예와 아니요만 표시`,consentNote:`녹음 동의처럼 승인과 거절만 필요한 경우에는 hideReply를 전달해 입력창을 숨기세요.`,record:`회의록 초안을 작성할 수 있도록 이 회의를 녹음할게요.`,calendar:`다음 주 팀 주간 회의를 화요일 오전 10시에서 목요일 오후 2시로 옮길게요.`,calendarFacts:[[`참석자`,`김서연, 박지훈 외 4명`]],share:`견적서 폴더를 외부 인원에게 공유할게요.`,shareFacts:[[`공개 범위`,`링크가 있는 모든 사용자`]],folder:`회의록을 “2026 기획” 폴더에 저장할게요.`,said:`폴더 공유 말고 거래처별로 해당 견적서만 PDF로 보내 주세요.`,by:`김서연`},code:{basic:`import { useState } from "react";
import { Approval, type Decision } from "./ui/approval";
import { Button } from "./ui/button";

export function Basic() {
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-6)",
        width: 560,
      }}
    >
      <Approval
        key={round}
        request="미납 세금계산서가 있는 거래처 세 곳에 안내 메일을 보낼게요."
        facts={[
          ["받는 사람", "거래처 세 곳 재무 담당자"],
          ["제목", "11월분 세금계산서 정산 안내"],
          ["발송 시각", "오늘 오후 3시"],
        ]}
        decision={decision}
        onDecide={setDecision}
      />
      <Button
        tone="quiet"
        size="compact"
        disabled={decision === undefined}
        onClick={() => {
          setDecision(undefined);
          setRound(round + 1);
        }}
      >
        다시 요청
      </Button>
    </div>
  );
}`,"with-always":`import { Approval } from "./ui/approval";
import { CodeCommand } from "./ui/code-block";

export function WithAlways() {
  return (
    <Approval
      request="매출 요약표를 갱신하기 위해 이 명령을 실행할게요."
      allowAlways
      insteadPlaceholder="예: 이번 달 데이터만 반영해 주세요"
      style={{ width: 560 }}
    >
      <CodeCommand command="make sales-summary PERIOD=2026-12 REGION=all --no-print-directory" />
    </Approval>
  );
}`,"yes-or-no":`import { Approval } from "./ui/approval";

export function YesOrNo() {
  return (
    <Approval
      request="회의록 초안을 작성할 수 있도록 이 회의를 녹음할게요."
      hideReply
      style={{ width: 560 }}
    />
  );
}`,allowed:`import { Approval } from "./ui/approval";

export function Allowed() {
  return (
    <Approval
      request="다음 주 팀 주간 회의를 화요일 오전 10시에서 목요일 오후 2시로 옮길게요."
      facts={[["참석자", "김서연, 박지훈 외 4명"]]}
      decision="allowed"
      decidedBy={["김서연", "14:32"]}
      style={{ width: 560 }}
    />
  );
}`,"allowed-always":`import { Approval } from "./ui/approval";

export function AllowedAlways() {
  return (
    <Approval
      request="회의록을 “2026 기획” 폴더에 저장할게요."
      decision="always"
      style={{ width: 560 }}
    />
  );
}`,refused:`import { Approval } from "./ui/approval";

export function Refused() {
  return (
    <Approval
      request="견적서 폴더를 외부 인원에게 공유할게요."
      facts={[["공개 범위", "링크가 있는 모든 사용자"]]}
      decision="refused"
      reply="폴더 공유 말고 거래처별로 해당 견적서만 PDF로 보내 주세요."
      decidedBy={["김서연", "14:35"]}
      style={{ width: 560 }}
    />
  );
}`}};export{e as default};