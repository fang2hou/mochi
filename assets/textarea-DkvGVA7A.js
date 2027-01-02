var e={texts:{basic:`기본`,memo:`다음 달 정식 오픈을 희망하고 계십니다.
견적서는 두 가지 안으로 보내드리고 유지보수 비용은 별도 항목으로 분리할게요.
다음 주 회의에는 개발팀도 같이 참석하기로 했습니다.`,grows:`자동 높이 조절`,growsNote:`입력한 내용에 맞춰 maxRows까지 줄 수가 늘어나고, 그 이후에는 스크롤됩니다.`,fromOne:`한 줄에서 시작`,note:`메모`,notePlaceholder:`메모를 남겨 보세요`,short:`짧은 메시지`,oneLine:`한 줄 높이로 시작해 내용을 입력할수록 아래로 늘어납니다.`,minutes:`회의록`,invalid:`입력 오류`,reason:`사유`,undecided:`미정`,readOnly:`읽기 전용`,lastNotes:`지난 메모`,disabled:`비활성화`,locked:`회의가 끝나면 입력할 수 있습니다.`,scene:`댓글 입력창`,sceneNote:`⌘ + Enter를 누르면 바로 등록됩니다.`,comment:`댓글`,write:`댓글을 남겨 보세요`,send:`등록`,none:`아직 남겨진 댓글이 없습니다`,left:e=>`${e}자 남음`},code:{basic:`import { Textarea } from "./ui/textarea";

export function Basic() {
  return (
    <Textarea
      aria-label="메모"
      placeholder="메모를 남겨 보세요"
      style={{ width: 440 }}
    />
  );
}`,"from-one-row":`import { Textarea } from "./ui/textarea";

export function FromOneRow() {
  return (
    <Textarea
      aria-label="짧은 메시지"
      minRows={1}
      maxRows={5}
      defaultValue="한 줄 높이로 시작해 내용을 입력할수록 아래로 늘어납니다."
      style={{ width: 440 }}
    />
  );
}`,scrolling:`import { Textarea } from "./ui/textarea";

export function Scrolling() {
  return (
    <Textarea
      aria-label="회의록"
      maxRows={5}
      defaultValue={[
        "다음 달 정식 오픈을 희망하고 계십니다.\\n견적서는 두 가지 안으로 보내드리고 유지보수 비용은 별도 항목으로 분리할게요.\\n다음 주 회의에는 개발팀도 같이 참석하기로 했습니다.",
        "다음 달 정식 오픈을 희망하고 계십니다.\\n견적서는 두 가지 안으로 보내드리고 유지보수 비용은 별도 항목으로 분리할게요.\\n다음 주 회의에는 개발팀도 같이 참석하기로 했습니다.",
        "다음 달 정식 오픈을 희망하고 계십니다.\\n견적서는 두 가지 안으로 보내드리고 유지보수 비용은 별도 항목으로 분리할게요.\\n다음 주 회의에는 개발팀도 같이 참석하기로 했습니다.",
      ].join("\\n")}
      style={{ width: 440 }}
    />
  );
}`,invalid:`import { Textarea } from "./ui/textarea";

export function Invalid() {
  return (
    <Textarea
      aria-label="사유"
      aria-invalid
      minRows={2}
      defaultValue="미정"
      style={{ width: 440 }}
    />
  );
}`,"read-only":`import { Textarea } from "./ui/textarea";

export function ReadOnly() {
  return (
    <Textarea
      aria-label="지난 메모"
      readOnly
      minRows={2}
      defaultValue={
        "다음 달 정식 오픈을 희망하고 계십니다.\\n견적서는 두 가지 안으로 보내드리고 유지보수 비용은 별도 항목으로 분리할게요.\\n다음 주 회의에는 개발팀도 같이 참석하기로 했습니다."
      }
      style={{ width: 440 }}
    />
  );
}`,disabled:`import { Textarea } from "./ui/textarea";

export function Disabled() {
  return (
    <Textarea
      aria-label="메모"
      disabled
      minRows={2}
      defaultValue="회의가 끝나면 입력할 수 있습니다."
      style={{ width: 440 }}
    />
  );
}`,commenting:`import { useState } from "react";
import { Button } from "./ui/button";
import { Textarea } from "./ui/textarea";

export function Commenting() {
  const [text, setText] = useState("");
  const [sent, setSent] = useState<string>();
  const send = () => {
    if (text.trim() === "") return;
    setSent(text.trim());
    setText("");
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 480 }}>
      <Textarea
        aria-label="댓글"
        placeholder="댓글을 남겨 보세요"
        minRows={2}
        maxRows={8}
        maxLength={200}
        value={text}
        onValueChange={setText}
        onSubmit={send}
        footer={
          <>
            <span className="ui-tabular">{\`\${200 - text.length}자 남음\`}</span>
            <Button
              tone="primary"
              size="small"
              disabled={text.trim() === ""}
              onClick={send}
            >
              등록
            </Button>
          </>
        }
      />
      <p
        aria-live="polite"
        style={{
          margin: 0,
          padding: "0 var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
          whiteSpace: "pre-wrap",
        }}
      >
        {sent ?? "아직 남겨진 댓글이 없습니다"}
      </p>
    </div>
  );
}`}};export{e as default};