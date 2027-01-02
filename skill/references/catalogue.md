# Catalogue

Generated from the library; do not edit. One line per part: what it is for, and what it is not for. The props, the command and a sample of a part are in `parts/<name>.md`. Whole screens made of them stand in the last table.

## Actions and commands

- `action-bar`: Actions on a selection, floating over the content.
- `button`: Actions triggered on press; `IconButton` when the icon alone is clear, with its name as `label` and `count` for how many wait behind it. Not for: async actions (`feedback`), or on-off states (`toggle`).
- `button-pair`: Two equal-weight actions that fit narrow containers. Not for: actions in a dialog footer (`DialogFooter`).
- `command`: Command palette: search across an app’s actions, pages, and records, inline or in a `CommandDialog` with `hotkey`. `CommandItem` takes `keywords`, `shortcut`, and `page` to open a `CommandPage`; `useRecentCommands` keeps the latest choices. On a phone the dialog fills the screen; no phone has the key, so a visible button opens it too, with `Shortcut` as its `trailing`. For server search, pass `shouldFilter={false}` and `loading` on the list. The list keeps its height whatever is found, and matching ignores case, accents, character width, and kana script. Not for: picking a form value (`combobox`), or a few actions on one thing (`menu`).
- `context-menu`: Opens a menu of actions for the target on right-click or touch-and-hold. Not for: the only way to run a command; add a `menu` too.
- `feedback`: Async action button showing an inline spinner, animated checkmark, and single border pulse (`FeedbackButton`, `useFeedback`). Not for: background page loading (`skeleton`, `progress`).
- `menu`: A menu of commands opened by a button. Not for: form selection (`select`), or one to two actions that fit inline (`button`).
- `menubar`: All commands of a desktop-like app, such as an editor, in a row of menus. While one is open, the pointer and the arrow keys open its neighbor. The rows are those of `menu` under names like `MenubarItem`. Not for: a single menu (`menu`), a website’s navigation (`navigation-menu`), or frequent actions as icons (`toolbar`).
- `toggle`: Button that stays pressed, like a filter or a pin. Use `ToggleGroup` to combine several with single or multiple selection. Not for: a setting in a form (`switch`), or choosing exactly one of a few options (`segmented-control`).
- `toolbar`: Row of controls for one target with arrow-key navigation. Not for: page-level actions (`page-header`).

## Choices and toggles

- `checkbox`: Opt-in agreement or multi-select list items submitted with a form. Not for: settings that apply immediately (`switch`).
- `combobox`: Filtering many options by typing; multi-select renders chips. With `create` it also takes what is typed and in no list, such as the email address of a guest: the function returns the new value, or undefined where the text cannot be one. With `multiple`, a comma ends an entry and several can be pasted at once. Not for: fewer than about 10 options (`select`).
- `radio-group`: Single selection from 2 to 5 visible options. Use `Radio` when each option needs a sentence, and `RadioTile` for compact choices—sizes, colors (`swatch`), times, amounts—or for two to three proposals: `note` adds a secondary line, `differences` shows how an option differs from the current selection, `reason` gives an agent's rationale, `recommended` marks a suggested option, `gone` keeps a sold-out option in place, and `other` marks the last tile as the way out of the list, such as another address. Not for: single-word options (`segmented-control`).
- `segmented-control`: One of 2 to 4 visible short options, like a view, mode, or period. Not for: full content panels (`tabs`), or multi-select (`toggle`).
- `select`: Selects one or more of 5 to 20 known options: pass an array to `options` (with optional tags and aligned columns of figures), or compose JSX children for groups, multiple values, and custom rows. Not for: 2 to 4 short options (`segmented-control`), searchable lists (`combobox`), or commands (`menu`).
- `slider`: A rough amount or a range on a scale. Not for: an exact number (`number-field`).
- `switch`: An on-off setting that applies immediately. Not for: choices submitted with a form (`checkbox`).

## Text and form inputs

- `address-field`: A postal address as on an envelope: postal code, places and number on one line, and building, with data from `source` for `japan` or `china`. Not for: a single place name from a list (`combobox`), or a free-form address (`textarea`).
- `code-input`: One-time codes and PINs: one real field under drawn cells, so paste, SMS autofill, and screen readers work as usual. Verify in `onValueComplete` and pass `feedback` while checking and once it was right; with `invalid`, the next character starts a new code. `mask` hides a PIN, and `groups` splits longer codes. The input discourages password manager autofill by default. Set `source="authenticator"` to allow it, or `pasteButton` to show a paste button instead. Alone under a centred title it goes into a `Field` with `align="center"`, which centres the label and the message as well. Not for: numbers that mean an amount (`number-field`), or passwords (`input`).
- `field`: A label, description, and error message for one control; `Fieldset` for a group. `align="center"` is for a field that stands alone, such as a one-time code; fields of a form stay at the start. Not for: controls with inline labels (`checkbox`, `radio-group`, `switch`).
- `file-drop`: Choosing or dropping files in a form. `onFiles` gets the files that keep to `accept`, `maxBytes`, and `multiple`, as soon as they are chosen; the others are listed with the reason. Its children are one `Attachment` for each file taken, with progress and remove button. Not for: files in a chat message (`composer` takes them with `onFiles`).
- `form`: The fields of one form: `onFormSubmit` gets all values by name once every field is right, and may answer with `errors` by field and a `failure`. Focus goes to the first wrong field. `FormRow` puts short fields side by side, `FormActions` holds the buttons, `FormSubmit` shows the sending, and `errorsOf` takes the issues of a schema library. Not for: one control alone (`field`), settings that take effect at once (`switch`), or a text for an agent (`composer`).
- `inline-edit`: Read-first text edited in place, such as a title or name. Not for: a form (`input` in a `field`).
- `input`: One line of text. Not for: search (`search-field`), numbers (`number-field`), or edit-in-place titles (`inline-edit`).
- `number-field`: A number with steps and a unit. Not for: numeric strings like ZIP codes (`input`), or approximate values (`slider`).
- `search-field`: Search or filter input with a clear button.
- `secret-field`: An API key or token: hidden while it is typed, with a button to look at it. Pass the last characters of a kept one as `saved`; it is shown by them alone until it is replaced. The input signals to password managers that this is not a login field. Not for: the password of a login (`input` with its type), or one-time codes and PINs (`code-input`).
- `textarea`: Multi-line text that grows with content.

## Navigation

