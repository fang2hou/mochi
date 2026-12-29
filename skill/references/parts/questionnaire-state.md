# questionnaire-state

Tracks question completion, form payload, formatted answer summary, and next-question navigation.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz questionnaire-state
```

Files: `questionnaire-state.ts`. Comes with: `locale`.

Also exports: `placeText`, `emptyAnswer`, `isAnswered`, `draftOf( { kind, onlyOptions = false }: Question, { chosen, text }: Answer = emptyAnswer, ): Draft`, `withOption`, `withOwn`, `withWords`, `answerIn`, `answersIn`, `answerWords( { options = [] }: Question, { chosen, text }: Answer, ): readonly string[]`, `placeAfter`, `placeBefore`, `without(drafts: Drafts, id: string): Drafts`.
