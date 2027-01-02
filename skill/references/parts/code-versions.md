# code-versions

Code in several languages (`CodeVersions`) or a command for several package managers (`CommandVersions`), chosen at the top; the height stays the same, and blocks with one `storageKey` share the choice.

Not for: different files (`tabs` around a `code-block` each).

```sh
npx @fang2hou/mochi@latest add code-versions
```

Files: `code-versions.tsx`, `code-versions.css`. Comes with: `code-block`, `content-transition`, `copy-button`, `icon`, `part`, `remembered`, `segmented-control`, `text-morph`. npm: `lucide-react@^1.91.0`.

## Components

- `CodeVersions`: plus the props of `<figure>`
  - `maxRows?: number`: The greatest height in lines. Longer code scrolls inside.
  - `versions: readonly CodeVersion[]`: The same code in its versions, each with its name and its text.
  - `label: string`: What one chooses between, such as languages, for a screen reader.
  - `copyLabel?: string`: Your own words for the button that copies.
  - `value?: string`: The version that is shown, where the app keeps it. Otherwise the first one is shown until another is chosen.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `storageKey?: string`: Remembers the choice in this browser under this name, for all blocks of code that have the same.
- `CommandVersions`: plus the props of `<div>`
  - `versions: readonly CodeVersion[]`: The same code in its versions, each with its name and its text.
  - `label: string`: What one chooses between, such as languages, for a screen reader.
  - `copyLabel?: string`: Your own words for the button that copies.
  - `value?: string`: The version that is shown, where the app keeps it. Otherwise the first one is shown until another is chosen.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `storageKey?: string`: Remembers the choice in this browser under this name, for all blocks of code that have the same.

## Types

- `CodeVersion`: `{ value: string; label: string; icon?: LucideIcon; iconColor?: IconColor; code: string; children?: ReactNode }`
- `IconColor`: `Hex | readonly [Hex, Hex, ...Hex[]] | "theme"`

## Sample

```tsx
<CodeVersions
  label="Create an invoice"
  storageKey="code-language"
  versions={[
    { value: "curl", label: "cURL", code: curl },
    { value: "python", label: "Python", code: python },
  ]}
/>
```
