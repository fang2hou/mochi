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
  - `icon?: LucideIcon`: The icon of the page, before its title.
  - `title: string | undefined`: The name of the page. `undefined` shows a skeleton while it loads.
  - `placeholder?: string`: What stands there while the title is empty.
  - `status?: ReactNode`: Beside the title, such as a badge. It stays whole while the title is cut.
  - `onRename?: (title: string) => void`: Called with the new title. With it the title can be edited in its place.
  - `renameLabel?: string`: Your own words for the button that begins to rename.
  - `fieldLabel?: string`: Your own words for the field for the new title, for a screen reader.
  - `maxLength?: number`: The greatest number of characters the title may have.

## Sample

```tsx
import { BookOpen } from "lucide-react";
import { PageHeader, PageTitle } from "./page-header";

<PageHeader>
  <PageTitle icon={BookOpen} title="Docs" />
</PageHeader>;
```
