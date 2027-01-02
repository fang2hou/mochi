# code-input

One-time codes and PINs: one real field under drawn cells, so paste, SMS autofill, and screen readers work as usual. Verify in `onValueComplete` and pass `feedback` while checking and once it was right; with `invalid`, the next character starts a new code. `mask` hides a PIN, and `groups` splits longer codes. The input discourages password manager autofill by default. Set `source="authenticator"` to allow it, or `pasteButton` to show a paste button instead.

Not for: numbers that mean an amount (`number-field`), or passwords (`input`).

```sh
npx @fang2hou/mochi@latest add code-input
```

Files: `code-input.tsx`, `code-input.css`. Comes with: `button`, `code-text`, `feedback`, `glide`, `icon`, `is-composing`, `no-login`, `part`, `rest-unseen`, `spinner`, `success-glow`, `ui-text`, `use-form-value`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Input](https://base-ui.com/react/components/input).

## Components

- `CodeInput`: `length?: number`, `groups?: readonly number[]`, `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `onValueComplete?: (value: string) => void`, `validationType?: CodeCharacters`, `source?: "message" | "authenticator"`, `pasteButton?: boolean`, `mask?: boolean`, `invalid?: boolean`, `feedback?: Feedback`, `label?: string`, `workingLabel?: string`, `doneLabel?: string`, `pasteLabel?: string`, `className?: string`, `style?: CSSProperties`; plus the props of Base UI [`Input`](https://base-ui.com/react/components/input#api-reference)
  - `groups`: How many characters stand together, such as `[3, 3]`.
  - `onValueComplete`: Called with the last character that was missing.
  - `source`: A code out of a message is in no password manager, so they stay away (`no-login`). One that an authenticator makes may come from there: they are welcome, and behind the boxes is room for their sign.
  - `pasteButton`: A button behind the boxes that pastes a copied code. It stands where a manager puts its sign, so none offers itself, whatever the source.
  - `mask`: Shows dots, for a code one keeps. They are drawn: a field of the type `password` would call a password manager.
  - `invalid`: The code was wrong: all of it is selected, so the next character begins a new one.
  - `feedback`: Checking the code, and the code was right.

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
