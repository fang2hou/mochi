# Changes

What a project has to change in its own code when it takes a later version, the latest first. `update` of the setup shows the lines that concern the parts a project has ([change](change.md#take-a-later-version)).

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
