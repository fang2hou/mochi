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

// The box around all of them, if there are any.
export function around(boxes: readonly Box[]): Box | undefined {
  if (boxes.length === 0) return undefined;
  const x = Math.min(...boxes.map((box) => box.x));
  const y = Math.min(...boxes.map((box) => box.y));
  return {
    x,
    y,
    width: Math.max(...boxes.map((box) => box.x + box.width)) - x,
    height: Math.max(...boxes.map((box) => box.y + box.height)) - y,
  };
}

// How the page lies in its frame: whole and in the middle, or so close that the place can be read. With `keepsLine` it
// comes only as close as the words before the place allow, which stay in view with it.
export function cameraFor(
  frame: Size,
  page: Size,
  place: Box | undefined,
  zoom: number,
  keepsLine = false,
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
          Math.min(
            zoom,
            keepsLine
              ? (frame.width - margin * 3) / (place.x + place.width)
              : (frame.width * widest) / Math.max(place.width, 1),
            (frame.height * widest) / Math.max(place.height, 1),
          ),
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

export interface Hidden {
  readonly top: number;
  readonly right: number;
  readonly bottom: number;
  readonly left: number;
}

// How much of the page goes on past each edge of its frame.
export function hiddenAround(frame: Size, page: Size, at: Camera): Hidden {
  const past = (length: number) => Math.max(0, length);
  return {
    top: past(-at.y),
    right: past(at.x + page.width * at.scale - frame.width),
    bottom: past(at.y + page.height * at.scale - frame.height),
    left: past(-at.x),
  };
}
