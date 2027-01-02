# context-meter

Compact ring showing context window usage in a `composer` row, with a breakdown on hover or press.

Not for: other usage or quota bars (`meter`).

```sh
npx @fang2hou/mochi@latest add context-meter
```

Files: `context-meter.tsx`, `context-meter.css`. Comes with: `context-use`, `metadata`, `meter`, `part`, `press`, `preview-card`, `ui-text`.

## Components

- `ContextMeter`
  - `used: number`: How much is taken, in tokens.
  - `limit: number`: How much there is room for, in tokens.
  - `parts?: readonly (readonly [name: string, amount: number])[]`: What takes the room, as pairs of name and amount: the conversation, files, instructions.
  - `note?: ReactNode`: Below the parts, such as what to do when little is left.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `side?: "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start"`: The side the card with the parts opens on.
  - `align?: "start" | "center" | "end"`: Which edge of the ring the card lines up with.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.

## Types

- `PreviewCardContentProps`: `Readonly< Omit<ComponentProps<typeof BasePreviewCard.Popup>, "className"> > & { readonly className?: string; readonly side?: PositionerProps["side"]; readonly align?: PositionerProps["align"]; readonly sideOffset?: PositionerProps["sideOffset"]; readonly alignOffset?: PositionerProps["alignOffset"]; readonly anchor?: PositionerProps["anchor"]; readonly container?: PortalContainer | null; }`

## Sample

```tsx
import { ContextMeter } from "./context-meter";

<ContextMeter
  align="start"
  used={84_000}
  limit={200_000}
  parts={[
    ["Conversation history", 46_000],
    ["Attachments", 32_000],
    ["System instructions", 6000],
  ]}
/>;
```
