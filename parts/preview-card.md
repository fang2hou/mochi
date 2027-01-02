# preview-card

Hover preview for links, with automatically spaced slots for a type icon, title and muted subtitle, summary text, and `DescriptionList` metadata.

Not for: interactive or exclusive content (`popover`), or a type `badge` redundant with the type icon.

```sh
npx @fang2hou/mochi@latest add preview-card
```

Files: `preview-card.tsx`, `preview-card.css`. Comes with: `floating-placement`, `metadata`, `part`, `portal-host`, `presence`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Preview Card](https://base-ui.com/react/components/preview-card).

## Components

- `PreviewCard`: plus the props of Base UI [`PreviewCard.Root`](https://base-ui.com/react/components/preview-card#root)
  - `open?: boolean`, from Base UI: Whether the preview card is currently open.
  - `defaultOpen?: boolean`, from Base UI: Whether the preview card is initially open.
  - `onOpenChange?: (open: boolean, eventDetails: PreviewCard.Root.ChangeEventDetails) => void`, from Base UI: Event handler called when the preview card is opened or closed.
- `PreviewCardTrigger`: plus the props of Base UI [`PreviewCard.Trigger`](https://base-ui.com/react/components/preview-card#trigger)
  - `className?: string`: Adds CSS classes to the root element.
- `PreviewCardContent`: plus the props of Base UI [`PreviewCard.Popup`](https://base-ui.com/react/components/preview-card#popup)
  - `className?: string`: Adds CSS classes to the root element.
  - `side?: "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start"`: Preferred side of the trigger to open on, flipping automatically when space is insufficient.
  - `align?: "start" | "center" | "end"`: Alignment along the trigger edge, or centered.
  - `sideOffset?: number | OffsetFunction`: Gap between the trigger and popup, in pixels.
  - `alignOffset?: number | OffsetFunction`: Shifts the popup along the alignment axis, in pixels.
  - `anchor?: Element | null | VirtualElement | React.RefObject<Element | null> | () => Element`: Custom positioning target overriding the trigger, accepting an element, ref, virtual element, or getter.
  - `container?: PortalContainer | null`: The DOM element where the portal mounts, such as a shadow root. Defaults to the end of `document.body`.
- `PreviewCardHeader`: plus the props of `<div>`
  - `mark?: ReactNode`: Leading visual for the item on the left, typically an `Avatar`.
- `PreviewCardTitle`: plus the props of `<div>` and `render`
- `PreviewCardMeta`: plus the props of `<span>`
  - `items: readonly ReactNode[]`: Metadata items shown inline; the first item is bold unless `uniform` is set.
- `PreviewCardText`: plus the props of `<div>` and `render`

## Types

- `PositionerProps`: `ComponentProps<typeof PreviewCard.Positioner>`
- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
<PreviewCard>
  <PreviewCardTrigger href="/notes/42">
    Notes on the new prices
  </PreviewCardTrigger>
  <PreviewCardContent>
    <PreviewCardHeader
      mark={
        <Avatar name="Document">
          <Icon icon={FileText} size={20} />
        </Avatar>
      }
    >
      <PreviewCardTitle>Notes on the new prices</PreviewCardTitle>
      <PreviewCardMeta items={["Updated 19 Dec", "4 pages"]} />
    </PreviewCardHeader>
    <PreviewCardText>
      Compares three options for the yearly discount.
    </PreviewCardText>
    <DescriptionList
      items={[
        ["Author", "Maya Reed"],
        ["Comments", "2 open"],
      ]}
    />
  </PreviewCardContent>
</PreviewCard>
```
