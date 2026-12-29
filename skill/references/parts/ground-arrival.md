# ground-arrival

Tracks a sliding background frame by frame: how much of an item’s text it overlaps and when it arrives to turn the selected item bold.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz ground-arrival
```

Files: `ground-arrival.ts`.

Also exports: `courseFrames({ ms, at }: Course): readonly Stretch[]`, `arrivalMs(course: Course, place: Stretch): number`, `coverOf(ground: Stretch, letters: Stretch): number`, `plainUntilArrival( item: HTMLElement, other: HTMLElement | undefined, ms: number, ): readonly Animation[]`.
