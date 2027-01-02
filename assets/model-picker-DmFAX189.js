var e={texts:{basic:`모델만 선택`,effort:`모델과 추론 강도`,effortNote:`선택값이 바뀌어도 트리거 너비가 고정되어 옆에 있는 버튼이 밀리지 않습니다.`,disabled:`비활성화`,standard:`표준`,standardNote:`일반적인 업무용`,fast:`빠름`,fastNote:`짧은 질문에 즉각 답변`,deep:`심층`,deepNote:`복잡한 작업에 시간을 더 들여 처리`,short:`낮음`,shortNote:`지체 없이 바로 답변`,medium:`보통`,mediumNote:`필요한 만큼 충분히 추론`,long:`높음`,longNote:`까다로운 문제를 거듭 검증`},code:{basic:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function Basic() {
  const [model, setModel] = useState("standard");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: "표준", note: "일반적인 업무용" },
        { value: "fast", label: "빠름", note: "짧은 질문에 즉각 답변" },
        {
          value: "deep",
          label: "심층",
          note: "복잡한 작업에 시간을 더 들여 처리",
        },
      ]}
      model={model}
      onModelChange={setModel}
    />
  );
}`,"with-effort":`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function WithEffort() {
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: "표준", note: "일반적인 업무용" },
        { value: "fast", label: "빠름", note: "짧은 질문에 즉각 답변" },
        {
          value: "deep",
          label: "심층",
          note: "복잡한 작업에 시간을 더 들여 처리",
        },
      ]}
      model={model}
      onModelChange={setModel}
      efforts={[
        { value: "short", label: "낮음", note: "지체 없이 바로 답변" },
        { value: "medium", label: "보통", note: "필요한 만큼 충분히 추론" },
        { value: "long", label: "높음", note: "까다로운 문제를 거듭 검증" },
      ]}
      effort={effort}
      onEffortChange={setEffort}
    />
  );
}`,disabled:`import { ModelPicker } from "./ui/model-picker";

export function Disabled() {
  return (
    <ModelPicker
      disabled
      models={[{ value: "standard", label: "표준" }]}
      model="standard"
      onModelChange={() => undefined}
      efforts={[{ value: "medium", label: "보통" }]}
      effort="medium"
    />
  );
}`}};export{e as default};