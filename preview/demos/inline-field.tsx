import { useState } from "react";
import { InlineField } from "../../registry/ui/inline-field";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "インライン編集", zh: "就地编辑", en: "Inline field" },
  group: "inputs",
  order: 4,
};

const texts = defineTexts({
  ja: {
    emptyTitle: "未入力の状態",
    hint: "会議名を入力",
    click: "クリックして編集",
    clickNote:
      "テキストの位置をずらさずに編集へ切り替わります。Enter またはフォーカスアウトで保存し、Esc でキャンセルします。",
    title: "タイトル",
    wraps: "複数行の折り返し",
    name: "会議名",
    kickoff: "新サービスの導入に向けた打ち合わせ",
    point: "確認事項",
    question:
      "導入の時期と、開発チームとの役割分担を先方に確認する。既存の仕組みとの連携も合わせて聞く。",
    selection: "テキストの選択範囲",
    selectionNote:
      "選択範囲のハイライトも角丸でコンポーネント自身が描画します。",
    agenda: "議題",
    plans: "来期の体制と採用計画について話し合う",
  },
  zh: {
    emptyTitle: "空值占位",
    hint: "输入会议名称",
    click: "点击即编辑",
    clickNote: "文字原位不动；按 Enter 或失焦保存，按 Esc 取消。",
    title: "标题",
    wraps: "多行换行",
    name: "会议名称",
    kickoff: "新服务上线准备会",
    point: "确认事项",
    question:
      "向对方确认上线时间，以及与开发团队的分工，顺便问清如何与现有系统衔接。",
    selection: "圆角选区",
    selectionNote: "由组件自行绘制带圆角的文本选区背景。",
    agenda: "议题",
    plans: "讨论下一季度的分工与招聘计划",
  },
  en: {
    emptyTitle: "Empty",
    hint: "Name the meeting",
    click: "Click and edit",
    clickNote:
      "The text stays where it is. Enter or leaving saves, Esc gives up.",
    title: "Title",
    wraps: "Wrapping text",
    name: "Meeting name",
    kickoff: "Planning the launch of the new service",
    point: "To confirm",
    question:
      "Ask when they want to go live and how the work is split with the developers, and how it connects to what they already have.",
    selection: "Selection",
    selectionNote:
      "The highlight has rounded corners too; the component draws it.",
    agenda: "Topic",
    plans: "Discuss next quarter’s team and hiring plan",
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
        fontSize: "var(--text-2xl)",
        lineHeight: "28px",
        fontWeight: 700,
      }}
    >
      {editing ? (
        <InlineField
          label={t.name}
          initial={text}
          singleLine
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
          className="ui-touch"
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
    <div style={{ display: "flex", width: 420, lineHeight: "24px" }}>
      {editing ? (
        <InlineField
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
          className="ui-touch"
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
    <div style={{ display: "flex", width: 420, lineHeight: "24px" }}>
      <InlineField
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
    <div style={{ display: "flex", width: 420, lineHeight: "24px" }}>
      <InlineField
        label={t.agenda}
        initial={t.plans}
        focusOnMount={false}
        saveOnBlur={false}
      />
    </div>
  );
}

export default function InlineFieldDemo() {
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
