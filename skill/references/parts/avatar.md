# avatar

A person’s photo or a drawn default avatar that stays the same for them; group with `AvatarGroup`.

```sh
npx @fang2hou/mochi@latest add avatar
```

Files: `avatar.tsx`, `avatar.css`. Comes with: `avatar-initials`, `avatar-mochi`, `part`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Avatar](https://base-ui.com/react/components/avatar).

## Components

- `AvatarFacesProvider`: `faces: AvatarFaces`, `children: ReactNode`
  - `faces`: The drawings to choose from, by name: `{ ...mochiFaces, fox: <Fox /> }` adds one, and a set without `mochiFaces` replaces them.
- `Avatar`: `className?: string`, `name?: string`, `src?: string`, `identity?: string`, `face?: AvatarFace`, `variant?: "face" | "name"`, `size?: AvatarSize`, `tone?: AvatarTone`; plus the props of Base UI [`Avatar.Root`](https://base-ui.com/react/components/avatar#root)
  - `identity`: What stays the same about the person, such as an id: it chooses the drawing shown without a picture. Without it the name does.
  - `face`: One drawing by its name instead.
  - `variant`: `name` writes the short name in place of a drawing, for where no name stands near and it has to be read.
- `AvatarImage`: `className?: string`; plus the props of Base UI [`Avatar.Image`](https://base-ui.com/react/components/avatar#image)
- `AvatarFallback`: `className?: string`; plus the props of Base UI [`Avatar.Fallback`](https://base-ui.com/react/components/avatar#fallback)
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
