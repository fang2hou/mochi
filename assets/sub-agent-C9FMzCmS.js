var e={texts:{basic:`완료됨`,basicNote:`작업을 마친 서브에이전트는 최종 결과를 보여 주고 진행 단계는 펼쳐 볼 수 있는 한 줄로 접습니다.`,open:`펼친 상태`,running:`실행 중`,failed:`실패`,scene:`여러 서브에이전트 동시 실행`,again:`다시 재생`,venue:`장소`,venueText:`역 근처 40명 수용 가능한 회의 공간 찾기`,collecting:`역 도보 10분 이내 대관 장소 수집 중`,collected:`역 도보 10분 이내 대관 장소 12곳 수집 완료`,checking:`3월 16일 예약 가능 여부 확인 중`,checked:`3월 16일 예약 가능한 4곳 확인`,venueResult:`조건에 맞는 곳이 네 곳이에요. 가장 저렴한 곳은 구민회관 제1회의실로 반일 기준 120,000원이에요.`,lunch:`도시락`,lunchText:`단체 도시락 업체 세 곳 비교`,looking:`40인분 배달 가능한 도시락 업체 탐색 중`,looked:`40인분 배달 가능한 업체 세 곳 확인`,asking:`알레르기 대체 메뉴 가능 여부 문의 중`,asked:`알레르기 대체 메뉴 가능 여부 확인 완료`,comparing:`업체별 1인당 단가 비교 중`,compared:`업체별 1인당 단가 비교 완료`,lunchResult:`세 곳 모두 전날 정오까지 인원 변경이 가능해요. 달걀과 밀가루를 뺀 메뉴를 제공하는 곳은 한 곳뿐이에요.`,material:`자료`,materialText:`작년 행사 설문 결과 요약`,searched:`공유 폴더에서 설문 파일 확인`,locked:`작년 설문 결과 파일 열기 실패`,materialResult:`파일에 암호가 걸려 있어요. 작년에 문서를 만든 김서연 님께 비밀번호를 확인해 주세요.`},code:{basic:`import { Subagent } from "./ui/sub-agent";

export function Basic() {
  return (
    <Subagent
      name="장소"
      text="역 근처 40명 수용 가능한 회의 공간 찾기"
      state="done"
      durationMs={8700}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "역 도보 10분 이내 대관 장소 12곳 수집 완료",
          durationMs: 3400,
        },
        {
          id: "check",
          state: "done",
          text: "3월 16일 예약 가능한 4곳 확인",
          durationMs: 5300,
        },
      ]}
      result="조건에 맞는 곳이 네 곳이에요. 가장 저렴한 곳은 구민회관 제1회의실로 반일 기준 120,000원이에요."
      style={{ width: 560 }}
    />
  );
}`,"held-open":`import { Subagent } from "./ui/sub-agent";

export function HeldOpen() {
  return (
    <Subagent
      defaultOpen
      name="장소"
      text="역 근처 40명 수용 가능한 회의 공간 찾기"
      state="done"
      durationMs={8700}
      result="조건에 맞는 곳이 네 곳이에요. 가장 저렴한 곳은 구민회관 제1회의실로 반일 기준 120,000원이에요."
      style={{ width: 560 }}
    />
  );
}`,running:`import { useState } from "react";
import { Subagent } from "./ui/sub-agent";

export function Running() {
  const [since] = useState(() => Date.now() - 4000);
  return (
    <Subagent
      name="장소"
      text="역 근처 40명 수용 가능한 회의 공간 찾기"
      state="running"
      since={since}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "역 도보 10분 이내 대관 장소 12곳 수집 완료",
          durationMs: 3400,
        },
        {
          id: "check",
          state: "running",
          text: "3월 16일 예약 가능 여부 확인 중",
        },
      ]}
      style={{ width: 560 }}
    />
  );
}`,failed:`import { Subagent } from "./ui/sub-agent";

export function Failed() {
  return (
    <Subagent
      name="자료"
      text="작년 행사 설문 결과 요약"
      state="failed"
      durationMs={6100}
      steps={[
        { id: "search", state: "done", text: "공유 폴더에서 설문 파일 확인" },
        { id: "open", state: "failed", text: "작년 설문 결과 파일 열기 실패" },
      ]}
      result="파일에 암호가 걸려 있어요. 작년에 문서를 만든 김서연 님께 비밀번호를 확인해 주세요."
      style={{ width: 560 }}
    />
  );
}`,team:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Subagent } from "./ui/sub-agent";

export function Team() {
  const [step, setStep] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (step === 3) return undefined;
    const timer = window.setTimeout(() => setStep(step + 1), 2000);
    return () => window.clearTimeout(timer);
  }, [step]);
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
          setStep(0);
          setSince(Date.now());
        }}
      >
        다시 재생
      </Button>
      <Subagent
        key={\`venue-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="장소"
        text="역 근처 40명 수용 가능한 회의 공간 찾기"
        state={step < 2 ? "running" : "done"}
        since={since}
        durationMs={step < 2 ? undefined : 4000}
        steps={[
          {
            id: "collect",
            state: step < 1 ? "running" : "done",
            text:
              step < 1
                ? "역 도보 10분 이내 대관 장소 수집 중"
                : "역 도보 10분 이내 대관 장소 12곳 수집 완료",
          },
          {
            id: "check",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "3월 16일 예약 가능 여부 확인 중"
                : "3월 16일 예약 가능한 4곳 확인",
          },
        ]}
        result={
          step < 2
            ? undefined
            : "조건에 맞는 곳이 네 곳이에요. 가장 저렴한 곳은 구민회관 제1회의실로 반일 기준 120,000원이에요."
        }
      />
      <Subagent
        key={\`lunch-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="도시락"
        text="단체 도시락 업체 세 곳 비교"
        state={step < 3 ? "running" : "done"}
        since={since}
        durationMs={step < 3 ? undefined : 6000}
        steps={[
          {
            id: "look",
            state: step < 2 ? "running" : "done",
            text:
              step < 2
                ? "40인분 배달 가능한 도시락 업체 탐색 중"
                : "40인분 배달 가능한 업체 세 곳 확인",
          },
          {
            id: "ask",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "알레르기 대체 메뉴 가능 여부 문의 중"
                : "알레르기 대체 메뉴 가능 여부 확인 완료",
          },
          {
            id: "compare",
            state: step < 2 ? "waiting" : step < 3 ? "running" : "done",
            text:
              step < 3
                ? "업체별 1인당 단가 비교 중"
                : "업체별 1인당 단가 비교 완료",
          },
        ]}
        result={
          step < 3
            ? undefined
            : "세 곳 모두 전날 정오까지 인원 변경이 가능해요. 달걀과 밀가루를 뺀 메뉴를 제공하는 곳은 한 곳뿐이에요."
        }
      />
    </div>
  );
}`}};export{e as default};