var e={texts:{current:`선택된 행 포함`,currentNote:`리스트 컨테이너의 맨 앞에 ListHighlight를 두면 호버와 선택된 행 배경이 함께 움직입니다.`,hover:`호버 전용`,hoverNote:`선택 상태를 넘기지 않으면 포인터 호버 배경으로만 쓸 수 있습니다.`,periods:`기간`,today:`오늘`,yesterday:`어제`,week:`최근 1주일`,month:`최근 1개월`,all:`전체 기간`},code:{"with-choice":`import { useState } from "react";
import { ListHighlight } from "./ui/list-highlight";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithChoice() {
  const periods = ["오늘", "어제", "최근 1주일", "최근 1개월", "전체 기간"];
  const [chosen, setChosen] = useState("어제");
  return (
    <div
      role="group"
      aria-label="기간"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <ListHighlight />
      {periods.map((name) => (
        <button
          key={name}
          type="button"
          className={\`ui-highlight-row \${pressClass}\`}
          style={row}
          aria-current={name === chosen || undefined}
          onClick={() => setChosen(name)}
        >
          <span className="ui-bold-room" data-text={name}>
            {name}
          </span>
        </button>
      ))}
    </div>
  );
}`,"without-choice":`import { ListHighlight } from "./ui/list-highlight";
import { pressClass } from "./ui/press";

const row = {
  height: 36,
  padding: "0 var(--space-6)",
  border: 0,
  outlineOffset: -2,
  borderRadius: "var(--radius-button)",
  background: "none",
  textAlign: "start",
  cursor: "pointer",
} as const;

export function WithoutChoice() {
  return (
    <div
      role="group"
      aria-label="기간"
      style={{
        position: "relative",
        display: "grid",
        gap: "var(--menu-gap)",
        width: 280,
      }}
    >
      <ListHighlight />
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        오늘
      </button>
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        어제
      </button>
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        최근 1주일
      </button>
    </div>
  );
}`}};export{e as default};