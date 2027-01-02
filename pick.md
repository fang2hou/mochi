# Pick

Start from what the person has to do, not from a part. [The catalogue](catalogue.md) has one line for each part, with what it is not for; the tables here settle the choices that are often made wrongly: [a whole screen or single parts](#a-whole-screen-or-single-parts), [the usual ones and those of a chat](#by-need), [shopping](#shopping-and-paying), [time](#dates-and-time), [checking an agent](#checking-what-an-agent-made), [forms](#forms-beyond-a-line-of-text) and [motion](#motion-in-a-part-of-your-own).

## A whole screen or single parts

Besides the parts there are whole screens put together from them, such as a checkout, a list of connected services or a settings page. They stand in the last table of [the catalogue](catalogue.md#screens), with their states.

| The task                                                                    | Take                                                                              |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------- |
| a new page that does what one of the screens is for                         | [the screen](take.md#take-a-whole-screen), then change it                         |
| a page the app has, which needs a control, a list or a dialog               | the parts it lacks                                                                |
| a page that shares only its frame with a screen, such as a list and details | the parts, by [the frames of pages](#frames-of-pages); read the screen as a model |
| a new app with several pages                                                | a screen for each page that fits, then one `Sidebar` or header around them        |

Take a screen for what it does, not for how it looks: one of which you would delete more than half costs more than the parts alone. Never add several to choose from; each brings its parts with it.

## By need

| Somebody has to…                       | Take                                                        | Not                                 |
| -------------------------------------- | ----------------------------------------------------------- | ----------------------------------- |
| choose one of 2 to 4 words             | `segmented-control`, with `shorten` where room is short     | `select`, `tabs`                    |
| choose one of 2 to 5 sentences         | `radio-group` with `FormControlLabel`                       | `segmented-control`                 |
| choose one of 5 to 20                  | `select`, from an array with `options`                      | `<select>`, `menu`                  |
| find one of many                       | `combobox`                                                  | `select`                            |
| choose a time of the day               | `time-picker`; a start and an end: `mode="range"`           | `select`, two `time-picker`s        |
| fill in several values, then send      | `form` with a `field` for each                              | a `div` with a state for each value |
| type a code from a message             | `code-input`                                                | an `input` for each digit           |
| turn a setting on, at once             | `switch` in a `FormControlLabel` with `controlAtEnd`        | `checkbox`                          |
| agree, or pick several, then send      | `checkbox` in a `FormControlLabel`                          | `switch`                            |
| keep a filter pressed                  | `toggle`, several: `ToggleGroup`                            | `chip`, `badge`                     |
| run a command out of several           | `menu`, and `context-menu` for the same                     | `select`                            |
| reach any action or page by typing     | `command`                                                   | `menu` with a search field          |
| finish something short before going on | `dialog`                                                    | `popover`                           |
| confirm what cannot be undone          | `ConfirmDialog` from `alert-dialog`                         | `window.confirm`, `dialog`          |
| see or set a detail beside its trigger | `popover`                                                   | `dialog`, `tooltip`                 |
| know the name of an icon button        | nothing: `IconButton` shows its `label`                     | `title`, `tooltip` around it        |
| know that the button worked            | `FeedbackButton` from `feedback`                            | `toast`                             |
| know what happened elsewhere, or undo  | `toast`                                                     | `alert-dialog`                      |
| know a lasting state of the page       | `notice`                                                    | `toast`                             |
| know what failed here, and go on       | `ErrorBanner` of `notice`; in a field, `FieldMessage error` | `toast`                             |
| wait while something is loading        | `skeleton` in a `content-transition`                        | an empty area, a lone spinner       |
| see other content in the same place    | `content-transition`, or `tabs`                             | a bare condition, which flashes     |
| know that something is being worked on | `spinner` with words, or `shimmer-text` alone               | both at once in every row           |
| see the state of a thing               | `badge`                                                     | colored text, a colored dot         |
| see its properties                     | `metadata` in a line, `chip`, or a column                   | words joined by `·`                 |
| open one of several records            | `list`                                                      | `table` with a link in each row     |
| put a few things in order by hand      | `sortable-list`                                             | `data-table`, buttons up and down   |
| sort, search or choose many records    | `data-table`                                                | `table` with buttons in its heads   |
| compare records by columns             | `table`                                                     | `list`                              |
| know where a page lies, and go up      | `breadcrumb`                                                | a back button alone                 |
| go through a long list page by page    | `pagination`                                                | `segmented-control`                 |
| see how figures change or compare      | `chart`; in a tile or a row its `Sparkline`                 | a `table` alone, a picture          |
| look through a few items side by side  | `carousel`                                                  | a row that moves by itself          |
| find the way through a website         | `navigation-menu`                                           | `menubar`, `menu`                   |
| reach every command of an editor       | `menubar`                                                   | `navigation-menu`                   |
| read an article or a long answer       | `prose`                                                     | a rule for each `p` and `ul`        |
| see where one is in a long page        | `page-contents`                                             | a `sidebar`, a `tabs` row           |
| go through pages with pages below      | `sidebar` with `SidebarBranch`                              | an `accordion` of links             |
| see what happened, entry by entry      | `timeline`                                                  | a `table`, one `message` each       |
| read code in the language one uses     | `code-versions`                                             | `tabs` around `code-block`s         |
| talk with an agent over many turns     | `chat-thread` with `message` in it                          | `scroll-area` with code to scroll   |
| start without knowing what to ask      | `suggestion`                                                | an example as a placeholder         |
| know a date or a state in the talk     | `marker`                                                    | a `message`, a `badge`              |
| write to an agent                      | `composer`                                                  | `textarea` with a button            |
| speak instead of typing                | `dictation` in a `composer`                                 | a dialog with a record button       |
| talk with an agent                     | `voice-conversation` in the place of the `chat-thread`      | a glowing ball, a `dialog`          |
| hear an answer                         | `read-aloud` in the `MessageActions`                        | a player with a time line           |
| write on while it answers              | `message-queue` above the `composer` with `onQueue`         | a locked field                      |
| ask the same thing in other words      | `EditableContent` from `message-editor`                     | a second message                    |
| read what an agent says                | `message`                                                   | `card` for each turn                |
| see what an agent does                 | `agent-steps`                                               | `progress`, a spinner alone         |
| follow what an agent thinks            | `reasoning`                                                 | gray text in the answer             |
| check one tool, command or helper      | `tool-call`, `terminal`, `sub-agent`                        | `accordion`, a raw log              |
| see what an agent intends to do        | `plan`                                                      | check boxes one cannot tick         |
| allow what an agent wants to do        | `approval`                                                  | `alert-dialog`                      |
| answer what an agent asks              | `questionnaire`                                             | several questions in a `message`    |
| answer an agent in words of their own  | `questionnaire` and `approval` as they are                  | an option その他 that opens a field |
| choose who answers, and how            | `model-picker`                                              | two `select` in the `composer`      |
| see how much room is left              | `context-meter`                                             | a number of tokens alone            |
| check what an agent changed            | `file-changes`                                              | `table` of paths                    |
| go back in a conversation              | `Checkpoint` of `marker`                                    | `alert-dialog` before it            |
| check where a statement comes from     | `citation`                                                  | a bare link at the end              |

## Shopping and paying

| Somebody has to…                          | Take                                                          | Not                                 |
| ----------------------------------------- | ------------------------------------------------------------- | ----------------------------------- |
| choose a size, a color or a time slot     | `RadioTile` from `radio-group`; sold out: `gone`              | `select`, a tile that disappears    |
| choose an address, or enter another       | `RadioTile` from `radio-group`, the last one with `other`     | a link below the tiles              |
| choose a round sum                        | `RadioTile` from `radio-group`, with `formatMoney`            | `slider`, `number-field`            |
| know what one thing costs                 | `price`, with `before`, `from` or `per`                       | a crossed-out number in a text      |
| find where the same thing is cheapest     | `price-offers`                                                | `table`, `radio-group`              |
| see what an order adds up to              | `order-summary`                                               | `metadata`, `stat-tile`             |
| take points, cards and codes off it       | `order-savings`, between `order-summary` and `payment-method` | a `field` for each                  |
| type a promo or gift code                 | `redeem-code`                                                 | `code-input`, `input` with a button |
| choose how to pay                         | `payment-method`                                              | `select`, a logo for each in a row  |
| see the card one types in, or a saved one | `payment-card`                                                | a picture of a card                 |
| show a member card at the till            | `member-card`; several: `CardWallet` from `till-card`         | `payment-card`                      |
| link a card to an account by its number   | `member-link`                                                 | `code-input`                        |
| choose, give or spend a gift card         | `gift-card`                                                   | `payment-card`                      |
| see the balance and trips of a fare card  | `transit-card`                                                | `payment-card`, `table`             |
| see where a parcel is                     | `step-track`                                                  | `progress`, `timeline`              |
| read or give stars                        | `rating`                                                      | `slider`, thumbs                    |

## Dates and time

| Somebody has to…                         | Take                                                  | Not                                |
| ---------------------------------------- | ----------------------------------------------------- | ---------------------------------- |
| give a date in a form                    | `date-picker`; a first and a last day: `mode="range"` | `<input type="date">`, two of them |
| see a month and choose in it             | `calendar`                                            | a `popover` where there is room    |
| find a time when several people are free | `availability`                                        | `calendar`, `time-picker`          |
| know who can come, and at what hour      | `attendee-list`                                       | `list`, `avatar`s alone            |
| read a date in words                     | `date-label`                                          | a date written by hand             |
| see how long something has been going on | `elapsed-time`                                        | `progress`                         |
| see a trip of a day with its gaps        | `trip-timeline`                                       | `timeline`, `step-track`           |
| keep a ticket or a room that is booked   | `booking-card`                                        | `card` with rows, `approval`       |

Parts that write a moment take `timeZone`. Without it the zone of the reader holds, which is right for a chat or a history; give it where the place counts, as for a departure.

## Checking what an agent made

| Somebody has to…                                | Take                                                    | Not                              |
| ----------------------------------------------- | ------------------------------------------------------- | -------------------------------- |
| check a value an agent filled in                | `agent-field`                                           | `input` with a `badge`           |
| go through the few values that are unsure       | `review-strip` above the `agent-field`s                 | `pagination`, `progress`         |
| see the place in the document it comes from     | `document-view`                                         | a link to the file               |
| read what was found in a document, fact by fact | `finding-list`                                          | `citation`, `prose`              |
| see where each sentence of a text comes from    | `traced-text`                                           | `citation` after every sentence  |
| settle two sources that contradict              | `source-conflict`                                       | `radio-group`                    |
| take another way of doing the same              | `RadioTile` from `radio-group`: `differences`, `reason` | `select`, `SelectItem`           |
| choose by what counts most                      | `ranked-choice`                                         | `radio-group`, `comparison`      |
| see two to four things by what differs          | `comparison`                                            | `table`                          |
| accept a change in a text                       | `proposed-change`                                       | `file-changes`, `approval`       |
| go back to an earlier text                      | `version-list`                                          | `marker`, `timeline`             |
| hear what was said, and find the moment         | `recording`                                             | `audio-visualizer`, `read-aloud` |

## Forms beyond a line of text

| Somebody has to…                    | Take                                             | Not                             |
| ----------------------------------- | ------------------------------------------------ | ------------------------------- |
| give a postal address               | `address-field`                                  | an `input` for each line        |
| give a number, with steps or a unit | `number-field`                                   | `<input type="number">`         |
| set a rough amount or a range       | `slider`                                         | `number-field`                  |
| give a key or a token to keep       | `secret-field`                                   | `input type="password"`         |
| hand over files                     | `file-drop`; in a chat the `composer` takes them | `<input type="file">`           |
| change a title where it stands      | `inline-edit`                                    | a `dialog` with one field       |
| search in what is on the page       | `search-field`                                   | `command`, `input` with an icon |

## Motion in a part of your own

| Something has to…                          | Take                                           | Not                           |
| ------------------------------------------ | ---------------------------------------------- | ----------------------------- |
| come and go                                | `presence`                                     | `{open && …}`                 |
| become other content                       | `content-transition`                           | two parts one after the other |
| become another word or number              | `text-morph`; from a known set with `variants` | `content-transition`          |
| mark what is chosen in a row, or in a list | `selection-indicator`, `list-highlight`        | a ground on each item         |

## Frames of pages

- **A screen of an app**: `Page` holds a `PageHeader` (`PageTitle`, `PageHeaderNav`, `PageHeaderActions`) and a `PageBody` with `columns`. Each column scrolls by itself: a `ScrollArea` around a `PageColumn` of `Card`s. Where a column would get less than `minColumnWidth`, they stand one under the other and scroll as one.
- **Settings**: one column, one `Card` for each subject. In a card, a `Field` for each value, and a `FormControlLabel` with `controlAtEnd` for each `Switch`. Things with one button each, such as connected apps or devices, are plain rows at the edge of the card and no `ListRow`: `Icon` with `sign`, the name and its note in `ui-ink-box min-w-0 flex-1`, the button. Two `Fieldset`s in one card stand further apart than the lines in each, `var(--space-12)`. Settings that take effect at once have no save button; the others share one `FeedbackButton` at the end of their card. Put it into a row of its own at the right; the buttons of a `CardFooter` share the whole width, which suits a small card.
- **Fields under each other**: `form` with a `Field` for each value and its `name`. It keeps the distances, gives `onFormSubmit` all values once they are right, and puts the `errors` it answers under their fields. Short fields that belong together stand in a `FormRow`, the buttons in `FormActions` with `FormSubmit` at the end. No state for each field, no `disabled` on the button until all is filled in, and no check of your own before sending: `required`, `type`, or `validate` of the `Field`. Each card, address, sign-in or code stands in a `Form` of its own: password managers fill all that stands in no form together, and share one number out among several fields for it.
- **Sign-in, not found, broken**: `CenteredPage` with one `Card size="large"`.
- **A preview whose width people change**, such as an example in documentation: `resizable-frame`, never `resize` of the browser. Panes of an app are `resizable`.
- **A list with its detail**: two columns, a `list` and a `Card`; on a narrow window the detail is a `drawer`. Where people like different widths, the two stand in a `resizable` group.

```tsx
<Page>
  <PageHeader>
    <PageTitle icon={Settings} title="設定" />
  </PageHeader>
  <PageBody columns="minmax(0, 640px)" style={{ justifyContent: "center" }}>
    <ScrollArea>
      <PageColumn>
        <Card>…</Card>
      </PageColumn>
    </ScrollArea>
  </PageBody>
</Page>
```

- **A picture, map or video that keeps its shape** has no part, for CSS says it in one line: `style={{ aspectRatio: "16 / 9" }}`, on an `img` with `objectFit: "cover"` beside it.

## How large a dialog

| `size`    | Width                    | For                                                               |
| --------- | ------------------------ | ----------------------------------------------------------------- |
| `small`   | 420                      | a short question, one field                                       |
| `regular` | 540                      | the usual task: a few fields, a short list                        |
| `large`   | 720                      | a form in groups, a list to choose from                           |
| `wide`    | 960                      | two columns: a list beside its content, settings beside a preview |
| `full`    | the window less a margin | settings with a navigation, an import with a preview, an editor   |

- Take the smallest one in which nothing is cramped. More text alone is no reason for a wider one: long lines read badly, and `DialogScroll` scrolls.
- On a phone `large`, `wide` and `full` are the whole screen.
- **What scrolls** between header and footer goes into `DialogScroll`. A table, a picture or columns that reach the edges go into `<DialogBody flush>`, with `columns` for a navigation or a preview at the side. No negative margins; what lies at the edge can take `--ui-dialog-padding`.
- **Content that changes** (tabs, steps, a preview): `fixedHeight`, so that the height stays. `full` always keeps it. `--ui-dialog-height` sets another one.
- Another width: `--ui-dialog-width` on a class of your own, only where none of the five fits.
- **A page instead** when people come back to it, share or reload its address, need the browser's way back, or stay for longer than one task.
- **A drawer instead** when the page beside it still matters: the detail of a row, a filter over its list. `size="large"` gives it room for a form or a table.
- `AlertDialog` and `ConfirmDialog` are always small.
- `emphasis="strong"` of both gives them the deep ground of a strong `Notice`. Take it only where the consequence is heavy and cannot be taken back: a workspace deleted with all its data, a transfer that is final, everybody's access taken away. An ordinary delete stays `quiet`; if every question were strong, it would say nothing.

## What not to use

- The browser's own `<select>`, date inputs, `alert`, `confirm`, `title` tooltips and scrollbars. A part covers each.
- Another library of components or icons beside mochi. Icons are Lucide, through `Icon`: the outlines of `lucide-react`, and from `lucide-extended-react` the filled ones for what is on and the duotone ones for a large, quiet place.
- A card in a card, a dialog over a dialog, a tooltip with something to press.
- Helpers (`part`, `field-box`, `option-list`, `segmented`, …). They come with the parts that need them.
