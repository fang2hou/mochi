# use-reading

The heading being read (`useReadingPlace`) and how much of the article has been read, as a number (`useReadingShare`) and as a bar that keeps to the scrolling (`useReadingBar`), from the ids of its headings.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz use-reading
```

Files: `use-reading.ts`. Comes with: `glide`, `reading-place`, `together`. npm: `motion@^14.14.0`.

Also exports: `hrefOf`, `scrollerOf(element: Element): Element`, `useReadingPlace( parts: readonly ReadingPart[], ): string | undefined`, `useReadingShare(parts: readonly ReadingPart[]): number`, `useReadingBar( parts: readonly ReadingPart[], ): RefCallback<HTMLElement>`.

## Sample

```tsx
const parts = [{ id: "intro" }, { id: "setup" }];
const share = useReadingShare(parts);
const bar = useReadingBar(parts);

<Progress label="Read so far" value={share * 100} fillRef={bar} />;
```
