# collapsible

Single expandable section. Expanded content never drives width; set an explicit `width` in shrink-to-fit parents.

Not for: multiple sections (`accordion`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz collapsible
```

Files: `collapsible.tsx`, `collapsible.css`. Comes with: `icon`, `part`, `press`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Collapsible`: `className?: string`; plus the props of Base UI `Collapsible.Root`
- `CollapsibleTrigger`: `trailing?: ReactNode`, `className?: string`; plus the props of Base UI `Collapsible.Trigger`
  - `trailing`: At the end of the line, such as a count.
- `CollapsiblePanel`: `framed?: boolean`, `className?: string`; plus the props of Base UI `Collapsible.Panel`
  - `framed`: A box of its own, which grows with its corners unchanged. A box put into a plain panel is cut off square instead.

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
