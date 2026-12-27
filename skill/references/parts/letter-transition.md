# letter-transition

Renders `text-morph` character transitions while keeping the full text intact in the DOM.

```sh
bunx --bun shadcn@latest add fang2hou/mochi/letter-transition
```

Files: `letter-transition.ts`. Comes with: `glide`, `presence`, `text-diff`, `together`.

Also exports: `lettersIn( text: Text | undefined, origin: DOMRect, scale: number, style: CSSStyleDeclaration, stage: HTMLElement, ): readonly Letter[]`, `drawLetters( stage: HTMLElement, letters: readonly Letter[], look: Look, timing: KeyframeAnimationOptions, { drift = 0, isDrawn = moves }: DrawnLetters = {}, ): readonly Animation[]`, `letterTransition( root: HTMLElement, text: HTMLElement, stage: HTMLElement, ): LetterTransition`.
