import { Pencil } from "lucide-react";
import { Badge } from "../../../registry/ui/badge";
import { Timeline, TimelineItem } from "../../../registry/ui/timeline";
import { describePart } from "../description";

const marks = ["point", "icon", "tone", "avatar"] as const;

// The file draws no line down the side of a box: here it is a ground between two marks.
const line = `
  [data-cell] .ui-timeline__mark { position: relative; }
  [data-cell] .ui-timeline__mark::after {
    position: absolute; inset: 32px auto 0 15px; border: 0 !important; width: 1px; background: var(--color-border-strong);
  }`;

export default describePart(
  {
    component: "TimelineItem",
    code: '<TimelineItem title="{title}" at={at} trailing={<Badge>…</Badge>}>{children}</TimelineItem>',
    root: ".ui-timeline__item",
    variants: { mark: marks },
    width: 400,
    recognise: (element) => ({
      mark: element.querySelector(".ui-avatar")
        ? "avatar"
        : element.querySelector(".ui-state-sign")
          ? "tone"
          : element.querySelector(".ui-timeline__sign .ui-icon")
            ? "icon"
            : "point",
    }),
    render: ({ mark }) => (
      <Timeline>
        <TimelineItem
          {...(mark === "avatar"
            ? { by: "Maya Reed" }
            : { title: "Exports run in the background" })}
          {...(mark === "icon" && { icon: Pencil })}
          {...(mark === "tone" && { tone: "success" as const })}
          at="Dec 14"
          trailing={<Badge leading={null}>3.2</Badge>}
        >
          A finished file stays for seven days.
        </TimelineItem>
      </Timeline>
    ),
    layers: {
      ".ui-timeline__item": { width: "fixed" },
      ".ui-timeline__mark": { height: "fill" },
      ".ui-timeline__title": { text: "title" },
      ".ui-timeline__time": { text: "at", shown: "time" },
      ".ui-timeline__trailing": { shown: "trailing", slot: "badge" },
      ".ui-timeline__content": { text: "children", shown: "text" },
    },
  },
  {
    component: "Timeline",
    code: "<Timeline><TimelineItem>…</TimelineItem></Timeline>",
    root: ".ui-timeline",
    variants: { line: ["true", "false"] },
    width: 400,
    sheet: line,
    about:
      "What happened, one entry below the other: a changelog, comments with answers or the history of a record.",
    render: ({ line }) => (
      <Timeline line={line === "true"}>
        <TimelineItem by="Maya Reed" at="Dec 17">
          Question three asks two things at once.
        </TimelineItem>
        <TimelineItem by="Sam Patel" at="Dec 16">
          The closing date falls on a holiday.
        </TimelineItem>
      </Timeline>
    ),
    layers: {
      ".ui-timeline": { width: "fixed", slot: "children" },
      // The room and the line to the next entry belong to its place in the list.
      ".ui-timeline__item": { inPlace: true, name: "entry" },
      ".ui-timeline__mark": { height: "fill" },
    },
  },
);
