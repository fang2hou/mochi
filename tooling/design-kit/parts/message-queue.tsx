import {
  MessageQueue,
  type QueuedMessage,
} from "../../../registry/ui/message-queue";
import { describePart } from "../description";

const ignore = () => undefined;

const queue = (messages: readonly QueuedMessage[]) => (
  <MessageQueue
    messages={messages}
    onEdit={ignore}
    onRemove={ignore}
    onSendNow={ignore}
  />
);

const waiting = [
  { id: "1", text: "Then draft a reply to the supplier." },
  { id: "2", text: "Add the delivery date to the calendar." },
];

export default describePart(
  {
    component: "MessageQueueItem",
    page: "message-queue",
    code: "<MessageQueue messages={messages} onEdit={edit} onRemove={remove} onSendNow={send} />",
    root: ".ui-message-queue__item",
    variants: {},
    width: 420,
    render: () => queue(waiting.slice(0, 1)),
    layers: {
      ".ui-message-queue__item": { width: "fixed" },
      ".ui-message-queue__line": { text: "text" },
    },
  },
  {
    component: "MessageQueue",
    code: "<MessageQueue messages={messages} onEdit={edit} onRemove={remove} onSendNow={send} />",
    root: ".ui-message-queue",
    variants: {},
    width: 420,
    render: () => queue(waiting),
    layers: {
      ".ui-message-queue": { width: "fixed", slot: "children" },
    },
  },
);
