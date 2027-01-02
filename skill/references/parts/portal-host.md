# portal-host

Scopes portals for UI inside a Picture-in-Picture window so menus, tooltips, and dialogs render there instead of the main window.

Not for: an ordinary page; nothing is needed there.

```sh
npx @fang2hou/mochi@latest add portal-host
```

Files: `portal-host.tsx`. Comes with: `press`, `use-joined-ref`. npm: `@base-ui/react@^1.10.0`.

## Components

- `PortalHost`
  - `container: PortalContainer | null | undefined`: Where every overlay inside opens, such as the body of another window. With `null` none opens.
  - `children: ReactNode`: The tree whose overlays open there.
- `DisableOverlays`
  - `children: ReactNode`: The tree in which no overlay opens, such as a small picture of a page.
- `TriggerHost`
  - `children: ReactNode`: The overlay whose portal follows the document of its trigger.

Also exports: `foreignBody( element: Element | null | undefined, ): HTMLElement | undefined`, `useOverlaysDisabled(): { readonly open?: false }`, `useTriggerRef<Target extends Element>( ref: Ref<Target> | undefined, ): RefCallback<Target>`, `placeOf(anchor: Anchor | (() => Anchor) | undefined): Place`, `elementOf( anchor: Anchor | (() => Anchor) | undefined, ): Element | undefined`, `usePopupSide( anchor?: Anchor | (() => Anchor), ): readonly [classes: string | undefined, hold: RefCallback<HTMLElement>]`, `usePopupFocus<Target extends HTMLElement>( ref: Ref<Target> | undefined, ): readonly [hold: RefCallback<Target>, popup: RefObject<Target | null>]`, `usePortalContainer( explicit?: PortalContainer | null, ): PortalContainer | null | undefined`.

## Types

- `PortalContainer`: `HTMLElement | ShadowRoot`

## Sample

```tsx
import { PortalHost } from "./portal-host";

<PortalHost container={small.document.body}>
  <Overlays />
</PortalHost>;
```
