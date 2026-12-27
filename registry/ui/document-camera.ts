export interface Size {
  readonly width: number;
  readonly height: number;
}

export interface Box extends Size {
  readonly x: number;
  readonly y: number;
}

export interface Camera {
  readonly x: number;
  readonly y: number;
  readonly scale: number;
}

// The page keeps this much of its frame free around it.
const margin = 12;
// A place up close fills no more than this share of the frame, so one sees what stands around it.
const widest = 0.8;

const fits = (frame: number, page: number) => page + margin * 2 <= frame;

const inPage = (frame: number, page: number, at: number) =>
  Math.min(margin, Math.max(frame - page - margin, at));

// Down the page the place comes to the middle. Along the line the page stays at its beginning, where the words before a
// value stand, and gives way only as far as the end of the place needs it.
const across = (frame: number, page: number, end: number) =>
  fits(frame, page)
    ? (frame - page) / 2
    : inPage(frame, page, frame - margin * 2 - end);

const down = (frame: number, page: number, middle: number) =>
  fits(frame, page)
    ? (frame - page) / 2
    : inPage(frame, page, frame / 2 - middle);

// How the page lies in its frame: whole and in the middle, or so close that the place can be read.
export function cameraFor(
  frame: Size,
  page: Size,
  place: Box | undefined,
  zoom: number,
): Camera {
  const whole = Math.min(
    1,
    (frame.width - margin * 2) / page.width,
    (frame.height - margin * 2) / page.height,
  );
  const scale =
    place === undefined
      ? whole
      : Math.max(
          whole,
          Math.min(zoom, (frame.width * widest) / Math.max(place.width, 1)),
        );
  const spot = place ?? { x: 0, y: 0, ...page };
  return {
    x: across(frame.width, page.width * scale, (spot.x + spot.width) * scale),
    y: down(
      frame.height,
      page.height * scale,
      (spot.y + spot.height / 2) * scale,
    ),
    scale,
  };
}
