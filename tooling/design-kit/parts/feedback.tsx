import { Check } from "lucide-react";
import type { ButtonSize, ButtonTone } from "../../../registry/ui/button";
import {
  type Feedback,
  FeedbackButton,
  Thinking,
} from "../../../registry/ui/feedback";
import { Icon } from "../../../registry/ui/icon";
import { describePart } from "../description";

export default describePart(
  {
    component: "FeedbackButton",
    code: "<FeedbackButton feedback={feedback} tone={tone} size={size}>{children}</FeedbackButton>",
    root: ".ui-feedback-button",
    variants: {
      tone: ["primary", "secondary", "ghost"] satisfies readonly ButtonTone[],
      size: ["regular", "small", "compact"] satisfies readonly ButtonSize[],
      feedback: [
        "idle",
        "working",
        "done",
        "failed",
      ] satisfies readonly Feedback[],
    },
    rows: ["size", "tone"],
    about:
      "Says inside itself that work goes on and that it is done. At rest it is a button.",
    recognise: (element) => ({
      tone:
        ["primary", "secondary", "ghost"].find((tone) =>
          element.matches(`.ui-button--${tone}`),
        ) ?? "primary",
      size:
        ["regular", "small", "compact"].find((size) =>
          element.matches(`.ui-button--${size}`),
        ) ?? "regular",
      feedback: element.getAttribute("data-feedback") ?? "idle",
    }),
    render: ({ tone, size, feedback }) => (
      <FeedbackButton
        tone={tone as ButtonTone}
        size={size as ButtonSize}
        feedback={feedback as Feedback}
        leading={<Icon icon={Check} />}
      >
        Approve
      </FeedbackButton>
    ),
    // What is out of sight is a little smaller, and its room is not. The light over the words is not drawn.
    sheet:
      "[data-cell] .ui-feedback-button__face { scale: none !important; } [data-cell] .ui-shimmer-text { --shimmer-glow: 0 !important; }",
    layers: {
      ".ui-feedback-button__face[data-face='content']": {
        name: "face",
        unseen: true,
      },
      ".ui-shimmer-text": { text: "children" },
    },
  },
  {
    component: "Thinking",
    code: '<Thinking label="{label}" />',
    root: ".ui-thinking",
    variants: {},
    render: () => <Thinking label="Reading the contract" />,
    layers: { ".ui-thinking": { text: "label" } },
  },
);
