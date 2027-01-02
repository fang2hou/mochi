var e={texts:{figures:`數字跳動`,figuresNote:`未變動的位數維持不動，僅有改變的數字上下翻動切換。`,more:`增加`,less:`減少`,going:e=>`${e} 人參加`,price:`總計`,priceOf:e=>`NT$${(e*350).toLocaleString(`en`)}`,words:`短句切換`,wordsNote:`文字長度改變時，相鄰的文字與按鈕會平滑推移。`,next:`下一狀態`,states:[`請於 3月12日前回覆`,`請於 4月8日前回覆`,`已收到回覆`,`無須回覆`],line:`CLI 指令`,lineNote:``,tool:`工具`,room:`固定寬度文字`,align:`對齊方式`,body:`內文`,heading:`標題`,numbered:`編號清單`,quote:`引言`,change:`切換`,pause:`暫停`,resume:`繼續錄音`,end:`結束會議`,recording:`錄音控制列`,recordingNote:`在「暫停」與「繼續錄音」之間切換時，旁邊的「結束會議」按鈕不會跟著位移。`,roomNote:`將所有字串傳入 variants 即可維持最長項寬度，不擠動相鄰元素。點擊可切換文字。`},code:{figures:`import { Minus, Plus } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { TextMorph } from "./ui/text-morph";
import { Icon } from "./ui/icon";

const figure = {
  color: "var(--color-text-strong)",
  fontSize: "var(--text-lead)",
  fontWeight: 700,
} as const;

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Figures() {
  const [count, setCount] = useState(12);
  return (
    <div
      style={{ display: "grid", justifyItems: "center", gap: "var(--space-8)" }}
    >
      <div style={row}>
        <IconButton
          label="減少"
          tone="secondary"
          disabled={count === 0}
          onClick={() => setCount(count - 1)}
        >
          <Icon icon={Minus} />
        </IconButton>
        <IconButton
          label="增加"
          tone="secondary"
          onClick={() => setCount(count + 1)}
        >
          <Icon icon={Plus} />
        </IconButton>
        <TextMorph style={figure} text={\`\${count} 人參加\`} />
      </div>
      <div style={row}>
        <span>總計</span>
        <TextMorph
          style={figure}
          text={\`NT$\${(count * 350).toLocaleString("en")}\`}
        />
      </div>
    </div>
  );
}`,words:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

const row = { display: "flex", alignItems: "center", gap: "var(--space-6)" };

export function Words() {
  const replies = [
    "請於 3月12日前回覆",
    "請於 4月8日前回覆",
    "已收到回覆",
    "無須回覆",
  ];
  const [reply, setReply] = useState(0);
  return (
    <div style={{ ...row, justifyContent: "space-between", width: 280 }}>
      <TextMorph text={replies[reply % replies.length] ?? ""} />
      <Button tone="secondary" onClick={() => setReply(reply + 1)}>
        下一狀態
      </Button>
    </div>
  );
}`,"stable-width":`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

export function StableWidth() {
  const views = ["內文", "標題", "編號清單", "引言"];
  const [view, setView] = useState(0);
  return (
    <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
      <TextMorph text={views[view] ?? ""} variants={views} />
    </Button>
  );
}`,alignment:`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

export function Alignment() {
  const views = ["內文", "標題", "編號清單", "引言"];
  const [view, setView] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
        width: "100%",
      }}
    >
      <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
        <TextMorph text={views[view] ?? ""} variants={views} align="start" />
        <TextMorph text={views[view] ?? ""} variants={views} align="center" />
        <TextMorph text={views[view] ?? ""} variants={views} align="end" />
      </div>
      <Button tone="ghost" onClick={() => setView((view + 1) % views.length)}>
        切換
      </Button>
    </div>
  );
}`,command:`import { useState } from "react";
import { TextMorph } from "./ui/text-morph";
import { SegmentedControl } from "./ui/segmented-control";

export function Command() {
  const commands = {
    bun: "bun add --dev typescript",
    pnpm: "pnpm add --save-dev typescript",
    npm: "npm install --save-dev typescript",
  };
  const [tool, setTool] = useState<keyof typeof commands>("bun");
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <SegmentedControl
        label="工具"
        options={[
          { value: "bun", label: "Bun" },
          { value: "pnpm", label: "pnpm" },
          { value: "npm", label: "npm" },
        ]}
        value={tool}
        onValueChange={setTool}
      />
      <TextMorph render={<code />} text={commands[tool]} />
    </div>
  );
}`,recording:`import { Play } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";
import { Icon, PauseGlyph } from "./ui/icon";

export function Recording() {
  const [running, setRunning] = useState(false);
  return (
    <div style={{ display: "flex", gap: "var(--group-gap)" }}>
      <Button
        tone="primary"
        leading={running ? <PauseGlyph size={16} /> : <Icon icon={Play} />}
        onClick={() => setRunning(!running)}
      >
        <TextMorph
          text={running ? "暫停" : "繼續錄音"}
          variants={["暫停", "繼續錄音"]}
          align="center"
        />
      </Button>
      <Button tone="ghost">結束會議</Button>
    </div>
  );
}`}};export{e as default};