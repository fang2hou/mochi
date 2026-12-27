# segment-forms

Decides which names of a `tabs` or `segmented-control` row are shortened, and how wide each item is.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/segment-forms
```

Files: `segment-forms.ts`. Comes with: `segment-layout`.

Also exports: `wishedOpen( names: readonly SegmentForms[], { shorten, chosen, pointed, touch }: SegmentAsk, ): readonly boolean[]`, `fittingOpen( names: readonly SegmentForms[], ask: SegmentAsk, gap: number, room: number, before?: readonly boolean[], ): readonly boolean[]`, `wishedLength( names: readonly SegmentForms[], open: readonly boolean[], gap: number, kind: SegmentWidths, ): number`, `fitForms( names: readonly SegmentForms[], open: readonly boolean[], gap: number, room: number, kind: SegmentWidths, ): SegmentFit`, `isHeldAt`, `heldUnder( pointed: number, now: readonly number[], names: readonly SegmentForms[], { open, widths }: HeldRow, ): HeldRow`.
