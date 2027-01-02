# breadcrumb

The path from the top level to the current page. Write every level: what does not fit folds in the middle into a menu by itself, and the current page (`BreadcrumbPage`) truncates last. Pass a router link through `render` on `BreadcrumbLink`.

Not for: steps of a process (`agent-steps`), or switching between sibling views (`tabs`).

```sh
npx @fang2hou/mochi@latest add breadcrumb
```

Files: `breadcrumb.tsx`, `breadcrumb.css`. Comes with: `button`, `crumb-fold`, `icon`, `menu`, `part`, `press`, `together`, `tooltip`, `ui-text`, `use-joined-ref`. npm: `lucide-react@^1.91.0`.

## Components

- `Breadcrumb`: plus the props of `<nav>`
  - `label?: string`: Overrides the default accessible name for the breadcrumb navigation.
- `BreadcrumbList`: plus the props of `<ol>`
  - `moreLabel?: string`: The accessible name of the button that expands collapsed breadcrumb items. Read by screen readers.
- `BreadcrumbItem`: plus the props of `<li>`
- `BreadcrumbLink`: plus the props of `<a>` and `render`
- `BreadcrumbPage`: plus the props of `<span>`

## Sample

```tsx
<Breadcrumb>
  <BreadcrumbList>
    <BreadcrumbItem>
      <BreadcrumbLink href="/">Home</BreadcrumbLink>
    </BreadcrumbItem>
    <BreadcrumbItem>
      <BreadcrumbPage>Members</BreadcrumbPage>
    </BreadcrumbItem>
  </BreadcrumbList>
</Breadcrumb>
```
