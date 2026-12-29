# attachment

File attached to a message with name, size, thumbnail, upload progress, and error state; group multiple in `AttachmentList`.

Not for: files in a folder (`list`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz attachment
```

Files: `attachment.tsx`, `attachment.css`. Comes with: `button`, `file-name`, `icon`, `part`, `press`, `progress`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Attachment`: `name: string`, `size?: AttachmentSize`, `bytes?: number`, `kind?: FileKind`, `thumbnail?: string`, `progress?: number | null`, `failed?: boolean | string`, `onOpen?: () => void`, `onRetry?: () => void`, `onRemove?: () => void`, `removeLabel?: string`, `retryLabel?: string`, `uploadingLabel?: string`; plus the props of `<div>`
  - `kind`: Worked out from the extension; say it where the name does not tell.
  - `thumbnail`: The address of a small picture in the place of the icon.
  - `progress`: From 0 to 100 while it is sent; null as long as the end is not known.
  - `failed`: It could not be sent: true, or a few words that say why.
  - `onRemove`: Called once the file has faded out.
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
