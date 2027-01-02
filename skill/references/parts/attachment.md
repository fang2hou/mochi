# attachment

File attached to a message with name, size, thumbnail, upload progress, and error state; group multiple in `AttachmentList`.

Not for: files in a folder (`list`).

```sh
npx @fang2hou/mochi@latest add attachment
```

Files: `attachment.tsx`, `attachment.css`. Comes with: `button`, `file-name`, `icon`, `part`, `press`, `progress`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Attachment`: plus the props of `<div>`
  - `name: string`: The name of the file with its extension, from which its icon is chosen.
  - `size?: AttachmentSize`: `regular` for a tile with an icon and details, `compact` for one line in a composer.
  - `bytes?: number`: The size of the file in bytes, written in a readable unit.
  - `kind?: FileKind`: The kind of file, which chooses the icon. Worked out from the extension unless it is said here.
  - `thumbnail?: string`: The address of a small picture in place of the icon.
  - `progress?: number | null`: How much of it is sent, from 0 to 100, or `null` as long as the end is not known.
  - `failed?: boolean | string`: Marks a file that could not be sent: `true`, or a few words that say why.
  - `onOpen?: () => void`: Called when the file is pressed, to show it. Without it the tile is no button.
  - `onRetry?: () => void`: Called by the button that tries again, which shows once the file has `failed`.
  - `onRemove?: () => void`: Called once the file has faded out after its button was pressed. Without it there is no button to remove it.
  - `removeLabel?: string`: Your own words for the button that removes the file.
  - `retryLabel?: string`: Your own words for the button that sends it again.
  - `uploadingLabel?: string`: Your own words for the state while it is sent.
- `AttachmentList`: plus the props of `<ul>`

## Types

- `AttachmentSize`: `"regular" | "compact"`
- `FileKind`: `"document" | "sheet" | "slides" | "image" | "audio" | "video" | "archive" | "code" | "other"`

## Sample

```tsx
import { Attachment } from "./attachment";

<Attachment
  name="Service agreement.pdf"
  bytes={842_000}
  onOpen={() => console.log("open")}
/>;
```
