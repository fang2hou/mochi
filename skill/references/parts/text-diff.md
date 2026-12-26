# text-diff

Which letters two texts share, and the way of each letter from the one to the other, from any moment of an earlier change.

```sh
npx shadcn@latest add fang2hou/mochi/text-diff
```

Files: `text-diff.ts`. Comes with: `crossfade`.

Also exports: `lettersOf`, `textDiff( old: readonly string[], next: readonly string[], ): TextDiff`, `seenAt(share: number, { letters, leaving }: Passage): Passage`, `moves`, `passageTo(seen: Passage, next: readonly Letter[]): Passage`.
