# feedback

Async action button showing an inline spinner, animated checkmark, and single border pulse (`FeedbackButton`, `useFeedback`).

Not for: background page loading (`skeleton`, `progress`).

```sh
npx @fang2hou/mochi@latest add feedback
```

Files: `feedback.tsx`, `feedback.css`. Comes with: `announcement`, `button`, `part`, `rest-unseen`, `shimmer-text`, `spinner`, `state-sign`, `success-glow`, `ui-text`.

## Components

- `Thinking`: plus the props of `<span>`
  - `label?: string`: Status text shown with a shimmer effect, such as “Thinking”.
- `DrawnCheck`: plus the props of `<svg>`
  - `size?: 16 | 20`: The checkmark size, in pixels.
- `FeedbackButton`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `tone: ButtonTone`: Visual prominence: `primary` for the main call to action, `secondary` alongside it, `ghost`, `quiet`, or `plain` for lower emphasis, and `danger` for destructive actions.
  - `size?: ButtonSize`: The button dimensions: `regular` by default, `small` or `compact` in toolbars, rows, and cards, and `tiny` nested inside another control.
  - `leading?: ReactNode`: Content placed before the label, typically an `Icon`.
  - `trailing?: ReactNode`: Content placed after the label, such as an arrow or count.
  - `className?: string`: Adds CSS classes to the root element.
  - `feedback: Feedback`: The current state: `working` shows a spinner, `done` draws a check, `failed` shows failure, and `idle` shows the normal button.
  - `workingLabel?: string`: Overrides the default text for the working state.
  - `doneLabel?: string`: Overrides the default text for the completed state.
  - `failedLabel?: string`: Overrides the default text for the failed state.

Also exports: `useFeedback({ onError = console.error, }: FeedbackOptions = {}): { readonly state: Feedback; readonly run: (task: () => Promise<boolean | void>) => Promise<void>; }`.

## Types

- `Feedback`: `"idle" | "working" | "done" | "failed"`

## Sample

```tsx
const saving = useFeedback();

<FeedbackButton
  tone="primary"
  feedback={saving.state}
  onClick={() => void saving.run(save)}
>
  保存
</FeedbackButton>;
```
