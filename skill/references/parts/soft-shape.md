# soft-shape

Smooth closed SVG path `d` generators: the mochi silhouette, offset outlines around it, and ovals with independently animated halves.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz soft-shape
```

Files: `soft-shape.ts`.

Also exports: `pathOf(curve: Curve, pieces: number): string`, `mochiWidth`, `mochiHeight`, `mochi({ wide, tall, out }: Swelling = asItIs): Curve`, `oval(middle: Point, { wide, over, under }: Oval): Curve`.
