import type { Problem } from "./known-names";

export interface Excuse {
  /** The end of the path, or a pattern for it. */
  readonly in: string | RegExp;
  readonly rule: string;
  /** What the message begins with; all of the rule without it. */
  readonly names?: readonly string[];
  readonly because: string;
}

export const isExcused = (
  { path, rule, found }: Problem,
  excuses: readonly Excuse[],
): boolean =>
  excuses.some(
    (each) =>
      each.rule === rule &&
      (typeof each.in === "string"
        ? path === each.in || path.endsWith(`/${each.in}`)
        : each.in.test(path)) &&
      (each.names === undefined ||
        each.names.some((name) => found.startsWith(name))),
  );

const inside = (
  file: string | RegExp,
  names: string,
  because: string,
): Excuse => ({ in: file, rule: "inside", names: names.split(" "), because });

/** What the parts do among themselves. A new line here needs a reason why no prop and no token will do. */
export const excusedInParts: readonly Excuse[] = [
  {
    in: "avatar-mochi.css",
    rule: "color",
    because: "Drawings, which keep their colours in every theme.",
  },
  {
    in: /\/(?:combobox|metadata|postal-code-field|address-postal-code)\.tsx$/,
    rule: "class",
    names: [
      "ui-combobox ",
      "ui-inline-meta ",
      "ui-inline-counts ",
      "ui-postal-code ",
      "ui-address-codes ",
    ],
    because: "The name of a root, by which a page can place it.",
  },
  {
    in: "context-meter.tsx",
    rule: "class",
    names: ["ui-context-meter__share "],
    because: "Its sheet comes with the composer, the only one to hide it.",
  },
  {
    in: /\/(?:content-transition-layers|frame-nudge|sidebar-inset|portal-host)\.tsx?$/,
    rule: "class",
    because: "Names of an animation, an event, a memory and a kind of class.",
  },
  {
    in: /\/(?:agent-field|date-label|gift-card|ranked-choice|segment-name)\.tsx$/,
    rule: "class",
    names: [
      "ui-agent-field__groups ",
      "ui-agent-field__pair ",
      "ui-date-label--… ",
      "ui-gift-card__of ",
      "ui-ranked-choice__reason ",
      "ui-segmented__label ",
    ],
    because: "Copies from before these were taken out; they paint nothing.",
  },
  {
    in: "payment-card.css",
    rule: "duration",
    because: "Copies from before it was a token, which has the same value.",
  },
  inside(
    "bar.css",
    "ui-meter__ ui-progress__",
    "The one sheet of a meter and a progress bar.",
  ),
  inside(
    /\/(?:address-places|combobox|input|number-field|postal-code-field|search-field|select)\.tsx$/,
    "ui-field-box__plate ui-field-box__control ui-field-trigger__",
    "The frame of all fields, which each of them fills itself.",
  ),
  inside(
    /\/(?:address-places|postal-code-field)\.css$/,
    "ui-field-box__side",
    "The frame of all fields; these two have more than one row or a sign in it.",
  ),
  inside(
    /\/(?:combobox|command|select)\.tsx$/,
    "ui-option-group__label ui-option__",
    "The list of options they share.",
  ),
  inside(
    /\/(?:segment-name|segmented-control)\.tsx$|\/segment-(?:layout|pointer)\.ts$/,
    "ui-segmented__ ui-text-morph__passage",
    "One row of segments in several files; its names change as a text does.",
  ),
  inside(
    /\/address-(?:movement\.ts|places\.tsx|places\.css|postal-code\.tsx|root\.css)$/,
    "ui-address-path__ ui-address-panel__notice ui-field__sign ui-field__message",
    "One address in several files.",
  ),
  inside(
    /\/(?:alert-dialog|card-actions|card-footer|context-menu|notice-close)\.tsx$/,
    "ui-card__ ui-dialog__backdrop ui-menu__positioner ui-notice__close",
    "The same part in a second form or file.",
  ),
  inside(
    /\/code-versions\.(?:tsx|css)$/,
    "ui-code-block__ ui-code-command__",
    "A block of code in several versions, in a file of its own for its weight.",
  ),
  inside(
    "questionnaire.tsx",
    "ui-form-control-label__control",
    "The row is an option with a field in it, which the label cannot hold.",
  ),
  inside(
    /\/(?:composer|message-editor|questionnaire)\.css$/,
    "ui-textarea__",
    "The box around the field is its frame, so its text and its foot take their distances from there.",
  ),
  inside(
    /\/(?:code-block|data-table|time-column)\.css$/,
    "ui-scroll-area__",
    "A row of code, a head that stays and a wheel of times need no bar or no fade there.",
  ),
  inside(
    "data-table.css",
    "ui-table__ ui-action-bar__text ui-panel-line__grip",
    "A table with columns to pull and to choose; the plain one knows nothing of it.",
  ),
  inside(
    "sidebar.css",
    "ui-drawer__",
    "On a phone the sidebar is the drawer, with the room of its own rows.",
  ),
  inside(
    /\/(?:form-control-label|trip-timeline)\.css$/,
    "ui-collapsible__panel ui-drawer__body ui-dialog__scroll",
    "The ground of an option stands outside its line, and what clips makes room for it.",
  ),
  inside(
    "chat-thread.css",
    "ui-message__content",
    "What a search has found is on gold for a moment.",
  ),
  inside(
    "composer.css",
    "ui-context-meter__share",
    "In a narrow row the ring stands alone.",
  ),
  inside(
    "option-list.css",
    "ui-scroll-area__",
    "The bar lies over the room at the end of the rows, so they are as far from both edges.",
  ),
  inside(
    "option-list.css",
    "ui-icon__stop",
    "The colours of a mark go with the ground of the row.",
  ),
  inside(
    "checkpoint.css",
    "ui-marker__leading",
    "A marker with a quieter sign.",
  ),
  inside(
    /\/(?:order-code|order-savings)\.css$/,
    "ui-order-saving__name ui-number-field__unit ui-redeem-code__remove",
    "Rows of one bill: a code has digits of equal width, a narrow field no unit.",
  ),
  inside(
    "sub-agent.css",
    "ui-agent-steps__list",
    "The steps lie one level deeper, on the same line.",
  ),
  {
    in: "press.ts",
    rule: "class",
    names: ["ui-press-cover ", "ui-press-body "],
    because: "A mark for the script alone, which finds the body of a link.",
  },
  {
    in: /\/(?:alternatives|stable-width-text|anchored-popover)\.tsx$/,
    rule: "class",
    names: [
      "ui-alternatives ",
      "ui-stable-width-text ",
      "ui-anchored-popover ",
    ],
    because: "The former root, for the sheets of a project.",
  },
  {
    in: "parcel-track.tsx",
    rule: "class",
    because:
      "The classes from before `step-track`, for the sheets of a project.",
  },
  {
    in: "amount-choice.tsx",
    rule: "class",
    names: ["ui-amount-choice "],
    because: "The name of a root, by which a page can place it.",
  },
  inside("transit-card.css", "ui-list__cells", "Trips in a narrow list."),
];