- `breadcrumb`: The path from the top level to the current page. Write every level: what does not fit folds in the middle into a menu by itself, and the current page (`BreadcrumbPage`) truncates last. Pass a router link through `render` on `BreadcrumbLink`. Not for: steps of a process (`agent-steps`), or switching between sibling views (`tabs`).
- `navigation-menu`: The head of a website: links and names that open panels of links. All panels are one surface that glides to its next place and size. Where the names do not fit, the same items fold into a `drawer` by themselves. `columns` on the content, `icon` and `description` on a link, `active` for the current page; pass a router link through `render`. Not for: the navigation of an app (`sidebar`), commands (`menu`, `menubar`), or sibling views (`tabs`).
- `page-contents`: The table of contents of a long page, marking the heading being read. It stays in view, and becomes one line that opens the list in windows narrower than `breakpoint`. Not for: navigation between pages (`sidebar`), or views of one page (`tabs`).
- `pagination`: Pages of a long list, with previous and next. The row keeps its width while paging, and switches to a short form (`3 / 20`) where the numbers do not fit. `link` renders pages as anchors. Not for: a few views (`tabs`), or a table that brings its own (`data-table`).
- `sidebar`: Grouped, searchable app or site navigation beside the main content; wrap with `SidebarProvider` and place `SidebarTrigger` in the header. `collapsible` hides it via the trigger, Cmd+B, or Ctrl+B, showing an overlay when hovering the edge while collapsed. `resizable` lets users drag the edge to resize between `minWidth` and `maxWidth`: set `minWidth` to the width at which the longest row fits on one line. With `collapsible`, dragging well past it or pressing the arrow key once more hides the sidebar, and the trigger reopens it at the last width. `storageKey` persists both states, and narrow viewports switch to a drawer automatically. `description` puts a second line below the name of a row, and with `trailingWraps` what stands at its end goes below a long name instead of leaving. `SidebarInset` holds the main page, laying out long content once instead of on every frame while expanding or collapsing. Not for: views on one page (`tabs`), records (`list`), or commands (`menu`).
- `step-track`: Shows progress through three to five fixed steps, such as parcel tracking, checkout, or a form. With `onCurrentChange`, users can select steps up to `reached`. Use `failed` for an unsuccessful step or `cancelled` for a canceled sequence. Not for: the steps of an agent (`agent-steps`), a share of work done (`progress`), or views in any order (`tabs`).
- `tabs`: Switches between related content panels. Panels never drive container width; in a shrink-to-fit parent, the tab list or explicit `width` sets it. Not for: choosing a value (`segmented-control`), or navigating between pages (links).

## Overlays

- `alert-dialog`: Confirmation before an irreversible action; usually `ConfirmDialog`. Not for: notifications (`toast`), or undoable actions (run first, offer undo in `toast`).
- `dialog`: Modal dialog that blocks the page until completed or closed, with five `size` presets up to near-fullscreen. Pressing outside does not close it, preventing accidental loss of typed input unless `disablePointerDismissal={false}` is set. Escape and the close button always close it unless `locked`. Not for: confirmations (`alert-dialog`), small panels anchored to a trigger (`popover`), side panels keeping page context (`drawer`), or routable views (a page).
- `drawer`: Edge panel for details or lists while keeping page context; a bottom sheet on mobile. Not for: prompts (`alert-dialog`) or short tasks (`dialog`).
- `popover`: Anchored popup for filters, details, or two to three fields. Without a trigger, control `open` and pass `anchor` (an element or text selection) to `PopoverContent`. Not for: commands (`menu`), or hover hints (`tooltip`).
- `preview-card`: Hover preview for links, with automatically spaced slots for a type icon, title and muted subtitle, summary text, and `DescriptionList` metadata. Not for: interactive or exclusive content (`popover`), or a type `badge` redundant with the type icon.
- `tooltip`: Control label or shortcut shown on hover and focus. Not for: essential text or interactive content (`popover`); `IconButton` already includes a tooltip.

## Status and alerts

- `badge`: Status in a word or two, with a point in the color of its tone; `leading={null}` leaves it out for a number. Not for: attributes, tags, or people (`chip`), or actions (`button`).
- `empty-state`: Placeholder for an empty list or view, with a first action. Not for: loading (`skeleton`) or errors (`notice`).
- `meter`: Share of a fixed limit, like storage or quota. Not for: progress (`progress`).
- `notice`: Persistent inline callout for a page or section. Use `quiet` `emphasis` by default, reserving `strong` for a single message that must not be missed. `ErrorBanner` is a shorthand for a failure and its next step. Not for: alerts (`toast`), or field errors (`field`).
- `progress`: Task completion progress. Not for: usage against a quota (`meter`), or indeterminate work (`spinner`).
- `shimmer-text`: Short active-status text with a soft white shimmer sweep while work runs; customize color via `--shimmer-color`. Not for: static callouts (`badge`, `notice`), or long-form body text.
- `skeleton`: Loading placeholders. `SkeletonShape` matches the height of text blocks, lists, tables, cards, or charts inside a `SkeletonGroup` (announced once to screen readers), animated with `ContentTransition`. `Skeleton` is a bare bar for a single word, an image, or a custom layout. Not for: pending button actions (`feedback`), or unshaped loading (`spinner`).
- `spinner`: Indeterminate loading indicator matching current text color and icon sizes, for buttons, badges, fields, or empty states. Not for: known content layouts (`skeleton`), measurable progress (`progress`), or button actions (`feedback` includes one).
- `toast`: Notification for background events or undoable actions. Not for: inline button confirmation (`feedback`), form validation errors (`field`), or persistent callouts (`notice`).

## Data and tables

- `chart`: Bars, lines, areas, a share of a whole (`PieChart`), a small `Sparkline` for a tile or a table row, and a bar per day for the state of a service (`StateStrip` in `state-strip`). `config` names each series in order, and the five series colors come from the theme, each with its own pattern or marker. Values, dates, the tooltip, the keyboard, and a text table for screen readers follow the page language; `loading` and `empty` keep the height. Not for: one figure (`stat-tile`), one share of a limit (`meter`, `circular-progress`), or exact comparison of many values (`table`). For more than five series, group the smallest.
- `comparison`: Two to four things side by side in what tells them apart; what they have in common is folded away, and a value nobody gave says so. Values can be nodes, `true` and `false` are a check and a dash, `group` puts rows under a heading, and `stickyHead` keeps the names in view. Not for: rows of data to sort or select (`data-table`), or facts about one thing (`metadata`).
- `data-table`: Records with sorting (rows glide to their new places), search, row selection with an action bar, column visibility and widths, pages, and a sticky header via `maxHeight`; each is off until its prop turns it on. Below `cardsBelow` (560 px), rows become cards titled by the `primary` column. Without `rowCount` it sorts, searches, and pages `data` itself; with `rowCount` it shows `data` as given and only reports changes, so a server or another table engine can drive it. Not for: a short static table (`table`), or rows that open something (`list`).
- `list`: Interactive rows that open an item, with status and actions. A badge is the `status` of `ListText`: it goes below the words where there is no room beside them. A short text such as a time is its `meta`: it stands at the end of the line of the title, and running text below takes the whole width. `unread` on a `ListRow` puts a dot at the end of the first line of its `ListText`, before the time, which is announced too and fades once it is false. In a narrow panel, `lines={1}` on `ListText` keeps title and description on one line each. Not for: metrics to compare (`table`), or rows in a card that are not pressed themselves and only hold a button (a plain row at the edge of the card).
- `metadata`: Single-line facts or counts distinguished by spacing and weight (`InlineMeta`, `InlineCounts`), or two-column key-value pairs (`DescriptionList`). Not for: status (`badge`), aligned multi-row columns (`list`, `table`), or headline page metrics (`stat-tile`).
- `sortable-list`: Rows one puts in order by a grip, with a mouse, a finger or the keyboard. Give it `items`, their `itemKey` and `itemName`, and take the new order from `onItemsChange`; the children render what stands in a row, with the place it has at the moment. A name takes `flex: 1`, and compact buttons and a small switch stand directly beside it. `isFixed` keeps a row in its place. Not for: records sorted by a column (`data-table`), an order worked out from what counts to somebody (`ranked-choice`), or rows that only open an item (`list`).
- `stat-tile`: A labeled metric; one in a group can be marked primary. `change` takes a `StatChange` against an earlier figure; `null` keeps its line while it loads. Not for: numbers inside a sentence or row.
- `table`: Records compared column by column. Not for: rows that open something (`list`).
- `timeline`: Dated entries one after another: a changelog, comments with replies, the history of a record, a support ticket, or an incident. Turn `line` off for a conversation, where each entry stands for itself. Not for: a chat with an agent (`message`), its steps (`agent-steps`), or a fixed sequence with an end (`step-track`).

