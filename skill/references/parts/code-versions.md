# code-versions

Code in several languages (`CodeVersions`) or a command for several package managers (`CommandVersions`), chosen at the top; the height stays the same, and blocks with one `storageKey` share the choice.

Not for: different files (`tabs` around a `code-block` each).

```sh
npx @fang2hou/mochi@latest add code-versions
```

Files: `code-versions.tsx`, `code-versions.css`. Comes with: `code-block`, `content-transition`, `copy-button`, `icon`, `part`, `remembered`, `segmented-control`, `text-morph`. npm: `lucide-react@^1.91.0`.

## Components

- `CodeVersions`: plus the props of `<figure>`
  - `maxRows?: number`: Maximum visible line count before scrolling vertically.
  - `versions: readonly CodeVersion[]`: Alternate variants of the snippet, each with a tab label and source string.
  - `label: string`: Accessible label for the variant switcher, such as programming language. Read by screen readers.
  - `copyLabel?: string`: Overrides the default label of the copy button.
  - `value?: string`: The controlled active variant key. Defaults to the first variant until the user switches tabs.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `storageKey?: string`: Local storage key syncing the selected variant across all blocks sharing this key in the browser.
- `CommandVersions`: plus the props of `<div>`
  - `versions: readonly CodeVersion[]`: Alternate variants of the snippet, each with a tab label and source string.
  - `label: string`: Accessible label for the variant switcher, such as programming language. Read by screen readers.
  - `copyLabel?: string`: Overrides the default label of the copy button.
  - `value?: string`: The controlled active variant key. Defaults to the first variant until the user switches tabs.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `storageKey?: string`: Local storage key syncing the selected variant across all blocks sharing this key in the browser.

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
