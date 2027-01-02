var e={texts:{basic:`基本用法`,memo:`客戶希望下個月正式上線。
報價單請提供兩種方案，維護費用另外列明。
下次同步會議請拉工程部一起討論。`,grows:`自動增高`,growsNote:`欄位高度會隨輸入內容增加，達到 maxRows 上限後改為捲動。`,fromOne:`單行起始`,note:`備註`,notePlaceholder:`記下重點備註`,short:`簡短訊息`,oneLine:`預設為單行高度，隨輸入內容自動往下展開。`,minutes:`會議記錄`,invalid:`驗證錯誤`,reason:`原因`,undecided:`待定`,readOnly:`唯讀`,lastNotes:`上次會議記錄`,disabled:`停用`,locked:`會議結束後才可填寫。`,scene:`留言輸入框`,sceneNote:`按 ⌘ + Enter 送出留言。`,comment:`留言`,write:`輸入留言`,send:`傳送`,none:`目前還沒有留言`,left:e=>`還可輸入 ${e} 字`},code:{basic:`import { Textarea } from "./ui/textarea";

export function Basic() {
  return (
    <Textarea
      aria-label="備註"
      placeholder="記下重點備註"
      style={{ width: 440 }}
    />
  );
}`,"from-one-row":`import { Textarea } from "./ui/textarea";

export function FromOneRow() {
  return (
    <Textarea
      aria-label="簡短訊息"
      minRows={1}
      maxRows={5}
      defaultValue="預設為單行高度，隨輸入內容自動往下展開。"
      style={{ width: 440 }}
    />
  );
}`,scrolling:`import { Textarea } from "./ui/textarea";

export function Scrolling() {
  return (
    <Textarea
      aria-label="會議記錄"
      maxRows={5}
      defaultValue={[
        "客戶希望下個月正式上線。\\n報價單請提供兩種方案，維護費用另外列明。\\n下次同步會議請拉工程部一起討論。",
        "客戶希望下個月正式上線。\\n報價單請提供兩種方案，維護費用另外列明。\\n下次同步會議請拉工程部一起討論。",
        "客戶希望下個月正式上線。\\n報價單請提供兩種方案，維護費用另外列明。\\n下次同步會議請拉工程部一起討論。",
      ].join("\\n")}
      style={{ width: 440 }}
    />
  );
}`,invalid:`import { Textarea } from "./ui/textarea";

export function Invalid() {
  return (
    <Textarea
      aria-label="原因"
      aria-invalid
      minRows={2}
      defaultValue="待定"
      style={{ width: 440 }}
    />
  );
}`,"read-only":`import { Textarea } from "./ui/textarea";

export function ReadOnly() {
  return (
    <Textarea
      aria-label="上次會議記錄"
      readOnly
      minRows={2}
      defaultValue={
        "客戶希望下個月正式上線。\\n報價單請提供兩種方案，維護費用另外列明。\\n下次同步會議請拉工程部一起討論。"
      }
      style={{ width: 440 }}
    />
  );
}`,disabled:`import { Textarea } from "./ui/textarea";

export function Disabled() {
  return (
    <Textarea
      aria-label="備註"
      disabled
      minRows={2}
      defaultValue="會議結束後才可填寫。"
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
        aria-label="留言"
        placeholder="輸入留言"
        minRows={2}
        maxRows={8}
        maxLength={200}
        value={text}
        onValueChange={setText}
        onSubmit={send}
        footer={
          <>
            <span className="ui-tabular">{\`還可輸入 \${200 - text.length} 字\`}</span>
            <Button
              tone="primary"
              size="small"
              disabled={text.trim() === ""}
              onClick={send}
            >
              傳送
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
        {sent ?? "目前還沒有留言"}
      </p>
    </div>
  );
}`}};export{e as default};