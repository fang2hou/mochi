# card-face

The shared body of `payment-card` and `transit-card`: proportions, a ground derived from one color, slight tilt, and the turn to its back.

Not for: a content card (`card`).

```sh
npx @fang2hou/mochi@latest add card-face
```

Files: `card-face.tsx`, `card-face.css`. Comes with: `glide`, `part`.

## Components

- `CardFace`: plus the props of `<div>`
  - `size?: "regular" | "mini"`: `mini` is a small card for a row of a list, without the details; `regular` fills its box.
  - `back?: ReactNode`: What is on the back. Without it the card has none and cannot turn.
  - `turned?: boolean`: Turns the card over and shows its back.
  - `color?: string`: The colour of whoever gives out the card. It is toned so that what is written on the card can always be read.
  - `selected?: boolean`: Draws a line around the card that has been chosen.
  - `tilt?: boolean`: Lets the card lean a little towards the pointer. Turn it off in a list.
