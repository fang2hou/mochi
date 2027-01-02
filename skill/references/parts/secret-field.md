# secret-field

An API key or token: hidden while it is typed, with a button to look at it. Pass the last characters of a kept one as `saved`; it is shown by them alone until it is replaced. The input signals to password managers that this is not a login field.

Not for: the password of a login (`input` with its type), or one-time codes and PINs (`code-input`).

```sh
npx @fang2hou/mochi@latest add secret-field
```

Files: `secret-field.tsx`, `secret-field.css`. Comes with: `button`, `field-box`, `icon`, `input`, `no-login`, `part`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `SecretField`: `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `saved?: string`, `showLabel?: string`, `hideLabel?: string`, `replaceLabel?: string`, `keepLabel?: string`, `size?: FieldSize`, `leading?: ReactNode`, `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`, `className?: string`, `style?: React.CSSProperties`, `inputClassName?: string`; plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `saved`: The last characters of the secret that is kept, never the whole of it. The field shows them until it is replaced, and until then a form is sent an empty text.
  - `onEnter`: Enter that was meant for the field, not for the input method.
  - `className`: Both belong to the frame, `inputClassName` to the text in it.

## Sample

```tsx
<SecretField saved="4f2a" value={key} onValueChange={setKey} />
```
