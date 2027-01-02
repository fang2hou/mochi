var e={texts:{basic:`基本用法`,sizeTitle:`尺寸`,readOnly:`唯讀`,withText:`搭配文字標籤`,sizes:`尺寸與狀態`,sizesNote:``,notices:`通知`,disabled:`停用`,scene:`會議偏好設定`,transcript:`即時逐字稿`,transcriptNote:`通話進行時同步將語音轉為文字`,mail:`寄送會議摘要`,mailNote:`會議結束後自動將重點寄給出席者`,share:`對外分享連結`,shareNote:`需由管理員開啟權限後才能使用`},code:{basic:`import { useState } from "react";
import { Switch } from "./ui/switch";

export function Basic() {
  const [on, setOn] = useState(true);
  return <Switch label="通知" checked={on} onCheckedChange={setOn} />;
}`,sizes:`import { Switch } from "./ui/switch";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Switch label="通知" size="regular" defaultChecked />
      <Switch label="通知" size="small" defaultChecked />
    </div>
  );
}`,disabled:`import { Switch } from "./ui/switch";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-6)" }}>
      <Switch label="通知" disabled />
      <Switch label="通知" disabled defaultChecked />
    </div>
  );
}`,"read-only":`import { Switch } from "./ui/switch";

export function ReadOnly() {
  return <Switch label="通知" readOnly defaultChecked />;
}`,"with-text":`import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";

export function WithText() {
  return (
    <FormControlLabel
      control={<Switch />}
      description="會議結束後自動將重點寄給出席者"
    >
      寄送會議摘要
    </FormControlLabel>
  );
}`,"meeting-settings":`import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";

export function MeetingSettings() {
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <FormControlLabel
        controlAtEnd
        control={<Switch defaultChecked />}
        description="通話進行時同步將語音轉為文字"
      >
        即時逐字稿
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch />}
        description="會議結束後自動將重點寄給出席者"
      >
        寄送會議摘要
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch disabled />}
        description="需由管理員開啟權限後才能使用"
      >
        對外分享連結
      </FormControlLabel>
    </div>
  );
}`}};export{e as default};