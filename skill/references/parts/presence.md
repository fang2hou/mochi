# presence

Enter and exit animations for custom elements.

Not for: overlays; each animates itself.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz presence
```

Files: `presence.ts`, `presence.css`.

Also exports: `popMotion`, `tokenMs(duration: string, scope: Document): number`, `usePresence( open: boolean, duration = "--duration-pop-out", ): Presence`, `presenceProps(closing: boolean)`, `playExit(panel: HTMLElement, container: HTMLElement): void`.
