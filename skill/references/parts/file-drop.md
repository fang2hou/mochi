# file-drop

Choosing or dropping files in a form. `onFiles` gets the files that keep to `accept`, `maxBytes`, and `multiple`, as soon as they are chosen; the others are listed with the reason. Its children are one `Attachment` for each file taken, with progress and remove button.

Not for: files in a chat message (`composer` takes them with `onFiles`).

```sh
npx @fang2hou/mochi@latest add file-drop
```

Files: `file-drop.tsx`, `file-drop.css`. Comes with: `attachment`, `file-limits`, `file-name`, `icon`, `locale`, `part`, `press`, `ui-text`, `use-file-drop`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `FileDrop`: `value?: readonly File[] | undefined`, `defaultValue?: readonly File[]`, `onValueChange?: (value: readonly File[]) => void`, `onFiles?: (files: readonly File[]) => void`, `accept?: string`, `maxBytes?: number`, `multiple?: boolean`, `children?: ReactNode`, `label?: string`, `className?: string`, `style?: React.CSSProperties`, `accept?: string | undefined`, `maxBytes?: number | undefined`, `multiple?: boolean | undefined`; plus the props of Base UI [`Field.Control`](https://base-ui.com/react/components/field#control)
  - `value`: The files that are there, for a form that sends them. The part shows them itself unless it has `children`.
  - `onFiles`: The files that keep to the limits, as soon as they are chosen or dropped. The others are listed with the reason. Without a `value` the app keeps them then, and a form does not send them.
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
