import {
  DocumentPage,
  DocumentRegion,
  DocumentView,
} from "../../../registry/ui/document-view";
import { describePart, yesOrNo } from "../description";

export default describePart({
  component: "DocumentView",
  code: '<DocumentView label="Invoice" place="total"><DocumentPage>…</DocumentPage></DocumentView>',
  root: ".ui-document-view",
  variants: { lit: yesOrNo },
  width: 360,
  restsAfter: 900,
  // The line lies over the page on the site, and under it here, so the page leaves it free.
  sheet: `
    [data-cell] * { transition: none !important; }
    [data-cell] .ui-document-view__page { inset: 1px auto auto 1px; transform: none !important; }
    [data-cell] .ui-document-page {
      width: 358px;
      border-start-start-radius: calc(var(--surface-radius-control) - 1px);
      border-start-end-radius: calc(var(--surface-radius-control) - 1px);
      corner-shape: squircle;
    }
    [data-cell] .ui-document-place[data-lit]::before { transition: none !important; }`,
  render: ({ lit }) => (
    <DocumentView label="Invoice" place={lit === "true" ? "total" : undefined}>
      <DocumentPage>
        <p>Invoice for March</p>
        <p>Room hire, two days</p>
        <p>
          Total <DocumentRegion id="total">$640.00</DocumentRegion>
        </p>
      </DocumentPage>
    </DocumentView>
  ),
  layers: {
    ".ui-document-view": { width: "fixed" },
    ".ui-document-view__page": { slot: "children" },
    ".ui-document-view__zoom": { inPlace: true },
  },
});
