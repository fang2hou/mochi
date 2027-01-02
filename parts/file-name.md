# file-name

File type, formatted size, and middle-truncated filename preserving the extension.

```sh
npx @fang2hou/mochi@latest add file-name
```

Files: `file-name.ts`. Comes with: `locale`.

Also exports: `fileKindOf`, `cutFileName( name: string, atEnd = keptAtEnd, ): readonly [start: string, end: string]`, `formatFileSize(bytes: number, locale = "en"): string`.
