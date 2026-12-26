# preview-card

A look at what lies behind a link, on hover: a mark that tells the kind, the title with one quiet line, a short text, then facts (`DescriptionList`). Each is optional, and the card keeps the distances.

Not for: anything one has to press or cannot find elsewhere (`popover`); a `badge` for the kind, which the mark tells.

```sh
npx shadcn@latest add fang2hou/mochi/preview-card
```

Files: `preview-card.tsx`, `preview-card.css`. Comes with: `floating-placement`, `metadata`, `part`, `portal-host`, `presence`. npm: `@base-ui/react@^1.10.0`.

## Components

- `PreviewCard`: plus the props of Base UI `PreviewCard.Root`
- `PreviewCardTrigger`: `className?: string`; plus the props of Base UI `PreviewCard.Trigger`
- `PreviewCardContent`: `className?: string`, `side?: PositionerProps["side"]`, `align?: PositionerProps["align"]`, `sideOffset?: PositionerProps["sideOffset"]`, `alignOffset?: PositionerProps["alignOffset"]`, `anchor?: PositionerProps["anchor"]`, `container?: PortalContainer | null`; plus the props of Base UI `PreviewCard.Popup`
- `PreviewCardHeader`: `mark?: ReactNode`; plus the props of `<div>`
  - `mark`: What kind of thing it is, at a glance: an `Avatar`, of the person or around an icon and named after the kind.
- `PreviewCardTitle`: plus the props of `<div>` and `render`
- `PreviewCardMeta`: `items: readonly ReactNode[]`, `uniform?: boolean`; plus the props of `<span>`
  - `uniform`: None leads: all in one weight, as in the quiet line below a title.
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
