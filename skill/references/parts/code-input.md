# code-input

One-time codes and PINs: one real field under drawn cells, so paste, SMS autofill, and screen readers work as usual. Verify in `onValueComplete` and pass `feedback` while checking and once it was right; with `invalid`, the next character starts a new code. `mask` hides a PIN, and `groups` splits longer codes. The input discourages password manager autofill by default. Set `source="authenticator"` to allow it, or `pasteButton` to show a paste button instead. Alone under a centred title it goes into a `Field` with `align="center"`, which centres the label and the message as well.

Not for: numbers that mean an amount (`number-field`), or passwords (`input`).

```sh
npx @fang2hou/mochi@latest add code-input
```

Files: `code-input.tsx`, `code-input.css`. Comes with: `button`, `code-text`, `feedback`, `glide`, `icon`, `is-composing`, `no-login`, `part`, `rest-unseen`, `spinner`, `success-glow`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Input](https://base-ui.com/react/components/input).

## Components

- `CodeInput`: plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `length?: number`: How many characters the code has.
  - `groups?: readonly number[]`: How many characters stand together, such as `[3, 3]`.
  - `value?: string`: The value, where the app keeps it. Change it in `onValueChange`.
  - `defaultValue?: string`: The value it begins with; from then on it keeps it itself.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `onValueComplete?: (value: string) => void`: Called with the whole code once its last character is there.
  - `validationType?: CodeCharacters`: Which characters are taken: digits (`numeric`), letters (`alpha`) or both.
  - `source?: "message" | "authenticator"`: Where the code comes from. Password managers stay away from one out of a `message` and may fill in one from an `authenticator`.
  - `pasteButton?: boolean`: Shows a button behind the boxes that pastes a copied code, whatever the `source`.
  - `align?: "start" | "center"`: Where the boxes stand in their place. Without it they follow the `align` of the `Field` around them.
  - `mask?: boolean`: Shows dots instead of the characters, for a code one keeps.
  - `invalid?: boolean`: Says that the code was wrong and selects all of it, so the next character begins a new one.
  - `feedback?: Feedback`: Shows that the code is being checked (`working`) and that it was right (`done`).
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `workingLabel?: string`: Your own words for the state while the code is checked.
  - `doneLabel?: string`: Your own words for the state once the code was right.
  - `pasteLabel?: string`: Your own words for the button that pastes the code.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.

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
