# message-queue

Messages queued while the agent replies, above a `composer` with `onQueue`: edit, remove, or send now.

Not for: the steps of a task (`plan`).

```sh
npx @fang2hou/mochi@latest add message-queue
```

Files: `message-queue.tsx`, `message-queue.css`. Comes with: `announcement`, `button`, `content-transition`, `icon`, `message-editor`, `part`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `MessageQueue`: plus the props of `<ul>`
  - `messages: readonly QueuedMessage[]`: Queued messages in send order; keep the component mounted when empty so entry and exit animate smoothly.
  - `onEdit: (id: string, text: string) => void`: Called with the message ID and updated text when a queued message is edited.
  - `onRemove: (id: string) => void`: Called with the message ID when a queued message is removed.
  - `onSendNow: (id: string) => void`: Called with the message ID to send it immediately without waiting for the current reply.
  - `label?: string`: Overrides the default accessible name.
  - `editLabel?: string`: Overrides the default label of the edit message button.
  - `removeLabel?: string`: Overrides the default label of the remove message button.
  - `sendNowLabel?: string`: Overrides the default label of the send-now button.
  - `saveLabel?: string`: Overrides the default label of the save button.

## Types

- `QueuedMessage`: `{ id: string; text: string }`

## Sample

```tsx
import { MessageQueue } from "./message-queue";

<MessageQueue
  messages={queue}
  onEdit={(id, text) =>
    setQueue((all) => all.map((each) => (each.id === id ? { id, text } : each)))
  }
  onRemove={remove}
  onSendNow={remove}
  style={{ width: 640 }}
/>;
```
