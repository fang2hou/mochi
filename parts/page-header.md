# page-header

Top bar of a screen: current location, title, and actions.

```sh
npx @fang2hou/mochi@latest add page-header
```

Files: `page-header.tsx`, `page-header.css`. Comes with: `button`, `header-layout`, `icon`, `inline-edit`, `marked-text`, `part`, `skeleton`, `ui-text`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `PageHeader`: plus the props of `<header>`
- `PageHeaderNav`: plus the props of `<nav>`
- `PageHeaderActions`: plus the props of `<div>`
- `PageTitle`: plus the props of `<div>`
  - `icon?: LucideIcon`: Leading icon shown before the page title.
  - `title: string | undefined`: The page title, or `undefined` to show a loading skeleton.
  - `placeholder?: string`: Placeholder text shown when the title is empty.
  - `status?: ReactNode`: Trailing status element such as a badge, kept intact even when the title truncates.
  - `onRename?: (title: string) => void`: Called with the updated title, enabling inline renaming when provided.
  - `renameLabel?: string`: Overrides the default label of the rename button.
  - `fieldLabel?: string`: Overrides the default text for the accessible name of the title input.
  - `maxLength?: number`: Maximum number of characters allowed in the title.

## Sample

```tsx
import { BookOpen } from "lucide-react";
import { PageHeader, PageTitle } from "./page-header";

<PageHeader>
  <PageTitle icon={BookOpen} title="Docs" />
</PageHeader>;
```
