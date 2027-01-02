# file-drop

Choosing or dropping files in a form. `onFiles` gets the files that keep to `accept`, `maxBytes`, and `multiple`, as soon as they are chosen; the others are listed with the reason. Its children are one `Attachment` for each file taken, with progress and remove button.

Not for: files in a chat message (`composer` takes them with `onFiles`).

```sh
npx @fang2hou/mochi@latest add file-drop
```

Files: `file-drop.tsx`, `file-drop.css`. Comes with: `attachment`, `file-limits`, `file-name`, `icon`, `locale`, `part`, `press`, `ui-text`, `use-file-drop`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `FileDrop`: plus the props of Base UI [`Field.Control`](https://base-ui.com/react/components/field#control)
  - `value?: readonly File[] | undefined`: The files that are there, for a form that sends them. They are listed below unless there are `children`.
  - `defaultValue?: readonly File[]`: The files it begins with.
  - `onValueChange?: (value: readonly File[]) => void`: Called with all files that are there whenever one is added or removed.
  - `onFiles?: (files: readonly File[]) => void`: Called with the new files that keep to the limits. The others are listed with the reason.
  - `accept?: string`: The kinds of files it takes, as in HTML: `.pdf, image/*`.
  - `maxBytes?: number`: The largest size of one file, in bytes.
  - `multiple?: boolean`: Takes several files instead of one.
  - `children?: ReactNode`: One `Attachment` for each file, in place of the list it draws itself.
  - `label?: string`: The words in the field that ask for a file, in place of the built-in ones.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: React.CSSProperties`: Inline styles for its outermost element.
  - `accept?: string | undefined`: The kinds of files it takes, as in HTML: `.pdf, image/*`.
  - `maxBytes?: number | undefined`: The largest size of one file, in bytes.
  - `multiple?: boolean | undefined`: Takes several files instead of one.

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
