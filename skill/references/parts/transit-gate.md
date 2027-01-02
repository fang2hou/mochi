# transit-gate

The moment of touching a ticket gate: a card held to the reader, its answer, and the way opening. Your app sets `state`.

```sh
npx @fang2hou/mochi@latest add transit-gate
```

Files: `transit-gate.tsx`, `transit-gate.css`. Comes with: `part`, `small-mochi`, `text-morph`.

## Components

- `TransitGate`: plus the props of `<div>`
  - `state: TransitGateState`: Gate status: `closed`, `touching` while reading the card, `open`, or `refused`.
  - `text: string`: Primary gate display message: ready prompt, deducted fare, or rejection reason.
  - `note?: string`: Secondary display line, such as the remaining card balance.
  - `children: ReactNode`: The `TransitCard` tapped against the gate.

## Types

- `TransitGateState`: `"closed" | "touching" | "open" | "refused"`
