export interface Box {
  readonly left: number;
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
}

// The edge of something around the control or beside it.
export interface Rim {
  readonly box: Box;
  // It cuts off what goes over its edge.
  readonly cutsX: boolean;
  readonly cutsY: boolean;
  // The space ends there also for the eye: content scrolls out of sight, or the window stops.
  readonly endsX: boolean;
  readonly endsY: boolean;
  // Of its corners, which cut earlier than its edges.
  readonly radius: number;
}

export interface GlowBounds extends Box {
  // Nothing cuts the light or ends its space.
  readonly free: boolean;
}

// Half a pixel of rounding is no overlap.
const touch = 0.5;

// What a layer over the page leaves of the room: it takes the side on which most of the control is still seen.
export function besideCover(control: Box, cover: Box): Partial<Box> {
  const gaps = [
    ["left", control.left - cover.right],
    ["top", control.top - cover.bottom],
    ["right", cover.left - control.right],
    ["bottom", cover.top - control.bottom],
  ] as const;
  const [side, gap] = gaps.reduce((most, next) =>
    next[1] > most[1] ? next : most,
  );
  return { [side]: gap };
}

// How far a light may shine on each side of a control. The end of a space and an edge that cuts the control itself hold
// the light back; an edge the control merely stands at does not.
export function glowBounds(
  control: Box,
  rims: readonly Rim[],
  covers: readonly Box[],
  reach: number,
): GlowBounds {
  let free = covers.length === 0;
  const room = {
    left: reach,
    top: reach,
    right: reach,
    bottom: reach,
  };
  for (const { box, cutsX, cutsY, endsX, endsY, radius } of rims) {
    const far = {
      left: control.left - box.left,
      top: control.top - box.top,
      right: box.right - control.right,
      bottom: box.bottom - control.bottom,
    };
    for (const side of ["left", "top", "right", "bottom"] as const) {
      const isAcross = side === "left" || side === "right";
      if (!(isAcross ? cutsX : cutsY) || far[side] >= reach) continue;
      free = false;
      if ((isAcross ? endsX : endsY) || far[side] < -touch)
        room[side] = Math.min(room[side], far[side]);
    }
    if (!cutsX || !cutsY) continue;
    const x = radius - Math.min(far.left, far.right);
    const y = radius - Math.min(far.top, far.bottom);
    if (x > 0 && y > 0 && radius - Math.hypot(x, y) < reach) free = false;
  }
  for (const cover of covers)
    for (const [side, gap] of Object.entries(besideCover(control, cover)))
      room[side as keyof Box] = Math.min(room[side as keyof Box], gap);
  return { ...room, free };
}

const steps = [0, 0.25, 0.5, 0.75, 1];

// From full to nothing over `soft` px, with the last of it at the given place.
function runOut(direction: string, size: number, room: number, soft: number) {
  const stops = steps.map(
    (step) =>
      `rgb(0 0 0 / ${step * step * (3 - 2 * step)}) ${size - room + step * soft}px`,
  );
  return `linear-gradient(to ${direction}, ${stops.join(", ")})`;
}

// The mask of a light with `size` px of room on every side: it runs out softly where there is less.
export function glowMask(room: Box, size: number, soft: number): string {
  const masks = [
    room.left < size && runOut("right", size, room.left, soft),
    room.top < size && runOut("bottom", size, room.top, soft),
    room.right < size && runOut("left", size, room.right, soft),
    room.bottom < size && runOut("top", size, room.bottom, soft),
  ].filter((mask) => mask !== false);
  return masks.length === 0 ? "none" : masks.join(", ");
}

const wide = 320;

// A long edge gives more light than a short one; from this width on it gives it a little more calmly.
export const glowStrength = (width: number): number =>
  Math.min(1, (wide / Math.max(width, 1)) ** 0.2);
