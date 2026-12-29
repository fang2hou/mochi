# questionnaire

Step-by-step clarifying questions from an agent (single choice, multi-select, or free text) with review before submit. Choice lists include a custom-answer row, and sending from the `composer` below also resolves the prompt (`closed`).

Not for: confirming an action (`approval`) or a regular form (`field`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz questionnaire
```

Files: `questionnaire.tsx`, `questionnaire.css`. Comes with: `button`, `checkbox`, `composer-keys`, `content-transition`, `feedback`, `form-control-label`, `icon`, `is-composing`, `part`, `questionnaire-state`, `radio-group`, `stable-width-text`, `text-morph`, `textarea`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Questionnaire`: `questions: readonly Question[]`, `onSubmit: (answers: Answers) => void`, `defaultAnswers?: Answers`, `closed?: boolean`, `summaryTitle?: string`, `submitLabel?: string`, `sentText?: string`, `closedText?: string`; plus the props of `<section>`
  - `onSubmit`: The answers by the id of the question. One that was passed over is missing; `text` holds the user's own words.
  - `closed`: The user has answered with a message instead. While questions are open, keep the `Composer` below usable, pass what is sent there to the agent as the answer, and set this: nothing can be chosen any more.

## Types

- `Question`: `{ id: string; question: string; note?: string; kind: "single" | "multiple" | "text"; options?: readonly QuestionOption[]; onlyOptions?: boolean; optional?: boolean; placeholder?: string }`
- `Answers`: `Readonly<Record<string, Answer>>`

## Sample

```tsx
import { Questionnaire } from "./questionnaire";

<Questionnaire
  style={{ width: 560 }}
  questions={[
    {
      id: "format",
      question: "What kind of report do you need?",
      kind: "single",
      options: [
        { value: "page", label: "One-page summary" },
        { value: "slides", label: "Slide deck for the meeting" },
        { value: "full", label: "Full report with sources" },
      ],
    },
  ]}
  onSubmit={(answers) => console.log(answers)}
/>;
```
