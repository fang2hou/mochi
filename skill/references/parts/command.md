# command

Command palette: search across an app’s actions, pages, and records, inline or in a `CommandDialog` with `hotkey`. `CommandItem` takes `keywords`, `shortcut`, and `page` to open a `CommandPage`; `useRecentCommands` keeps the latest choices. On a phone the dialog fills the screen; no phone has the key, so a visible button opens it too, with `Shortcut` as its `trailing`. For server search, pass `shouldFilter={false}` and `loading` on the list. The list keeps its height whatever is found, and matching ignores case, accents, character width, and kana script.

Not for: picking a form value (`combobox`), or a few actions on one thing (`menu`).

```sh
npx @fang2hou/mochi@latest add command
```

Files: `command.tsx`, `command.css`. Comes with: `button`, `content-transition`, `dialog`, `icon`, `is-composing`, `kbd`, `option-list`, `part`, `press`, `remembered`, `skeleton`, `skeleton-shape`, `text-match`, `ui-text`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Command`: plus the props of `<div>`
  - `value?: string`: The text that is searched for, where the app keeps it.
  - `defaultValue?: string`: The text that is searched for at the beginning.
  - `onValueChange?: (value: string) => void`: Called with the new value whenever it changes.
  - `shouldFilter?: boolean`: Filters the rows by what is typed. Turn it off where a server finds them.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
- `CommandInput`: plus the props of Base UI [`Autocomplete.Input`](https://base-ui.com/react/components/autocomplete#input)
  - `backLabel?: string`: Your own words for the button that goes back to the page before.
  - `className?: string`: Adds classes to its outermost element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `CommandList`: plus the props of `<div>`
  - `children: ReactNode`: The groups, items and pages, and a `CommandEmpty` for when nothing fits.
  - `loading?: boolean`: Says that the rows are on their way. What takes a moment shows a skeleton in their place.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
- `CommandEmpty`: plus the props of `<div>`
- `CommandPage`
  - `name: string`: The name of the page, as an item has it in its `page`.
  - `children: ReactNode`: The rows that stand on this page.
- `CommandGroup`: plus the props of Base UI [`Autocomplete.Group`](https://base-ui.com/react/components/autocomplete#group)
  - `heading?: ReactNode`: The heading over its rows.
  - `hideOnSearch?: boolean`: Shows the group only before anything is typed, such as what was used last.
  - `className?: string`: Adds classes to its outermost element.
- `CommandSeparator`: plus the props of `<div>`
- `CommandItem`: plus the props of Base UI [`Autocomplete.Item`](https://base-ui.com/react/components/autocomplete#item)
  - `value?: string`: The text that is searched, where the content is more than a text.
  - `keywords?: readonly string[]`: Other words by which the row is found too.
  - `onSelect?: () => void`: Called when the row is pressed or chosen with Enter.
  - `page?: string`: The name of the `CommandPage` the row opens.
  - `closeOnSelect?: boolean`: Closes the dialog behind it. By itself it does so unless the row opens a `page`.
  - `icon?: LucideIcon`: The icon before the name.
  - `description?: ReactNode`: A second, quieter line below the name.
  - `shortcut?: readonly string[]`: The keys that do the same without the palette, as for `Shortcut`.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `CommandShortcut`
- `CommandDialog`: plus the props of Base UI [`Dialog.Root`](https://base-ui.com/react/components/dialog#root)
  - `onOpenChange?: (open: boolean) => void`: Called with the new state when the dialog opens or closes.
  - `hotkey?: string`: The letter that opens and closes it with ⌘ on Apple devices and Ctrl elsewhere. Offer a button as well, for a phone has no such key.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `className?: string`: Adds classes to its outermost element.
  - `children: ReactNode`: The `Command` that stands in the dialog.
  - `locked?: boolean`: Neither Escape nor a close button closes it, only `open` does. For a step that must be finished.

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
