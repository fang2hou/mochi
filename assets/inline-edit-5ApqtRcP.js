var e={texts:{emptyTitle:`비어 있는 상태`,hint:`회의 제목 입력`,click:`클릭하여 바로 편집`,clickNote:`클릭하면 레이아웃 밀림 없이 그 자리에서 바로 수정할 수 있습니다. Enter를 누르거나 바깥을 클릭하면 저장되고, Esc를 누르면 취소됩니다.`,title:`제목`,wraps:`여러 줄 텍스트`,name:`회의 제목`,kickoff:`V2 정식 출시 킥오프`,point:`확인할 사항`,question:`목표 출시일과 개발 인계 일정, 기존 사내 시스템 연동 범위를 확정합니다.`,selection:`텍스트 선택 영역`,selectionNote:`브라우저 기본 직각형 선택 상자 대신 모서리가 둥근 선택 영역이 적용됩니다.`,agenda:`안건`,plans:`3분기 팀 개편안과 신규 채용 포지션 검토`},code:{title:`import { useState } from "react";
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
  const [text, setText] = useState("V2 정식 출시 킥오프");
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
          label="회의 제목"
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
    "목표 출시일과 개발 인계 일정, 기존 사내 시스템 연동 범위를 확정합니다.",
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
          label="확인할 사항"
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
        label="회의 제목"
        initial=""
        placeholder="회의 제목 입력"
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
        label="안건"
        initial="3분기 팀 개편안과 신규 채용 포지션 검토"
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}`}};export{e as default};