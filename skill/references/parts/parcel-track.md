# parcel-track

The former name of `step-track`, for code written with it.

Not for: new code (`step-track`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz parcel-track
```

Files: `parcel-track.tsx`. Comes with: `part`, `step-track`.

## Components

- `ParcelTrack`: `label: string`, `steps: readonly TrackStep[]`, `current: string`, `reached?: string`, `onCurrentChange?: (id: string) => void`, `cancelled?: boolean`, `doneText?: string`, `failedText?: string`, `cancelledText?: string`, `pieces?: Readonly<Record<"mark" | "title" | "note", string>>`; plus the props of `<ol>`
  - `steps`: Three to five.
  - `current`: The step it is at.
  - `reached`: The furthest one somebody has been to, when they have gone back from there. The way up to it stays open.
  - `onCurrentChange`: With it, every step up to the furthest one can be pressed.
  - `pieces`: Further names for its pieces, for a sheet that knows them by others.

## Types

- `TrackStep`: `{ id: string; label: string; note?: ReactNode; failed?: boolean }`
