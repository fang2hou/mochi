# reading-place

Works out from the scroll position which heading is being read and how much has been read.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz reading-place
```

Files: `reading-place.ts`.

Also exports: `readAt({ scrolled, most, height }: ReadingView): number`, `headingAt`, `inHundredths`, `shareRead( { scrolled, most, height }: ReadingView, start: number, end: number, ): number`.
