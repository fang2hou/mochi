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
- `PreviewCardTrigger`: `className?: string`; plus the props of Base UI [`PreviewCard.Trigger`](https://base-ui.com/react/components/preview-card#trigger)
- `PreviewCardContent`: `className?: string`, `side?: PositionerProps["side"]`, `align?: PositionerProps["align"]`, `sideOffset?: PositionerProps["sideOffset"]`, `alignOffset?: PositionerProps["alignOffset"]`, `anchor?: PositionerProps["anchor"]`, `container?: PortalContainer | null`; plus the props of Base UI [`PreviewCard.Popup`](https://base-ui.com/react/components/preview-card#popup)
- `PreviewCardHeader`: `mark?: ReactNode`; plus the props of `<div>`
  - `mark`: What kind of thing it is, at a glance: an `Avatar`, of the person or around an icon and named after the kind.
- `PreviewCardTitle`: plus the props of `<div>` and `render`
- `PreviewCardMeta`: `items: readonly ReactNode[]`; plus the props of `<span>`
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
