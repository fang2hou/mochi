# card-face

The shared body of `payment-card` and `transit-card`: proportions, a ground derived from one color, slight tilt, and the turn to its back.

Not for: a content card (`card`).

```sh
npx @fang2hou/mochi@latest add card-face
```

Files: `card-face.tsx`, `card-face.css`. Comes with: `glide`, `part`.

## Components

- `CardFace`: plus the props of `<div>`
  - `size?: "regular" | "mini"`: The card scale: `mini` renders a compact thumbnail without details for list rows, while `regular` fills its container.
  - `back?: ReactNode`: Content rendered on the reverse side. By default, the card has no back and cannot flip.
  - `turned?: boolean`: Flips the card to show its reverse side.
  - `color?: string`: The issuer brand color, automatically adjusted to preserve text contrast on the card.
  - `selected?: boolean`: Draws a selection border around the card.
  - `tilt?: boolean`: Tilts the card subtly toward the pointer on hover. Set to `false` inside lists.
