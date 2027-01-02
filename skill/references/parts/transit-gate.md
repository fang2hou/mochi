# transit-gate

The moment of touching a ticket gate: a card held to the reader, its answer, and the way opening. Your app sets `state`.

```sh
npx @fang2hou/mochi@latest add transit-gate
```

Files: `transit-gate.tsx`, `transit-gate.css`. Comes with: `part`, `small-mochi`, `text-morph`.

## Components

- `TransitGate`: plus the props of `<div>`
  - `state: TransitGateState`: What the gate does: `closed`, `touching` while the card is read, `open`, or `refused`.
  - `text: string`: What the gate says: that it waits, the fare, or why it stays closed.
  - `note?: string`: A second, quieter line, such as what is left on the card.
  - `children: ReactNode`: The card that is held to the gate, a `TransitCard`.

## Types

- `TransitGateState`: `"closed" | "touching" | "open" | "refused"`
