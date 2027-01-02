# reading-place

Works out from the scroll position which heading is being read and how much has been read.

```sh
npx @fang2hou/mochi@latest add reading-place
```

Files: `reading-place.ts`.

Also exports: `readAt({ scrolled, most, height }: ReadingView): number`, `headingAt`, `inHundredths`, `shareRead( { scrolled, most, height }: ReadingView, start: number, end: number, ): number`.
