# avatar

A person’s photo or a drawn default avatar that stays the same for them; group with `AvatarGroup`.

```sh
npx @fang2hou/mochi@latest add avatar
```

Files: `avatar.tsx`, `avatar.css`. Comes with: `avatar-initials`, `avatar-mochi`, `part`. npm: `@base-ui/react@^1.10.0`. Built on Base UI [Avatar](https://base-ui.com/react/components/avatar).

## Components

- `AvatarFacesProvider`
  - `faces: AvatarFaces`: The drawings to choose from, by name: `{ ...mochiFaces, fox: <Fox /> }` adds one, and a set without `mochiFaces` replaces them.
  - `children: ReactNode`: Everything that is to use these drawings, such as the whole app.
- `Avatar`: plus the props of Base UI [`Avatar.Root`](https://base-ui.com/react/components/avatar#root)
  - `className?: string`: Adds classes to its outermost element.
  - `name?: string`: The name of the person, read out and written short where there is neither a picture nor a drawing.
  - `src?: string`: The address of the picture. Until it is loaded, and if it fails, the drawing stands there.
  - `identity?: string`: What stays the same about the person, such as an id. It chooses the drawing; without it the name does.
  - `face?: AvatarFace`: The name of one drawing, instead of the one chosen by `identity`.
  - `variant?: "face" | "name"`: What stands there without a picture: `face` a drawing, `name` the short name, for where no name stands near.
  - `size?: AvatarSize`: From 24 to 48 px: `tiny`, `compact`, `small`, `regular` and `large`. `large` is for a page about the person.
  - `tone?: AvatarTone`: The colour of the ground behind the letters, for a person or thing in a state; `ai` is for an agent.
- `AvatarImage`: plus the props of Base UI [`Avatar.Image`](https://base-ui.com/react/components/avatar#image)
  - `className?: string`: Adds classes to its outermost element.
- `AvatarFallback`: plus the props of Base UI [`Avatar.Fallback`](https://base-ui.com/react/components/avatar#fallback)
  - `className?: string`: Adds classes to its outermost element.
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
