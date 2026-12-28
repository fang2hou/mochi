# use-reading

The heading being read (`useReadingPlace`) and how much of the article has been read (`useReadingShare`), from the ids of its headings.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/use-reading
```

Files: `use-reading.ts`. Comes with: `reading-place`, `together`. npm: `motion@^14.14.0`.

Also exports: `hrefOf`, `scrollerOf(element: Element): Element`, `useReadingPlace( parts: readonly ReadingPart[], ): string | undefined`, `useReadingShare(parts: readonly ReadingPart[]): number`.

## Sample

```tsx
const share = useReadingShare([{ id: "intro" }, { id: "setup" }]);

<Progress label="Read so far" value={share * 100} />;
```
