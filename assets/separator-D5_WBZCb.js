var e={texts:{basic:`기본`,vertical:`세로 구분선`,withText:`텍스트 포함`,twelve:`12개 항목`,updated:`오후 2:32 수정`,name:`박지훈`,day:`12월 7일`,scene:`로그인 방식 구분`,sceneNote:``,email:`이메일로 로그인`,or:`또는`,company:`SSO로 로그인`},code:{basic:`import { Separator } from "./ui/separator";

export function Basic() {
  return <Separator style={{ width: 360 }} />;
}`,vertical:`import { Separator } from "./ui/separator";

export function Vertical() {
  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        height: 20,
        color: "var(--color-text-2)",
        fontSize: "var(--text-note)",
      }}
    >
      <span>12개 항목</span>
      <Separator orientation="vertical" />
      <span>오후 2:32 수정</span>
      <Separator orientation="vertical" />
      <span>박지훈</span>
    </div>
  );
}`,"with-text":`import { Separator } from "./ui/separator";

export function WithText() {
  return <Separator style={{ width: 360 }}>12월 7일</Separator>;
}`,"signing-in":`import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

export function SigningIn() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 300 }}>
      <Button tone="primary">이메일로 로그인</Button>
      <Separator>또는</Separator>
      <Button tone="ghost">SSO로 로그인</Button>
    </div>
  );
}`}};export{e as default};