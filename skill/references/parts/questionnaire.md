# questionnaire

Step-by-step clarifying questions from an agent (single choice, multi-select, or free text) with review before submit. Choice lists include a custom-answer row, and sending from the `composer` below also resolves the prompt (`closed`).

Not for: confirming an action (`approval`) or a regular form (`field`).

```sh
npx @fang2hou/mochi@latest add questionnaire
```

Files: `questionnaire.tsx`, `questionnaire.css`. Comes with: `button`, `checkbox`, `composer-keys`, `content-transition`, `feedback`, `form-control-label`, `icon`, `is-composing`, `part`, `questionnaire-state`, `radio-group`, `text-morph`, `textarea`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Questionnaire`: plus the props of `<section>`
  - `questions: readonly Question[]`: The questions in their order, each with its `id`, its text and its options.
  - `onSubmit: (answers: Answers) => void`: Called with the answers by the id of the question. One that was passed over is missing; `text` holds the user's own words.
  - `defaultAnswers?: Answers`: The answers it begins with, by the id of the question.
  - `closed?: boolean`: Ends the questions once the user has answered with a message instead. Pass that message on to the agent as the answer.
  - `summaryTitle?: string`: Your own words for the heading over all answers before they are sent.
  - `submitLabel?: string`: Your own words for the button that sends the answers.
  - `sentText?: string`: Your own words for the line once the answers are sent.
  - `closedText?: string`: Your own words for the line once the questions are closed.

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
