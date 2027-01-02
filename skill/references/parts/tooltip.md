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
- `TooltipTrigger`: `className?: string`; plus the props of Base UI [`Tooltip.Trigger`](https://base-ui.com/react/components/tooltip#trigger)
  - `disabled?: boolean`, from Base UI: If `true`, the tooltip will not open when interacting with this trigger.
- `TooltipContent`: `className?: string`, `side?: TooltipSide`, `align?: TooltipAlign`, `sideOffset?: PositionerProps["sideOffset"]`, `alignOffset?: PositionerProps["alignOffset"]`, `anchor?: PositionerProps["anchor"]`, `container?: PortalContainer | null`; plus the props of Base UI [`Tooltip.Popup`](https://base-ui.com/react/components/tooltip#popup)
- `TooltipShortcut`: plus the props of `<span>`
- `Tooltip`: `label: ReactNode`, `children: ReactElement<Record<string, unknown>>`, `shortcut?: ReactNode`, `side?: TooltipSide`, `align?: TooltipAlign`, `delay?: number`, `disabled?: boolean`, `open?: boolean`, `defaultOpen?: boolean`, `onOpenChange?: TooltipRootProps["onOpenChange"]`, `className?: string`, `style?: CSSProperties`, `container?: PortalContainer | null`
  - `children`: The element the tooltip describes; it becomes the trigger and keeps its own props.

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
