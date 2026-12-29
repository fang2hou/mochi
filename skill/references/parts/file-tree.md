# file-tree

Builds a folder and file tree from paths, summing their changed lines.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz file-tree
```

Files: `file-tree.ts`.

Also exports: `fileTreeOf(files: readonly ChangedFile[]): readonly TreeNode[]`, `linesOf`.
