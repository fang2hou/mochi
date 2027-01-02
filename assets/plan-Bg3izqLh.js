var e={texts:{basic:`시작 전`,basicNote:`진행할 작업을 미리 목록으로 보여 주며, 헤더를 클릭하면 접힙니다.`,stuck:`보류됨`,finished:`완료됨`,finishedNote:`defaultOpen={false}를 전달하면 사용자가 펼치기 전까지 진행률 요약 줄만 표시합니다.`,named:`제목 지정`,scene:`단계별 실행`,again:`다시 재생`,title:`신규 입사자 온보딩`,check:`신규 입사자 3명 부서 배치 확정`,order:`총무팀에 노트북과 사원증 신청`,account:`사내 시스템 계정 생성`,mail:`첫날 환영 메일 초안 작성`,tell:`각 팀장에게 첫날 일정 공유`,missing:`인사팀에서 한 분의 사번을 아직 발급하는 중이에요. 사번이 나오는 대로 계정 생성을 마무리할게요.`},code:{basic:`import { Plan } from "./ui/plan";

export function Basic() {
  return (
    <Plan
      style={{ width: 560 }}
      steps={[
        {
          id: "check",
          state: "waiting",
          text: "신규 입사자 3명 부서 배치 확정",
        },
        {
          id: "order",
          state: "waiting",
          text: "총무팀에 노트북과 사원증 신청",
        },
        { id: "account", state: "waiting", text: "사내 시스템 계정 생성" },
      ]}
    />
  );
}`,"with-title":`import { Plan } from "./ui/plan";

export function WithTitle() {
  return (
    <Plan
      title="신규 입사자 온보딩"
      style={{ width: 560 }}
      steps={[
        { id: "check", state: "done", text: "신규 입사자 3명 부서 배치 확정" },
        {
          id: "order",
          state: "running",
          text: "총무팀에 노트북과 사원증 신청",
        },
        { id: "account", state: "waiting", text: "사내 시스템 계정 생성" },
      ]}
    />
  );
}`,stuck:`import { Plan } from "./ui/plan";

export function Stuck() {
  return (
    <Plan
      title="신규 입사자 온보딩"
      style={{ width: 560 }}
      steps={[
        { id: "check", state: "done", text: "신규 입사자 3명 부서 배치 확정" },
        { id: "order", state: "done", text: "총무팀에 노트북과 사원증 신청" },
        {
          id: "account",
          state: "failed",
          text: "사내 시스템 계정 생성",
          detail:
            "인사팀에서 한 분의 사번을 아직 발급하는 중이에요. 사번이 나오는 대로 계정 생성을 마무리할게요.",
        },
        { id: "mail", state: "waiting", text: "첫날 환영 메일 초안 작성" },
        { id: "tell", state: "waiting", text: "각 팀장에게 첫날 일정 공유" },
      ]}
    />
  );
}`,finished:`import { Plan } from "./ui/plan";

export function Finished() {
  return (
    <Plan
      title="신규 입사자 온보딩"
      defaultOpen={false}
      style={{ width: 560 }}
      steps={[
        { id: "check", state: "done", text: "신규 입사자 3명 부서 배치 확정" },
        { id: "order", state: "done", text: "총무팀에 노트북과 사원증 신청" },
        { id: "account", state: "done", text: "사내 시스템 계정 생성" },
        { id: "mail", state: "done", text: "첫날 환영 메일 초안 작성" },
        { id: "tell", state: "done", text: "각 팀장에게 첫날 일정 공유" },
      ]}
    />
  );
}`,"at-work":`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Plan } from "./ui/plan";

export function AtWork() {
  const items = [
    "신규 입사자 3명 부서 배치 확정",
    "총무팀에 노트북과 사원증 신청",
    "사내 시스템 계정 생성",
    "첫날 환영 메일 초안 작성",
    "각 팀장에게 첫날 일정 공유",
  ];
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1800);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setDone(0)}>
        다시 재생
      </Button>
      <Plan
        title="신규 입사자 온보딩"
        style={{ justifySelf: "stretch" }}
        steps={items.map((text, index) => ({
          id: text,
          text,
          state: index < done ? "done" : index === done ? "running" : "waiting",
        }))}
      />
    </div>
  );
}`}};export{e as default};