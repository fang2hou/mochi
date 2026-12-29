# announcement

Polite screen reader live-region announcement for state changes without visible text.

Not for: errors (`error-banner`) or toasts (`toast`), which already announce.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz announcement
```

Files: `announcement.tsx`.

Also exports: `useAnnouncement(): { readonly region: ReactNode; readonly announce: (text: string) => void; }`.
