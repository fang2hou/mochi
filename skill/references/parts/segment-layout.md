# segment-layout

Positions labels in narrow `tabs` or `segmented-control` rows and keeps the active item in view.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz segment-layout
```

Files: `segment-layout.ts`. Comes with: `glide`, `together`.

Also exports: `segmentRowClass`, `isSegment`, `leastWidth`, `wishedRoom( widths: readonly number[], gap: number, kind: SegmentWidths = "equal", ): number`, `fitNames( names: readonly SegmentName[], gap: number, room: number, kind: SegmentWidths = "equal", ): SegmentFit`, `widthsOf`, `roomOf(item: HTMLElement, closer: number): NameRoom`, `segmentRow(row: HTMLElement): SegmentRow`, `scrollToSegment( { start, end }: { readonly start: number; readonly end: number }, at: number, room: number, hidden: number, ): number`, `showSegment( track: HTMLElement, place: { readonly start: number; readonly end: number }, glides: boolean, ): void`.
