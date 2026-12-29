# context-meter

Compact ring showing context window usage in a `composer` row, with a breakdown on hover or press.

Not for: other usage or quota bars (`meter`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz context-meter
```

Files: `context-meter.tsx`, `context-meter.css`. Comes with: `context-use`, `metadata`, `meter`, `part`, `press`, `preview-card`, `ui-text`.

## Components

- `ContextMeter`: `used: number`, `limit: number`, `parts?: readonly (readonly [name: string, amount: number])[]`, `note?: ReactNode`, `label?: string`, `side?: PreviewCardContentProps["side"]`, `align?: PreviewCardContentProps["align"]`, `className?: string`, `style?: CSSProperties`
  - `parts`: What takes the room: the conversation, files, instructions.
  - `note`: Under the parts, such as what to do when little is left.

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
