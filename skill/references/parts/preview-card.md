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
  - `className?: string`: Adds classes to its outermost element.
- `PreviewCardContent`: plus the props of Base UI [`PreviewCard.Popup`](https://base-ui.com/react/components/preview-card#popup)
  - `className?: string`: Adds classes to its outermost element.
  - `side?: "top" | "bottom" | "left" | "right" | "inline-end" | "inline-start"`: The side it opens on. Where it has no room there, it takes the other one.
  - `align?: "start" | "center" | "end"`: The edge of the trigger it lines up with, or its middle.
  - `sideOffset?: number | OffsetFunction`: The distance to the trigger, in pixels.
  - `alignOffset?: number | OffsetFunction`: Moves it along the edge of the trigger, in pixels.
  - `anchor?: Element | null | VirtualElement | React.RefObject<Element | null> | () => Element`: What it hangs on instead of the trigger: an element, its ref or a place such as one in a text.
  - `container?: PortalContainer | null`: Where it is put in the page, such as a shadow root. Without it that is the end of the body.
- `PreviewCardHeader`: plus the props of `<div>`
  - `mark?: ReactNode`: The sign of the thing at the left, mostly an `Avatar`.
- `PreviewCardTitle`: plus the props of `<div>` and `render`
- `PreviewCardMeta`: plus the props of `<span>`
  - `items: readonly ReactNode[]`: The facts side by side. The first leads in bold unless they are `uniform`.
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
