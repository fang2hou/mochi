# carousel

A row of equal items one swipes through, on native scrolling with snap points. `itemWidth` sets the least width, so as many fit as there is room for, and `peek` how much of the next one shows. Add `CarouselControls`, or `CarouselPrevious`, `CarouselNext`, `CarouselDots`, and `CarouselCount` separately, or `CarouselThumbs` with a small picture for each item; they hide when everything fits. It never plays by itself.

Not for: content everyone has to see (stack it, or use `card`s in a grid), or sibling views (`tabs`).

```sh
npx @fang2hou/mochi@latest add carousel
```

Files: `carousel.tsx`, `carousel.css`. Comes with: `announcement`, `button`, `carousel-stops`, `glide`, `icon`, `part`, `press`, `scroll-fade`, `text-morph`, `together`, `ui-text`, `use-joined-ref`, `use-sideways-wheel`. npm: `lucide-react@^1.91.0`.

## Components

- `Carousel`: `label?: string`, `index?: number`, `defaultIndex?: number`, `onIndexChange?: (index: number) => void`, `itemWidth?: number`, `gap?: number`, `peek?: number`, `wheelSideways?: boolean`; plus the props of `<section>`
  - `label`: What it holds, for a screen reader.
  - `index`: The first item in view, from 0 on.
  - `itemWidth`: The least width of an item: as many stand side by side as there is room for. Without it one fills the room.
  - `peek`: How much of the next item shows, so one sees that there is more.
  - `wheelSideways`: An ordinary wheel, which only goes up and down, moves it too, and it rests at an item.
- `CarouselContent`: plus the props of `<div>`
- `CarouselItem`: plus the props of `<div>`
- `CarouselPrevious`: `size?: ButtonSize`, `tone?: IconButtonTone`, `count?: number`, `tooltip?: boolean`, `tooltipAlign?: "center" | "end"`, `tooltipSide?: "bottom" | "top"`, `className?: string`, `label?: string`; plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `count`: How many there are of it, beside the icon: what is in the basket, what is new.
- `CarouselNext`: `size?: ButtonSize`, `tone?: IconButtonTone`, `count?: number`, `tooltip?: boolean`, `tooltipAlign?: "center" | "end"`, `tooltipSide?: "bottom" | "top"`, `className?: string`, `label?: string`; plus the props of Base UI [`Button`](https://base-ui.com/react/components/button#api-reference)
  - `count`: How many there are of it, beside the icon: what is in the basket, what is new.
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