## Text and marks

- `avatar`: A person’s photo or a drawn default avatar that stays the same for them; group with `AvatarGroup`.
- `chip`: An attribute, topic, or tag alongside others. `onRemove` adds a button that takes it off, such as an active filter. Not for: status (`badge`) or filter buttons (`toggle`).
- `code-block`: Code snippet with filename and copy button (`CodeBlock`), or a one-line command (`CodeCommand`). Not for: keyboard shortcuts (`kbd`) or editable code.
- `icon`: Renders any Lucide icon at five sizes with matched stroke widths. Use `lucide-react` outlines by default; use `lucide-extended-react` filled icons for active states (`pressedIcon` on `toggle`) and duotone icons for large, subtle spots like an `empty-state` (20 px and up, best in light mode). Not for: icons on tinted tiles (except the type icon in `preview-card`), or agent, reasoning, and voice icons (`agent-icons`).
- `kbd`: Displays a key or shortcut inline or at row end.
- `prose`: Running text from plain HTML elements, as a Markdown renderer writes them: headings, lists, quotes, tables, code, images, and footnotes, with line height and measure set per language. `size="compact"` is the size of chat messages, which use the same rules. Give `ProseTable` to the renderer for `table`, so that wide tables scroll. `ProseCitations` turns `[1]` in the text into an `InlineCitation`, also while it streams and inside `MessageContent`; with a renderer, put a second one around the children of its `p` and `li`, in components defined once outside yours. Not for: interface text, or a message in a chat (`message` includes it).

## Layout

- `accordion`: Stacked collapsible sections with headings. Multiple can expand by default, or one at a time with `multiple={false}`. Set `width` in shrink-to-fit parents. Not for: content most people need; show it.
- `card`: A page section with a title, content, and actions. `CardMedia` is a picture from edge to edge, and `CardLink` in the title makes the whole card one link while its buttons still work: products, articles, events. `lines` on `CardTitle`, `CardDescription` and `CardText` limits the text to one line or several, with a tooltip for what is cut; `free` lifts the two lines of a small card. `sticky` on `CardFooter` keeps the main action of a long card in view; a `Separator` above it is the line at its end. Not for: nested cards (use `surface` or spacing), or list rows (`list`).
- `carousel`: A row of equal items one swipes through, on native scrolling with snap points. `itemWidth` sets the least width, so as many fit as there is room for, and `peek` how much of the next one shows. Add `CarouselControls`, or `CarouselPrevious`, `CarouselNext`, `CarouselDots`, and `CarouselCount` separately, or `CarouselThumbs` with a small picture for each item; they hide when everything fits. It never plays by itself. Not for: content everyone has to see (stack it, or use `card`s in a grid), or sibling views (`tabs`).
- `collapsible`: Single expandable section. Expanded content never drives width; set an explicit `width` in shrink-to-fit parents. Any button becomes the trigger through `render`; put `CollapsibleIcon` in it, whose two chevrons point apart while closed and at each other while open. Not for: multiple sections (`accordion`).
- `page`: Full-viewport multi-column screen layout; use `CenteredPage` for a single centered card.
- `page-header`: Top bar of a screen: current location, title, and actions.
- `resizable`: Horizontal or vertical split panels resized by dragging or with the keyboard, such as a list-detail view: `ResizablePanelGroup`, `ResizablePanel` (sized in pixels or percentages), and `ResizableHandle`. The group binds `ResizableHandle` to its adjacent panels; `PanelResizeHandle` is the lower-level control for layouts that manage their own sizes. `collapsible` collapses a panel to zero, or to an icon rail with `collapsedSize`, where a `List` shows only icons, `count` as a dot, and `ListLabel` as a divider. Size the rail to the icon plus horizontal spacing (56 px for 16 px icons in rows with 8 px padding), and wrap rows in a `Tooltip` when `onCollapsedChange` reports that the panel is collapsed. Use a rail for a few familiar destinations with distinct icons; collapse uniform lists like messages or files to zero. `ResizablePanelHeader` renders the panel title and collapse button, and `storageKey` persists sizes. Not for: app navigation (`sidebar`, which includes resize), or responsive multi-column layouts (`page`).
- `resizable-frame`: A preview box whose width, height, or both (`axis`) people resize with a handle outside its edge to check how content adapts, as in documentation, previews, and playgrounds. Set `defaultSize`, `minSize`, and `maxSize` in pixels as `{ width, height }`, or control the size with `size` and `onSizeChange`, with `onSizeCommitted` firing once at the end. The frame never grows wider than its container, `snaps` replaces the common widths at which dragging catches, and double-clicking or pressing Enter restores the initial size. Not for: app panes that share a space (`resizable`), or text fields that grow with their text (`textarea`).
- `scroll-area`: Scroll container with edge fades and custom scrollbar. `horizontal` for what is wider than its room. Add `wheelSideways` where the strip is what one wants to move (chips, cards, pictures), so an ordinary wheel moves it too; leave it off for wide content one reads past, such as code and tables. `carousel`, `tabs` and `segmented-control` have it on. Not for: dialog bodies (`DialogScroll`), or menus and selects, which scroll on their own.
- `separator`: Divider between groups where spacing isn’t enough. Not for: dividers between inline facts (use spacing, color, or `chip`), or under a page header.
- `surface`: Background container with themed corners for custom layouts. Not for: ordinary content (`card`).

## Dates and scheduling

