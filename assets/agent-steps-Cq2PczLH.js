var e={texts:{basic:`완료됨`,basicNote:`실행이 끝나면 한 줄 요약으로 접히며, 클릭하면 단계별 내역이 펼쳐집니다.`,running:`실행 중`,failed:`실패`,list:`단계 목록만 표시`,listNote:`바깥 컨테이너에 이미 헤더가 있다면 단계 목록만 단독으로 렌더링하세요.`,scene:`실시간 진행`,again:`다시 재생`,export:`11월 세금계산서 내역 추출 완료`,compare:`세금계산서와 입금 내역 대조 완료`,comparing:`세금계산서와 입금 내역 대조 중`,find:`연체된 세금계산서 3건 확인`,finding:`연체된 세금계산서 확인 중`,looked:`거래처 담당자 연락처 조회 완료`,drafted:`입금 안내 메일 초안 작성 완료`,lookup:`거래처 담당자 연락처 조회`,lost:`거래처 담당자 연락처 조회 실패`,draft:`입금 안내 메일 초안 작성`,found:`세금계산서 128건 중 125건이 입금 완료되었고, 나머지 3건은 30일 넘게 연체된 상태예요.`,noAccess:`고객사 원장 조회 권한이 없어요. 관리자가 권한을 부여해 주면 여기서부터 바로 이어서 진행할게요.`},code:{basic:`import { CodeCommand } from "./ui/code-block";
import { AgentSteps } from "./ui/agent-steps";

export function Basic() {
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={38_000}
      steps={[
        {
          id: "export",
          state: "done",
          text: "11월 세금계산서 내역 추출 완료",
          durationMs: 6200,
          detail: (
            <CodeCommand command="ledger export invoices --month 2026-11" />
          ),
        },
        {
          id: "compare",
          state: "done",
          text: "세금계산서와 입금 내역 대조 완료",
          durationMs: 14_300,
        },
        {
          id: "find",
          state: "done",
          text: "연체된 세금계산서 3건 확인",
          durationMs: 4100,
          detail:
            "세금계산서 128건 중 125건이 입금 완료되었고, 나머지 3건은 30일 넘게 연체된 상태예요.",
        },
        {
          id: "lookup",
          state: "done",
          text: "거래처 담당자 연락처 조회 완료",
          durationMs: 7600,
        },
        {
          id: "draft",
          state: "done",
          text: "입금 안내 메일 초안 작성 완료",
          durationMs: 5800,
        },
      ]}
    />
  );
}`,running:`import { useState } from "react";
import { AgentSteps } from "./ui/agent-steps";

export function Running() {
  const [since] = useState(() => Date.now() - 24_000);
  return (
    <AgentSteps
      style={{ width: 560 }}
      since={since}
      steps={[
        {
          id: "export",
          state: "done",
          text: "11월 세금계산서 내역 추출 완료",
          durationMs: 6200,
        },
        {
          id: "compare",
          state: "running",
          text: "세금계산서와 입금 내역 대조 중",
        },
        { id: "lookup", state: "waiting", text: "거래처 담당자 연락처 조회" },
      ]}
    />
  );
}`,failed:`import { AgentSteps } from "./ui/agent-steps";

export function Failed() {
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={24_600}
      steps={[
        {
          id: "export",
          state: "done",
          text: "11월 세금계산서 내역 추출 완료",
          durationMs: 6200,
        },
        {
          id: "lookup",
          state: "failed",
          text: "거래처 담당자 연락처 조회 실패",
          detail:
            "고객사 원장 조회 권한이 없어요. 관리자가 권한을 부여해 주면 여기서부터 바로 이어서 진행할게요.",
        },
        { id: "draft", state: "waiting", text: "입금 안내 메일 초안 작성" },
      ]}
    />
  );
}`,"list-only":`import { AgentStepList } from "./ui/agent-steps";

export function ListOnly() {
  return (
    <AgentStepList
      style={{ width: 560 }}
      steps={[
        {
          id: "export",
          state: "done",
          text: "11월 세금계산서 내역 추출 완료",
          durationMs: 6200,
        },
        {
          id: "compare",
          state: "running",
          text: "세금계산서와 입금 내역 대조 중",
        },
        { id: "draft", state: "waiting", text: "입금 안내 메일 초안 작성" },
      ]}
    />
  );
}`,"at-work":`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { AgentSteps } from "./ui/agent-steps";

export function AtWork() {
  const [done, setDone] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1700);
    return () => window.clearTimeout(timer);
  }, [done]);
  const stateOf = (index: number) =>
    index < done ? "done" : index === done ? "running" : "waiting";
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setDone(0);
          setSince(Date.now());
        }}
      >
        다시 재생
      </Button>
      <AgentSteps
        key={since}
        style={{ justifySelf: "stretch" }}
        since={since}
        durationMs={done === 5 ? 8500 : undefined}
        steps={[
          {
            id: "export",
            state: stateOf(0),
            text: "11월 세금계산서 내역 추출 완료",
          },
          {
            id: "compare",
            state: stateOf(1),
            text:
              done > 1
                ? "세금계산서와 입금 내역 대조 완료"
                : "세금계산서와 입금 내역 대조 중",
          },
          {
            id: "find",
            state: stateOf(2),
            text:
              done > 2
                ? "연체된 세금계산서 3건 확인"
                : "연체된 세금계산서 확인 중",
          },
          {
            id: "lookup",
            state: stateOf(3),
            text:
              done > 3
                ? "거래처 담당자 연락처 조회 완료"
                : "거래처 담당자 연락처 조회",
          },
          {
            id: "draft",
            state: stateOf(4),
            text:
              done > 4
                ? "입금 안내 메일 초안 작성 완료"
                : "입금 안내 메일 초안 작성",
          },
        ]}
      />
    </div>
  );
}`}};export{e as default};