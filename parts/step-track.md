# step-track

Shows progress through three to five fixed steps, such as parcel tracking, checkout, or a form. With `onCurrentChange`, users can select steps up to `reached`. Use `failed` for an unsuccessful step or `cancelled` for a canceled sequence.

Not for: the steps of an agent (`agent-steps`), a share of work done (`progress`), or views in any order (`tabs`).

```sh
npx @fang2hou/mochi@latest add step-track
```

Files: `step-track.tsx`, `step-track.css`. Comes with: `badge`, `part`, `press`, `state-sign`, `ui-text`.

## Components

- `StepTrack`: plus the props of `<ol>`
  - `label: string`: The accessible name describing the overall process.
  - `steps: readonly TrackStep[]`: The three to five ordered steps, each with an `id` and a label.
  - `current: string`: The ID of the active step.
  - `reached?: string`: The ID of the furthest step reached when the user navigates backward, keeping prior steps up to it accessible.
  - `onCurrentChange?: (id: string) => void`: Called with the ID of a clicked step. Enables clicking any step up to the furthest reached step.
  - `cancelled?: boolean`: Marks the process as canceled, leaving subsequent steps inactive.
  - `doneText?: string`: Overrides the default text for a completed step. Read by screen readers.
  - `failedText?: string`: Overrides the default text for a failed step. Read by screen readers.
  - `cancelledText?: string`: Overrides the default text for a canceled process.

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