- `attendee-list`: Lists meeting invitees with their availability, local time, and replies when available. Not for: picking people (`combobox`), or a general list of records (`list`).
- `availability`: Free and busy times of several people across a week, with what is open to everyone standing out. Press, draw, or drag a time in steps of 15 minutes; optional second time zone. Not for: a single date (`calendar`), or a start and end time for one person (`time-picker`).
- `booking-card`: A booked ticket or room with its way, number, and price; also held or cancelled. Not for: asking for permission to book (`approval`), or a preview on hover (`preview-card`).
- `calendar`: Inline month calendar with localized month and weekday names, week start, and days off via `<html lang>`, `UiTextProvider`, or `locale`. `mode="range"` takes `{ from, to }`, calls `onValueChange` once both days are chosen, and shows two months where there is room. `unavailable` marks days that are taken, which no range crosses; with `unit="nights"` a stay may end on the day the next guest arrives. `dayNote` puts a price or a word under a day. Not for: a date in a form (`date-picker`).
- `date-label`: A date in words with its weekday.
- `date-picker`: A date in a form, or a first and a last day in one field with `mode="range"`. Takes `unavailable` and `dayNote` like `calendar`. Not for: times of the day (`time-picker`).
- `elapsed-time`: Live timer counting up from a start time, formatted as a clock with seconds or as whole minutes with `unit="minutes"`.
- `time-picker`: One time of the day in a form, written "09:30", or with `mode="range"` a start and an end in one field; the end keeps the length and may be on the next day. `min`, `max` and `step` set the list, `unavailable` marks times that are taken, and with `inline` the times stand open in the page. Not for: a free time in several calendars (`availability`).
- `trip-timeline`: A trip of one or a few days as one strand, true to time, with the spare minutes between stops. Pinched where time is short; a stop opens to be changed in place and moves when its time changes. Not for: steps of an agent (`agent-steps`), or a calendar (`calendar`).

## Pricing and payment

- `gift-card`: Gift card with its message, balance, and expiry, whose code comes out at the till; the balance counts down when a part is used. `GiftCardDesignPicker` offers the designs, `radio-group` the sums. Not for: a promo code (`redeem-code`).
- `member-card`: Member card of a points program or a single shop: points and their value, level and progress, or stamps to collect. A press draws its barcode or QR code out from under it; several go into the `CardWallet` of `till-card`. Neutral by default; name, color, and mark are props. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live. Not for: a bank card (`payment-card`), or a copy of a real program’s card, whose design is protected.
- `member-link`: Links a member card to an account by its number: groups and checks the digits while typing, and says in place whether it was found, is linked elsewhere, is unknown, or can’t be checked right now. Your app looks the number up and opens the camera. Not for: a payment card number (`payment-card-fields`).
- `order-savings`: Shows how promo codes, points, and gift cards reduce the amount due, with the deduction and remaining amount on each row. Use `PointsAmount` to choose how many points to apply, up to the amount usable on this order. Place it after the order summary and before `payment-method`. Not for: calculating prices on a server; `takeOff` in `order-sums` is for display.
- `order-summary`: What is bought and every part of its sum before one pays, also with the total from before a change. Not for: a paid ticket or room (`booking-card`), or figures of a report (`stat-tile`).
- `payment-card`: Draws a payment card in the library’s own style: mirrors a form as it is filled in and turns over for the security code, or shows a saved card by its last four digits (`last4`); `size="mini"` for a list row. While the number is unknown, the marks of the networks in `accepted` stand in a row in one color; the recognized one gets its colors. Pass your own marks with `marks`. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live. Not for: collecting card data (use your payment provider’s hosted fields, and pass their network and focused field to `network` and `focus`), or a rechargeable travel card (`transit-card`).
- `payment-method`: One list of ways to pay whose selected row opens in place with what it needs. `kind` gives a row its name, icon, group, and place by what is common in the locale; `lastUsed` puts one first; the rest wait behind one more line, in groups when they are many. Pass the brand’s mark from `payment-marks`, `payment-marks-japan`, `payment-marks-china`, or `payment-marks-us` with `mark`; it stays in one color until hovered or selected (`markTone`). These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live. Not for: plain options (`radio-group`), or processing a payment.
- `price`: What something costs: `before` for a former price, `from` for the least of several, `per` for a unit or a period. Screen readers hear which amount is which. Not for: the sum of an order (`order-summary`), or a figure of a report (`stat-tile`).
- `price-offers`: One thing at several shops with shipping, tax, coupons and points, the lowest total first. Not for: ways to pay (`payment-method`), or plans of a service (`radio-group`).
- `rating`: Stars from 1 to 5: an average to read, rounded to halves and exact beside `count`, or with `onValueChange` stars to give. Not for: a thumb up or down on an answer (`message`), or a rough amount (`slider`).
- `redeem-code`: One field for a promo or gift code: reads it however it was pasted, shows what it gives or why it fails in the same place, and never clears what was typed. Not for: a one-time code (`code-input`).
- `transit-card`: Rechargeable travel card with a balance that counts and the current trip as a line on the card; `TransitTrips` lists recent trips and `TransitTopUp` offers amounts. Neutral by default; name, color, and mark are props. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live. Not for: a bank card (`payment-card`), or a copy of a real transit card, whose design is protected.

## Chat

- `attachment`: File attached to a message with name, size, thumbnail, upload progress, and error state; group multiple in `AttachmentList`. Not for: files in a folder (`list`).
- `chat-thread`: Scrolling agent chat container: pins new prompts to the top while replies stream below, auto-follows until the user scrolls up, prepends older messages without scroll jump, and lists the user’s questions in a menu that scrolls to them (`ChatThreadQuestions`). Not for: a few turns in an already scrolling page (`Conversation` from `message`) or a record list (`list`).
- `citation`: Source attribution: numbered inline badge with hover card (`InlineCitation`) and a source list below the reply (`SourceList`). `ProseCitations` from `prose` puts the badges into streamed text. Not for: a regular link preview (`preview-card`).
- `composer`: Prompt input for an agent: auto-grows, accepts tools and pasted or dropped files, submits on Enter, and switches Send to Stop while running. `onQueue` enables `message-queue` while busy, `voice` and `row` slot in `dictation`, and `onTalk` starts a `voice-conversation` when empty. Not for: a comment box or form field (`textarea`).
- `context-meter`: Compact ring showing context window usage in a `composer` row, with a breakdown on hover or press. Not for: other usage or quota bars (`meter`).
- `marker`: Inline non-message divider in a chat thread for states, events, dates, or section breaks. `Checkpoint` is a shorthand for a point in the thread to return to. Not for: agent steps (`agent-steps`), an actionable error (`notice`), or a layout divider (`separator`).
- `message`: One turn in an AI chat: user messages in a bubble at the trailing edge, full-width plain-text agent replies with attachments above and actions below, and a `streaming` state while generating. Not for: multi-person group chat (`list`), a Markdown renderer, or a model client; pass rendered output as children.
- `message-editor`: In-place editing for user messages (`EditableContent` replacing `MessageContent`) with version switching (`MessageVersions`). `MessageEditor` is the standalone input. Not for: a title or a name (`inline-edit`).
- `message-queue`: Messages queued while the agent replies, above a `composer` with `onQueue`: edit, remove, or send now. Not for: the steps of a task (`plan`).
- `model-picker`: Subtle side-by-side menus for model selection and reasoning effort in a `composer` toolbar. Not for: a form dropdown (`select`).
- `suggestion`: One-press prompt chips at the start of a chat or after a reply. Not for: filters (`toggle`), commands (`menu`), or pending approvals (`approval`).

## Agent actions

