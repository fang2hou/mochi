import { Button } from "../../../registry/ui/button";
import {
  Notice,
  type NoticeEmphasis,
  type NoticeTone,
} from "../../../registry/ui/notice";
import { describePart } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "Notice",
  code: '<Notice tone={tone} emphasis={emphasis} title="{title}">{children}</Notice>',
  // A toast is a notice too, drawn in its own part.
  root: ".ui-notice:not(.ui-toast__content)",
  variants: {
    tone: [
      "neutral",
      "info",
      "success",
      "warning",
      "danger",
      "ai",
    ] satisfies readonly NoticeTone[],
    emphasis: ["quiet", "strong"] satisfies readonly NoticeEmphasis[],
  },
  rows: ["emphasis"],
  width: 480,
  recognise: (element) => ({
    tone: element.getAttribute("data-tone") ?? "neutral",
    emphasis: element.getAttribute("data-emphasis") ?? "quiet",
  }),
  sheet: `
  /* The words hang beside the sign, which a layer cannot; in one line both look alike. */
  [data-cell] :is(.ui-notice__title, .ui-notice__body) { padding-inline-start: 0 !important; }
  [data-cell] .ui-notice__sign { margin-inline-start: 0 !important; }`,
  render: ({ tone, emphasis }) => (
    <Notice
      tone={tone as NoticeTone}
      emphasis={emphasis as NoticeEmphasis}
      title="Budget review on Friday"
      actions={
        <Button tone="ghost" size="compact">
          Open
        </Button>
      }
      onClose={ignore}
    >
      Send your figures to the finance team by noon.
    </Notice>
  ),
  layers: {
    ".ui-notice": { width: "fixed" },
    ".ui-notice__title": {
      text: "title",
      shown: "show title",
      height: "fixed",
    },
    ".ui-notice__body": { text: "children", shown: "description" },
    ".ui-notice__sign": { name: "sign" },
    ".ui-notice__actions": {
      name: "actions",
      shown: "actions",
      slot: "buttons",
    },
    ".ui-notice__close": { name: "close", shown: "close" },
    ".ui-notice__actions > .ui-button": { width: "hug" },
  },
});
