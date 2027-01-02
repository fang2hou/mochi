# command

Command palette: search across an app’s actions, pages, and records, inline or in a `CommandDialog` with `hotkey`. `CommandItem` takes `keywords`, `shortcut`, and `page` to open a `CommandPage`; `useRecentCommands` keeps the latest choices. On a phone the dialog fills the screen; no phone has the key, so a visible button opens it too, with `Shortcut` as its `trailing`. For server search, pass `shouldFilter={false}` and `loading` on the list. The list keeps its height whatever is found, and matching ignores case, accents, character width, and kana script.

Not for: picking a form value (`combobox`), or a few actions on one thing (`menu`).

```sh
npx @fang2hou/mochi@latest add command
```

Files: `command.tsx`, `command.css`. Comes with: `button`, `content-transition`, `dialog`, `icon`, `is-composing`, `kbd`, `option-list`, `part`, `press`, `remembered`, `skeleton`, `skeleton-shape`, `text-match`, `ui-text`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`, `lucide-react@^1.91.0`.

## Components

- `Command`: plus the props of `<div>`
  - `value?: string`: The controlled search query.
  - `defaultValue?: string`: The initial search query, when uncontrolled.
  - `onValueChange?: (value: string) => void`: Called with the next value whenever the selection changes.
  - `shouldFilter?: boolean`: Filters items client-side against the query. Set to `false` when filtering on the server.
  - `label?: string`: Overrides the default accessible name.
- `CommandInput`: plus the props of Base UI [`Autocomplete.Input`](https://base-ui.com/react/components/autocomplete#input)
  - `backLabel?: string`: Overrides the default label of the button that returns to the previous page.
  - `className?: string`: Adds CSS classes to the root element.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `CommandList`: plus the props of `<div>`
  - `children: ReactNode`: Groups, items, nested pages, and a `CommandEmpty` fallback for zero matches.
  - `loading?: boolean`: Marks results as loading, displaying skeleton rows if fetching takes more than a moment.
  - `label?: string`: Overrides the default accessible name.
- `CommandEmpty`: plus the props of `<div>`
- `CommandPage`
  - `name: string`: Unique page identifier referenced by an item's `page` prop.
  - `children: ReactNode`: Items and groups rendered when this nested page is active.
- `CommandGroup`: plus the props of Base UI [`Autocomplete.Group`](https://base-ui.com/react/components/autocomplete#group)
  - `heading?: ReactNode`: Section heading displayed above the group's items.
  - `hideOnSearch?: boolean`: Hides the group once a search query is entered. Use it for recent items.
  - `className?: string`: Adds CSS classes to the root element.
- `CommandSeparator`: plus the props of `<div>`
- `CommandItem`: plus the props of Base UI [`Autocomplete.Item`](https://base-ui.com/react/components/autocomplete#item)
  - `value?: string`: Searchable text value used when the item's children are non-text elements.
  - `keywords?: readonly string[]`: Additional search terms that match this item.
  - `onSelect?: () => void`: Called when the item is clicked or activated with Enter.
  - `page?: string`: Target `CommandPage` identifier opened when this item is selected.
  - `closeOnSelect?: boolean`: Closes the enclosing dialog upon selection. Defaults to `true` unless the item navigates to a `page`.
  - `icon?: LucideIcon`: Icon displayed before the item label.
  - `description?: ReactNode`: Muted secondary text shown below the label.
  - `shortcut?: readonly string[]`: Keyboard shortcut keys displayed at the end of the row, formatted like `Shortcut`.
  - `disabled?: boolean`, from Base UI: Whether the component should ignore user interaction.
- `CommandShortcut`
- `CommandDialog`: plus the props of Base UI [`Dialog.Root`](https://base-ui.com/react/components/dialog#root)
  - `onOpenChange?: (open: boolean) => void`: Called with the next open state when the dialog opens or closes.
  - `hotkey?: string`: Key combined with ⌘ on Apple platforms or Ctrl elsewhere to toggle the dialog; pair with a visible trigger button for touch devices.
  - `label?: string`: Overrides the default accessible name.
  - `className?: string`: Adds CSS classes to the root element.
  - `children: ReactNode`: The `Command` palette rendered inside the dialog.
  - `locked?: boolean`: Prevents closing with Escape or the close button, so only `open` can close it. Use it for steps that must be completed.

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
