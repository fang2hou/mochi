import { Card, CardHeader, CardTitle } from "../../../registry/ui/card";
import {
  CenteredPage,
  Page,
  PageBody,
  PageColumn,
} from "../../../registry/ui/page";
import { PageHeader, PageTitle } from "../../../registry/ui/page-header";
import { describePart } from "../description";

const ignore = () => undefined;

const pane = (title: string) => (
  <Card>
    <CardHeader>
      <CardTitle>{title}</CardTitle>
    </CardHeader>
  </Card>
);

export default describePart({
  component: "Page",
  code: "<Page><PageHeader>…</PageHeader><PageBody columns={columns}>…</PageBody></Page>",
  root: ".ui-page, .ui-centered-page",
  variants: { layout: ["columns", "stacked", "centred"] },
  restsAfter: 500,
  // The room of the scroll bar belongs to the padding here, so the card stands in the middle of what is drawn.
  sheet: `
    [data-cell] .ui-centered-page__view { margin: 0 !important; padding: var(--space-16) !important; }`,
  about:
    "A screen as tall as its window: a header and panes side by side, one below another, or one card in the middle.",
  recognise: (element) => ({
    layout: element.matches(".ui-centered-page") ? "centred" : "columns",
  }),
  render: ({ layout }) => (
    <div
      data-wide={layout === "columns" || undefined}
      style={{
        width: layout === "stacked" ? 360 : 960,
        height: layout === "stacked" ? 420 : 360,
      }}
    >
      {layout === "centred" ? (
        <CenteredPage>{pane("Sign in")}</CenteredPage>
      ) : (
        <Page>
          <PageHeader>
            <PageTitle title="Inbox" onRename={ignore} />
          </PageHeader>
          <PageBody columns="280px minmax(0, 1fr)">
            <PageColumn>{pane("Messages")}</PageColumn>
            <PageColumn>{pane("Reply")}</PageColumn>
          </PageBody>
        </Page>
      )}
    </div>
  ),
  layers: {
    ".ui-page, .ui-centered-page": { width: "fixed", height: "fixed" },
    ".ui-page__column:first-child": { slot: "first pane", width: "fixed" },
    // Side by side they are as high as the body.
    "[data-wide] .ui-page__column": { height: "fill" },
    ".ui-page__column:last-child": { slot: "second pane" },
    ".ui-centered-page > .ui-scroll-area": { height: "fill" },
    ".ui-centered-page__view": { height: "fill" },
    ".ui-centered-page__view > .ui-card": { name: "card" },
    // What stands in a pane is free; an instance would bring the words of another card.
    ".ui-page__column > .ui-card, .ui-centered-page__view > .ui-card": {
      inPlace: true,
    },
    // Its box ends before the column of the actions, empty as that is.
    ".ui-card__title": { width: "fixed" },
    // Its words are its own, and its title is the part inside.
    ".ui-page > .ui-page-header": { inPlace: true, height: "fixed" },
    ".ui-page-title": { width: "hug", height: "fixed" },
  },
});
