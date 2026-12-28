import { Bell, FileText, Settings } from "lucide-react";
import { Badge } from "../../../registry/ui/badge";
import { IconButton } from "../../../registry/ui/button";
import { Icon } from "../../../registry/ui/icon";
import { InlineEdit } from "../../../registry/ui/inline-edit";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "../../../registry/ui/page-header";
import { SegmentedControl } from "../../../registry/ui/segmented-control";
import { describePart } from "../description";

const ignore = () => undefined;

export default describePart(
  {
    component: "PageTitle",
    code: "<PageTitle icon={icon} title={title} status={status} onRename={rename} />",
    root: ".ui-page-title",
    variants: { state: ["rest", "hover", "editing"] },
    width: 360,
    // The same two rings, the outer one as an outline, which is read as a layer of its own.
    sheet: `
      [data-cell] .ui-page-title__row > .ui-page-title__field {
        box-shadow: 0 0 0 3px var(--color-field) !important;
        outline: 1.5px solid var(--color-accent-ink) !important;
        outline-offset: 3px !important;
      }
      /* The same letters in the same place: the margin and the padding of the field undo each other. */
      [data-cell] .ui-inline-edit--single > .ui-inline-edit__input {
        margin-inline: 0 !important;
        padding-inline: 0 !important;
      }`,
    target: ".ui-page-title__row",
    recognise: (element) => ({
      state:
        element.querySelector("[data-editing]") === null ? "rest" : "editing",
    }),
    render: ({ state }) =>
      state === "editing" ? (
        // The part turns to a field on a press, which a still picture cannot do.
        <div className="ui-page-title">
          <span className="ui-page-title__icon">
            <Icon icon={FileText} size={24} />
          </span>
          <div className="ui-page-title__row" data-editing="">
            <InlineEdit
              singleLine
              focusOnMount={false}
              className="ui-page-title__field"
              label="Name"
              initial="Quarterly budget"
            />
          </div>
        </div>
      ) : (
        <PageTitle
          icon={FileText}
          title="Quarterly budget"
          status={<Badge>Draft</Badge>}
          onRename={ignore}
        />
      ),
    layers: {
      ".ui-page-title": { width: "fixed" },
      ".ui-page-title__icon": { shown: "icon" },
      ".ui-page-title__icon .ui-icon": { swap: "icon icon" },
      ".ui-page-title__text": { text: "title" },
      ".ui-page-title__field": {
        inPlace: true,
        width: "fixed",
        height: "fixed",
      },
      ".ui-inline-edit__mirror, .ui-inline-edit__marks": { skip: true },
      ".ui-inline-edit__input": { text: "title" },
      ".ui-badge": { shown: "status" },
      ".ui-page-title__edit": { name: "rename", unseen: true, inPlace: true },
    },
  },
  {
    component: "PageHeader",
    code: "<PageHeader><PageTitle title={title} /><PageHeaderNav>…</PageHeaderNav><PageHeaderActions>…</PageHeaderActions></PageHeader>",
    root: ".ui-page-header",
    variants: {},
    width: 960,
    restsAfter: 600,
    about:
      "Where one is, the way around and the buttons every screen has, on one line.",
    render: () => (
      <PageHeader>
        <PageTitle icon={FileText} title="Quarterly budget" />
        <PageHeaderNav>
          <SegmentedControl
            label="View"
            value="open"
            onValueChange={ignore}
            options={[
              { value: "open", label: "Open" },
              { value: "done", label: "Done" },
            ]}
          />
        </PageHeaderNav>
        <PageHeaderActions>
          <IconButton label="Notifications" tooltip={false}>
            <Icon icon={Bell} />
          </IconButton>
          <IconButton label="Settings" tooltip={false}>
            <Icon icon={Settings} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    ),
    layers: {
      ".ui-page-header": { width: "fixed", height: "fixed" },
      ".ui-page-header__nav": {
        name: "navigation",
        slot: "navigation",
        width: "hug",
      },
      // Each row of segments says its own names.
      ".ui-segmented": { inPlace: true },
      ".ui-page-header > .ui-page-title": { width: "fill", height: "fixed" },
      ".ui-page-header__actions": {
        name: "actions",
        slot: "actions",
        width: "fill",
      },
    },
  },
);
