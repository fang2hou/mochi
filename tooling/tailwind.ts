import { layerOrder } from "./registry-contracts";

// The drawn radius of each name; the plain number would be a third of the way too small under a squircle.
const radii: Readonly<Record<string, string>> = {
  tag: "--radius-button-tiny",
  tool: "--radius-button",
  control: "--surface-radius-control",
  inside: "--surface-radius-inside",
  section: "--surface-radius-section",
  card: "--surface-radius-card",
  dialog: "--surface-radius-dialog",
  sheet: "--surface-radius-sheet",
};
const roundEnds = new Set(["full", "bar"]);

// The line of each size, as long as there is no token for it.
const lines: Readonly<Record<string, string>> = {
  tiny: "16px",
  label: "18px",
  note: "20px",
  body: "22px",
  heading: "24px",
  lead: "24px",
  subtitle: "26px",
  title: "28px",
  page: "32px",
  figure: "36px",
};

// Ours, and the namespace in which Tailwind looks for it.
const namespaces = [
  ["--color-", "--color-"],
  ["--shadow-", "--shadow-"],
  ["--font-", "--font-"],
  ["--leading-", "--leading-"],
  ["--ease-", "--ease-"],
  ["--spring-", "--ease-spring-"],
  ["--duration-", "--transition-duration-"],
  ["--layer-", "--z-index-"],
  ["--width-dialog-", "--container-dialog-"],
] as const;

const corners = [
  "",
  ..."s e t r b l ss se ee es tl tr br bl".split(" ").map((side) => `-${side}`),
];

/** The names in the order of the sheet, each once. */
export const tokenNames = (tokens: string): readonly string[] => [
  ...new Set(
    [...tokens.matchAll(/^\s*(--[\w-]+)\s*:/gm)].map(([, name = ""]) => name),
  ),
];

export function tailwindTheme(
  names: readonly string[],
): ReadonlyMap<string, string> {
  const theme = new Map<string, string>();
  for (const [ours, theirs] of namespaces)
    for (const name of names)
      if (name.startsWith(ours))
        theme.set(theirs + name.slice(ours.length), `var(${name})`);
  for (const name of names) {
    const size = /^--text-(.+)$/.exec(name)?.[1];
    if (size !== undefined) {
      const line = lines[size];
      theme.set(name, `var(${name})`);
      if (line !== undefined)
        theme.set(`${name}--line-height`, `var(--leading-${size}, ${line})`);
    }
    const radius = /^--radius-(.+)$/.exec(name)?.[1];
    if (radius !== undefined) {
      theme.set(name, `var(${radii[radius] ?? name})`);
      if (!roundEnds.has(radius)) theme.set(`--corner-${radius}`, "squircle");
    }
  }
  return theme;
}

// A part, and what may hold a whole page and leaves its size to that.
const ui = ':where([class^="ui-"], [class*=" ui-"])';
const outermost = `${ui}:not(${ui}:not([class*="ui-scroll-area"], [class*="ui-sidebar"]) *)`;

// The parts that name no size of their own and have always taken that of the page. What stands in a line of words, such
// as `DateLabel`, is not among them, for it is as large as those words.
export const sizedByThePage = [
  "accordion",
  "action-bar",
  "button",
  "button-pair",
  "calendar",
  "card-face",
  "card-wallet",
  "centered-page",
  "chat-thread",
  "collapsible",
  "command",
  "comparison",
  "composer",
  "conversation",
  "dialog",
  "dictation",
  "drawer",
  "drawer__viewport",
  "member-link",
  "menu",
  "menu__positioner",
  "menubar",
  "message",
  "navigation-menu",
  "navigation-menu__positioner",
  "order-savings",
  "option-positioner",
  "page",
  "page-header",
  "payment-code",
  "popover",
  "popover__positioner",
  "preview-card",
  "preview-card__positioner",
  "radio-group",
  "redeem-code",
  "resizable",
  "resizable-frame",
  "surface-area",
  "tabs",
  "till-card",
  "toast",
  "toast-stack",
  "traced-text",
  "transit-top-up",
  "voice-conversation",
];

