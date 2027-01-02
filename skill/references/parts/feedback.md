# feedback

Async action button showing an inline spinner, animated checkmark, and single border pulse (`FeedbackButton`, `useFeedback`).

Not for: background page loading (`skeleton`, `progress`).

```sh
npx @fang2hou/mochi@latest add feedback
```

Files: `feedback.tsx`, `feedback.css`. Comes with: `announcement`, `button`, `part`, `rest-unseen`, `shimmer-text`, `spinner`, `state-sign`, `success-glow`, `ui-text`.

## Components

- `Thinking`: `label?: string`; plus the props of `<span>`
- `DrawnCheck`: `size?: 16 | 20`; plus the props of `<svg>`
- `FeedbackButton`: `tone: ButtonTone`, `size?: ButtonSize`, `leading?: ReactNode`, `trailing?: ReactNode`, `className?: string`, `feedback: Feedback`, `workingLabel?: string`, `doneLabel?: string`, `failedLabel?: string`; plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)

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
