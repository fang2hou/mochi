import {
  type Question,
  Questionnaire,
} from "../../../registry/ui/questionnaire";
import { describePart } from "../description";

const ignore = () => undefined;

const pick = {
  id: "when",
  question: "When should the report go out?",
  kind: "single",
  options: [
    { value: "fri", label: "Friday", note: "Before the weekend" },
    { value: "mon", label: "Monday", note: "With the weekly notes" },
  ],
} satisfies Question;

const several = {
  id: "who",
  question: "Who should get it?",
  kind: "multiple",
  options: [
    { value: "fin", label: "Finance" },
    { value: "ops", label: "Operations" },
  ],
} satisfies Question;

const words = {
  id: "note",
  question: "Anything to add?",
  kind: "text",
  placeholder: "A sentence for the top of the report",
  optional: true,
} satisfies Question;

const kinds = { single: pick, multiple: several, text: words };

export default describePart({
  component: "Questionnaire",
  code: "<Questionnaire questions={questions} onSubmit={send} />",
  root: ".ui-questionnaire",
  variants: {
    step: ["single", "multiple", "text", "closed"],
  },
  width: 440,
  restsAfter: 600,
  // The box that clips reaches 4 px out for the focus ring, which the kit has no need of.
  sheet: `
    [data-cell] .ui-questionnaire__foot { justify-content: flex-end; }
    [data-cell] .ui-questionnaire__onward { display: flex; }
    [data-cell] .ui-questionnaire__onward > .ui-button { min-width: 88px; }
    [data-cell] .ui-questionnaire__words { --line-color: transparent; }
    [data-cell] .ui-questionnaire__stage { margin: 0; }
    [data-cell] .ui-questionnaire__content { padding: 0; }
    [data-cell] .ui-questionnaire__stage:has(.ui-questionnaire__note) .ui-content-transition__layer { row-gap: 4px; }
    [data-cell] .ui-questionnaire__page > .ui-questionnaire__note { margin-top: 0; }`,
  render: ({ step }) => (
    <Questionnaire
      questions={
        step === "closed"
          ? [pick, several]
          : [kinds[step as keyof typeof kinds], words]
      }
      defaultAnswers={{
        when: { chosen: ["fri"], text: "" },
        who: { chosen: ["fin"], text: "" },
      }}
      onSubmit={ignore}
      closed={step === "closed"}
    />
  ),
  layers: {
    ".ui-questionnaire__onward": { height: "hug" },
    ".ui-questionnaire__onward > .ui-button": { minWidth: 88 },
    ".ui-questionnaire__own": { inPlace: true },
    ".ui-questionnaire__onward > .ui-button:last-child": {
      inPlace: true,
      width: "fixed",
    },
    ".ui-questionnaire__page .ui-form-control-label--card": { width: "fixed" },
    ".ui-textarea": { inPlace: true },
    ".ui-questionnaire": { width: "fixed" },
    ".ui-questionnaire__title": { text: "question" },
    ".ui-questionnaire__count": { text: "count" },
    ".ui-questionnaire__note": { text: "note", shown: "note" },
    ".ui-questionnaire__page > [role='radiogroup'], .ui-questionnaire__page > [role='group']":
      { name: "options", slot: "options" },
  },
});
