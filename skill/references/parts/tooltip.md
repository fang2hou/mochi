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
  - `className?: string`: Adds CSS classes to the root element.
  - `disabled?: boolean`, from Base UI: If `true`, the tooltip will not open when interacting with this trigger.
- `TooltipContent`: plus the props of Base UI [`Tooltip.Popup`](https://base-ui.com/react/components/tooltip#popup)
  - `className?: string`: Adds CSS classes to the root element.
  - `side?: "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start"`: Preferred side of the trigger to open on, flipping automatically when space is insufficient.
  - `align?: "start" | "center" | "end"`: Alignment along the trigger edge, or centered.
  - `sideOffset?: number | OffsetFunction`: Gap between the trigger and popup, in pixels.
  - `alignOffset?: number | OffsetFunction`: Shifts the popup along the alignment axis, in pixels.
  - `anchor?: Element | null | VirtualElement | React.RefObject<Element | null> | () => Element`: Custom positioning target overriding the trigger, accepting an element, ref, virtual element, or getter.
  - `container?: PortalContainer | null`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.
- `TooltipShortcut`: plus the props of `<span>`
- `Tooltip`
  - `label: ReactNode`: The tooltip content.
  - `children: ReactElement<Record<string, unknown>>`: The target element described by the tooltip, which acts as the trigger while preserving its props.
  - `shortcut?: ReactNode`: Keyboard shortcut displayed beside the label.
  - `side?: "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start"`: Preferred side of the trigger to open on, flipping automatically when space is insufficient.
  - `align?: "start" | "center" | "end"`: Alignment along the trigger edge, or centered.
  - `delay?: number`: Hover delay before the tooltip opens, in milliseconds.
  - `disabled?: boolean`: Suppresses the tooltip, such as when identical text is already visible.
  - `open?: boolean`: The controlled open state. Update it in `onOpenChange`.
  - `defaultOpen?: boolean`: Opens it initially when uncontrolled.
  - `onOpenChange?: (open: boolean, eventDetails: Tooltip.Root.ChangeEventDetails) => void`: Called with the next open state when it opens or closes.
  - `className?: string`: Adds CSS classes to the root element.
  - `style?: CSSProperties`: Inline styles applied to the root element.
  - `container?: PortalContainer | null`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.

## Types

- `PositionerProps`: `ComponentProps<typeof Tooltip.Positioner>`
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
