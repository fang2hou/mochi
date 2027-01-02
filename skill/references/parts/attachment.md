# attachment

File attached to a message with name, size, thumbnail, upload progress, and error state; group multiple in `AttachmentList`.

Not for: files in a folder (`list`).

```sh
npx @fang2hou/mochi@latest add attachment
```

Files: `attachment.tsx`, `attachment.css`. Comes with: `button`, `file-name`, `icon`, `part`, `press`, `progress`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Attachment`: plus the props of `<div>`
  - `name: string`: The file name including its extension, used to infer the default file icon.
  - `size?: AttachmentSize`: The layout density: `regular` renders a detailed tile with an icon, and `compact` renders a single line for composers.
  - `bytes?: number`: The file size in bytes, formatted automatically into human-readable units.
  - `kind?: FileKind`: The file category used to select the icon. Defaults to inferring from the file extension.
  - `thumbnail?: string`: Image URL shown as a preview thumbnail instead of the file type icon.
  - `progress?: number | null`: Upload progress from 0 to 100, or `null` for an indeterminate upload.
  - `failed?: boolean | string`: Marks the upload as failed when `true`, or displays a short failure reason string.
  - `onOpen?: () => void`: Called when the attachment is pressed to preview or open it. Omit it to render a non-interactive tile.
  - `onRetry?: () => void`: Called when the retry button is pressed; shown only when `failed` is set.
  - `onRemove?: () => void`: Called after the exit animation completes when the remove button is pressed. Omit it to hide the button.
  - `removeLabel?: string`: Overrides the default label of the remove button.
  - `retryLabel?: string`: Overrides the default label of the retry button.
  - `uploadingLabel?: string`: Overrides the default text for the uploading status.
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
