# command

Command palette: search across an app’s actions, pages, and records, inline or in a `CommandDialog` with `hotkey`. `CommandItem` takes `keywords`, `shortcut`, and `page` to open a `CommandPage`; `useRecentCommands` keeps the latest choices. On a phone the dialog fills the screen; no phone has the key, so a visible button opens it too, with `Shortcut` as its `trailing`. For server search, pass `shouldFilter={false}` and `loading` on the list. The list keeps its height whatever is found, and matching ignores case, accents, character width, and kana script.

Not for: picking a form value (`combobox`), or a few actions on one thing (`menu`).

```sh
npx @fang2hou/mochi@latest add command
```

Files: `command.tsx`, `command.css`. Comes with: `button`, `content-transition`, `dialog`, `icon`, `is-composing`, `kbd`, `option-list`, `part`, `press`, `remembered`, `skeleton`, `skeleton-shape`, `text-match`, `ui-text`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Command`: `value?: string`, `defaultValue?: string`, `onValueChange?: (value: string) => void`, `shouldFilter?: boolean`, `label?: string`; plus the props of `<div>`
  - `value`: What is searched for.
  - `shouldFilter`: Off where a server finds the rows.
- `CommandInput`: `backLabel?: string`, `className?: string`; plus the props of Base UI [`Autocomplete.Input`](https://base-ui.com/react/components/autocomplete#input)
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `CommandList`: `children: ReactNode`, `loading?: boolean`, `label?: string`; plus the props of `<div>`
  - `loading`: The rows are on their way. What takes a moment shows a skeleton in their place.
- `CommandEmpty`: plus the props of `<div>`
- `CommandPage`: `name: string`, `children: ReactNode`
- `CommandGroup`: `heading?: ReactNode`, `hideOnSearch?: boolean`, `className?: string`; plus the props of Base UI [`Autocomplete.Group`](https://base-ui.com/react/components/autocomplete#group)
  - `hideOnSearch`: Only there before anything is typed, such as what was used last, which its own group has as well.
- `CommandSeparator`: plus the props of `<div>`
- `CommandItem`: `value?: string`, `keywords?: readonly string[]`, `onSelect?: () => void`, `page?: string`, `closeOnSelect?: boolean`, `icon?: LucideIcon`, `description?: ReactNode`, `shortcut?: readonly string[]`; plus the props of Base UI [`Autocomplete.Item`](https://base-ui.com/react/components/autocomplete#item)
  - `value`: What is searched, where the content is more than a text.
  - `keywords`: Other words one may look for.
  - `page`: Opens the `CommandPage` of this name.
  - `closeOnSelect`: A dialog closes behind it, unless it opens a page.
  - `shortcut`: Keys that do the same without the palette, as for `Shortcut`.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `CommandShortcut`
- `CommandDialog`: `onOpenChange?: (open: boolean) => void`, `hotkey?: string`, `label?: string`, `className?: string`, `children: ReactNode`, `locked?: boolean`; plus the props of Base UI [`Dialog.Root`](https://base-ui.com/react/components/dialog#root)
  - `hotkey`: Opens and closes it with ⌘ on Apple devices and Ctrl elsewhere. A phone has no such key, so a button opens it too.
  - `children`: A `Command`.
  - `locked`: Neither Escape nor a close button closes it; only `open` does.

Also exports: `useRecentCommands( key: string, limit = 3, ): readonly [recent: readonly string[], add: (command: string) => void]`.

## Sample

```tsx
<CommandDialog hotkey="k">
  <Command>
    <CommandInput />
    <CommandList>
      <CommandEmpty />
      <CommandGroup heading="Go to">
        <CommandItem onSelect={openCalendar}>Calendar</CommandItem>
        <CommandItem page="theme">Change appearance</CommandItem>
      </CommandGroup>
      <CommandPage name="theme">
        <CommandItem onSelect={useDark}>Dark</CommandItem>
      </CommandPage>
    </CommandList>
  </Command>
</CommandDialog>
```
