import type { Excuse } from "../registry/setup/part-excuses";

const scenes = /^preview\/scenes\//;

export const excusedHere: readonly Excuse[] = [
  {
    in: scenes,
    rule: "text-size",
    because:
      "A scene is drawn in a size of its own and made smaller as a whole; its letters do not grow under a finger.",
  },
  {
    in: /^preview\/scenes\/(?:avatar|badge|card|content-transition)\.css$/,
    rule: "gold",
    because: "Drawings, not letters.",
  },
  {
    in: /^preview\/scenes\/(?:caret|context-menu|error-boundary)\.css$/,
    rule: "radius",
    because: "A caret and a small picture, below the size of a squircle.",
  },
  {
    in: /^preview\/scenes\/(?:action-bar|checkbox|marker|portal-host|radio-group)\.(?:css|tsx)$/,
    rule: "inside",
    because:
      "The part beside it is in the same picture, in the same larger size.",
  },
  {
    in: /^preview\/src\/(?:chat-page|example|flavours|language-switch|preview|proposal-work|scene|shopping|wall)\.(?:css|tsx)$/,
    rule: "inside",
    names: [
      "ui-chat-thread__",
      "ui-scroll-area__",
      "ui-voice-avatar__",
      "ui-menu__item ",
      "ui-segmented__",
      "ui-statement__words ",
      "ui-notice__actions ",
      "ui-dialog__footer ",
      "ui-table__",
    ],
    because:
      "The frame of the preview, which draws names as outlines, the mochi in small and its code without a bar.",
  },
  {
    in: /^preview\/(?:demos|scenes)\/(?:checkout|product-listing|product-page)\.(?:css|tsx)$/,
    rule: "color",
    because: "The cloth of the drawn garments and the paper they lie on.",
  },
  {
    in: /^preview\/(?:demos|scenes)\/(?:dashboard|holiday-stay|landing-page|orders)\.(?:css|tsx)$/,
    rule: "color",
    because: "Drawn pictures of things, which keep their colours in the dark.",
  },
  {
    in: "preview/src/typed-text.tsx",
    rule: "inside",
    because: "Words in place of a field, for no scene takes the focus.",
  },
  {
    in: "preview/src/mark.css",
    rule: "color",
    because: "The mochi of each theme, seen while another theme holds.",
  },
  {
    in: "preview/src/flavours.css",
    rule: "focus",
    because: "The row of segments draws the ring.",
  },
  {
    in: "preview/src/language-switch.css",
    rule: "text-size",
    because: "The height of a drawn name in a sign of a fixed size.",
  },
];
