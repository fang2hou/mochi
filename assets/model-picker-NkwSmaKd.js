var e={texts:{basic:`僅選模型`,effort:`模型與推理強度`,effortNote:`切換選項時觸發元素會維持固定寬度，不會推擠旁邊的按鈕。`,disabled:`停用狀態`,standard:`標準`,standardNote:`適合日常工作`,fast:`快速`,fastNote:`簡短問題快速回覆`,deep:`深入`,deepNote:`遇到複雜任務會多花一點時間思考`,short:`低`,shortNote:`立即回覆`,medium:`中`,mediumNote:`依問題難度調整推理強度`,long:`高`,longNote:`針對難題反覆檢查推論結果`},code:{basic:`import { useState } from "react";
import { ModelPicker } from "./ui/model-picker";

export function Basic() {
  const [model, setModel] = useState("standard");
  return (
    <ModelPicker
      models={[
        { value: "standard", label: "標準", note: "適合日常工作" },
        { value: "fast", label: "快速", note: "簡短問題快速回覆" },
        {
          value: "deep",
          label: "深入",
          note: "遇到複雜任務會多花一點時間思考",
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
        { value: "standard", label: "標準", note: "適合日常工作" },
        { value: "fast", label: "快速", note: "簡短問題快速回覆" },
        {
          value: "deep",
          label: "深入",
          note: "遇到複雜任務會多花一點時間思考",
        },
      ]}
      model={model}
      onModelChange={setModel}
      efforts={[
        { value: "short", label: "低", note: "立即回覆" },
        { value: "medium", label: "中", note: "依問題難度調整推理強度" },
        { value: "long", label: "高", note: "針對難題反覆檢查推論結果" },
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
      models={[{ value: "standard", label: "標準" }]}
      model="standard"
      onModelChange={() => undefined}
      efforts={[{ value: "medium", label: "中" }]}
      effort="medium"
    />
  );
}`}};export{e as default};