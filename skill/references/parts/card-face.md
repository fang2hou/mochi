# card-face

The shared body of `payment-card` and `transit-card`: proportions, a ground derived from one color, slight tilt, and the turn to its back.

Not for: a content card (`card`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz card-face
```

Files: `card-face.tsx`, `card-face.css`. Comes with: `glide`, `part`.

## Components

- `CardFace`: `size?: "regular" | "mini"`, `back?: ReactNode`, `turned?: boolean`, `color?: string`, `selected?: boolean`, `tilt?: boolean`; plus the props of `<div>`
  - `color`: The colour of whoever gives out the card, a token or their own. Only its hue and a part of its strength are taken, so what is written on the card can be read on either side.
  - `selected`: A line around the card that has been chosen.
  - `tilt`: Leans a little towards the pointer. Off in a list.
