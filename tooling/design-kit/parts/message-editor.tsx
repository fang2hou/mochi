import {
  EditableContent,
  MessageEditor,
  MessageVersions,
} from "../../../registry/ui/message-editor";
import { Message } from "../../../registry/ui/message";
import { describePart } from "../description";

const ignore = () => undefined;

export default describePart(
  {
    component: "MessageVersions",
    page: "message-editor",
    code: "<MessageVersions current={current} count={count} onCurrentChange={show} />",
    root: ".ui-message-versions",
    variants: { place: ["middle", "first", "last"] },
    render: ({ place }) => (
      <MessageVersions
        current={place === "first" ? 1 : place === "last" ? 3 : 2}
        count={3}
        onCurrentChange={ignore}
      />
    ),
    layers: { ".ui-message-versions__count": { text: "count" } },
  },
  {
    component: "MessageEditor",
    code: '<MessageEditor initial="{value}" onSend={send} onCancel={cancel} />',
    root: ".ui-message-editor",
    variants: { filled: ["true", "false"] },
    width: 420,
    recognise: (element) => ({
      filled: String((element.querySelector("textarea")?.value ?? "") !== ""),
    }),
    render: ({ filled }) => (
      <MessageEditor
        initial={filled === "true" ? "Compare the two quotes." : ""}
        onSend={ignore}
        onCancel={ignore}
      />
    ),
    layers: {
      ".ui-message-editor": { width: "fixed" },
      ".ui-textarea__input": { text: "value" },
    },
  },
  {
    component: "EditableContent",
    code: '<EditableContent text="{text}" onSend={send} />',
    root: ".ui-editable-content",
    variants: { state: ["rest", "hover"] },
    width: 420,
    render: () => (
      <Message from="user">
        <EditableContent text="Compare the two quotes." onSend={ignore} />
      </Message>
    ),
    layers: {
      ".ui-editable-content": { width: "fixed" },
      ".ui-message__content > p": { text: "text" },
    },
  },
);
