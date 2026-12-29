# reading-place

Works out from the scroll position which heading is being read and how much has been read.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/reading-place
```

Files: `reading-place.ts`.

Also exports: `readAt({ scrolled, most, height }: ReadingView): number`, `headingAt`, `inHundredths`, `shareRead( { scrolled, most, height }: ReadingView, start: number, end: number, ): number`.
