var e={texts:{basic:`기본`,atRest:`대기`,workingTitle:`처리 중`,doneTitle:`완료`,failedTitle:`실패`,failedNote:`스크린 리더로 실패를 알리며 바로 다시 누를 수 있습니다.`,notSaved:`저장 실패`,thinking:`로딩 점`,check:`체크 애니메이션`,states:`상태별 모습`,statesNote:`대기, 처리 중, 완료 상태 전반에서 버튼 너비가 고정되어 옆 컨트롤이 밀리지 않습니다.`,saveChanges:`변경 사항 저장`,copy:`복사`,rewrite:`다시 쓰기`,alone:`단독 사용`,drafting:`초안 작성 중`,working:`처리 중`,again:`다시 재생`,scene:`비동기 동작`,sceneNote:`버튼을 클릭하면 스피너와 체크 표시, 완료 시 테두리 점멸 효과를 확인할 수 있습니다.`,saving:`저장하는 중`,saved:`저장됨`,copyMinutes:`회의록 복사`,copying:`복사하는 중`,copied:`복사됨`,summarise:`요약하기`,writing:`요약하는 중`,written:`완료`},code:{basic:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Basic() {
  const { state, run } = useFeedback();
  const save = () => new Promise<void>((done) => setTimeout(done, 1400));
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      변경 사항 저장
    </FeedbackButton>
  );
}`,"at-rest":`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function AtRest() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="idle"
        leading={<Icon icon={Save} />}
      >
        변경 사항 저장
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="idle"
        leading={<Icon icon={Copy} />}
      >
        복사
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="idle"
        trailing={<Icon icon={ArrowRight} />}
      >
        다시 쓰기
      </FeedbackButton>
    </div>
  );
}`,working:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Working() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="working"
        leading={<Icon icon={Save} />}
      >
        변경 사항 저장
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="working"
        leading={<Icon icon={Copy} />}
      >
        복사
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="working"
        trailing={<Icon icon={ArrowRight} />}
      >
        다시 쓰기
      </FeedbackButton>
    </div>
  );
}`,done:`import { ArrowRight, Copy, Save } from "lucide-react";
import { FeedbackButton } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Done() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback="done"
        leading={<Icon icon={Save} />}
      >
        변경 사항 저장
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="done"
        leading={<Icon icon={Copy} />}
      >
        복사
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="done"
        trailing={<Icon icon={ArrowRight} />}
      >
        다시 쓰기
      </FeedbackButton>
    </div>
  );
}`,failed:`import { Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Failed() {
  const { state, run } = useFeedback();
  const save = async () => {
    await new Promise<void>((done) => setTimeout(done, 1400));
    throw new Error("No connection");
  };
  return (
    <FeedbackButton
      tone="primary"
      feedback={state}
      failedLabel="저장 실패"
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      변경 사항 저장
    </FeedbackButton>
  );
}`,"thinking-dots":`import { Thinking } from "./ui/feedback";

export function ThinkingDots() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Thinking label="초안 작성 중" />
      <Thinking aria-label="처리 중" />
    </div>
  );
}`,check:`import { RefreshCw } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { DrawnCheck } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function Check() {
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
      }}
    >
      <span
        key={round}
        style={{
          display: "inline-flex",
          alignItems: "center",
          gap: "var(--space-5)",
          color: "var(--color-success)",
        }}
      >
        <DrawnCheck size={16} />
        <DrawnCheck />
      </span>
      <Button
        tone="quiet"
        size="compact"
        leading={<Icon icon={RefreshCw} />}
        onClick={() => setRound(round + 1)}
      >
        다시 재생
      </Button>
    </div>
  );
}`,"to-the-end":`import { Copy, Save } from "lucide-react";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Icon } from "./ui/icon";

export function ToTheEnd() {
  const saving = useFeedback();
  const copying = useFeedback();
  const writing = useFeedback();
  const wait = (ms: number) =>
    new Promise<void>((done) => setTimeout(done, ms));
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent: "center",
        gap: "var(--space-5)",
      }}
    >
      <FeedbackButton
        tone="primary"
        feedback={saving.state}
        workingLabel="저장하는 중"
        doneLabel="저장됨"
        leading={<Icon icon={Save} />}
        onClick={() => void saving.run(() => wait(1400))}
      >
        변경 사항 저장
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        feedback={copying.state}
        workingLabel="복사하는 중"
        doneLabel="복사됨"
        leading={<Icon icon={Copy} />}
        onClick={() => void copying.run(() => wait(200))}
      >
        회의록 복사
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        feedback={writing.state}
        workingLabel="요약하는 중"
        doneLabel="완료"
        onClick={() => void writing.run(() => wait(2400))}
      >
        요약하기
      </FeedbackButton>
    </div>
  );
}`}};export{e as default};