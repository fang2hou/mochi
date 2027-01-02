# announcement

Polite screen reader live-region announcement for state changes without visible text.

Not for: errors (`notice`) or toasts (`toast`), which already announce.

```sh
npx @fang2hou/mochi@latest add announcement
```

Files: `announcement.tsx`.

Also exports: `useAnnouncement(): { readonly region: ReactNode; readonly announce: (text: string) => void; }`.
