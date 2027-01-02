# resizable-frame

A preview box whose width, height, or both (`axis`) people resize with a handle outside its edge to check how content adapts, as in documentation, previews, and playgrounds. Set `defaultSize`, `minSize`, and `maxSize` in pixels as `{ width, height }`, or control the size with `size` and `onSizeChange`, with `onSizeCommitted` firing once at the end. The frame never grows wider than its container, `snaps` replaces the common widths at which dragging catches, and double-clicking or pressing Enter restores the initial size.

Not for: app panes that share a space (`resizable`), or text fields that grow with their text (`textarea`).

```sh
npx @fang2hou/mochi@latest add resizable-frame
```

Files: `resizable-frame.tsx`, `resizable-frame.css`. Comes with: `frame-handle`, `frame-nudge`, `frame-size`, `panel-line`, `part`, `pointer-drag`, `tooltip`, `ui-text`.

## Components

- `ResizableFrame`: plus the props of `<div>`
  - `axis?: FrameAxis`: Which sides one can draw: the handle stands at the edge for one of them, in the corner for `both`.
  - `outlined?: boolean`: Draws a line around the frame.
  - `nudge?: boolean`: Lets the first frame that comes into view show once in a visit that it can be drawn.
  - `disabled?: boolean`: Turns it off: it cannot be used and is drawn quieter.
  - `label?: string`: The name of the handle, for a screen reader.
  - `hint?: string`: The text in the tooltip of the handle.
  - `defaultSize?: FrameSize`: The size it begins with and a double click brings back. A side without one is as large as the room or the content.
  - `minSize?: FrameSize`: The least size one can draw it to, in pixels.
  - `maxSize?: FrameSize`: The greatest size one can draw it to, in pixels. It never goes past the room around it.
  - `size?: FrameSize`: The size in pixels, where the app keeps it.
  - `onSizeChange?: (size: FrameSize) => void`: Called with the size at every step while the handle is drawn.
  - `onSizeCommitted?: (size: FrameSize) => void`: Called once with the size when the hand has let go or a key was pressed.
  - `snaps?: FrameSnaps`: Widths and heights in pixels at which the handle catches softly, besides the first size.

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
