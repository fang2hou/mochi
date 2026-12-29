# portal-host

Scopes portals for UI inside a Picture-in-Picture window so menus, tooltips, and dialogs render there instead of the main window.

Not for: an ordinary page; nothing is needed there.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz portal-host
```

Files: `portal-host.tsx`. Comes with: `press`, `use-joined-ref`.

## Components

- `PortalHost`: `container: PortalContainer | null | undefined`, `children: ReactNode`
- `DisableOverlays`: `children: ReactNode`
- `TriggerHost`: `children: ReactNode`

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
