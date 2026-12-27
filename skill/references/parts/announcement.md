# announcement

Polite screen reader live-region announcement for state changes without visible text.

Not for: errors (`error-banner`) or toasts (`toast`), which already announce.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/announcement
```

Files: `announcement.tsx`.

Also exports: `useAnnouncement(): { readonly region: ReactNode; readonly announce: (text: string) => void; }`.
