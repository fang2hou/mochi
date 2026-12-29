# text-diff

Computes shared characters and per-character interpolation paths between two strings, even mid-transition.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz text-diff
```

Files: `text-diff.ts`. Comes with: `crossfade`.

Also exports: `lettersOf`, `isSpaced(before: string, after: string): boolean`, `textDiff( old: readonly string[], next: readonly string[], ): TextDiff`, `shortDiff( old: readonly string[], next: readonly string[], ): TextDiff`, `seenAt(share: number, { letters, leaving }: Passage): Passage`, `moves`, `passageTo( seen: Passage, next: readonly Letter[], { drift = 0, inPlace = false, isName = false }: PassageWay = {}, ): Passage`.
