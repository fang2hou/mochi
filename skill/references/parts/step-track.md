# step-track

Shows progress through three to five fixed steps, such as parcel tracking, checkout, or a form. With `onCurrentChange`, users can select steps up to `reached`. Use `failed` for an unsuccessful step or `cancelled` for a canceled sequence.

Not for: the steps of an agent (`agent-steps`), a share of work done (`progress`), or views in any order (`tabs`).

```sh
npx @fang2hou/mochi@latest add step-track
```

Files: `step-track.tsx`, `step-track.css`. Comes with: `badge`, `part`, `press`, `state-sign`, `ui-text`.

## Components

- `StepTrack`: plus the props of `<ol>`
  - `label: string`: What the steps lead to, for a screen reader.
  - `steps: readonly TrackStep[]`: The three to five steps in their order, each with its `id` and its name.
  - `current: string`: The id of the step it is at.
  - `reached?: string`: The id of the furthest step somebody has been to, when they have gone back. The way up to it stays open.
  - `onCurrentChange?: (id: string) => void`: Called with the id of the step that was pressed. With it, every step up to the furthest one can be pressed.
  - `cancelled?: boolean`: Says that the process was given up; the steps after the current one rest.
  - `doneText?: string`: Your own words for a step that is done, for a screen reader.
  - `failedText?: string`: Your own words for a step that has failed, for a screen reader.
  - `cancelledText?: string`: Your own words for a process that was cancelled.

## Types

- `TrackStep`: `{ id: string; label: string; note?: ReactNode; failed?: boolean }`

## Sample

```tsx
<StepTrack
  label="Checkout"
  current={step}
  reached={furthest}
  onCurrentChange={setStep}
  steps={[
    { id: "address", label: "Address", note: "Brooklyn" },
    { id: "payment", label: "Payment" },
    { id: "review", label: "Review" },
  ]}
/>
```
