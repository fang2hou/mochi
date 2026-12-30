import { Button } from "../../../registry/ui/button";
import {
  Toast,
  ToastProvider,
  type ToastTone,
} from "../../../registry/ui/toast";
import { describePart } from "../description";

const ignore = () => undefined;

const inPlace = `
  [data-cell] .ui-toast-stack { position: static !important; width: 440px !important; }
  [data-cell] .ui-toast { position: relative !important; translate: none !important; opacity: 1 !important; }
  [data-cell] .ui-toast::after { display: none !important; }
  [data-cell] .ui-notice__row { flex-direction: column !important; align-items: flex-start !important; }
  [data-cell] .ui-notice__text { flex-basis: auto !important; align-self: stretch; }
  [data-cell] .ui-toast__sign { display: inline-flex !important; align-items: center; }
  /* The words hang beside the sign, which a layer cannot; in one line both look alike. */
  [data-cell] :is(.ui-notice__title, .ui-notice__body) { padding-inline-start: 0 !important; }
  [data-cell] .ui-notice__sign { margin-inline-start: 0 !important; }`;

export default describePart({
  component: "Toast",
  code: '<Toast tone={tone} title="{title}">{children}</Toast>',
  root: ".ui-toast",
  variants: {
    tone: ["neutral", "success", "danger"] satisfies readonly ToastTone[],
  },
  restsAfter: 600,
  width: 440,
  about: "A short message at the lower edge that goes by itself or by a press.",
  sheet: inPlace,
  render: ({ tone }, cell) => (
    <ToastProvider container={cell}>
      <Toast
        tone={tone as ToastTone}
        title={tone === "danger" ? "Upload failed" : "Report sent"}
        action={
          <Button tone="ghost" size="compact">
            Undo
          </Button>
        }
        onClose={ignore}
      >
        Everyone on the team can read it now.
      </Toast>
    </ToastProvider>
  ),
  layers: {
    ".ui-toast": { width: "fixed" },
    ".ui-toast__content": { inPlace: true, name: "notice" },
    ".ui-notice__title": { text: "title", shown: "show title" },
    ".ui-notice__body": { text: "children", shown: "description" },
    ".ui-notice__sign": { name: "sign" },
    ".ui-toast__light": { name: "light" },
    ".ui-notice__actions": {
      name: "actions",
      shown: "actions",
      slot: "action",
    },
    ".ui-notice__close": { name: "close", shown: "close" },
    ".ui-notice__actions > .ui-button": { width: "hug" },
  },
});