- `agent-icons`: Icons for an agent or AI-generated content (`AgentIcon`), subagents (`SubagentIcon`), reasoning (`ThinkingIcon`), and voice conversations (`VoiceIcon`) in custom UI—built-in components include them already. Use `AgentFilledIcon` for an agent without a logo alongside brand logos. Rendered via `Icon`. Not for: a tool call (`Wrench`), dictation (`Mic`), or star, brain, or robot icons.
- `agent-steps`: Step-by-step log of agent actions; collapses to one line when done. Not for: a user stepper or measurable completion (`progress`).
- `approval`: Inline permission prompt before an agent acts; the chosen decision replaces the buttons. Includes an input for alternative instructions unless `hideReply` is set. Not for: confirming a user-triggered action (`alert-dialog`).
- `code-changes`: What an agent changes in a file, line by line, in one column or side by side: unchanged lines fold, each change has its reason above it, and the one in hand (`current`) has the buttons to accept it, keep the code, edit it or ask for another version. A change may have several places (`edits`) and its `earlier` attempts. Put it into a `ScrollArea`, which scrolls up and down; it scrolls sideways itself. `highlight` takes the highlighter of the app. `editsBetween` makes the edits from two versions of a file, `codeWith` the file with the changes taken. Not for: code to read or copy (`code-block`), a list of changed files (`file-changes`), changes in running text (`proposed-change`), or writing code (an editor).
- `file-changes`: Files changed by an agent, grouped by folder with lines added and removed. Not for: the changed lines themselves (`code-changes`), a folder’s file list (`list`) or message attachments (`attachment`).
- `plan`: Live checklist of an agent’s planned tasks and progress while working, or a general task list. Not for: past actions logged in the chat (`agent-steps`).
- `questionnaire`: Step-by-step clarifying questions from an agent (single choice, multi-select, or free text) with review before submit. Choice lists include a custom-answer row, and sending from the `composer` below also resolves the prompt (`closed`). `answers` shows what was answered earlier, such as in a saved conversation. Not for: confirming an action (`approval`) or a regular form (`field`).
- `reasoning`: Agent reasoning block: expanded while streaming, one line when done. Not for: the reply itself (`message`) or agent steps (`agent-steps`).
- `sub-agent`: Delegated subagent showing its assigned task, steps, and final report. Not for: the agent’s own steps (`agent-steps`).
- `terminal`: Command executed by an agent with streaming output (`Terminal`); use `TerminalOutput` inside `agent-steps`. Not for: a copyable command snippet (`code-block`).
- `tool-call`: Single tool invocation from input to output or error (`ToolCall`); use `ToolCallDetail` inside `agent-steps`. Not for: multiple steps (`agent-steps`) or a command (`terminal`).

## Sources and review

- `agent-field`: Shows a value filled in by an agent, with its source, previous value, or candidate readings when supplied. Provide `onCheck` to let users open the field and accept or correct the value. Not for: a field the user fills in alone (`input` in a `field`), or open questions before the work (`questionnaire`).
- `document-view`: Highlights regions of a receipt, form, or scan, such as the source of an `agent-field` value. Set `zoom="close"` to pan and zoom to a highlighted region. Not for: a file viewer for PDFs, or sources of an answer (`citation`).
- `finding-list`: What an agent took from a document or a recording, a fact per line, each leading to its place in a `document-view` or `recording`. Not for: the numbered sources of an answer (`citation`), or values to be checked (`agent-field`).
- `proposed-change`: Changes an agent proposes in running text. In a `ProposedChanges` (`change-in-text`) each is a quiet mark, and the one in hand lies with its whole passage on one ground, its reason and buttons below; places with one `id` belong together. Keep room in the margin for the signs (`--change-sign-at`), and pass `changeKeys` to `onKeyDown` around text and panel. In a table a `ChangeSlot` below the row takes the reason and the buttons. By itself `ProposedChange` is a card. What acts on all changes stands in `ChangeBar` (`change-bar`) over a text that scrolls and otherwise in `ChangeSummary`, and `ChangeList` names them in a panel. Not for: changed files (`file-changes`), or permission for an action (`approval`).
- `ranked-choice`: Ranks three options by the criteria users prioritize. Prioritized criteria expand in each option’s score display, and the options reorder. Each option can show a reason and a drawback. Not for: options told only by how they differ (`radio-group`), or a long list of results (`list`, `data-table`).
- `review-strip`: Progress and previous/next steps through the few values that need a look in a long form. `useReview` holds what is checked for the `agent-field`s below. Not for: progress of a running task (`progress`), or steps of the agent (`agent-steps`).
- `source-conflict`: Two sources that contradict each other, side by side in their own words, for the user to decide. Not for: choosing between ways to do something (`radio-group`), or questions before the work (`questionnaire`).
- `traced-text`: Selecting a statement shows its source passage without shifting the text. Assumed or missing information is marked before selection. A line in the margin connects regions a change affects. Keep 14 px of padding around the text. `StatementSource` supports multiple statement IDs in `of` and multiple `SourceQuote` children. Use `EvidenceHighlight` to mark corresponding words in the statement and its source, and a list for multiple facts in `place`. Set the statements’ `scroll-margin-block` to account for any fixed bar over the text. Not for: small source numbers in an answer (`citation`), or single values (`agent-field`).
- `version-list`: The versions of a text, to look at and restore. Not for: points of a conversation (`marker`), or versions of a sent message (`message-editor`).

## Voice and speech

- `audio-visualizer`: Voice level shown as a row of bars; stays still in silence and renders as a plain bar when reduced motion is enabled. Not for: a ratio or quota (`meter`), or a static recording waveform.
- `dictation`: Voice-to-text input: a mic button beside Send (`DictationButton` in the `voice` slot of `composer`) and a listening bar that replaces the toolbar (`Dictation` in `row`), with audio level, timer, cancel, confirm, and empty-input errors. Pass interim words to `uncertain`. Not for: live voice chat (`voice-conversation`) or audio capture; it neither requests a microphone nor recognizes speech.
- `read-aloud`: Last control in `MessageActions` to read a reply aloud, pause, resume, and stop; the app provides the voice. It keeps room for the stop button from the start; set `centered` where it stands alone. Not for: live voice chat (`voice-conversation`) or a general audio player.
- `recording`: Displays a recording’s waveform, transcript, and time markers. During transcription, `heardMs` limits the displayed text and markers. The app supplies the transcript, including any unintelligible spans. Not for: the voice of somebody speaking now (`audio-visualizer`), or reading an answer aloud (`read-aloud`).
- `voice-avatar`: Standalone mochi avatar from `voice-conversation` at any size, rendered flat in two colors: white while listening or thinking, and glossy theme accent while speaking (honey in ink and gold). Not for: a user avatar (`avatar`) or inline loading indicator (`spinner`).
- `voice-conversation`: Live voice mode replacing the chat thread: a mochi that listens, thinks, and speaks, with subtitles, mute, interrupt, and end controls. Spoken turns stay in the thread as regular messages. Not for: dictating one message (`dictation`) or a call with people.

## Motion

