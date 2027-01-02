var e={texts:{basic:`基本用法`,withIcon:`搭配圖示`,withUnit:`加上單位`,withButton:`搭配按鈕`,passwordField:`密碼欄位`,emailWrong:`guanyu@`,mail:`name@example.com`,number:`會議代碼`,sizesNote:`提供 40、36、32 與 28 px 四種高度，圓角半徑會依尺寸調整。`,scene:`按 Enter 新增事項`,sizes:`尺寸`,meeting:`會議名稱`,review:`季度檢討會議`,enterName:`輸入會議名稱`,invalid:`驗證錯誤`,readOnly:`唯讀`,disabled:`停用`,email:`電子郵件`,room:`會議室`,room2:`第 2 會議室`,budget:`預算`,tax:`含稅`,password:`密碼`,hide:`隱藏密碼`,show:`顯示密碼`,invite:`邀請連結`,copy:`複製`,sceneNote:`按下 Enter 會直接新增事項；中文輸入法選字確認時的 Enter 則不會誤觸。`,lastTime:`上次會議待辦事項追蹤`,nextTerm:`下一季團隊分工`,addAgenda:`新增議程`,add:`新增`,sign:`NT$`},code:{basic:`import { Input } from "./ui/input";

export function Basic() {
  return (
    <Input
      aria-label="會議名稱"
      placeholder="輸入會議名稱"
      style={{ width: 280 }}
    />
  );
}`,"with-icon":`import { AtSign } from "lucide-react";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithIcon() {
  return (
    <Input
      type="email"
      aria-label="電子郵件"
      placeholder="name@example.com"
      leading={<Icon icon={AtSign} />}
      style={{ width: 280 }}
    />
  );
}`,"with-unit":`import { Input } from "./ui/input";

export function WithUnit() {
  return (
    <Input
      inputMode="numeric"
      aria-label="預算"
      defaultValue="1,280,000"
      leading="NT$"
      trailing="含稅"
      inputClassName="ui-tabular"
      style={{ width: 280 }}
    />
  );
}`,"with-button":`import { Copy, Link } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function WithButton() {
  const link = "https://meet.example.com/r/4821-7703";
  return (
    <Input
      readOnly
      aria-label="邀請連結"
      value={link}
      leading={<Icon icon={Link} />}
      trailing={
        <IconButton
          label="複製"
          tone="plain"
          size="compact"
          onClick={() => void navigator.clipboard.writeText(link)}
        >
          <Icon icon={Copy} />
        </IconButton>
      }
      style={{ width: 360 }}
    />
  );
}`,password:`import { Eye, EyeOff } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Form } from "./ui/form";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Password() {
  const [shown, setShown] = useState(false);
  return (
    <Form onFormSubmit={() => setShown(false)} style={{ width: 280 }}>
      <Input
        type={shown ? "text" : "password"}
        aria-label="密碼"
        defaultValue="asagao-2048"
        trailing={
          <IconButton
            label={shown ? "隱藏密碼" : "顯示密碼"}
            tone="plain"
            size="compact"
            onClick={() => setShown(!shown)}
          >
            <Icon icon={shown ? EyeOff : Eye} />
          </IconButton>
        }
      />
    </Form>
  );
}`,invalid:`import { Input } from "./ui/input";

export function Invalid() {
  return (
    <Input
      aria-invalid
      aria-label="電子郵件"
      defaultValue="guanyu@"
      style={{ width: 280 }}
    />
  );
}`,"read-only":`import { Input } from "./ui/input";

export function ReadOnly() {
  return (
    <Input
      readOnly
      aria-label="會議代碼"
      defaultValue="4821-7703"
      style={{ width: 280 }}
    />
  );
}`,disabled:`import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Input
      disabled
      aria-label="會議室"
      defaultValue="第 2 會議室"
      style={{ width: 280 }}
    />
  );
}`,sizes:`import { Input } from "./ui/input";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Input size="large" aria-label="會議名稱" defaultValue="季度檢討會議" />
      <Input size="regular" aria-label="會議名稱" defaultValue="季度檢討會議" />
      <Input size="small" aria-label="會議名稱" defaultValue="季度檢討會議" />
      <Input size="compact" aria-label="會議名稱" defaultValue="季度檢討會議" />
    </div>
  );
}`,agenda:`import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Agenda() {
  const [items, setItems] = useState([
    "上次會議待辦事項追蹤",
    "下一季團隊分工",
  ]);
  const [text, setText] = useState("");
  const add = () => {
    if (text.trim() === "") return;
    setItems([...items, text.trim()]);
    setText("");
  };
  return (
    <div style={{ width: 360 }}>
      <ul style={{ margin: "0 0 var(--space-6)", paddingInlineStart: "1.4em" }}>
        {items.map((item, index) => (
          <li key={index}>{item}</li>
        ))}
      </ul>
      <Input
        aria-label="新增議程"
        placeholder="新增議程"
        value={text}
        onValueChange={setText}
        onEnter={add}
        trailing={
          <IconButton
            label="新增"
            tone="plain"
            size="compact"
            disabled={text.trim() === ""}
            onClick={add}
          >
            <Icon icon={Plus} />
          </IconButton>
        }
      />
    </div>
  );
}`}};export{e as default};