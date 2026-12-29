# resizable-frame

A preview box whose width, height, or both (`axis`) people resize with a handle outside its edge to check how content adapts, as in documentation, previews, and playgrounds. Set `defaultSize`, `minSize`, and `maxSize` in pixels as `{ width, height }`, or control the size with `size` and `onSizeChange`, with `onSizeCommitted` firing once at the end. The frame never grows wider than its container, `snaps` replaces the common widths at which dragging catches, and double-clicking or pressing Enter restores the initial size.

Not for: app panes that share a space (`resizable`), or text fields that grow with their text (`textarea`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz resizable-frame
```

Files: `resizable-frame.tsx`, `resizable-frame.css`. Comes with: `frame-handle`, `frame-nudge`, `frame-size`, `panel-line`, `part`, `pointer-drag`, `tooltip`, `ui-text`.

## Components

- `ResizableFrame`: `axis?: FrameAxis`, `outlined?: boolean`, `nudge?: boolean`, `disabled?: boolean`, `label?: string`, `hint?: string`, `defaultSize?: FrameSize`, `minSize?: FrameSize`, `maxSize?: FrameSize`, `size?: FrameSize`, `onSizeChange?: (size: FrameSize) => void`, `onSizeCommitted?: (size: FrameSize) => void`, `snaps?: FrameSnaps`; plus the props of `<div>`
  - `axis`: Which sides one can draw: the handle stands at the edge for one of them, in the corner for both.
  - `outlined`: Without it the frame has no line of its own.
  - `nudge`: Lets the first frame that comes into view say once in a visit that it can be drawn.
  - `label`: The name of the handle for a screen reader.
  - `hint`: Its tooltip.
  - `defaultSize`: Where it begins and where a double click brings it back. A side without one is as large as the room or the content.
  - `maxSize`: Never past the room around it, whatever stands here.
  - `size`: The size from outside.
  - `onSizeChange`: With every step while the handle is drawn.
  - `onSizeCommitted`: Once, when the hand has let go or a key was pressed.
  - `snaps`: Where the hand catches softly, besides the first size.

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
