import { useState } from "react";
import { InlineEdit } from "../../registry/ui/inline-edit";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "インライン編集", zh: "行内编辑", en: "Inline edit" },
  group: "fields",
};

export const texts = defineTexts({
  ja: {
    emptyTitle: "未入力",
    hint: "会議名を入力",
    click: "クリックして編集",
    clickNote:
      "クリックしても文字の位置はずれません。Enter か外側のクリックで保存し、Esc でキャンセルします。",
    title: "タイトル",
    wraps: "複数行",
    name: "会議名",
    kickoff: "新サービスの導入に向けた打ち合わせ",
    point: "確認事項",
    question:
      "導入時期と開発チームの役割分担を先方に確認する。既存システムとの連携もあわせて聞いておく。",
    selection: "テキストの選択範囲",
    selectionNote: "",
    agenda: "議題",
    plans: "来期の体制と採用計画について話し合う",
  },
  zh: {
    emptyTitle: "占位提示",
    hint: "输入会议名称",
    click: "点击即编辑",
    clickNote:
      "进入编辑时文字位置不会跳动；按 Enter 或点击外部保存，按 Esc 取消。",
    title: "标题",
    wraps: "多行文本",
    name: "会议名称",
    kickoff: "新服务上线准备会",
    point: "待确认事项",
    question: "跟对方确认上线时间和开发分工，顺便问清楚怎么对接现有系统。",
    selection: "文本选区",
    selectionNote: "选中文字时，高亮背景带圆角。",
    agenda: "议题",
    plans: "讨论下一季度的分工与招聘计划",
  },
  en: {
    emptyTitle: "Empty",
    hint: "Enter meeting title",
    click: "Click to edit",
    clickNote:
      "Click to edit in place without shifting layout. Press Enter or click outside to save, or Esc to cancel.",
    title: "Title",
    wraps: "Multi-line text",
    name: "Meeting title",
    kickoff: "V2 launch kickoff",
    point: "To confirm",
    question:
      "Confirm target launch date, engineering handoff, and integration with existing systems.",
    selection: "Selection",
    selectionNote:
      "Text selection gets rounded corners instead of the browser’s default square box.",
    agenda: "Topic",
    plans: "Review Q3 team structure and open roles",
  },
});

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

function Title() {
  const t = useTexts(texts);
  const [text, setText] = useState(t.kickoff);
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
          label={t.name}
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
}

function Wrapping() {
  const t = useTexts(texts);
  const [text, setText] = useState(t.question);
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
          label={t.point}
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
}

function Empty() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <InlineEdit
        label={t.name}
        initial=""
        placeholder={t.hint}
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}

function Selection() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "flex",
        width: 420,
        lineHeight: "var(--leading-heading)",
      }}
    >
      <InlineEdit
        label={t.agenda}
        initial={t.plans}
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}

export default function InlineEditDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.click} note={t.clickNote} of={Title} />
      <Example title={t.wraps} of={Wrapping} />
      <Example title={t.emptyTitle} of={Empty} />
      <Example title={t.selection} note={t.selectionNote} of={Selection} />
    </Examples>
  );
}
