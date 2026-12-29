# caret

Visual text cursor for a custom editor.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz caret
```

Files: `caret.ts`, `caret.css`. Comes with: `rest-unseen`.

Also exports: `createCaret(host: HTMLElement): Caret`, `caretAt( rect: { readonly left: number; readonly top: number; readonly height: number; }, host: HTMLElement, )`, `attachTextareaCaret(field: HTMLTextAreaElement): () => void`.
