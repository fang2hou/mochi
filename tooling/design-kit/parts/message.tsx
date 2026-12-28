import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
  MessageRating,
  MessageRetryButton,
} from "../../../registry/ui/message";
import { describePart } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "Message",
  code: '<Message from="{from}"><MessageContent>{children}</MessageContent></Message>',
  root: ".ui-message",
  variants: { from: ["agent", "user"], state: ["rest", "writing"] },
  omit: ({ from, state }) => from === "user" && state === "writing",
  width: 480,
  // The buttons reach 6 px out past the words; here the words come in by as much, which looks the same.
  sheet: `
    [data-cell] .ui-message[data-from="agent"] > .ui-message__content { padding-inline-start: 6px; }
    [data-cell] .ui-message__content > p:has(> .ui-thinking) { display: flex; padding-block: 8px 2px; }
    [data-cell] .ui-message__actions { margin-inline: 0; }`,
  recognise: (element) => ({
    from: element.getAttribute("data-from") ?? "agent",
    state: element.hasAttribute("data-streaming") ? "writing" : "rest",
  }),
  render: ({ from, state }) => (
    <Message from={from as "agent" | "user"} streaming={state === "writing"}>
      <MessageContent>
        {state === "writing"
          ? undefined
          : from === "user"
            ? "Which of the two quotes is lower?"
            : "The second quote is lower by $140 and includes delivery."}
      </MessageContent>
      {from === "agent" && (
        <MessageActions>
          <MessageCopyButton />
          <MessageRetryButton tooltip={false} />
          <MessageRating value={undefined} onValueChange={ignore} />
        </MessageActions>
      )}
    </Message>
  ),
  layers: {
    ".ui-message__content > p": { text: "children", ownLine: true },
    ".ui-thinking": { inPlace: true },
    ".ui-message__actions": {
      name: "actions",
      shown: "actions",
      unseen: true,
    },
    ".ui-message__actions > :first-child": { inPlace: true },
  },
});
