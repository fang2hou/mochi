# file-drop

Choosing or dropping files in a form. `onFiles` gets the files that keep to `accept`, `maxBytes`, and `multiple`, as soon as they are chosen; the others are listed with the reason. Its children are one `Attachment` for each file taken, with progress and remove button.

Not for: files in a chat message (`composer` takes them with `onFiles`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz file-drop
```

Files: `file-drop.tsx`, `file-drop.css`. Comes with: `attachment`, `file-limits`, `file-name`, `icon`, `locale`, `part`, `press`, `ui-text`, `use-file-drop`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `FileDrop`: `onFiles: (files: readonly File[]) => void`, `accept?: string`, `maxBytes?: number`, `multiple?: boolean`, `children?: ReactNode`, `label?: string`, `className?: string`, `style?: React.CSSProperties`, `accept?: string | undefined`, `maxBytes?: number | undefined`, `multiple?: boolean | undefined`; plus the props of Base UI `Field.Control`
  - `onFiles`: The files that keep to the limits, as soon as they are chosen or dropped. The others are listed with the reason.
  - `accept`: As in HTML: ".pdf, image/*".
  - `maxBytes`: The largest size of one file.
  - `children`: One `Attachment` for each file that was taken.

## Sample

```tsx
<FileDrop
  multiple
  accept="image/*, .pdf"
  maxBytes={10_000_000}
  onFiles={upload}
>
  {files.map((file) => (
    <Attachment
      key={file.id}
      name={file.name}
      progress={file.progress}
      onRemove={() => remove(file.id)}
    />
  ))}
</FileDrop>
```
