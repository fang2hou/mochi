import { ContextMeter } from "../../../registry/ui/context-meter";
import { Meter } from "../../../registry/ui/meter";
import { DescriptionList } from "../../../registry/ui/metadata";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardHeader,
  PreviewCardMeta,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "../../../registry/ui/preview-card";
import { describePart, pressStates } from "../description";

const used = { enough: 34_000, low: 82_000, full: 97_000 } as const;
type Level = keyof typeof used;
const tones = { enough: "accent", low: "warning", full: "danger" } as const;

export default describePart(
  {
    component: "ContextMeter",
    code: "<ContextMeter used={used} limit={limit} />",
    root: ".ui-context-meter",
    variants: {
      level: ["enough", "low", "full"],
      state: pressStates.filter((state) => state !== "disabled"),
    },
    omit: ({ level, state }) => level !== "enough" && state !== "rest",
    rows: ["level"],
    recognise: (element) => ({
      level: element.getAttribute("data-level") ?? "enough",
    }),
    render: ({ level }) => (
      <ContextMeter used={used[level as Level]} limit={100_000} />
    ),
    layers: {
      ".ui-context-meter__share": { text: "share" },
      ".ui-context-meter__ring": { name: "ring" },
    },
  },
  {
    component: "ContextMeterCard",
    code: "<ContextMeter used={used} limit={limit} parts={parts} note={note} />",
    root: ".ui-context-meter__card",
    variants: { level: ["enough", "low", "full"] },
    about:
      "What opens from the ring: how much is taken, by what, and what to do about it.",
    recognise: (element) => ({
      level: element.querySelector(".ui-meter--warning")
        ? "low"
        : element.querySelector(".ui-meter--danger")
          ? "full"
          : "enough",
    }),
    render: ({ level }, cell) => (
      <PreviewCard open>
        <PreviewCardTrigger href="#">Context</PreviewCardTrigger>
        <PreviewCardContent container={cell} className="ui-context-meter__card">
          <PreviewCardHeader>
            <PreviewCardTitle>Context usage</PreviewCardTitle>
            <PreviewCardMeta items={["34k of 100k"]} />
          </PreviewCardHeader>
          <Meter
            value={used[level as Level] / 1000}
            label="Context usage"
            tone={tones[level as Level]}
          />
          <DescriptionList
            className="ui-context-meter__parts ui-tabular"
            items={[
              ["Conversation", "18k"],
              ["Files", "12k"],
              ["Instructions", "4k"],
            ]}
          />
          <PreviewCardText render={<div />}>
            Start a new chat when little is left.
          </PreviewCardText>
        </PreviewCardContent>
      </PreviewCard>
    ),
    layers: {
      ".ui-preview-card": { width: "fixed" },
      ".ui-preview-card__title": { text: "title" },
      ".ui-inline-meta": { inPlace: true, shown: "facts" },
      ".ui-preview-card__text": { text: "note", shown: "note" },
      // The reading of each level, which an instance would not show.
      ".ui-meter": { inPlace: true },
      ".ui-meter__fill": { width: "fixed" },
      ".ui-context-meter__parts": { inPlace: true, shown: "parts" },
    },
  },
);
