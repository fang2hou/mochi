# address-panel

Renders the panel below `address-places` with the pressable place names of the active level.

```sh
npx @fang2hou/mochi@latest add address-panel
```

Files: `address-panel.tsx`, `address-panel.css`. Comes with: `address`, `button`, `content-transition`, `icon`, `option-list`, `part`, `scroll-area`, `skeleton`, `skeleton-shape`. npm: `lucide-react@^1.91.0`.

## Components

- `AddressPanel`
  - `id: string`: The HTML id of the list element, referenced by the controlling input.
  - `label: string`: The accessible label of the list. Defaults to the name of the current administrative level.
  - `language: string`: The BCP 47 language tag for place names, such as `ja`.
  - `stage: string`: Identifies the current administrative level so transitioning to another level cross-fades in place.
  - `groups: readonly AddressChoices[]`: Available place options, grouped when multiple categories apply.
  - `active?: number`: The flat zero-based index of the keyboard-highlighted option across all groups.
  - `chosen?: string`: The currently selected place name at this level, marked with a checkmark.
  - `isLoading: boolean`: Shows skeleton placeholders while place options are loading.
  - `notice?: ReactNode`: Replaces the option list with a status message, such as an error or empty state.
  - `onActive: (index: number | undefined) => void`: Called with the hovered option index, or `undefined` when the pointer leaves.
  - `onChoose: (choice: AddressChoice, pressed: DOMRect) => void`: Called with the selected option and its bounding rectangle on screen to animate the label transition.
- `AddressPanelError`
  - `children: ReactNode`: A brief message describing what went wrong.
  - `action: string`: The label of the retry button.
  - `onRetry: () => void`: Called when the retry button is pressed to reload the place options.

Also exports: `nameBox`.

## Types

- `AddressChoices`: `{ heading?: string; headingIsText?: boolean; inRows?: boolean; choices: readonly AddressChoice[] }`
- `AddressChoice`: `{ path: AddressPath; shown: number; label?: string; writesOn?: boolean }`
- `AddressPath`: `readonly AddressPlace[]`
