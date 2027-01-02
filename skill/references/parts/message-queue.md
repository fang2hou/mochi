# message-queue

Messages queued while the agent replies, above a `composer` with `onQueue`: edit, remove, or send now.

Not for: the steps of a task (`plan`).

```sh
npx @fang2hou/mochi@latest add message-queue
```

Files: `message-queue.tsx`, `message-queue.css`. Comes with: `announcement`, `button`, `content-transition`, `icon`, `message-editor`, `part`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `MessageQueue`: plus the props of `<ul>`
  - `messages: readonly QueuedMessage[]`: The messages in the order they will be sent. Keep the part in the page while there are none, so that it opens and closes smoothly.
  - `onEdit: (id: string, text: string) => void`: Called with the id and the new text when a waiting message was changed.
  - `onRemove: (id: string) => void`: Called with the id when a waiting message is removed.
  - `onSendNow: (id: string) => void`: Called with the id when a message is to be sent without waiting for the answer.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `editLabel?: string`: Your own words for the button that edits a message.
  - `removeLabel?: string`: Your own words for the button that removes a message.
  - `sendNowLabel?: string`: Your own words for the button that sends at once.
  - `saveLabel?: string`: Your own words for the button that saves the change.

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
