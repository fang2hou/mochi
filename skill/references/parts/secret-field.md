# secret-field

An API key or token: hidden while it is typed, with a button to look at it. Pass the last characters of a kept one as `saved`; it is shown by them alone until it is replaced. The input signals to password managers that this is not a login field.

Not for: the password of a login (`input` with its type), or one-time codes and PINs (`code-input`).

```sh
npx @fang2hou/mochi@latest add secret-field
```

Files: `secret-field.tsx`, `secret-field.css`. Comes with: `button`, `field-box`, `icon`, `input`, `no-login`, `part`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `SecretField`: plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `value?: string`: The controlled input value.
  - `defaultValue?: string`: The initial input value, when uncontrolled.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `saved?: string`: The trailing characters of a stored secret (never the full value) shown until the user replaces it.
  - `showLabel?: string`: Overrides the default label of the button that reveals the typed value.
  - `hideLabel?: string`: Overrides the default label of the button that masks the value again.
  - `replaceLabel?: string`: Overrides the default label of the button that replaces the saved secret.
  - `keepLabel?: string`: Overrides the default label of the button that cancels replacement and keeps the saved secret.
  - `size?: FieldSize`: Control height: `regular` for forms, `large` for prominent page inputs, and `small` or `compact` for toolbars and tables.
  - `leading?: ReactNode`: Content placed before the input text, such as an icon or currency symbol.
  - `onEnter?: ( value: string, event: KeyboardEvent<HTMLInputElement>, ) => void`: Called with the current text on Enter, ignoring Enter presses that finish IME composition.
  - `className?: string`: CSS classes added to the outer field wrapper; use `inputClassName` for the inner input.
  - `style?: React.CSSProperties`: Inline styles applied to the outer field wrapper.
  - `inputClassName?: string`: Adds CSS classes to the inner text input element.

## Sample

```tsx
<SecretField saved="4f2a" value={key} onValueChange={setKey} />
```
