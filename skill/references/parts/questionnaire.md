# questionnaire

Step-by-step clarifying questions from an agent (single choice, multi-select, or free text) with review before submit. Choice lists include a custom-answer row, and sending from the `composer` below also resolves the prompt (`closed`). `answers` shows what was answered earlier, such as in a saved conversation.

Not for: confirming an action (`approval`) or a regular form (`field`).

```sh
npx @fang2hou/mochi@latest add questionnaire
```

Files: `questionnaire.tsx`, `questionnaire.css`. Comes with: `button`, `checkbox`, `composer-keys`, `content-transition`, `feedback`, `form-control-label`, `icon`, `is-composing`, `part`, `questionnaire-state`, `radio-group`, `text-morph`, `textarea`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `Questionnaire`: plus the props of `<section>`
  - `questions: readonly Question[]`: The ordered list of questions, each with an `id`, prompt text, and options.
  - `onSubmit: (answers: Answers) => void`: Called with the answers keyed by question ID. Skipped questions are omitted, and `text` holds a free-form response.
  - `defaultAnswers?: Answers`: The initial answers keyed by question ID, when uncontrolled.
  - `answers?: Answers | undefined`: The answers given earlier, keyed by question ID, such as those of a saved conversation. Shows their summary from the start in place of the questions.
  - `closed?: boolean`: Closes the questionnaire when the user replies with a chat message instead. Forward that message to the agent as the answer.
  - `summaryTitle?: string`: Overrides the default text for the heading above the answers summary before submission.
  - `submitLabel?: string`: Overrides the default label of the submit button.
  - `sentText?: string`: Overrides the default text for the status line after answers are sent.
  - `closedText?: string`: Overrides the default text for the status line once the questionnaire is closed.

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