- `content-transition`: Crossfades views in place and animates height changes. A `skeleton` appears only after a delay and stays visible for a minimum duration. Not for: tab panels (`tabs` includes it), single words, numbers, or commands (`text-morph`), or streaming text.
- `list-highlight`: Hover and subtle active-row backgrounds for a custom vertical list. Place first in a positioned column with 4 px horizontal padding. Row text changes color as the background overlaps it and turns bold on arrival; `--highlight-row-ink` colors other rows, and `ui-bold-room` with `data-text` prevents layout shift. Not for: `sidebar` (built in), or segments and tabs (`selection-indicator`).
- `presence`: Enter and exit animations for custom elements. Not for: overlays; each animates itself.
- `selection-indicator`: Sliding background for the selected item in a custom control. Place it first in the track. Give items `color: var(--ground-ink, var(--color-text-2))` and a radius, set hover or other text colors via `--track-ink`, set `isolation: isolate` on the track, and style `[data-selected]` bold—the component delays it until the background arrives. Not for: `tabs` and `segmented-control` (built in).
- `text-morph`: Animates in-place changes to short text, numbers, titles, or commands: shared characters stay put, changed ones crossfade, and trailing content moves smoothly. Pass `variants` to keep the width of the longest option so neighboring elements do not shift. Not for: larger blocks (`content-transition`), streaming text, or live timers (`elapsed-time`).

## App setup

- `error-boundary`: Catches React rendering errors in a section and shows a fallback without replacing the rest of the page.
- `lazy-module`: Loads a heavy component on hover or idle without a flash.
- `portal-host`: Scopes portals for UI inside a Picture-in-Picture window so menus, tooltips, and dialogs render there instead of the main window. Not for: an ordinary page; nothing is needed there.
- `ui-text`: Set the locale for built-in text and date formatting with `UiTextProvider` or `<html lang>`. Built-in text is available in Japanese, Simplified Chinese, Traditional Chinese, Korean, French, and English. Unsupported languages use English. If Traditional Chinese text is not supplied, Chinese locales use Simplified Chinese. Server rendering requires `UiTextProvider` because `<html lang>` cannot be read on the server; without it, server-rendered HTML falls back to English. Not for: your app’s own text.

## Helpers

