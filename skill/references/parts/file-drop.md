# file-drop

Choosing or dropping files in a form. `onFiles` gets the files that keep to `accept`, `maxBytes`, and `multiple`, as soon as they are chosen; the others are listed with the reason. Its children are one `Attachment` for each file taken, with progress and remove button.

Not for: files in a chat message (`composer` takes them with `onFiles`).

```sh
npx @fang2hou/mochi@latest add file-drop
```

Files: `file-drop.tsx`, `file-drop.css`. Comes with: `attachment`, `file-limits`, `file-name`, `icon`, `locale`, `part`, `press`, `ui-text`, `use-file-drop`, `use-form-value`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `FileDrop`: plus the props of Base UI [`Field.Control`](https://base-ui.com/react/components/field#control)
  - `value?: readonly File[] | undefined`: The controlled list of files for form submission, rendered as a list below unless custom `children` are provided.
  - `defaultValue?: readonly File[]`: The initial files, when uncontrolled.
  - `onValueChange?: (value: readonly File[]) => void`: Called with the full list of files whenever a file is added or removed.
  - `onFiles?: (files: readonly File[]) => void`: Called with newly added files that pass validation. Rejected files are listed automatically with their reasons.
  - `accept?: string`: Accepted file types in standard HTML format, such as `.pdf, image/*`.
  - `maxBytes?: number`: The maximum allowed size of a single file, in bytes.
  - `multiple?: boolean`: Allows selecting multiple files instead of one.
  - `children?: ReactNode`: Custom `Attachment` items for each file, replacing the built-in file list.
  - `label?: string`: Overrides the default prompt text inside the drop zone.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: React.CSSProperties`: Inline styles applied to the root element.
  - `accept?: string | undefined`: Accepted file types in standard HTML format, such as `.pdf, image/*`.
  - `maxBytes?: number | undefined`: The maximum allowed size of a single file, in bytes.
  - `multiple?: boolean | undefined`: Allows selecting multiple files instead of one.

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
