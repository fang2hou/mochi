var e={texts:{emptyTitle:`空白狀態`,hint:`輸入會議標題`,click:`點擊直接編輯`,clickNote:`點擊即可原位修改，不會造成版面位移；按 Enter 或點擊外部儲存，按 Esc 取消。`,title:`標題`,wraps:`多行文字`,name:`會議標題`,kickoff:`V2 上線啟動會`,point:`待確認事項`,question:`確認預計上線日期、工程交接時程，以及與既有系統的串接方式。`,selection:`文字選取範圍`,selectionNote:`選取文字時會顯示圓角底色，取代瀏覽器預設的直角方框。`,agenda:`討論主題`,plans:`檢視第 3 季團隊編制與職缺需求`},code:{title:`import { useState } from "react";
import { InlineEdit } from "./ui/inline-edit";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Title() {
  const [text, setText] = useState("V2 上線啟動會");
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        fontSize: "var(--text-subtitle)",
        lineHeight: "var(--leading-title)",
        fontWeight: 700,
      }}
    >
      {editing ? (
        <InlineEdit
          label="會議標題"
          initial={text}
          selectAll
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch ui-typed"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,wrapping:`import { useState } from "react";
import { InlineEdit } from "./ui/inline-edit";

const plain = {
  flex: 1,
  margin: 0,
  padding: 0,
  border: 0,
  background: "none",
  font: "inherit",
  textAlign: "start",
  whiteSpace: "pre-wrap",
  overflowWrap: "anywhere",
  cursor: "text",
} as const;

export function Wrapping() {
  const [text, setText] = useState(
    "確認預計上線日期、工程交接時程，以及與既有系統的串接方式。",
  );
  const [editing, setEditing] = useState(false);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      {editing ? (
        <InlineEdit
          label="待確認事項"
          initial={text}
          onSave={(next) => {
            setEditing(false);
            if (next.trim() !== "") setText(next.trim());
          }}
          onCancel={() => setEditing(false)}
        />
      ) : (
        <button
          type="button"
          className="ui-touch ui-typed"
          style={plain}
          onClick={() => setEditing(true)}
        >
          {text}
        </button>
      )}
    </div>
  );
}`,empty:`import { InlineEdit } from "./ui/inline-edit";

export function Empty() {
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <InlineEdit
        label="會議標題"
        initial=""
        placeholder="輸入會議標題"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`,selection:`import { InlineEdit } from "./ui/inline-edit";

export function Selection() {
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <InlineEdit
        label="討論主題"
        initial="檢視第 3 季團隊編制與職缺需求"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`}};export{e as default};