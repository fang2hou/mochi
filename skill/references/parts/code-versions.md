# code-versions

Code in several languages (`CodeVersions`) or a command for several package managers (`CommandVersions`), chosen at the top; the height stays the same, and blocks with one `storageKey` share the choice.

Not for: different files (`tabs` around a `code-block` each).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz code-versions
```

Files: `code-versions.tsx`, `code-versions.css`. Comes with: `code-block`, `content-transition`, `copy-button`, `icon`, `part`, `remembered`, `segmented-control`, `text-morph`. npm: `lucide-react@^1.91.0`.

## Components

- `CodeVersions`: `maxRows?: number`, `versions: readonly CodeVersion[]`, `label: string`, `copyLabel?: string`, `value?: string`, `onValueChange?: (value: string) => void`, `storageKey?: string`; plus the props of `<figure>`
  - `maxRows`: Higher code scrolls inside.
  - `label`: What one chooses between, for a screen reader.
  - `value`: The version that is shown, where the app keeps it. Otherwise the first one is until another is chosen.
  - `storageKey`: Remembers the choice in this browser under this name, for all blocks of code that have it.
- `CommandVersions`: `versions: readonly CodeVersion[]`, `label: string`, `copyLabel?: string`, `value?: string`, `onValueChange?: (value: string) => void`, `storageKey?: string`; plus the props of `<div>`
  - `label`: What one chooses between, for a screen reader.
  - `value`: The version that is shown, where the app keeps it. Otherwise the first one is until another is chosen.
  - `storageKey`: Remembers the choice in this browser under this name, for all blocks of code that have it.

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
