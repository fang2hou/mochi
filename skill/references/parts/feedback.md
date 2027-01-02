# feedback

Async action button showing an inline spinner, animated checkmark, and single border pulse (`FeedbackButton`, `useFeedback`).

Not for: background page loading (`skeleton`, `progress`).

```sh
npx @fang2hou/mochi@latest add feedback
```

Files: `feedback.tsx`, `feedback.css`. Comes with: `announcement`, `button`, `part`, `rest-unseen`, `shimmer-text`, `spinner`, `state-sign`, `success-glow`, `ui-text`.

## Components

- `Thinking`: plus the props of `<span>`
  - `label?: string`: What it is doing, such as “Thinking”. Light passes over the words.
- `DrawnCheck`: plus the props of `<svg>`
  - `size?: 16 | 20`: The size of the check, in pixels.
- `FeedbackButton`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `tone: ButtonTone`: `primary` for the one main action, `secondary` beside it, `ghost`, `quiet` and `plain` for less, `danger` for what deletes.
  - `size?: ButtonSize`: `regular` in most places, `small` and `compact` for bars, rows and cards, `tiny` inside another control.
  - `leading?: ReactNode`: Before the text, mostly an `Icon`.
  - `trailing?: ReactNode`: After the text, such as an arrow or a count.
  - `className?: string`: Adds classes to its outermost element.
  - `feedback: Feedback`: What the button shows: `working` turns, `done` draws a check and `failed` says so. `idle` is the button as ever.
  - `workingLabel?: string`: Your own words for the state while it works.
  - `doneLabel?: string`: Your own words for the state once it is done.
  - `failedLabel?: string`: Your own words for the state when it has failed.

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
