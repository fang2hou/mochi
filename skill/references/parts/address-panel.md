# address-panel

Renders the panel below `address-places` with the pressable place names of the active level.

```sh
npx @fang2hou/mochi@latest add address-panel
```

Files: `address-panel.tsx`, `address-panel.css`. Comes with: `address`, `button`, `content-transition`, `icon`, `option-list`, `part`, `scroll-area`, `skeleton`, `skeleton-shape`. npm: `lucide-react@^1.91.0`.

## Components

- `AddressPanel`
  - `id: string`: The id of the list, by which the field that controls it refers to it.
  - `label: string`: The name of the list; without it the place whose level is shown names it.
  - `language: string`: The language the names are written in, as a tag such as `ja`.
  - `stage: string`: Names the level; the list of another one fades over in the same room.
  - `groups: readonly AddressChoices[]`: The places to choose from, in groups where there are several kinds.
  - `active?: number`: The index of the choice the arrow keys have reached, counted over all groups.
  - `chosen?: string`: The name that is already chosen on this level; it has the tick.
  - `isLoading: boolean`: Shows a skeleton in place of the names while they are on their way.
  - `notice?: ReactNode`: Stands in place of the names, such as an error or that nothing was found.
  - `onActive: (index: number | undefined) => void`: Called with the index of the choice that is pointed at, or `undefined` once the pointer has left.
  - `onChoose: (choice: AddressChoice, pressed: DOMRect) => void`: Called with the choice and the box of its name on the screen, from which the name can move on.
- `AddressPanelError`
  - `children: ReactNode`: What went wrong, in a short sentence.
  - `action: string`: The text of the button that tries again.
  - `onRetry: () => void`: Called when the button is pressed, to ask for the names again.

Also exports: `nameBox`.

## Types

- `AddressChoices`: `{ heading?: string; headingIsText?: boolean; inRows?: boolean; choices: readonly AddressChoice[] }`
- `AddressChoice`: `{ path: AddressPath; shown: number; label?: string; writesOn?: boolean }`
- `AddressPath`: `readonly AddressPlace[]`
