# glow-bounds

Measures how far `success-glow` can extend on each side of a control, and makes the mask with which it runs out.

```sh
npx @fang2hou/mochi@latest add glow-bounds
```

Files: `glow-bounds.ts`.

Also exports: `besideCover(control: Box, cover: Box): Partial<Box>`, `glowBounds( control: Box, rims: readonly Rim[], covers: readonly Box[], reach: number, ): GlowBounds`, `glowMask(room: Box, size: number, soft: number): string`, `glowStrength`.
