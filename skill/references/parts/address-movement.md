# address-movement

Moves a chosen place name from the panel up into the path row of `address-field`.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/address-movement
```

Files: `address-movement.ts`. Comes with: `glide`, `presence`.

Also exports: `flyTo(piece: HTMLElement, pressed: DOMRect): void`, `placesOf`, `letGo(row: HTMLElement, gone: PiecePlaces): void`, `makeRoom(before: PiecePlaces, after: PiecePlaces): void`.
