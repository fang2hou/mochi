# code-lines

The lines of a file with its changes, folded, paired and counted, without any markup; used by `code-changes`.

```sh
npx @fang2hou/mochi@latest add code-lines
```

Files: `code-lines.ts`. Comes with: `text-difference`.

Also exports: `linesIn`, `editsBetween(before: string, after: string): CodeEdit[]`, `editOf( code: string, old: string, next: string, ): CodeEdit | undefined`, `partsOf( code: string, changes: readonly EditedCode[] = [], ): readonly CodePart[]`, `codeWith`, `countLines(code: string, changes: readonly EditedCode[] = [])`, `stackedLines(pairs: readonly LinePair[]): readonly CodeLine[]`, `piecesOf( tokens: readonly CodeToken[], changed: readonly Span[], at = 0, ): readonly CodePiece[]`.
