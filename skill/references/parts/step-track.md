# step-track

Three to five fixed steps and the one reached: a parcel, a checkout, a long form. With `onCurrentChange`, steps up to `reached` can be pressed; a step can be `failed`, the whole `cancelled`.

Not for: the steps of an agent (`agent-steps`), a share of work done (`progress`), or views in any order (`tabs`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz step-track
```

Files: `step-track.tsx`, `step-track.css`. Comes with: `badge`, `part`, `press`, `state-sign`, `ui-text`.

## Components

- `StepTrack`: `label: string`, `steps: readonly TrackStep[]`, `current: string`, `reached?: string`, `onCurrentChange?: (id: string) => void`, `cancelled?: boolean`, `doneText?: string`, `failedText?: string`, `cancelledText?: string`, `pieces?: Readonly<Record<"mark" | "title" | "note", string>>`; plus the props of `<ol>`
  - `steps`: Three to five.
  - `current`: The step it is at.
  - `reached`: The furthest one somebody has been to, when they have gone back from there. The way up to it stays open.
  - `onCurrentChange`: With it, every step up to the furthest one can be pressed.
  - `pieces`: Further names for its pieces, for a sheet that knows them by others.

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
