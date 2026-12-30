import {
  ChangeSummary,
  ProposedChange,
} from "../../../registry/ui/proposed-change";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;

export default describePart(
  {
    component: "ProposedChange",
    code: '<ProposedChange before="{before}" after="{after}" reason="{reason}" onTake={take} onLeave={leave} />',
    root: ".ui-proposed-change",
    variants: { own: yesOrNo },
    width: 440,
    render: ({ own }) => (
      <ProposedChange
        before="Friday, as agreed."
        after="Monday, as agreed."
        reason="The meeting moved"
        own={own === "true"}
        onTake={ignore}
        onLeave={ignore}
      />
    ),
    layers: {
      ".ui-proposed-change": { width: "fixed" },
      ".ui-proposed-change__reason > .ui-ink-box > span > span:last-child": {
        text: "reason",
      },
    },
  },
  {
    component: "ChangeSummary",
    page: "proposed-change",
    code: '<ChangeSummary title="{title}" places={places} onTakeAll={takeAll} onLeaveAll={leaveAll} />',
    root: ".ui-change-summary",
    variants: {},
    width: 440,
    render: () => (
      <ChangeSummary
        title="Three changes"
        places={[
          { id: "1", label: "Opening" },
          { id: "2", label: "Schedule" },
        ]}
        outcome="One accepted"
        onTakeAll={ignore}
        onLeaveAll={ignore}
      />
    ),
    layers: {
      ".ui-change-summary": { width: "fixed" },
      ".ui-change-summary__title": { text: "title" },
      ".ui-change-summary__outcome": { text: "outcome", shown: "outcome" },
      ".ui-change-summary__places": { name: "places", slot: "places" },
    },
  },
);
