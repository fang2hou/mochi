# page

Full-viewport multi-column screen layout; use `CenteredPage` for a single centered card.

```sh
npx @fang2hou/mochi@latest add page
```

Files: `page.tsx`, `page.css`. Comes with: `part`, `scroll-area`.

## Components

- `Page`: plus the props of `<div>`
- `PageBody`: plus the props of `<div>` and `render`
  - `columns?: string`: Side-by-side pane track sizes as `grid-template-columns`.
  - `minColumnWidth?: "narrow" | "regular" | "wide"`: Minimum pane width before stacking vertically: `narrow` is 180 px, `regular` is 240 px, and `wide` is 320 px.
- `PageColumn`: plus the props of `<div>`
- `CenteredPage`: plus the props of `<main>`

## Sample

```tsx
import { FolderOpen } from "lucide-react";
import { Card, CardHeader, CardTitle } from "./card";
import { Page, PageBody } from "./page";
import { PageHeader, PageTitle } from "./page-header";

<Page>
  <PageHeader>
    <PageTitle icon={FolderOpen} title="Spring launch" />
  </PageHeader>
  <PageBody>
    <Card>
      <CardHeader>
        <CardTitle>Notes</CardTitle>
      </CardHeader>
      The launch is scheduled for Mar 10.
    </Card>
  </PageBody>
</Page>;
```
