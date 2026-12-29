# voice-look

Eye and mouth geometry for `voice-avatar` across states, including blink and smile timing.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz voice-look
```

Files: `voice-look.ts`. Comes with: `soft-shape`.

Also exports: `blended`, `lookOf({ state, deaf, voice, joy, since }: Mood): Look`, `followed(from: Look, to: Look, passed: number): Look`, `eyePath`, `mouthPath`, `lidAt(passed: number): number`, `livelyEyes(chance: () => number)`.
