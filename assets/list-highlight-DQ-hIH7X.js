var e={texts:{current:`包含選取狀態`,currentNote:`將 ListHighlight 放在列表容器的第一個子元素，即可同時處理滑鼠移入與選取項目的底色動畫。`,hover:`僅滑鼠移入效果`,hoverNote:`不傳入選取項目時，底色僅會跟隨滑鼠移入顯示。`,periods:`時間範圍`,today:`今天`,yesterday:`昨天`,week:`過去一週`,month:`過去一個月`,all:`全部時間`},code:{"with-choice":`import { useState } from "react";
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
  const periods = ["今天", "昨天", "過去一週", "過去一個月", "全部時間"];
  const [chosen, setChosen] = useState("昨天");
  return (
    <div
      role="group"
      aria-label="時間範圍"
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
      aria-label="時間範圍"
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
        今天
      </button>
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        昨天
      </button>
      <button
        type="button"
        className={\`ui-highlight-row \${pressClass}\`}
        style={row}
      >
        過去一週
      </button>
    </div>
  );
}`}};export{e as default};