# bar-code

Encodes text as Code 128 and returns the bars as one SVG path.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz bar-code
```

Files: `bar-code.ts`.

Also exports: `symbolsOf(text: string): readonly number[]`, `barCode(text: string): BarCode`.
