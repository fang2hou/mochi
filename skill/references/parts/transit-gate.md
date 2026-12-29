# transit-gate

The moment of touching a ticket gate: a card held to the reader, its answer, and the way opening. Your app sets `state`.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz transit-gate
```

Files: `transit-gate.tsx`, `transit-gate.css`. Comes with: `part`, `small-mochi`, `text-morph`.

## Components

- `TransitGate`: `state: TransitGateState`, `text: string`, `note?: string`, `children: ReactNode`; plus the props of `<div>`
  - `text`: What the gate says: that it waits, the fare, or why it stays closed.
  - `children`: The card that is held to it, a `TransitCard`.

## Types

- `TransitGateState`: `"closed" | "touching" | "open" | "refused"`
