# resizable-frame

A preview box whose width, height, or both (`axis`) people resize with a handle outside its edge to check how content adapts, as in documentation, previews, and playgrounds. Set `defaultSize`, `minSize`, and `maxSize` in pixels as `{ width, height }`, or control the size with `size` and `onSizeChange`, with `onSizeCommitted` firing once at the end. The frame never grows wider than its container, `snaps` replaces the common widths at which dragging catches, and double-clicking or pressing Enter restores the initial size.

Not for: app panes that share a space (`resizable`), or text fields that grow with their text (`textarea`).

```sh
npx @fang2hou/mochi@latest add resizable-frame
```

Files: `resizable-frame.tsx`, `resizable-frame.css`. Comes with: `frame-handle`, `frame-nudge`, `frame-size`, `panel-line`, `part`, `pointer-drag`, `tooltip`, `ui-text`.

## Components

- `ResizableFrame`: plus the props of `<div>`
  - `axis?: FrameAxis`: The resizable axes: places the handle on the edge for a single axis, or in the corner for `both`.
  - `outlined?: boolean`: Draws a border around the frame.
  - `nudge?: boolean`: Briefly animates the first visible frame once per visit to hint that it can be resized.
  - `disabled?: boolean`: Disables interaction and renders it in a muted state.
  - `label?: string`: The accessible name of the resize handle.
  - `hint?: string`: The tooltip text for the resize handle.
  - `defaultSize?: FrameSize`: The initial size, which double-clicking the handle also restores. Any omitted dimension sizes to the container or content.
  - `minSize?: FrameSize`: The minimum size when dragging, in pixels.
  - `maxSize?: FrameSize`: The maximum size when dragging, in pixels, clamped to the available space.
  - `size?: FrameSize`: The controlled size, in pixels.
  - `onSizeChange?: (size: FrameSize) => void`: Called continuously with the current size while dragging the handle.
  - `onSizeCommitted?: (size: FrameSize) => void`: Called once with the final size when dragging ends or after a keyboard resize.
  - `snaps?: FrameSnaps`: Pixel widths and heights where the handle gently snaps, in addition to the initial size.

## Types

- `FrameAxis`: `"width" | "height" | "both"`

## Sample

```tsx
<ResizableFrame
  defaultSize={{ width: 420 }}
  minSize={{ width: 240 }}
  style={{ padding: "var(--space-10)" }}
>
  <OrderHeader />
</ResizableFrame>
```
