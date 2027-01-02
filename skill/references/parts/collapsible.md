# collapsible

Single expandable section. Expanded content never drives width; set an explicit `width` in shrink-to-fit parents. Any button becomes the trigger through `render`; put `CollapsibleIcon` in it, whose two chevrons point apart while closed and at each other while open.

Not for: multiple sections (`accordion`).

```sh
npx @fang2hou/mochi@latest add collapsible
```

Files: `collapsible.tsx`, `collapsible.css`. Comes with: `icon`, `part`, `press`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`. Built on Base UI [Collapsible](https://base-ui.com/react/components/collapsible).

## Components

- `Collapsible`: plus the props of Base UI [`Collapsible.Root`](https://base-ui.com/react/components/collapsible#root)
  - `className?: string`: Adds classes to its outermost element.
  - `open?: boolean`, from Base UI: Whether the collapsible panel is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the collapsible panel is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: Collapsible.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the panel is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `CollapsibleTrigger`: plus the props of Base UI [`Collapsible.Trigger`](https://base-ui.com/react/components/collapsible#trigger)
  - `trailing?: ReactNode`: At the end of the line, such as a count.
  - `className?: string`: Adds classes to its outermost element.
- `CollapsibleIcon`
  - `size?: IconSize`: The size of the icon, in pixels.
  - `className?: string`: Adds classes to its outermost element.
- `CollapsiblePanel`: plus the props of Base UI [`Collapsible.Panel`](https://base-ui.com/react/components/collapsible#panel)
  - `framed?: boolean`: Draws the panel as a box of its own, whose corners stay round while it grows.
  - `className?: string`: Adds classes to its outermost element.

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
