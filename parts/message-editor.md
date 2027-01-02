# message-editor

In-place editing for user messages (`EditableContent` replacing `MessageContent`) with version switching (`MessageVersions`). `MessageEditor` is the standalone input.

Not for: a title or a name (`inline-edit`).

```sh
npx @fang2hou/mochi@latest add message-editor
```

Files: `message-editor.tsx`, `message-editor.css`. Comes with: `announcement`, `button`, `composer-keys`, `content-transition`, `icon`, `is-composing`, `message`, `part`, `textarea`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `MessageEditor`
  - `initial: string`: The initial message text.
  - `onSend: (text: string) => void`: Called with the non-empty text when submitted via Enter or the send button.
  - `onCancel: () => void`: Called when editing is canceled via Escape or the cancel button, leaving the message unchanged.
  - `label?: string`: Overrides the default accessible name.
  - `sendLabel?: string`: Overrides the default label of the send button.
  - `cancelLabel?: string`: Overrides the default label of the cancel button.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
- `EditableContent`: plus the props of `<div>`
  - `text: string`: The message text to display and edit.
  - `onSend: (text: string) => void`: Called with the edited message text; the app manages subsequent messages, and `MessageVersions` navigates branches.
  - `editLabel?: string`: Overrides the default label of the edit button.
  - `sendLabel?: string`: Overrides the default label of the send button.
  - `cancelLabel?: string`: Overrides the default label of the cancel button.
- `MessageVersions`: plus the props of `<div>`
  - `current: number`: The 1-based index of the currently displayed version.
  - `count: number`: The total number of versions.
  - `onCurrentChange: (current: number) => void`: Called with the 1-based version number to display.
  - `label?: string`: Overrides the default accessible name.
  - `previousLabel?: string`: Overrides the default label of the previous version button.
  - `nextLabel?: string`: Overrides the default label of the next version button.

## Sample

```tsx
import { EditableContent } from "./message-editor";

<EditableContent
  text={shown?.question ?? ""}
  onSend={(question) => {
    setVersions([
      ...versions,
      { question, answer: "The updated reply appears here." },
    ]);
    setCurrent(versions.length + 1);
  }}
/>;
```
