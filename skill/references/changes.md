# Changes

What a project has to change in its own code when it takes a later version, the latest first. `update` of the setup shows the lines that concern the parts a project has ([change](change.md#take-a-later-version)).

- 2027-01-01 `tokens`, `card`, `popover`: A `Separator` directly in a `Card` or a `Popover` has the padding of the box on both sides; take a margin of your own off it. A box of your own around `OrderSummary` sets `--section-air` to its padding, which is 20 px where nothing says it.
- 2026-12-31 `parts-base`, `empty-state`, `command`, `data-table`, `chart`, `comparison`, `file-drop`, `till-card`, `voice-conversation`: A centred sentence has lines of similar length in every language. One of your own takes `text-wrap-style: var(--centered-wrap)` beside `text-align: center`.
- 2026-12-31 `avatar`, `timeline`, `attendee-list`: Without a picture an `Avatar` shows a drawn mochi and no longer the short name or initials, and its `tone` shows only behind a name or an icon. `variant="name"` brings the name back. `identity` keeps the drawing when a name changes, `face` chooses one, and `AvatarFacesProvider` changes the set; `TimelineItem` has `byId` and `face`, a person of `AttendeeList` has `face`.
- 2026-12-30 `parts-base`, `notice`, `toast`, `field`, `prose`: Running text in Japanese fills its lines and breaks between any two letters; only titles, labels and buttons still break between phrases. A title of your own that is no `h1` to `h3` takes `word-break: var(--title-break)`. In `notice`, `toast`, `field` and the task lists of `prose` further lines begin under the first letter and no longer under the sign.
- 2026-12-30 `traced-text`: `CarriedWords` is `EvidenceHighlight` and `ThreadPlace` is `ChangeAnchor`; their props types are renamed with them, and no prop changes.
- 2026-12-30 `document-view`: `DocumentPlace` is `DocumentRegion`, and `DocumentPlaceProps` is `DocumentRegionProps`; no prop changes.
- 2026-12-30 `address-filled`, `address-panel`: `AddressFilled` is `AddressAutofill`, `AddressFilledProps` is `AddressAutofillProps`, and `PanelFailure` is `AddressPanelError`; no prop changes.
- 2026-12-30 `panel-line`: `PanelLine` is `PanelResizeHandle`, and `PanelLineProps` is `PanelResizeHandleProps`; no prop changes.
- 2026-12-30 `gift-card`: `GiftCardLookChoice` is `GiftCardDesignPicker`, and `GiftCardLookChoiceProps` is `GiftCardDesignPickerProps`; no prop changes.
- 2026-12-30 `sub-agent`, `agent-icons`: `SubAgent` is `Subagent`, `SubAgentProps` is `SubagentProps`, and `SubAgentIcon` is `SubagentIcon`; no prop changes.
- 2026-12-30 `menu`, `context-menu`, `menubar`: `MenuLabel` is `MenuGroupLabel`, `ContextMenuLabel` is `ContextMenuGroupLabel`, and `MenubarLabel` is `MenubarGroupLabel`; `MenuLabelProps` is `MenuGroupLabelProps`. No prop changes.
- 2026-12-30 `version-list`: The root of `VersionList` is a `div` around the `ol`, so a `ref` and a selector for `ol` change. What brings a version back is one button below the list, disabled while the current one is looked at, and the sign of the agent shows only where versions of both are mixed. New is `extent` of a version.
- 2026-12-30 `time-range-picker`: `TimeRangePicker` is `TimePicker` with `mode="range"` and `inline`. Its value is two times of the day, `{ start: "10:00", end: "11:30" }`, and no moments; an end that is not after the start is on the next day, and the app adds day and zone. The former name goes on with moments, but its form sends `10:00/11:30`, and `unselected` opens in the morning.
- 2026-12-30 `alternatives`: `Alternatives` is a `RadioGroup` with a `RadioTile` for each item: `label` of the group is `aria-label`, `label` of an item is the content of the tile, and `recommendedText` is a text in `recommended`. `chosenText` is gone. A tile with `gone` shows it in place of the note.
- 2026-12-30 `amount-choice`: `AmountChoice` is a `RadioGroup` with a `RadioTile` for each sum, written with `formatMoney`; a sum over `most` is `disabled`.
- 2026-12-30 `simple-select`: `SimpleSelect` is `Select` with `options`; no other prop changes.
- 2026-12-30 `stable-width-text`: `StableWidthText` is `TextMorph` with `variants`, and `current` is `text`.
- 2026-12-30 `anchored-popover`: `AnchoredPopover` is `Popover` whose `PopoverContent` has an `anchor`: `onClose` is `onOpenChange`, `placement` is `side` and `align`, `gap` is `sideOffset`, `label` is `aria-label`, `focusOnOpen` is `initialFocus`, `returnFocus={false}` is `finalFocus={false}`, and `staysOnAxis` is `collisionAvoidance={{ fallbackAxisSide: "none" }}`.
- 2026-12-30 `toggle-group`: `ToggleGroup` is imported from `toggle`.
- 2026-12-30 `error-banner`: `ErrorBanner` is imported from `notice`, and its `action` is `actions`.
- 2026-12-30 `elapsed-minutes`: `ElapsedMinutes` is `ElapsedTime` with `unit="minutes"`.
- 2026-12-30 `checkpoint`: `Checkpoint` is imported from `marker` and looks like every other `Marker`.
- 2026-12-30 `parcel-track`, `step-track`: `ParcelTrack` is gone, and so is `pieces` of `StepTrack`; write `StepTrack`.
- 2026-12-30 `caret`, `use-scale-correction`: They are gone from mochi; a copy that a project uses stays its own.
- 2026-12-29 `ui-text`: A page rendered on a server is in English until the browser has it, unless `UiTextProvider` with the language of the page stands around the app. (#218)
- 2026-12-27 `tokens`: The names for sizes of text, for easing and for the main ink are new, such as `--text-note` for `--text-sm`. `rename` of the setup changes them in the whole project. (#160)
- 2026-12-27 `tokens`: The `--color-info` tokens are gone; information is ink, `--color-text` and `--color-border`. (#164)
- 2026-12-27 `notice`, `badge`: The tone `accent` is `info`, the tone `danger-strong` of `Badge` is `danger`. (#164)
- 2026-12-27 `notice`, `error-banner`: `icon` of `Notice` and `badge` of `ErrorBanner` are gone; each tone brings its own sign. (#164)
- 2026-12-27 `list`, `preview-card`, `resizable`: What ended in `Head` ends in `Header`, such as `ListHeader`. (#113)
- 2026-12-27 `menu`: `MenuChoices` is `MenuRadioOptions`. (#113)
- 2026-12-27 `message`: `MessageCopy` and `MessageRetry` are `MessageCopyButton` and `MessageRetryButton`. (#113)
- 2026-12-27 `page`: `EntryPage` is `CenteredPage`. (#113)
- 2026-12-27 `portal-host`: `NothingOpens` is `DisableOverlays`. (#113)
- 2026-12-27 `sidebar`: `SidebarPage` is `SidebarInset`, `SidebarNone` is `SidebarEmpty`. (#113)
- 2026-12-27 `action-bar`, `activity-row`, `agent-steps`, `anchored-popover`, `audio-visualizer`, `checkbox`, `citation`, `content-transition`, `date-label`, `error-banner`, `inline-edit`, `metadata`, `progress`, `simple-select`, `stable-width-text`, `terminal`: These files are new names of `floating-bar`, `run-line`, `run-steps`, `floating-panel`, `voice-level`, `check-box`, `source`, `exchange`, `day-label`, `error-bar`, `inline-field`, `facts`, `progress-bar`, `select-menu`, `stable-text`, `terminal-run`. (#113)
