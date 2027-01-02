# notice

Persistent inline callout for a page or section. Use `quiet` `emphasis` by default, reserving `strong` for a single message that must not be missed. `ErrorBanner` is a shorthand for a failure and its next step.

Not for: alerts (`toast`), or field errors (`field`).

```sh
npx @fang2hou/mochi@latest add notice
```

Files: `notice.tsx`, `notice.css`. Comes with: `notice-close`, `part`, `state-sign`, `strong-ground`.

## Components

- `Notice`: plus the props of `<div>` and `render`
  - `tone?: NoticeTone`: Semantic tone: `info`, `success`, `warning`, `danger`, `ai` for agent notices, or `neutral`.
  - `emphasis?: NoticeEmphasis`: `strong` gives high-contrast emphasis for a single critical message on the page, such as a blocking error.
  - `title?: ReactNode`: Short summary heading. Use it when the body message exceeds one or two lines.
  - `actions?: ReactNode`: Compact action buttons placed beside the message, wrapping below when space is tight.
  - `onClose?: () => void`: Called when the close button is clicked so the app can remove the notice. Omit it to hide the button.
  - `closeLabel?: string`: Overrides the default label of the close notice button.
  - `flush?: boolean`: Removes border radius so the banner spans edge-to-edge, such as across the top of a page.
- `ErrorBanner`: plus the props of `<div>` and `render`
  - `children?: ReactNode`: A brief sentence describing what failed, or recovery instructions beneath a `title`.
  - `action?: ReactNode`: Deprecated alias for `actions`, matching `Notice`.
  - `title?: ReactNode`: Short summary heading. Use it when the body message exceeds one or two lines.
  - `actions?: ReactNode`: Compact action buttons placed beside the message, wrapping below when space is tight.
  - `onClose?: () => void`: Called when the close button is clicked so the app can remove the notice. Omit it to hide the button.
  - `closeLabel?: string`: Overrides the default label of the close notice button.
  - `flush?: boolean`: Removes border radius so the banner spans edge-to-edge, such as across the top of a page.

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
