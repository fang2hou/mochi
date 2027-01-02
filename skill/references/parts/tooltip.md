# tooltip

Control label or shortcut shown on hover and focus.

Not for: essential text or interactive content (`popover`); `IconButton` already includes a tooltip.

```sh
npx @fang2hou/mochi@latest add tooltip
```

Files: `tooltip.tsx`, `tooltip.css`. Comes with: `floating-placement`, `part`, `portal-host`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Tooltip](https://base-ui.com/react/components/tooltip).

## Components

- `TooltipProvider`: plus the props of Base UI [`Tooltip.Provider`](https://base-ui.com/react/components/tooltip#provider)
- `TooltipRoot`: plus the props of Base UI [`Tooltip.Root`](https://base-ui.com/react/components/tooltip#root)
  - `open?: boolean`, from Base UI: Whether the tooltip is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the tooltip is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: Tooltip.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the tooltip is opened or closed.
  - `disabled?: boolean`, from Base UI: Whether the tooltip is disabled.
- `TooltipTrigger`: plus the props of Base UI [`Tooltip.Trigger`](https://base-ui.com/react/components/tooltip#trigger)
  - `className?: string`: Adds classes to its outermost element.
  - `disabled?: boolean`, from Base UI: If `true`, the tooltip will not open when interacting with this trigger.
- `TooltipContent`: plus the props of Base UI [`Tooltip.Popup`](https://base-ui.com/react/components/tooltip#popup)
  - `className?: string`: Adds classes to its outermost element.
  - `side?: TooltipSide`: The side it opens on. Where it has no room there, it takes the other one.
  - `align?: TooltipAlign`: The edge of the trigger it lines up with, or its middle.
  - `sideOffset?: number | OffsetFunction`: The distance to the trigger, in pixels.
  - `alignOffset?: number | OffsetFunction`: Moves it along the edge of the trigger, in pixels.
  - `anchor?: Element | null | VirtualElement | React.RefObject<Element | null> | () => Element`: What it hangs on instead of the trigger: an element, its ref or a place such as one in a text.
  - `container?: PortalContainer | null`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
- `TooltipShortcut`: plus the props of `<span>`
- `Tooltip`
  - `label: ReactNode`: The text in the tooltip.
  - `children: ReactElement<Record<string, unknown>>`: The element the tooltip describes. It becomes the trigger and keeps its own props.
  - `shortcut?: ReactNode`: The keys that do the same, after the text.
  - `side?: TooltipSide`: The side it opens on. Where it has no room there, it takes the other one.
  - `align?: TooltipAlign`: The edge of the trigger it lines up with, or its middle.
  - `delay?: number`: How long the pointer rests before it shows, in milliseconds.
  - `disabled?: boolean`: Shows no tooltip, such as while the same words are in view.
  - `open?: boolean`: Opens and closes it from outside. Change it in `onOpenChange`.
  - `defaultOpen?: boolean`: Lets it start open; from then on it opens and closes by itself.
  - `onOpenChange?: (open: boolean, eventDetails: Tooltip.Root.ChangeEventDetails) => void`: Called with the new state when it opens or closes.
  - `className?: string`: Adds classes to its outermost element.
  - `style?: CSSProperties`: Inline styles for its outermost element.
  - `container?: PortalContainer | null`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.

## Types

- `TooltipSide`: `NonNullable<PositionerProps["side"]>`
- `PositionerProps`: `ComponentProps<typeof Tooltip.Positioner>`
- `TooltipAlign`: `NonNullable<PositionerProps["align"]>`
- `PortalContainer`: `HTMLElement | ShadowRoot`
- `TooltipRootProps`: `Readonly< ComponentProps<typeof Tooltip.Root> >`

## Sample

```tsx
import { Button } from "./button";
import { TooltipContent, TooltipRoot, TooltipTrigger } from "./tooltip";

<TooltipRoot>
  <TooltipTrigger render={<Button tone="ghost" />}>Save status</TooltipTrigger>
  <TooltipContent side="top" align="start">
    Saved 3 minutes ago
  </TooltipContent>
</TooltipRoot>;
```
