var e={texts:{basic:`基本用法`,atRest:`待命`,workingTitle:`處理中`,doneTitle:`已完成`,failedTitle:`失敗`,failedNote:`會向螢幕閱讀器朗讀失敗狀態，並可立即再次按下。`,notSaved:`無法儲存`,thinking:`等待圓點`,check:`完成勾號動畫`,states:`三種狀態`,statesNote:`按鈕在待命、處理中與已完成之間會維持固定寬度，不會推擠旁邊的控制項。`,saveChanges:`儲存變更`,copy:`複製`,rewrite:`改寫`,alone:`獨立使用`,drafting:`撰寫草稿中`,working:`處理中`,again:`重播一次`,scene:`非同步操作回饋`,sceneNote:`點擊任一按鈕即可預覽載入指示器、完成勾號與外框微光動畫。`,saving:`儲存中`,saved:`已儲存`,copyMinutes:`複製會議記錄`,copying:`複製中`,copied:`已複製`,summarise:`產生摘要`,writing:`整理中`,written:`已完成`},code:{basic:`import { Save } from "lucide-react";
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
      儲存變更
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
        儲存變更
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="idle"
        leading={<Icon icon={Copy} />}
      >
        複製
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="idle"
        trailing={<Icon icon={ArrowRight} />}
      >
        改寫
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
        儲存變更
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="working"
        leading={<Icon icon={Copy} />}
      >
        複製
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="working"
        trailing={<Icon icon={ArrowRight} />}
      >
        改寫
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
        儲存變更
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        size="small"
        feedback="done"
        leading={<Icon icon={Copy} />}
      >
        複製
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        size="compact"
        feedback="done"
        trailing={<Icon icon={ArrowRight} />}
      >
        改寫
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
      failedLabel="無法儲存"
      leading={<Icon icon={Save} />}
      onClick={() => void run(save)}
    >
      儲存變更
    </FeedbackButton>
  );
}`,"thinking-dots":`import { Thinking } from "./ui/feedback";

export function ThinkingDots() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Thinking label="撰寫草稿中" />
      <Thinking aria-label="處理中" />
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
        重播一次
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
        workingLabel="儲存中"
        doneLabel="已儲存"
        leading={<Icon icon={Save} />}
        onClick={() => void saving.run(() => wait(1400))}
      >
        儲存變更
      </FeedbackButton>
      <FeedbackButton
        tone="ghost"
        feedback={copying.state}
        workingLabel="複製中"
        doneLabel="已複製"
        leading={<Icon icon={Copy} />}
        onClick={() => void copying.run(() => wait(200))}
      >
        複製會議記錄
      </FeedbackButton>
      <FeedbackButton
        tone="ai"
        feedback={writing.state}
        workingLabel="整理中"
        doneLabel="已完成"
        onClick={() => void writing.run(() => wait(2400))}
      >
        產生摘要
      </FeedbackButton>
    </div>
  );
}`}};export{e as default};