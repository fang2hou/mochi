# carousel

A row of equal items one swipes through, on native scrolling with snap points. `itemWidth` sets the least width, so as many fit as there is room for, and `peek` how much of the next one shows. Add `CarouselControls`, or `CarouselPrevious`, `CarouselNext`, `CarouselDots`, and `CarouselCount` separately, or `CarouselThumbs` with a small picture for each item; they hide when everything fits. It never plays by itself.

Not for: content everyone has to see (stack it, or use `card`s in a grid), or sibling views (`tabs`).

```sh
npx @fang2hou/mochi@latest add carousel
```

Files: `carousel.tsx`, `carousel.css`. Comes with: `announcement`, `button`, `carousel-stops`, `glide`, `icon`, `part`, `press`, `scroll-fade`, `text-morph`, `together`, `ui-text`, `use-joined-ref`, `use-sideways-wheel`. npm: `lucide-react@^1.91.0`.

## Components

- `Carousel`: plus the props of `<section>`
  - `label?: string`: The accessible name describing the carousel contents. Read by screen readers.
  - `index?: number`: The controlled zero-based index of the first visible item.
  - `defaultIndex?: number`: The initial zero-based index of the first visible item, when uncontrolled.
  - `onIndexChange?: (index: number) => void`: Called with the new zero-based index whenever scrolling settles on another item.
  - `itemWidth?: number`: Minimum item width in pixels, fitting as many columns as space allows. By default, a single item fills the viewport.
  - `gap?: number`: Spacing between adjacent items, in pixels.
  - `peek?: number`: Pixels of the next item revealed at the edge to hint at scrollable overflow.
  - `wheelSideways?: boolean`: Maps vertical mouse wheel movement to horizontal scrolling.
- `CarouselContent`: plus the props of `<div>`
- `CarouselItem`: plus the props of `<div>`
- `CarouselPrevious`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `size?: ButtonSize`: The button dimensions: `regular` by default, `small` or `compact` in toolbars, rows, and cards, and `tiny` nested inside another control.
  - `tone?: IconButtonTone`: Visual style: `plain` shows a background only on hover, `quiet` and `secondary` always show a background, and `primary` marks the main action.
  - `count?: number`: A numeric badge shown next to the icon, such as cart items or unread notifications.
  - `tooltip?: boolean`: Displays `label` in a tooltip on hover. Set to `false` when the same label is already visible nearby.
  - `tooltipAlign?: "center" | "end"`: Horizontal alignment of the tooltip; use `end` near the right viewport edge.
  - `tooltipSide?: "bottom" | "top"`: Preferred side for the tooltip; use `top` when important content sits directly below the button.
  - `className?: string`: Adds CSS classes to the root element.
  - `label?: string`: Overrides the default accessible label of the button. Read by screen readers.
- `CarouselNext`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `size?: ButtonSize`: The button dimensions: `regular` by default, `small` or `compact` in toolbars, rows, and cards, and `tiny` nested inside another control.
  - `tone?: IconButtonTone`: Visual style: `plain` shows a background only on hover, `quiet` and `secondary` always show a background, and `primary` marks the main action.
  - `count?: number`: A numeric badge shown next to the icon, such as cart items or unread notifications.
  - `tooltip?: boolean`: Displays `label` in a tooltip on hover. Set to `false` when the same label is already visible nearby.
  - `tooltipAlign?: "center" | "end"`: Horizontal alignment of the tooltip; use `end` near the right viewport edge.
  - `tooltipSide?: "bottom" | "top"`: Preferred side for the tooltip; use `top` when important content sits directly below the button.
  - `className?: string`: Adds CSS classes to the root element.
  - `label?: string`: Overrides the default accessible label of the button. Read by screen readers.
- `CarouselDots`: plus the props of `<div>`
- `CarouselThumbs`: plus the props of `<div>`
- `CarouselCount`: plus the props of `<span>`
- `CarouselControls`: plus the props of `<div>`

## Sample

```tsx
<Carousel label="Meeting rooms" itemWidth={240}>
  <CarouselContent>
    <CarouselItem>…</CarouselItem>
    <CarouselItem>…</CarouselItem>
  </CarouselContent>
  <CarouselControls />
</Carousel>
```
