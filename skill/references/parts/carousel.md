# carousel

A row of equal items one swipes through, on native scrolling with snap points. `itemWidth` sets the least width, so as many fit as there is room for, and `peek` how much of the next one shows. Add `CarouselControls`, or `CarouselPrevious`, `CarouselNext`, `CarouselDots`, and `CarouselCount` separately, or `CarouselThumbs` with a small picture for each item; they hide when everything fits. It never plays by itself.

Not for: content everyone has to see (stack it, or use `card`s in a grid), or sibling views (`tabs`).

```sh
npx @fang2hou/mochi@latest add carousel
```

Files: `carousel.tsx`, `carousel.css`. Comes with: `announcement`, `button`, `carousel-stops`, `glide`, `icon`, `part`, `press`, `scroll-fade`, `text-morph`, `together`, `ui-text`, `use-joined-ref`, `use-sideways-wheel`. npm: `lucide-react@^1.91.0`.

## Components

- `Carousel`: plus the props of `<section>`
  - `label?: string`: What it holds, for a screen reader.
  - `index?: number`: The first item in view, counted from 0, where the app keeps it.
  - `defaultIndex?: number`: The first item in view at the beginning, counted from 0.
  - `onIndexChange?: (index: number) => void`: Called with the first item in view whenever it comes to rest at another.
  - `itemWidth?: number`: The least width of an item, in pixels; as many stand side by side as there is room for. Without it one fills the room.
  - `gap?: number`: The room between two items, in pixels.
  - `peek?: number`: How much of the next item shows, in pixels, so that one sees there is more.
  - `wheelSideways?: boolean`: Lets an ordinary wheel, which only goes up and down, move it sideways too.
- `CarouselContent`: plus the props of `<div>`
- `CarouselItem`: plus the props of `<div>`
- `CarouselPrevious`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `size?: ButtonSize`: `regular` in most places, `small` and `compact` for bars, rows and cards, `tiny` inside another control.
  - `tone?: IconButtonTone`: `plain` shows its ground only under the pointer, `quiet` and `secondary` always; `primary` is for the one main action.
  - `count?: number`: How many there are of it, written beside the icon: what is in the basket, what is new.
  - `tooltip?: boolean`: Shows `label` in a tooltip. Turn it off where the same words stand beside the button.
  - `tooltipAlign?: "center" | "end"`: Where the tooltip lines up; `end` for a button at the right edge of the window.
  - `tooltipSide?: "bottom" | "top"`: The side the tooltip shows on; `top` for a button with something important below it.
  - `className?: string`: Adds classes to its outermost element.
  - `label?: string`: Your own words for the button, for a screen reader.
- `CarouselNext`: plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `size?: ButtonSize`: `regular` in most places, `small` and `compact` for bars, rows and cards, `tiny` inside another control.
  - `tone?: IconButtonTone`: `plain` shows its ground only under the pointer, `quiet` and `secondary` always; `primary` is for the one main action.
  - `count?: number`: How many there are of it, written beside the icon: what is in the basket, what is new.
  - `tooltip?: boolean`: Shows `label` in a tooltip. Turn it off where the same words stand beside the button.
  - `tooltipAlign?: "center" | "end"`: Where the tooltip lines up; `end` for a button at the right edge of the window.
  - `tooltipSide?: "bottom" | "top"`: The side the tooltip shows on; `top` for a button with something important below it.
  - `className?: string`: Adds classes to its outermost element.
  - `label?: string`: Your own words for the button, for a screen reader.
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
