# notice

Persistent inline callout for a page or section. Use `quiet` `emphasis` by default, reserving `strong` for a single message that must not be missed. `ErrorBanner` is a shorthand for a failure and its next step.

Not for: alerts (`toast`), or field errors (`field`).

```sh
npx @fang2hou/mochi@latest add notice
```

Files: `notice.tsx`, `notice.css`. Comes with: `notice-close`, `part`, `state-sign`, `strong-ground`.

## Components

- `Notice`: plus the props of `<div>` and `render`
  - `tone?: NoticeTone`: What it says: `info`, `success`, `warning` or `danger`, `ai` for an agent, `neutral` for the rest.
  - `emphasis?: NoticeEmphasis`: `strong` is for the one message on a page that must not be missed, such as a failure that stops the work.
  - `title?: ReactNode`: The message in a few words. Use it once the text below is longer than a line or two.
  - `actions?: ReactNode`: Small buttons beside the text. They go below it where there is no room.
  - `onClose?: () => void`: Called by the button that closes it; the app takes the notice away. Without it there is no button.
  - `closeLabel?: string`: Your own words for the button that closes the notice.
  - `flush?: boolean`: Lets it reach from edge to edge of its place, such as a bar over a page, without corners.
- `ErrorBanner`: plus the props of `<div>` and `render`
  - `children?: ReactNode`: What failed, in one short sentence, or what to do about it below a `title`.
  - `action?: ReactNode`: The former name of `actions`, as `Notice` has it.
  - `title?: ReactNode`: The message in a few words. Use it once the text below is longer than a line or two.
  - `actions?: ReactNode`: Small buttons beside the text. They go below it where there is no room.
  - `onClose?: () => void`: Called by the button that closes it; the app takes the notice away. Without it there is no button.
  - `closeLabel?: string`: Your own words for the button that closes the notice.
  - `flush?: boolean`: Lets it reach from edge to edge of its place, such as a bar over a page, without corners.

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