- `activity-row`: Shared row primitive for agent activity (icon, label, time, and expandable details) used by `agent-steps`, `reasoning`, `tool-call`, `terminal`, and `sub-agent`.
- `address`: Types for an address, `AddressSource`, and `AddressCountry`, plus `addressLines` and `formatAddress` for writing an address as on an envelope or on one line.
- `address-agreement`: Decides whether the postal code and the places of `address-field` belong together, and which one follows the other.
- `address-building`: Renders the optional building and room field inside `Address`.
- `address-china`: Country definition for mainland China in `address-field`, supporting pinyin and pinyin-initial search without bundled place names.
- `address-files`: Builds an address `source` for `country` from per-prefecture data files loaded on demand through `load`.
- `address-filled`: Captures browser autofill values for address levels that do not have a dedicated text input of their own.
- `address-japan`: Country definition for Japan in `address-field`, supporting seven-digit postal codes and kana or romaji search without bundled place names.
- `address-list`: Builds an `AddressSource` via `addressList(country, load)` from app-loaded places, providing search and postal code lookup.
- `address-movement`: Moves a chosen place name from the panel up into the path row of `address-places`.
- `address-panel`: Renders the panel below `address-places` with the pressable place names of the active level.
- `address-path`: Renders the chosen place pieces inside `address-places` as pressable items in a row.
- `address-places`: Renders the inline row of chosen places and street number inside `Address`, or places alone when `number={false}`.
- `address-postal-code`: Renders the postal code inside `Address`, with what is said about it and the choice between several codes.
- `address-root`: Provides the state and actions of `Address` to its compound parts.
- `address-texts`: The words the parts of `address-field` share, in every language.
- `announcement`: Polite screen reader live-region announcement for state changes without visible text. Not for: errors (`notice`) or toasts (`toast`), which already announce.
- `avatar-mochi`: The drawn default avatars of `avatar`, by name. Not for: the face of an agent (`voice-avatar`).
- `bar-code`: Encodes text as Code 128 and returns the bars as one SVG path.
- `beside`: Finds the next item for arrow-key navigation across items that wrap over multiple rows.
- `card-face`: The shared body of `payment-card` and `transit-card`: proportions, a ground derived from one color, slight tilt, and the turn to its back. Not for: a content card (`card`).
- `card-pattern`: Quiet drawings for the `background` of a `member-card`, in the tones of its color: coffee beans, leaves, waves, wrapped sweets, and cinema seats. They settle as the card comes out.
- `change-bar`: `ChangeBar`, the `foot` of the `ScrollArea` around a text with changes: which one is in hand, the way through them and what is done with all. It floats over the text, opens into the two buttons for all by a press on their sign where there is no room, and goes once all is decided.
- `change-context`: Which change of a text is in hand and which is lit, and the keys that go through them; used by `proposed-change` and `change-in-text`.
- `change-in-text`: `ProposedChanges` around a text with a `ProposedChange` in each place: the words in hand keep their place while a change opens, closes or is exchanged, and the passage they stand in lies on one ground with the reason and the buttons at its foot. With `ChangeSlot` for the foot below a table row, and `changeKeys`.
- `change-mark`: A change as a mark in the text, with its sign in the margin and the reason and buttons at the foot of its passage; used by `change-in-text`.
- `chat-flow`: Works out how the view of `chat-thread` moves: one even speed that follows how fast text comes.
- `chat-follow`: Calculates `chat-thread` scroll targets from element dimensions.
- `chat-scroll`: Manages `chat-thread` scroll: auto-follow, release, and anchor.
- `citation-marks`: Finds the `[1]` of sources in a text for `ProseCitations`, without one that is only half there.
- `code-lines`: The lines of a file with its changes, folded, paired and counted, without any markup; used by `code-changes`.
- `code-versions`: Code in several languages (`CodeVersions`) or a command for several package managers (`CommandVersions`), chosen at the top; the height stays the same, and blocks with one `storageKey` share the choice. Not for: different files (`tabs` around a `code-block` each).
- `column-layout`: Calculates how many `list` columns fit the container width, keeping the title and hiding trailing columns first.
- `composer-keys`: Checks if a key press submits a message: plain Enter only, never during IME composition.
- `context-use`: Calculates context usage ratio, low-context thresholds, and locale-formatted counts.
- `copy-button`: Button that copies text to the clipboard and shows a checkmark, icon-only or with a label.
- `counted-amount`: An amount or a count that counts to its new value.
- `crossfade`: Shared crossfade curve for in-place transitions where outgoing and incoming opacities always sum to 1.
- `digits-input`: A field for a grouped number that keeps the caret in place while typing.
- `drawer-pull`: Turns a pull further than open into the stretch of a `drawer`, with growing resistance up to a limit.
- `error-reports`: Dispatches errors caught by `error-boundary`.
- `file-name`: File type, formatted size, and middle-truncated filename preserving the extension.
- `file-tree`: Builds a folder and file tree from paths, summing their changed lines.
- `foot-in-view`: Keeps the foot of a box in view while the box goes on below it, also across something that scrolls sideways; used by `card` and `code-changes`.
- `form-control-label`: Label, description, and card wrapper for a checkbox, radio, or switch.
- `glide`: Springs for motion along a single axis.
- `glow-bounds`: Measures how far `success-glow` can extend on each side of a control, and makes the mask with which it runs out.
- `ground-arrival`: Tracks a sliding background frame by frame: how much of an item’s text it overlaps and when it arrives to turn the selected item bold.
- `header-layout`: Calculates navigation placement in `page-header` based on measured item widths.
- `icon-tint`: Turns the color or gradient of a maker into the numbers by which `icon` keeps it visible on any ground.
- `is-composing`: Checks if a key press is part of IME composition before handling Enter or Escape.
- `letter-transition`: Renders `text-morph` character transitions while keeping the full text intact in the DOM.
- `member-number`: Checks the length and check digit of a member number and groups its digits.
- `money-format`: Formats an amount in its currency and locale, optionally signed or without cents.
- `order-code`: Shows a `RedeemCode` field until a promo or gift code is applied. Then shows the code, the amount deducted, and a button to remove it.
- `order-sums`: Works out what each saving takes off an order and how many points it can use.
- `payment-card-fields`: Fields for card number, expiry, security code, and name (`PaymentCardFields`), or together with the card (`PaymentCardForm`). Groups digits by network; stores and sends nothing. Not for: a production checkout: card data belongs in the hosted fields of your payment provider.
- `payment-code`: QR code for paying by phone, with the time left and a button for a new one once it has expired.
- `payment-icons`: Icons for what has no brand: convenience store, bank transfer, cash on delivery, phone bill, gift card, member card, redeem code, wallet, contactless, and pay later. Draw them with `icon`.
- `payment-mark`: What every brand’s mark is drawn with: its two forms, and its colors or shades of the text color. Needed only to add a brand of your own.
- `payment-marks`: Marks of Visa, Mastercard, JCB, UnionPay, American Express, Diners Club, Discover, Apple Pay, Google Pay, PayPal, and Amazon Pay in the brands’ own shapes: the symbol or the full mark (`form`), in brand colors or in one color (`tone`). Import the ones a shop accepts; the others cost nothing. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live. Not for: decoration, or a way to pay you don’t offer.
- `payment-marks-china`: Marks of Alipay, WeChat Pay, and e-CNY in the brands’ own shapes: the symbol or the full mark (`form`), in brand colors or in one color (`tone`). Import only the ones you need. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live. Not for: decoration, or a way to pay you don’t offer.
- `payment-marks-japan`: Marks of PayPay, Rakuten Pay, d Barai, au PAY, Merpay, FamiPay, iD, QUICPay, Rakuten Edy, nanaco, and of the carriers docomo, au, and SoftBank in the brands’ own shapes: the symbol or the full mark (`form`), in brand colors or in one color (`tone`). Import only the ones you need. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live. Not for: decoration, or a way to pay you don’t offer.
- `payment-marks-us`: Marks of Shop Pay, Venmo, Cash App Pay, Klarna, and Affirm in the brands’ own shapes: the symbol or the full mark (`form`), in brand colors or in one color (`tone`). Import only the ones you need. These are examples, not a real payment service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live. Not for: decoration, or a way to pay you don’t offer.
- `payment-number`: Detects the network of a card number, groups its digits, and catches typing mistakes in the number and expiry.
- `payment-order`: Sorts payment methods by what is common in the region of a locale, and parts them into groups.
- `plate-motion`: Springs for a background sliding along a row that can redirect at any time.
- `point-marks`: Marks of the Japanese point programs Ponta, d POINT, Rakuten Point, and V Point in the brands’ own shapes: the symbol or the full mark (`form`), in brand colors or in one color (`tone`). Import only the ones you need. These are examples, not a real point service. The marks belong to their owners; replace them with the official marks and follow each brand’s guidelines before going live. Not for: decoration, or a program you don’t take part in.
- `postal-code`: The digits, the hyphen, and the caret of `postal-code-field` after a keystroke.
- `postal-code-field`: Standalone postal code input with 〒, numeric keyboard, automatic hyphen, full-width digit normalization, and paste support, without looking anything up.
- `postal-icon`: Renders the 〒 postal mark with a stroke matching the icon set, for use with `Icon`.
- `press`: Classes and scale for press feedback on a custom control (`pressClass`, `pressScale`), or on a label and its control together (`pressWholeClass`). Not for: `button`, `toggle`, `menu`, `list`, and other components that include it.
- `questionnaire-state`: Tracks question completion, form payload, formatted answer summary, and next-question navigation.
- `reading-place`: Works out from the scroll position which heading is being read and how much has been read.
- `redeem-text`: Reads a code however it was typed: spaces, hyphens, lowercase, full-width characters, and look-alikes.
- `rest-unseen`: Pauses every endless `ui-` animation while it is out of view; imported beside the sheet that has one.
- `reveal-row`: Scrolls the list around a row until the row stands clear of the fades.
- `round-selection`: Gives what is selected in a text round corners, over several lines too (`useRoundSelection`), as `inline-edit` does in its field.
- `run-state`: Whether agent steps are running, done, or failed.
- `scan-code`: Barcode (Code 128) or QR code for a scanner, dark on light in either color scheme. Not for: a payment code that expires (`payment-code`).
- `scroller-of`: The box that scrolls around an element, or the page.
- `seen`: Runs something only while an element (`whileSeen`) or the tab (`whilePageSeen`) can be seen.
- `segment-forms`: Decides which names of a `tabs` or `segmented-control` row are shortened, and how wide each item is.
- `segment-layout`: Positions labels in narrow `tabs` or `segmented-control` rows and keeps the active item in view.
- `segment-movement`: Moves a `tabs` or `segmented-control` row between short and full names on one curve.
- `segment-name`: The full and the short form of a name in `tabs` and `segmented-control`.
- `segment-pointer`: Tells which item of a `tabs` or `segmented-control` row is hovered or focused.
- `selected-lines`: The lines a selection covers, and which of their corners are round; used by `selection-drawing`.
- `selection-drawing`: Draws a selection behind its text with round corners and follows it in every frame; used by `inline-edit` and `round-selection`.
- `sheet-shape`: Outline of a sheet that is one body with the lines of a sentence, and where it ends without cutting a line; used by `traced-text`.
- `sideways-wheel`: How a vertical wheel moves an element that only scrolls sideways; `use-sideways-wheel` loads it.
- `sliding-ground`: Single element that slides along a row to any width via transforms, preserves corner radius, and redirects smoothly from its current position and velocity.
- `small-mochi`: The mochi as a small passenger, used by `transit-card` and `transit-gate`.
- `soft-code`: Turns a QR matrix into one SVG path with rounded, merging modules.
- `soft-ground`: Precomputes list highlight motion: the subtle active-row background, the hover background it overlaps, and the row at a given Y offset.
- `soft-plates`: Animates list highlight surfaces in the browser along the path computed by `soft-ground`.
- `soft-shape`: Smooth closed SVG path `d` generators: the mochi silhouette, offset outlines around it, and ovals with independently animated halves.
- `spinner-film`: The frames of the kneaded `spinner` as one path, so a transform alone plays them.
- `stat-change`: How a figure has changed, for `change` of `StatTile`. `value` is a share such as 0.12, unless `format` says otherwise, and `better` says whether up or down is good; without it the change is neutral. Not for: the lines of a changed file (`code-changes`).
- `state-strip`: One bar per day for the state of a service, as on a status page. `data` lists `{ day, state, note }` from the oldest day on, and `config` gives each state its label and tone. Trouble stands higher as well as in another color, and a narrow strip shows the latest days only. Not for: figures over time (`chart`).
- `steady-text`: Calculates how much streamed text `use-steady-text` should display.
- `success-glow`: Subtle edge glow on a custom control after its checkmark draws: call `successGlow(control, { after })` in the press handler. Configured with `--glow-color`, `--glow-spread`, and `--glow-duration`. Not for: `feedback`, `checkbox`, and `toast`, which include it; background value changes, initial render, errors, or decoration.
- `text-diff`: Computes shared characters and per-character interpolation paths between two strings, even mid-transition.
- `till-card`: The shared behavior of `member-card` and `gift-card`: a slip with the code comes out from under the card, and the screen stays awake. `CardWallet` holds several and draws one out; with an `action` they stand in a pocket, without one the last lies there whole.
- `time-format`: Locale-aware clock times, durations, and dates.
- `toggle-icon`: Crossfades an outline icon to its filled state in place, for custom buttons with `aria-pressed`: `<ToggleIcon off={…} on={…} />`. Not for: a `toggle` (use `pressedIcon`), or distinct action icons like play and pause.
- `transcript`: Live voice transcript: finalized words at full contrast, interim or unspoken words muted.
- `transit-gate`: The moment of touching a ticket gate: a card held to the reader, its answer, and the way opening. Your app sets `state`.
- `use-address`: Manages address state across levels, postal lookup and place search, stale or failed requests, and mismatches between postal code and places.
- `use-audio-level`: Reads `MediaStream` volume for `level` in `dictation`, `audio-visualizer`, and `voice-conversation`. Expects an app-provided stream; requests no mic.
- `use-auto-height`: Sizes a text input’s height to fit its content.
- `use-count-up`: Counts a figure to its new value without rendering per frame.
- `use-follow-end`: Follows growing content at the end of a `scroll-area` until the user scrolls up.
- `use-narrow`: Whether the window is narrower than a breakpoint.
- `use-now`: Live current time for timers and counters.
- `use-reading`: The heading being read (`useReadingPlace`) and how much of the article has been read, as a number (`useReadingShare`) and as a bar that keeps to the scrolling (`useReadingBar`), from the ids of its headings.
- `use-sideways-wheel`: Lets a vertical wheel move an element that only scrolls sideways, and hands over to the page at either end. `ScrollArea` has it as `wheelSideways`.
- `use-steady-text`: Displays a streamed reply at a steady rate even when the model sends it in chunks, with at most 300 ms of delay.
- `use-takeover`: Focus management for a mode that replaces the current view: claims focus, closes on Escape, and restores focus.
- `use-wake-lock`: Keeps the screen awake while something has to be scanned.
- `voice-look`: Eye and mouth geometry for `voice-avatar` across states, including blink and smile timing.
- `voice-motion`: Voice-driven motion: the level as a number or a per-frame function, its rise and fall, and the spring of the avatar’s shape.
- `whole-numbers`: Keeps block numbers and postal codes such as 1-2-3 on one line in an address: `{wholeNumbers(address)}`.

