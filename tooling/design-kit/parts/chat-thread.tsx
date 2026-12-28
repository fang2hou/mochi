import { ChatThread, ChatThreadItem } from "../../../registry/ui/chat-thread";
import { Message, MessageContent } from "../../../registry/ui/message";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "ChatThread",
  code: "<ChatThread footer={footer}>{children}</ChatThread>",
  root: ".ui-chat-thread",
  variants: { latest: yesOrNo },
  width: 480,
  sheet: `
    [data-cell] .ui-chat-thread { height: 260px; }
    [data-cell] .ui-chat-thread__latest { display: flex; }`,
  target: ".ui-chat-thread__latest",
  marks: ({ latest }): Record<string, string> =>
    latest === "true" ? { "data-shown": "" } : {},
  render: () => (
    <ChatThread openAt="start" autoScroll={false}>
      <ChatThreadItem message="1" startsTurn>
        <Message from="user">
          <MessageContent>Which of the two quotes is lower?</MessageContent>
        </Message>
      </ChatThreadItem>
      <ChatThreadItem message="2">
        <Message from="agent">
          <MessageContent>
            The second quote is lower and includes delivery.
          </MessageContent>
        </Message>
      </ChatThreadItem>
    </ChatThread>
  ),
  layers: {
    ".ui-chat-thread__latest .ui-button": { inPlace: true, width: "hug" },
    ".ui-chat-thread": { width: "fixed" },
    ".ui-chat-thread__column": { name: "messages", slot: "children" },
    ".ui-chat-thread__latest": { name: "latest", shown: "latest button" },
  },
});
