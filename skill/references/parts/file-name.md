# file-name

File type, formatted size, and middle-truncated filename preserving the extension.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz file-name
```

Files: `file-name.ts`. Comes with: `locale`.

Also exports: `fileKindOf`, `cutFileName( name: string, ): readonly [start: string, end: string]`, `formatFileSize(bytes: number, locale = "en"): string`.
