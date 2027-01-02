# secret-field

An API key or token: hidden while it is typed, with a button to look at it. Pass the last characters of a kept one as `saved`; it is shown by them alone until it is replaced. The input signals to password managers that this is not a login field.

Not for: the password of a login (`input` with its type), or one-time codes and PINs (`code-input`).

```sh
npx @fang2hou/mochi@latest add secret-field
```

Files: `secret-field.tsx`, `secret-field.css`. Comes with: `button`, `field-box`, `icon`, `input`, `no-login`, `part`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `SecretField`: plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `value?: string`: The text in the field, where the app keeps it.
  - `defaultValue?: string`: The value it begins with; from then on it keeps it itself.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `saved?: string`: The last characters of the secret that is kept, never all of it. The field shows them until somebody replaces it.
  - `showLabel?: string`: Your own words for the button that shows what is typed.
  - `hideLabel?: string`: Your own words for the button that hides it again.
  - `replaceLabel?: string`: Your own words for the button that replaces the kept secret.
  - `keepLabel?: string`: Your own words for the button that keeps the old one after all.
  - `size?: FieldSize`: `regular` in a form, `large` for a field that leads a page, `small` and `compact` for bars and tables.
  - `leading?: ReactNode`: Before the text, such as an icon or a currency sign.
  - `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`: Called with the text on Enter, but not when Enter only ends a conversion of the input method.
  - `className?: string`: Adds classes to the frame; `inputClassName` is for the text in it.
  - `style?: React.CSSProperties`: Inline styles for the frame of the field.
  - `inputClassName?: string`: Adds classes to the text in the field.

## Sample

```tsx
<SecretField saved="4f2a" value={key} onValueChange={setKey} />
```
