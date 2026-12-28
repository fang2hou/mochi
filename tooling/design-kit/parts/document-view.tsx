import {
  DocumentPage,
  DocumentPlace,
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
  sheet: `
    [data-cell] * { transition: none !important; }
    [data-cell] .ui-document-view__page { transform: none !important; }
    [data-cell] .ui-document-place { margin-inline-start: 4px; }
    [data-cell] .ui-document-place { margin-inline-start: 4px; }
    [data-cell] .ui-document-place::before { display: none; }
    [data-cell] .ui-document-place[data-lit] {
      border-radius: var(--radius-tag);
      background: var(--color-hit-current);
    }`,
  render: ({ lit }) => (
    <DocumentView label="Invoice" place={lit === "true" ? "total" : undefined}>
      <DocumentPage>
        <p>Invoice for March</p>
        <p>Room hire, two days</p>
        <p>
          Total <DocumentPlace id="total">$640.00</DocumentPlace>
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
