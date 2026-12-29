# avatar

A person’s photo, short name, or initials; group with `AvatarGroup`.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz avatar
```

Files: `avatar.tsx`, `avatar.css`. Comes with: `avatar-initials`, `part`. npm: `@base-ui/react@^1.10.0`.

## Components

- `Avatar`: `className?: string`, `name?: string`, `src?: string`, `size?: AvatarSize`, `tone?: AvatarTone`; plus the props of Base UI `Avatar.Root`
- `AvatarImage`: `className?: string`; plus the props of Base UI `Avatar.Image`
- `AvatarFallback`: `className?: string`; plus the props of Base UI `Avatar.Fallback`
- `AvatarGroup`: plus the props of `<span>`

## Types

- `AvatarSize`: `"tiny" | "compact" | "small" | "regular" | "large"`
- `AvatarTone`: `"neutral" | "accent" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Avatar } from "./avatar";

<Avatar name="Maya Reed" />;
```
