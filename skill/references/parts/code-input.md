# code-input

One-time codes and PINs: one real field under drawn cells, so paste, SMS autofill, and screen readers work as usual. Verify in `onValueComplete` and pass `feedback` while checking and once it was right; with `invalid`, the next character starts a new code. `mask` hides a PIN, and `groups` splits longer codes. The input discourages password manager autofill by default. Set `source="authenticator"` to allow it, or `pasteButton` to show a paste button instead. Alone under a centred title it goes into a `Field` with `align="center"`, which centres the label and the message as well.

Not for: numbers that mean an amount (`number-field`), or passwords (`input`).

```sh
npx @fang2hou/mochi@latest add code-input
```

Files: `code-input.tsx`, `code-input.css`. Comes with: `button`, `code-text`, `feedback`, `glide`, `icon`, `is-composing`, `no-login`, `part`, `rest-unseen`, `spinner`, `success-glow`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Input](https://base-ui.com/react/components/input).

## Components

- `CodeInput`: plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `length?: number`: Total number of characters in the verification code.
  - `groups?: readonly number[]`: Character counts per visual group, such as `[3, 3]`.
  - `value?: string`: The controlled input value. Update it in `onValueChange`.
  - `defaultValue?: string`: The initial input value, when uncontrolled.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `onValueComplete?: (value: string) => void`: Called with the complete code once all character slots are filled.
  - `validationType?: CodeCharacters`: Allowed character set: digits (`numeric`), letters (`alpha`), or both.
  - `source?: "message" | "authenticator"`: Expected code origin: `message` suppresses password-manager autofill, while `authenticator` permits TOTP autofill.
  - `pasteButton?: boolean`: Displays a trailing button to paste a code from the clipboard regardless of `source`.
  - `align?: "start" | "center"`: Aligns the character boxes. Defaults to the `align` of the surrounding `Field`.
  - `mask?: boolean`: Replaces entered characters with dots. Use it for secret PINs or passcodes.
  - `invalid?: boolean`: Marks the code invalid and selects all slots so typing immediately replaces it.
  - `feedback?: Feedback`: Verification state showing a spinner during `working` and confirmation on `done`.
  - `label?: string`: Overrides the default accessible name.
  - `workingLabel?: string`: Overrides the default text for the verifying state.
  - `doneLabel?: string`: Overrides the default text for the verified state.
  - `pasteLabel?: string`: Overrides the default label of the paste button.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.

## Types

- `CodeCharacters`: `"numeric" | "alpha" | "alphanumeric"`
- `Feedback`: `"idle" | "working" | "done" | "failed"`

## Sample

```tsx
<CodeInput
  value={code}
  onValueChange={setCode}
  onValueComplete={verify}
  invalid={isWrong}
  feedback={feedback}
/>
```
