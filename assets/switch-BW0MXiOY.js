var e={texts:{basic:`기본`,sizeTitle:`크기`,readOnly:`읽기 전용`,withText:`레이블 포함`,sizes:`크기와 상태`,sizesNote:``,notices:`알림`,disabled:`비활성화`,scene:`회의 설정`,transcript:`실시간 자막 기록`,transcriptNote:`회의 대화를 실시간으로 텍스트로 옮깁니다`,mail:`이메일 요약 발송`,mailNote:`회의가 끝나면 핵심 정리 내용을 이메일로 보냅니다`,share:`외부 공유 허용`,shareNote:`관리자가 허용한 뒤에 켤 수 있습니다`},code:{basic:`import { useState } from "react";
import { Switch } from "./ui/switch";

export function Basic() {
  const [on, setOn] = useState(true);
  return <Switch label="알림" checked={on} onCheckedChange={setOn} />;
}`,sizes:`import { Switch } from "./ui/switch";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Switch label="알림" size="regular" defaultChecked />
      <Switch label="알림" size="small" defaultChecked />
    </div>
  );
}`,disabled:`import { Switch } from "./ui/switch";

export function Disabled() {
  return (
    <div style={{ display: "flex", gap: "var(--space-6)" }}>
      <Switch label="알림" disabled />
      <Switch label="알림" disabled defaultChecked />
    </div>
  );
}`,"read-only":`import { Switch } from "./ui/switch";

export function ReadOnly() {
  return <Switch label="알림" readOnly defaultChecked />;
}`,"with-text":`import { FormControlLabel } from "./ui/form-control-label";
import { Switch } from "./ui/switch";

export function WithText() {
  return (
    <FormControlLabel
      control={<Switch />}
      description="회의가 끝나면 핵심 정리 내용을 이메일로 보냅니다"
    >
      이메일 요약 발송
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
        description="회의 대화를 실시간으로 텍스트로 옮깁니다"
      >
        실시간 자막 기록
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch />}
        description="회의가 끝나면 핵심 정리 내용을 이메일로 보냅니다"
      >
        이메일 요약 발송
      </FormControlLabel>
      <FormControlLabel
        controlAtEnd
        control={<Switch disabled />}
        description="관리자가 허용한 뒤에 켤 수 있습니다"
      >
        외부 공유 허용
      </FormControlLabel>
    </div>
  );
}`}};export{e as default};