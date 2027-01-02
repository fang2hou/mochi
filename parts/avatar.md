# avatar

A person’s photo or a drawn default avatar that stays the same for them; group with `AvatarGroup`.

```sh
npx @fang2hou/mochi@latest add avatar
```

Files: `avatar.tsx`, `avatar.css`. Comes with: `avatar-initials`, `avatar-mochi`, `part`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Avatar](https://base-ui.com/react/components/avatar).

## Components

- `AvatarFacesProvider`
  - `faces: AvatarFaces`: Named avatar illustrations available to descendants: `{ ...mochiFaces, fox: <Fox /> }` extends the built-in set, while omitting `mochiFaces` replaces it.
  - `children: ReactNode`: Descendant elements that consume the provided illustrations, such as the root app.
- `Avatar`: plus the props of Base UI [`Avatar.Root`](https://base-ui.com/react/components/avatar#root)
  - `className?: string`: Adds CSS classes to the root element.
  - `name?: string`: The person's full name, read by screen readers and abbreviated to initials when no image or illustration is shown.
  - `src?: string`: The image URL; falls back to the illustration while loading or on error.
  - `identity?: string`: A stable identifier, such as a user ID, used to deterministically pick an illustration. Defaults to hashing the name.
  - `face?: AvatarFace`: Selects a specific illustration by name, overriding `identity`.
  - `variant?: "face" | "name"`: The fallback style when no image is available: `face` shows an illustration, and `name` shows initials. Use `name` when the person's name is not displayed nearby.
  - `size?: AvatarSize`: The avatar dimensions from 24 to 48 px (`tiny`, `compact`, `small`, `regular`, or `large`). Use `large` on profile pages.
  - `tone?: AvatarTone`: The background color behind initials to reflect status or role; use `ai` for agents.
- `AvatarImage`: plus the props of Base UI [`Avatar.Image`](https://base-ui.com/react/components/avatar#image)
  - `className?: string`: Adds CSS classes to the root element.
- `AvatarFallback`: plus the props of Base UI [`Avatar.Fallback`](https://base-ui.com/react/components/avatar#fallback)
  - `className?: string`: Adds CSS classes to the root element.
- `AvatarGroup`: plus the props of `<span>`

## Types

- `AvatarFaces`: `Readonly<Record<string, ReactNode>>`
- `AvatarFace`: `MochiFace | (string & {})`
- `MochiFace`: `keyof typeof drawings`
- `AvatarSize`: `"tiny" | "compact" | "small" | "regular" | "large"`
- `AvatarTone`: `"neutral" | "accent" | "success" | "warning" | "danger" | "ai"`

## Sample

```tsx
import { Avatar, AvatarFacesProvider } from "./avatar";

<AvatarFacesProvider faces={ownFaces}>
  <div
    style={{
      display: "flex",
      flexWrap: "wrap",
      justifyContent: "center",
      gap: "var(--space-12)",
    }}
  >
    <span style={column}>
      <Avatar size="large" name="Maya Reed" identity="maya" />
      From ID
    </span>
    <span style={column}>
      <Avatar size="large" name="Owen Clarke" face="matcha" />
      Chosen
    </span>
    <span style={column}>
      <Avatar size="large" name="Ines Duarte" face="cookie" />
      Your own
    </span>
  </div>
</AvatarFacesProvider>;
```
