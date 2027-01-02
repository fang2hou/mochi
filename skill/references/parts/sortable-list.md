# sortable-list

Rows one puts in order by a grip, with a mouse, a finger or the keyboard. Give it `items`, their `itemKey` and `itemName`, and take the new order from `onItemsChange`; the children render what stands in a row, with the place it has at the moment. A name takes `flex: 1`, and compact buttons and a small switch stand directly beside it. `isFixed` keeps a row in its place.

Not for: records sorted by a column (`data-table`), an order worked out from what counts to somebody (`ranked-choice`), or rows that only open an item (`list`).

```sh
npx @fang2hou/mochi@latest add sortable-list
```

Files: `sortable-list.tsx`, `sortable-list.css`. Comes with: `announcement`, `button`, `edge-scroll`, `glide`, `icon`, `locale`, `part`, `pointer-drag`, `presence`, `sort-order`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `SortableList`: plus the props of `<div>`
  - `label: string`: The accessible name of the list.
  - `items: readonly Item[]`: The items in their present order.
  - `itemKey: (item: Item) => string`: Returns the key of an item, which stays the same wherever it goes.
  - `itemName: (item: Item) => string`: Returns the name of an item, by which its grip and its moves are announced.
  - `isFixed?: (item: Item) => boolean`: Returns whether an item keeps its place. It has a pin instead of a grip, and the others pass over it.
  - `onItemsChange: (items: Item[]) => void`: Called with all items in their new order once a row has been dropped at another place.
  - `children: (item: Item, index: number) => ReactNode`: Renders what stands in a row. `index` is the place the row has at the moment, also while one is dragged.
  - `words?: Partial<SortableListWords>`: Overrides the default texts for the grips and the announcements.

## Types

- `SortableListWords`: `{ move: (name: string) => string; help: string; fixed: string; place: (name: string, place: number, count: number) => string; dropped: (name: string, place: number, count: number) => string; back: (name: string, place: number, count: number) => string }`

## Sample

```tsx
import { SortableList } from "./sortable-list";

<SortableList
  label="Agenda"
  items={topics}
  itemKey={({ id }) => id}
  itemName={({ title }) => title}
  onItemsChange={setTopics}
  style={{ width: 360 }}
>
  {({ title, length }) => (
    <>
      <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
      <span
        className="ui-tabular"
        style={{
          color: "var(--color-text-3)",
          fontSize: "var(--text-note)",
          whiteSpace: "nowrap",
        }}
      >
        {length}
      </span>
    </>
  )}
</SortableList>;
```
