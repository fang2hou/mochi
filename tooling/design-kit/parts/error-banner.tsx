import { Button } from "../../../registry/ui/button";
import { ErrorBanner } from "../../../registry/ui/notice";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "ErrorBanner",
  page: "notice",
  code: '<ErrorBanner title="{title}" actions={<Button>…</Button>}>{children}</ErrorBanner>',
  root: ".ui-notice.kit-error-banner",
  variants: { description: yesOrNo },
  width: 480,
  about:
    "A failure that stops the work, with what to do about it. Only one on a page.",
  sheet: `
  /* The words hang beside the sign, which a layer cannot; in one line both look alike. */
  [data-cell] :is(.ui-notice__title, .ui-notice__body) { padding-inline-start: 0 !important; }
  [data-cell] .ui-notice__sign { margin-inline-start: 0 !important; }`,
  render: ({ description }) => (
    <ErrorBanner
      className="kit-error-banner"
      title="The report could not be saved"
      actions={
        <Button tone="secondary" size="compact">
          Try again
        </Button>
      }
    >
      {description === "true"
        ? "Check the connection, then try once more."
        : undefined}
    </ErrorBanner>
  ),
  layers: {
    ".ui-notice": { width: "fixed" },
    ".ui-notice__title": { text: "title" },
    ".ui-notice__body": { text: "children" },
    ".ui-notice__sign": { name: "sign" },
    ".ui-notice__actions": {
      name: "actions",
      shown: "actions",
      slot: "actions",
    },
    ".ui-notice__actions > .ui-button": { width: "hug" },
    // On the deep ground a button is a plate of its own.
    ".ui-notice__head.dark .ui-button": { inPlace: true, name: "button" },
  },
});
