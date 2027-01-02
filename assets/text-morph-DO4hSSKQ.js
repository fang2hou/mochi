var e={texts:{figures:`숫자`,figuresNote:`그대로인 숫자는 자리를 지키고 바뀐 자릿수만 위아래로 회전합니다.`,more:`늘리기`,less:`줄이기`,going:e=>`${e}명 참석`,price:`합계`,priceOf:e=>`₩${(e*25e3).toLocaleString(`ko-KR`)}`,words:`텍스트`,wordsNote:`문구 길이가 달라지면 양옆 텍스트와 버튼도 그에 맞춰 부드럽게 밀려납니다.`,next:`다음`,states:[`회신 기한 3월 12일`,`회신 기한 4월 5일`,`회신 완료`,`회신 불필요`],line:`명령어`,lineNote:``,tool:`도구`,room:`너비 고정 텍스트`,align:`정렬`,body:`본문`,heading:`제목`,numbered:`번호 매기기 목록`,quote:`인용구`,change:`변경`,pause:`일시정지`,resume:`녹음 재개`,end:`회의 종료`,recording:`녹음 컨트롤`,recordingNote:`일시정지와 녹음 재개 사이를 오가도 옆에 있는 회의 종료 버튼이 밀리지 않습니다.`,roomNote:`variants에 후보를 주면 최장 폭을 유지해 옆이 안 밀립니다. 클릭 시 바뀝니다.`},code:{figures:`import { Minus, Plus } from "lucide-react";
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
          label="줄이기"
          tone="secondary"
          disabled={count === 0}
          onClick={() => setCount(count - 1)}
        >
          <Icon icon={Minus} />
        </IconButton>
        <IconButton
          label="늘리기"
          tone="secondary"
          onClick={() => setCount(count + 1)}
        >
          <Icon icon={Plus} />
        </IconButton>
        <TextMorph style={figure} text={\`\${count}명 참석\`} />
      </div>
      <div style={row}>
        <span>합계</span>
        <TextMorph
          style={figure}
          text={\`₩\${(count * 25000).toLocaleString("ko-KR")}\`}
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
    "회신 기한 3월 12일",
    "회신 기한 4월 5일",
    "회신 완료",
    "회신 불필요",
  ];
  const [reply, setReply] = useState(0);
  return (
    <div style={{ ...row, justifyContent: "space-between", width: 280 }}>
      <TextMorph text={replies[reply % replies.length] ?? ""} />
      <Button tone="secondary" onClick={() => setReply(reply + 1)}>
        다음
      </Button>
    </div>
  );
}`,"stable-width":`import { useState } from "react";
import { Button } from "./ui/button";
import { TextMorph } from "./ui/text-morph";

export function StableWidth() {
  const views = ["본문", "제목", "번호 매기기 목록", "인용구"];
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
  const views = ["본문", "제목", "번호 매기기 목록", "인용구"];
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
        변경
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
        label="도구"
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
          text={running ? "일시정지" : "녹음 재개"}
          variants={["일시정지", "녹음 재개"]}
          align="center"
        />
      </Button>
      <Button tone="ghost">회의 종료</Button>
    </div>
  );
}`}};export{e as default};