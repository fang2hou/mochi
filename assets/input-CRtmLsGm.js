var e={texts:{basic:`기본`,withIcon:`아이콘 포함`,withUnit:`단위 표시`,withButton:`버튼 포함`,passwordField:`비밀번호`,emailWrong:`seoyeon@`,mail:`seoyeon@example.com`,number:`회의 ID`,sizesNote:`높이는 40px, 36px, 32px, 28px 네 가지이며 모서리 둥글기도 크기에 비례합니다.`,scene:`Enter 키로 항목 추가`,sizes:`크기`,meeting:`회의 이름`,review:`분기 실적 리뷰`,enterName:`회의 이름을 입력하세요`,invalid:`입력 오류`,readOnly:`읽기 전용`,disabled:`비활성화`,email:`이메일 주소`,room:`회의실`,room2:`제2회의실`,budget:`예산`,tax:`부가세 포함`,password:`비밀번호`,hide:`숨기기`,show:`표시`,invite:`초대 링크`,copy:`복사`,sceneNote:`Enter를 누르면 항목이 추가되며, 한글 조합을 확정할 때 누르는 Enter는 무시됩니다.`,lastTime:`지난 회의 할 일 점검`,nextTerm:`다음 분기 담당 업무 배정`,addAgenda:`안건 추가`,add:`추가`,sign:`₩`},code:{basic:`import { Input } from "./ui/input";

export function Basic() {
  return (
    <Input
      aria-label="회의 이름"
      placeholder="회의 이름을 입력하세요"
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
      aria-label="이메일 주소"
      placeholder="seoyeon@example.com"
      leading={<Icon icon={AtSign} />}
      style={{ width: 280 }}
    />
  );
}`,"with-unit":`import { Input } from "./ui/input";

export function WithUnit() {
  return (
    <Input
      inputMode="numeric"
      aria-label="예산"
      defaultValue="1,280,000"
      leading="₩"
      trailing="부가세 포함"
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
      aria-label="초대 링크"
      value={link}
      leading={<Icon icon={Link} />}
      trailing={
        <IconButton
          label="복사"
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
        aria-label="비밀번호"
        defaultValue="asagao-2048"
        trailing={
          <IconButton
            label={shown ? "숨기기" : "표시"}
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
      aria-label="이메일 주소"
      defaultValue="seoyeon@"
      style={{ width: 280 }}
    />
  );
}`,"read-only":`import { Input } from "./ui/input";

export function ReadOnly() {
  return (
    <Input
      readOnly
      aria-label="회의 ID"
      defaultValue="4821-7703"
      style={{ width: 280 }}
    />
  );
}`,disabled:`import { Input } from "./ui/input";

export function Disabled() {
  return (
    <Input
      disabled
      aria-label="회의실"
      defaultValue="제2회의실"
      style={{ width: 280 }}
    />
  );
}`,sizes:`import { Input } from "./ui/input";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Input
        size="large"
        aria-label="회의 이름"
        defaultValue="분기 실적 리뷰"
      />
      <Input
        size="regular"
        aria-label="회의 이름"
        defaultValue="분기 실적 리뷰"
      />
      <Input
        size="small"
        aria-label="회의 이름"
        defaultValue="분기 실적 리뷰"
      />
      <Input
        size="compact"
        aria-label="회의 이름"
        defaultValue="분기 실적 리뷰"
      />
    </div>
  );
}`,agenda:`import { Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";

export function Agenda() {
  const [items, setItems] = useState([
    "지난 회의 할 일 점검",
    "다음 분기 담당 업무 배정",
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
        aria-label="안건 추가"
        placeholder="안건 추가"
        value={text}
        onValueChange={setText}
        onEnter={add}
        trailing={
          <IconButton
            label="추가"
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