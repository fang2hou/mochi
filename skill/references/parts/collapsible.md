# collapsible

Single expandable section. Expanded content never drives width; set an explicit `width` in shrink-to-fit parents. Any button becomes the trigger through `render`; put `CollapsibleIcon` in it, whose two chevrons point apart while closed and at each other while open.

Not for: multiple sections (`accordion`).

```sh
npx @fang2hou/mochi@latest add collapsible
```

Files: `collapsible.tsx`, `collapsible.css`. Comes with: `icon`, `part`, `press`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Collapsible`: `className?: string`; plus the props of Base UI `Collapsible.Root`
- `CollapsibleTrigger`: `trailing?: ReactNode`, `className?: string`; plus the props of Base UI `Collapsible.Trigger`
  - `trailing`: At the end of the line, such as a count.
- `CollapsibleIcon`: `size?: IconSize`, `className?: string`
- `CollapsiblePanel`: `framed?: boolean`, `className?: string`; plus the props of Base UI `Collapsible.Panel`
  - `framed`: A box of its own, which grows with its corners unchanged. A box put into a plain panel is cut off square instead.

## Types

- `IconSize`: `12 | 14 | 16 | 20 | 24`

## Sample

```tsx
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./collapsible";

<Collapsible style={{ width: 420 }}>
  <CollapsibleTrigger>History</CollapsibleTrigger>
  <CollapsiblePanel>
    Maya changed the start date on Dec 17. Owen added the payment terms on Dec
    15.
  </CollapsiblePanel>
</Collapsible>;
```