## Screens

Each is one file with sample texts and data, added by its name like a part ([take](take.md#take-a-whole-screen)). The states are those its demo shows besides.

| Screen                | Topic                  | What for                                             | States                                                                    |
| --------------------- | ---------------------- | ---------------------------------------------------- | ------------------------------------------------------------------------- |
| `coding-with-agent`   | Working with AI        | Review and commit an agent’s code changes            | Going through the changes                                                 |
| `document-making`     | Working with AI        | Create, revise and download a document with an agent | Reviewing a proposed change                                               |
| `writing-with-agent`  | Working with AI        | Review an agent’s edits to a text one by one         | Going through the changes                                                 |
| `connections`         | Connected tools        | Manage linked third-party apps and accounts          | How sign-in can end; Loading, empty, failed                               |
| `connections-in-chat` | Connected tools        | Link external accounts right inside a chat           | For a single conversation                                                 |
| `mcp-servers`         | Connected tools        | Configure external AI tool servers and status        | From a configuration; One server and its tools; When something goes wrong |
| `skills`              | Connected tools        | Turn on extra capabilities for an AI                 | Loading, empty, unreadable                                                |
| `dashboard`           | Workspace and admin    | Track business metrics, charts, and records          | Loading, empty, failed                                                    |
| `expense-report`      | Workspace and admin    | Group receipts and amounts to claim expenses         | Draft, sent back, not sent, paid                                          |
| `files`               | Workspace and admin    | Browse folders and organize documents                | Uploading; Loading, empty, error                                          |
| `notifications`       | Workspace and admin    | Review unread alerts and updates by category         | Bell in the header; Choosing what comes where; Loading, empty, error      |
| `orders`              | Workspace and admin    | Look up customer purchases and shipments             | Loading, empty, failed                                                    |
| `settings`            | Workspace and admin    | Change account details and app preferences           | Loading and errors                                                        |
| `sign-in`             | Workspace and admin    | Let users log into their account                     | First steps; When the code doesn’t work                                   |
| `team`                | Workspace and admin    | Manage workspace members, roles, and invites         | Loading, alone, long names, failed                                        |
| `appointment`         | Storefront and booking | Pick an open date and time slot to book              | Full, taken, canceled                                                     |
| `checkout`            | Storefront and booking | Confirm shipping and payment to buy                  | Empty, changed, and declined                                              |
| `holiday-stay`        | Storefront and booking | Pick dates and guests to book a vacation stay        | Taken, updated, canceled                                                  |
| `landing-page`        | Storefront and booking | Pitch a product and guide visitors to try it         | Sign-up outcomes                                                          |
| `pricing-plans`       | Storefront and booking | Compare subscription tiers and pick a plan           | When the team grows                                                       |
| `product-listing`     | Storefront and booking | Filter and sort items across a shopping grid         | Compare products; Loading, failed, and sold out                           |
| `product-page`        | Storefront and booking | Check photos and details to buy an item              | Loading, sold out, and no reviews                                         |
| `api-reference`       | Docs and editorial     | Browse endpoints, parameters, and responses          | Outcomes of a test request                                                |
| `article`             | Docs and editorial     | Read an editorial story with media and notes         | Newsletter signup                                                         |
| `changelog`           | Docs and editorial     | Read product updates and fixes by release date       | Loading, empty, failed                                                    |
| `comments`            | Docs and editorial     | Read and reply in nested discussion threads          | Empty, not posted, closed                                                 |
| `guide`               | Docs and editorial     | Follow a tutorial step by step from the start        | Loading, missing, failed                                                  |
| `magazine`            | Docs and editorial     | Browse featured stories on an editorial front        | Loading, empty, failed                                                    |
| `help-center`         | Help and service       | Search answers and read self-serve help guides       | Loading, no results, error                                                |
| `status-page`         | Help and service       | Check live service uptime and past incidents         | All states                                                                |
| `support-request`     | Help and service       | Describe a problem and send a support ticket         | Loading, not sent, solved                                                 |
