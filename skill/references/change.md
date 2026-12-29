# Change

The files belong to the project. Take the first step on this ladder that does the job; each one further down costs more at the next update.

| Step | What is to change                         | How                                                   | At an update             |
| ---- | ----------------------------------------- | ----------------------------------------------------- | ------------------------ |
| 1    | The whole range of colors                 | A theme, ready or made: [themes](themes.md)           | Write a made one again   |
| 1    | A color, radius, size or time, everywhere | Set the token in a sheet of the project               | Nothing to do            |
| 2    | One part in one place                     | A prop (`tone`, `size`), then `className` with a rule | Nothing to do            |
| 3    | The element a part is drawn as            | `render={<a href="…" />}`                             | Nothing to do            |
| 4    | One part everywhere, or how it works      | Edit the project's copy, as little as possible        | Merge that file          |
| 5    | Something every project should have       | Propose it to `fang2hou/mochi`                        | It comes with the update |

## Tokens

Never edit `tokens.css`. Write a sheet of the project's own, such as `src/theme.css`, and import it after the theme. A plain rule wins over the layers of mochi:

```css
:root,
.dark,
.light {
  --color-accent-ink: light-dark(#1f3b57, #b9d3ea);
  --color-accent-pressed: light-dark(#142a40, #d6e6f5);
}
```

- A color has a light and a dark side, and stands on all three selectors: a build for older browsers works `light-dark()` out where the token is written. In a project that stays light, one value on `:root` is enough.
- On gold (`.ui-gold-ground`, `Surface tone="accent"`) text, surfaces and controls have values of their own; a project that changes those tokens writes them there too: `.ui-gold-ground, .ui-surface-area[data-tone="accent"]`.

- The names stay; only values change. The names are in `tokens.css`.
- A role is a family: `--color-accent-ink` (text and solid fills), `-pressed`, `-tint` and `-fill` (grounds, the second for what is pressed), `-line` (outline). Change the members together, and check on both sides that text on them keeps a contrast of 4.5. The letters on a ground are a token too: `--color-on-solid` on solid fills, `--color-on-danger-solid` on `--color-danger-solid`, `--color-on-accent-tint`, `--color-on-accent-fill`, `--color-on-thumb` and the other `--color-on-…`.
- A button's radius is `--radius-tool` (10), times `--squircle-extent`. Change the plain number, not the product, and keep the group radius 4 larger. `--squircle-offset` belongs to the shape of the corner and stays.
- The corner of every block is `--radius-card` (16): cards, notices, code, dialogs and drawers follow it. `--radius-inside` (12) is that of a block, a large field or an option card inside another block; keep it between `--radius-tool` and `--radius-card`.
- The `--text-…` tokens have a second value under `@media (pointer: coarse)`. All of them grow by one ratio, 16 to 14, and `--leading-…`, the line of each size, goes along. A project that changes one writes both values in that ratio, and leaves `--text-body` at 16 px or more there.

## One place

```tsx
<Button tone="primary" className="checkout__pay">
  …
</Button>
```

```css
.checkout__pay {
  width: 240px;
}
```

A plain rule needs no `!important`. Do not aim at the inner classes of a part (`.ui-dialog__…`) from outside; if you have to, step 4 is the honest way. `check` names such a rule ([tailwind](tailwind.md#check)).

## The project's own copy

1. Commit first, so the change stands alone in the history.
2. Change only the lines you need; do not rename, reorder or format the file. Every line left alone is a line that merges by itself.
3. A new tone or size is a new rule and a new member of the type, beside the old ones:

   ```tsx
   export type ButtonTone = "primary" | /* … */ "ai" | "success-tint";
   ```

   ```css
   .ui-button--success-tint {
     background: var(--color-success-tint);
     color: var(--color-success);
   }
   ```

4. Commit with a message that says why. That is the note the next update needs.

## Take a later version

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz update --dry-run   # what would happen, file by file; writes nothing
bunx mochi@https://mochi.fang2hou.com/setup.tgz update
```

The command is written with `bunx`; [take](take.md#set-up-or-add-parts) has the form of the other package managers. It compares each file with all that it has been in mochi, so it also knows copies from before there was a record of them:

| The file                                                | What becomes of it                                                                |
| ------------------------------------------------------- | --------------------------------------------------------------------------------- |
| Unchanged here, also if only a formatter went over it   | Replaced by the later version                                                     |
| Changed here                                            | The later version is merged in and the change stays                               |
| Changed here in a place that mochi has changed too      | Both stand in the file between `<<<<<<<` and `>>>>>>>`; it is listed, exit code 1 |
| New and needed by a part that is here                   | Added                                                                             |
| No longer needed by any part nor named by the project   | Removed if it is unchanged                                                        |
| No longer in mochi, but named by the project or changed | Stays and is listed; it belongs to the project from now on                        |

It installs the npm packages that are missing or too old, and lists the [changes](changes.md) that ask for something in the project's own code. What it has merged can be had back from the history of the project; where a file was not committed, the one from before lies in `node_modules/.cache/mochi`.

1. Commit first, so the update stands alone in the history.
2. Resolve what is marked: the project's change is wanted, and so is the new version around it. A part whose change is now in mochi itself takes the new file whole.
3. Go through the changes it lists, run the type check and `bunx mochi@https://mochi.fang2hou.com/setup.tgz check`, and look at the parts in the browser.

### Former names

A part that has gone into another one keeps its old name for a while: the file is still there, does the same and says as `@deprecated` what to write now. New code takes the new name, and what is not used any more goes away with the next update.

<!-- BEGIN:former, written by `mise run registry` -->

| Former name       | Its file            | Now                                                                                   |
| ----------------- | ------------------- | ------------------------------------------------------------------------------------- |
| `Alternatives`    | `alternatives`      | Use `RadioGroup` of `radio-group`, with a `RadioTile` for each item.                  |
| `AmountChoice`    | `amount-choice`     | Use `RadioGroup` of `radio-group`, with a `RadioTile` for each sum and `formatMoney`. |
| `AnchoredPopover` | `anchored-popover`  | Use `Popover` of `popover`, with `anchor` on its `PopoverContent`.                    |
| `Checkpoint`      | `checkpoint`        | `Checkpoint` stands in `marker`.                                                      |
| `ElapsedMinutes`  | `elapsed-minutes`   | Use `ElapsedTime` of `elapsed-time`, with `unit="minutes"`.                           |
| `ErrorBanner`     | `error-banner`      | `ErrorBanner` stands in `notice`.                                                     |
| `SimpleSelect`    | `simple-select`     | Use `Select` of `select`, with `options`.                                             |
| `StableWidthText` | `stable-width-text` | Use `TextMorph` of `text-morph`, with `variants`.                                     |
| `TimeRangePicker` | `time-range-picker` | Use `TimePicker` of `time-picker`, with `mode="range"` and `inline`.                  |
| `ToggleGroup`     | `toggle-group`      | `ToggleGroup` stands in `toggle`.                                                     |

<!-- END:former -->

`mochi.json` beside the parts holds the commit they came from and their names. Commit it, and do not edit it.
