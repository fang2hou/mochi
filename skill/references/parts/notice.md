# notice

Persistent inline callout for a page or section. Use `quiet` `emphasis` by default, reserving `strong` for a single message that must not be missed. `ErrorBanner` is a shorthand for a failure and its next step.

Not for: alerts (`toast`), or field errors (`field`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz notice
```

Files: `notice.tsx`, `notice.css`. Comes with: `notice-close`, `part`, `state-sign`, `strong-ground`.

## Components

- `Notice`: `tone?: NoticeTone`, `emphasis?: NoticeEmphasis`, `title?: ReactNode`, `actions?: ReactNode`, `onClose?: () => void`, `closeLabel?: string`, `flush?: boolean`; plus the props of `<div>` and `render`
  - `emphasis`: `strong` is for the one message on a page that must not be missed, such as a failure that stops the work. A second one beside it takes the weight from both; everything else stays `quiet`.
  - `title`: A text of more than a line or two should have one.
  - `actions`: Compact buttons. They go below the text when they would leave it too little room.
  - `onClose`: Shows the button that closes it; the app takes the notice away.
  - `flush`: From edge to edge of what it stands in, such as a bar over a page: no corners, and only a line below.
- `ErrorBanner`: `children?: ReactNode`, `action?: ReactNode`, `title?: ReactNode`, `actions?: ReactNode`, `onClose?: () => void`, `closeLabel?: string`, `flush?: boolean`; plus the props of `<div>` and `render`
  - `children`: What failed, in one short sentence, or what to do about it below a `title`.
  - `title`: A text of more than a line or two should have one.
  - `actions`: Compact buttons. They go below the text when they would leave it too little room.
  - `onClose`: Shows the button that closes it; the app takes the notice away.
  - `flush`: From edge to edge of what it stands in, such as a bar over a page: no corners, and only a line below.

## Types

- `NoticeTone`: `StateTone`
- `StateTone`: `"neutral" | "info" | "success" | "warning" | "danger" | "ai"`
- `NoticeEmphasis`: `Emphasis`
- `Emphasis`: `"quiet" | "strong"`

## Sample

```tsx
import { Notice } from "./notice";

<Notice style={{ width: 640 }}>This document is read-only</Notice>;
```
