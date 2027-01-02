var e={texts:{basic:`基本用法`,checked:`已勾選`,mixed:`部分勾選`,withDescription:`附帶說明文字`,disabledText:`停用並附文字`,statesNote:``,invalid:`驗證錯誤`,disabled:`停用`,choose:`選取`,all:`全選`,agree:`同意`,withText:`搭配文字標籤`,withTextNote:`點擊文字或方框都能切換勾選狀態。`,before:`會議開始前提醒我`,beforeNote:`於 10 分鐘前透過電子郵件與應用程式推播通知`,others:`同時提醒所有受邀者`,keep:`保留錄音檔`,scene:`全選與部分勾選`,sceneNote:`最上方的核取方塊可一次切換全部項目，僅勾選部分項目時會顯示部分勾選狀態。`,contents:`全選匯出內容`,points:`重點摘要`,page1:`共 1 頁`,decisions:`決議與待辦事項`,page2:`共 2 頁`,transcript:`完整逐字稿`,page24:`共 24 頁`},code:{basic:`import { Checkbox } from "./ui/checkbox";

export function Basic() {
  return <Checkbox label="選取" />;
}`,checked:`import { Checkbox } from "./ui/checkbox";

export function Checked() {
  return <Checkbox label="選取" defaultChecked />;
}`,indeterminate:`import { Checkbox } from "./ui/checkbox";

export function Indeterminate() {
  return <Checkbox label="全選" indeterminate />;
}`,invalid:`import { Checkbox } from "./ui/checkbox";

export function Invalid() {
  return <Checkbox label="同意" data-invalid="" />;
}`,disabled:`import { Checkbox } from "./ui/checkbox";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-8)" }}>
      <Checkbox label="選取" disabled />
      <Checkbox label="選取" disabled defaultChecked />
      <Checkbox label="全選" disabled indeterminate />
    </div>
  );
}`,"with-text":`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function WithText() {
  return (
    <FormControlLabel control={<Checkbox defaultChecked />}>
      會議開始前提醒我
    </FormControlLabel>
  );
}`,"with-description":`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function WithDescription() {
  return (
    <FormControlLabel
      control={<Checkbox />}
      description="於 10 分鐘前透過電子郵件與應用程式推播通知"
    >
      同時提醒所有受邀者
    </FormControlLabel>
  );
}`,"disabled-with-text":`import { Checkbox } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function DisabledWithText() {
  return (
    <FormControlLabel control={<Checkbox disabled />}>
      保留錄音檔
    </FormControlLabel>
  );
}`,"export-contents":`import { useState } from "react";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";

export function ExportContents() {
  const [chosen, setChosen] = useState<string[]>(["summary"]);
  return (
    <CheckboxGroup
      aria-label="全選匯出內容"
      value={chosen}
      onValueChange={setChosen}
      allValues={["summary", "decisions", "transcript"]}
      style={{ width: 320 }}
    >
      <FormControlLabel control={<Checkbox parent />}>
        <strong>全選</strong>
      </FormControlLabel>
      <div
        style={{
          display: "flex",
          flexDirection: "column",
          gap: "var(--space-4)",
          paddingInlineStart: "var(--space-12)",
        }}
      >
        <FormControlLabel
          control={<Checkbox name="summary" value="summary" />}
          description="共 1 頁"
        >
          重點摘要
        </FormControlLabel>
        <FormControlLabel
          control={<Checkbox name="decisions" value="decisions" />}
          description="共 2 頁"
        >
          決議與待辦事項
        </FormControlLabel>
        <FormControlLabel
          control={<Checkbox name="transcript" value="transcript" />}
          description="共 24 頁"
        >
          完整逐字稿
        </FormControlLabel>
      </div>
    </CheckboxGroup>
  );
}`}};export{e as default};