# error-banner

Section-level error message and next step: a strong `Notice` in the danger tone.

Not for: informational callouts (`notice`), or field errors (`field`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz error-banner
```

Files: `error-banner.tsx`. Comes with: `notice`.

## Components

- `ErrorBanner`: `children?: ReactNode`, `action?: ReactNode`, `title?: ReactNode`, `flush?: boolean`; plus the props of `<div>` and `render`
  - `children`: What failed, in one short sentence, or what to do about it below a `title`.
  - `title`: A text of more than a line or two should have one.
  - `flush`: From edge to edge of what it stands in, such as a bar over a page: no corners, and only a line below.

## Sample

```tsx
<ErrorBanner action={<Button size="compact">Try again</Button>}>
  Failed to load usage
</ErrorBanner>
```
