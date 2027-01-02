# message-editor

In-place editing for user messages (`EditableContent` replacing `MessageContent`) with version switching (`MessageVersions`). `MessageEditor` is the standalone input.

Not for: a title or a name (`inline-edit`).

```sh
npx @fang2hou/mochi@latest add message-editor
```

Files: `message-editor.tsx`, `message-editor.css`. Comes with: `announcement`, `button`, `composer-keys`, `content-transition`, `icon`, `is-composing`, `message`, `part`, `textarea`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `MessageEditor`
  - `initial: string`: The text it begins with.
  - `onSend: (text: string) => void`: Called with the text on Enter or by the button, never with an empty one.
  - `onCancel: () => void`: Called on Escape or by the button, to leave the message as it was.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `sendLabel?: string`: Your own words for the button that sends.
  - `cancelLabel?: string`: Your own words for the button that cancels.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
- `EditableContent`: plus the props of `<div>`
  - `text: string`: The words of the message, shown and edited.
  - `onSend: (text: string) => void`: Called with the changed message. What came after it is up to the app; `MessageVersions` leads back to it.
  - `editLabel?: string`: Your own words for the button that begins the edit.
  - `sendLabel?: string`: Your own words for the button that sends.
  - `cancelLabel?: string`: Your own words for the button that cancels.
- `MessageVersions`: plus the props of `<div>`
  - `current: number`: The version that is shown, counted from 1.
  - `count: number`: How many versions there are.
  - `onCurrentChange: (current: number) => void`: Called with the number of the version to show, counted from 1.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `previousLabel?: string`: Your own words for the button to the version before.
  - `nextLabel?: string`: Your own words for the button to the version after.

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
