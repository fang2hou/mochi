var e={texts:{basic:`基本用法`,vertical:`垂直分隔線`,withText:`嵌入文字`,twelve:`共 12 項`,updated:`14:32 更新`,name:`陳冠宇`,day:`12月7日`,scene:`登入方式分隔`,sceneNote:``,email:`使用電子郵件登入`,or:`或`,company:`使用企業 SSO 登入`},code:{basic:`import { Separator } from "./ui/separator";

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
      <span>共 12 項</span>
      <Separator orientation="vertical" />
      <span>14:32 更新</span>
      <Separator orientation="vertical" />
      <span>陳冠宇</span>
    </div>
  );
}`,"with-text":`import { Separator } from "./ui/separator";

export function WithText() {
  return <Separator style={{ width: 360 }}>12月7日</Separator>;
}`,"signing-in":`import { Button } from "./ui/button";
import { Separator } from "./ui/separator";

export function SigningIn() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 300 }}>
      <Button tone="primary">使用電子郵件登入</Button>
      <Separator>或</Separator>
      <Button tone="ghost">使用企業 SSO 登入</Button>
    </div>
  );
}`}};export{e as default};