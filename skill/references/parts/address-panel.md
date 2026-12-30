# address-panel

Renders the panel below `address-places` with the pressable place names of the active level.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz address-panel
```

Files: `address-panel.tsx`, `address-panel.css`. Comes with: `address`, `button`, `content-transition`, `icon`, `option-list`, `part`, `scroll-area`, `skeleton`, `skeleton-shape`. npm: `lucide-react@^1.91.0`.

## Components

- `AddressPanel`: `id: string`, `label: string`, `language: string`, `stage: string`, `groups: readonly AddressChoices[]`, `active?: number`, `chosen?: string`, `isLoading: boolean`, `notice?: ReactNode`, `onActive: (index: number | undefined) => void`, `onChoose: (choice: AddressChoice, pressed: DOMRect) => void`
  - `stage`: Names the level; another one fades over in the same room.
  - `chosen`: The piece of the path that belongs to this level.
  - `notice`: Stands in place of the names.
- `AddressPanelError`: `children: ReactNode`, `action: string`, `onRetry: () => void`

Also exports: `nameBox`.

## Types

- `AddressChoices`: `{ heading?: string; headingIsText?: boolean; inRows?: boolean; choices: readonly AddressChoice[] }`
- `AddressChoice`: `{ path: AddressPath; shown: number; label?: string; writesOn?: boolean }`
- `AddressPath`: `readonly AddressPlace[]`
