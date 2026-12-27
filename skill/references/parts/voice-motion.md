# voice-motion

Voice-driven motion: the level as a number or a per-frame function, its rise and fall, and the spring of the avatar’s shape.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/voice-motion
```

Files: `voice-motion.ts`. Comes with: `seen`.

Also exports: `easedLevel`, `levelNow`, `loudnessOf(samples: Float32Array): number`, `sprung(from: Springy, to: number, passed: number): Springy`, `everyFrame( element: Element, draw: (passed: number) => number, ): FrameLoop`.
