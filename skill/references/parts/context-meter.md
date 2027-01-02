# context-meter

Compact ring showing context window usage in a `composer` row, with a breakdown on hover or press.

Not for: other usage or quota bars (`meter`).

```sh
npx @fang2hou/mochi@latest add context-meter
```

Files: `context-meter.tsx`, `context-meter.css`. Comes with: `context-use`, `metadata`, `meter`, `part`, `press`, `preview-card`, `ui-text`.

## Components

- `ContextMeter`
  - `used: number`: Consumed context size, in tokens.
  - `limit: number`: Maximum context capacity, in tokens.
  - `parts?: readonly (readonly [name: string, amount: number])[]`: Token breakdown by category as `[name, amount]` pairs, such as conversation history, files, and system instructions.
  - `note?: ReactNode`: Helper content below the breakdown, such as guidance when nearing the token limit.
  - `label?: string`: Overrides the default accessible name.
  - `side?: "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start"`: Preferred side of the ring where the breakdown popup opens.
  - `align?: "start" | "center" | "end"`: Alignment of the popup relative to the ring.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.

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