// What `base.css` does for a page, held to the parts: the page has its own reset, font, size and scrolling.
const partsBase = `@layer base {
  :where(${ui}, ${ui} *),
  :where(${ui}, ${ui} *)::before,
  :where(${ui}, ${ui} *)::after {
    box-sizing: border-box;
  }

  :where(${ui}, ${ui} *):where(button) {
    font: inherit;
    color: inherit;
  }

  /* The theme colors the text of \`:root\`, \`.dark\` and \`.light\`; here that is left to the page. */
  :where(:root, .dark, .light) {
    color: inherit;
  }

  body,
  [lang] {
    --title-wrap: balance;
    --centered-wrap: balance;
    --title-break: auto-phrase;
    --ink-over: 0;
    --ink-under: 0;
  }

  body:is(:lang(ja), :lang(zh)),
  [lang]:is(:lang(ja), :lang(zh)) {
    --title-wrap: auto;
  }

  @supports (word-break: auto-phrase) {
    body:lang(ja),
    [lang]:lang(ja) {
      --title-wrap: balance;
    }
  }

  body:lang(ja),
  [lang]:lang(ja) {
    --ink-over: 0.1;
    --ink-under: 0.1;
  }

  body:lang(zh),
  [lang]:lang(zh) {
    --ink-over: 0.12;
    --ink-under: 0.09;
  }

  body:lang(ko),
  [lang]:lang(ko) {
    --title-break: keep-all;
    --ink-over: 0.11;
    --ink-under: 0.08;
  }

  body:is(:lang(ar), :lang(fa)),
  [lang]:is(:lang(ar), :lang(fa)) {
    --ink-over: 0.03;
    --ink-under: 0.33;
  }

  ${outermost} {
    line-break: strict;
    word-break: normal;
    text-autospace: no-autospace;
    overflow-wrap: break-word;
  }

  ${outermost}:is(:lang(ja), :lang(zh)) {
    text-autospace: normal;
  }

  ${outermost}:lang(ko) {
    word-break: keep-all;
  }

  /* What names no size takes the one the parts are drawn for. \`:is()\` counts for more than the reset of a button. */
  ${outermost}:is(
    ${sizedByThePage.map((name) => `.ui-${name}`).join(", ")}
  ) {
    color: var(--color-text);
    font-size: var(--text-body);
    line-height: var(--leading-body, 22px);
  }

  ${ui} {
    scrollbar-width: none;
  }

  ${ui}:is(h1, h2, h3),
  ${ui} :is(h1, h2, h3) {
    text-wrap-style: var(--title-wrap);
    word-break: var(--title-break);
  }

  ${ui}:is(input, textarea, [contenteditable]:not([contenteditable="false"])),
  .ui-typed {
    text-wrap-style: auto;
  }

  ${ui}:is(input, textarea, [contenteditable]:not([contenteditable="false"])):not(:lang(ko)),
  .ui-typed:not(:lang(ko)) {
    word-break: normal;
  }

  ${ui} :is(pre, code, samp) {
    text-autospace: no-autospace;
  }

  @media (prefers-reduced-motion: reduce) {
    ${ui},
    ${ui} *,
    ${ui}::before,
    ${ui}::after {
      animation-duration: 0.01ms !important;
      animation-iteration-count: 1 !important;
      transition-duration: 0.01ms !important;
    }
  }

  /* Safari on a phone would zoom the page for a field with smaller letters. */
  @media (pointer: coarse) {
    ${ui}:is(input, textarea, select, [contenteditable]:not([contenteditable="false"])),
    .ui-typed {
      font-size: max(16px, 1em) !important;
    }
  }

  :where(${ui}, ${ui} *):where(button, summary, label, legend, a.ui-press, [role="button"], [role="tablist"], [role="menu"], [role="listbox"], [role="toolbar"], [role="tooltip"]) {
    -webkit-user-select: none;
    user-select: none;
    -webkit-touch-callout: none;
  }

  :where(${ui}, ${ui} *):where(input, textarea, [contenteditable]:not([contenteditable="false"])) {
    -webkit-user-select: text;
    user-select: text;
    -webkit-touch-callout: default;
  }

  ${ui}:where(:not(:root))::selection,
  ${ui} *::selection {
    background-color: var(--color-selection);
    color: var(--color-on-selection);
  }

  ${ui}::placeholder {
    -webkit-user-select: none;
    user-select: none;
  }

  ${ui}:placeholder-shown::selection {
    background-color: transparent;
  }
}`;

/** The registered properties and the shared classes of `base.css`, without what it does to the page. */
export function helpersOf(base: string): string {
  const from = base.indexOf("@layer base {");
  const to = base.indexOf("@layer components {");
  if (from === -1 || to < from)
    throw new Error("base.css has its rules for the page before the others");
  return `${base.slice(layerOrder.length, from).trim()}\n\n${base.slice(to).trim()}`;
}

/** For a page that keeps its own looks, with Tailwind or without. */
export const partsBaseSheet = (base: string) => `${layerOrder}
@import "./tokens.css";

/* All the parts need of a page: the tokens and the shared rules, held to the parts. The page keeps its own reset, font, size and scrolling; \`base.css\` in place of this sheet takes over the page too. Written by \`mise run registry\`; do not edit. */

${helpersOf(base)}

${partsBase}
`;

export const tailwindSheet = (tokens: string) => `${layerOrder}
@import "./parts-base.css";

/* Connects the parts and the tokens with Tailwind v4: \`bg-surface\`, \`text-note\`, \`rounded-card\`. It leaves the page alone; \`base.css\` beside it takes over the page too. Written by \`mise run registry\`; do not edit. */

/* \`reference\` writes no variable of the same name over the token, \`inline\` leaves the token to the element, so a theme or a side holds for a part of the page, and \`default\` lets the names of the project go first. */
@theme default reference inline {
${[...tailwindTheme(tokenNames(tokens))].map(([name, value]) => `  ${name}: ${value};`).join("\n")}
}

/* The radii are drawn for a squircle. */
${corners.map((corner) => `@utility rounded${corner}-* {\n  corner-shape: --value(--corner-*);\n}`).join("\n")}

/* White or black, as the side is. A color, for only a color is worked out by \`light-dark()\`. */
@property --ui-side {
  syntax: "<color>";
  inherits: true;
  initial-value: #fff;
}

@layer theme {
  :root,
  .dark,
  .light {
    --ui-side: light-dark(#fff, #000);
  }
}

/* An element with a class says its side itself; any other has that of the element around it, which knows \`color-scheme\` too. The first rule alone also holds in a browser without style queries. */
@custom-variant dark {
  &:where(.dark, .dark *:not(.dark .light, .dark .light *)) {
    @slot;
  }
  @container style(--ui-side: #000) {
    &:where(:not(.dark, .light)) {
      @slot;
    }
  }
}
`;
