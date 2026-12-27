# soft-shape

Smooth closed SVG path `d` generators: the mochi silhouette, offset outlines around it, and ovals with independently animated halves.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/soft-shape
```

Files: `soft-shape.ts`.

Also exports: `pathOf(curve: Curve, pieces: number): string`, `mochiWidth`, `mochiHeight`, `mochi({ wide, tall, out }: Swelling = asItIs): Curve`, `oval(middle: Point, { wide, over, under }: Oval): Curve`.
