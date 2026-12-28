import { Ellipsis } from "lucide-react";
import { Icon } from "../../../registry/ui/icon";
import { Pagination } from "../../../registry/ui/pagination";
import { segmentClass, segmentedClass } from "../../../registry/ui/segmented";
import { describePart, pressStates, yesOrNo } from "../description";

const sizes = ["regular", "compact"] as const;
type Size = (typeof sizes)[number];

const sizeOf = (element: Element) =>
  element.closest(".ui-pagination--compact") === null ? "regular" : "compact";

export default describePart(
  {
    component: "PageNumber",
    code: "<Pagination page={page} pageCount={pageCount} onPageChange={setPage} />",
    root: ".ui-pagination__slot",
    variants: {
      size: sizes,
      current: yesOrNo,
      gap: yesOrNo,
      state: pressStates,
    },
    omit: ({ size, current, gap, state }) =>
      (size === "compact" && state !== "rest") ||
      (gap === "true" && (current === "true" || state !== "rest")) ||
      (current === "true" && state === "disabled"),
    rows: ["size", "current", "gap"],
    recognise: (element) => ({
      size: sizeOf(element),
      current: String(element.matches("[data-selected]")),
      gap: String(element.matches("[data-gap]")),
    }),
    sheet: `
      [data-cell] .ui-pagination:not(:has(.ui-pagination__body)) .ui-segmented {
        background: none !important;
      }
      [data-cell] .ui-pagination__slot[data-selected] {
        background: var(--color-thumb);
        box-shadow: var(--shadow-thumb);
      }
      [data-cell] .ui-pagination__slot[data-selected] .ui-pagination__number {
        color: var(--color-on-thumb);
      }`,
    render: ({ size, current, gap, state }) => (
      <nav className={`ui-pagination ui-pagination--${size}`}>
        <div className={segmentedClass({ size: size as Size })}>
          <div
            className="ui-pagination__row"
            style={{ "--page-digits": 2 } as object}
          >
            <button
              type="button"
              className={segmentClass("ui-pagination__slot")}
              data-selected={current === "true" ? "" : undefined}
              disabled={state === "disabled"}
            >
              {gap === "true" ? (
                <Icon icon={Ellipsis} />
              ) : (
                <span className="ui-pagination__number">4</span>
              )}
            </button>
          </div>
        </div>
      </nav>
    ),
    layers: {
      ".ui-pagination__slot": { width: "fixed", height: "fixed" },
      ".ui-pagination__number": { text: "page" },
      ".ui-icon": { name: "gap" },
    },
  },
  {
    component: "Pagination",
    code: '<Pagination page={page} pageCount={pageCount} size="{size}" form="{form}" onPageChange={setPage} />',
    root: ".ui-pagination",
    variants: { form: ["full", "short"], size: sizes },
    restsAfter: 400,
    about:
      "Steps through pages. The short form stands where the numbers do not fit.",
    recognise: (element) => ({
      form: element.getAttribute("data-form") ?? "full",
      size: sizeOf(element),
    }),
    render: ({ form, size }) => (
      <Pagination
        page={form === "short" ? 10 : 4}
        pageCount={12}
        form={form as "full" | "short"}
        size={size as Size}
      />
    ),
    layers: {
      ".ui-segmented": { inPlace: true },
      ".ui-pagination__wish": { skip: true },
      ".ui-selection-indicator": { skip: true },
      ".ui-pagination__row > .ui-pagination__slot": {
        width: "fixed",
      },
      ".ui-pagination__position": { name: "position" },
    },
  },
);
