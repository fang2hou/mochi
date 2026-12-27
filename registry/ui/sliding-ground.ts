import { still } from "./glide";
import { type Course, courseFrames, type Stretch } from "./ground-arrival";
import { type Feel, PlateMotion } from "./plate-motion";

// The box has the length of the place it goes to. On its way it is stretched about that place, which is also the middle
// of a press.
export function groundShape({ start, end }: Stretch, to: Stretch) {
  const stretch = (end - start) / (to.end - to.start);
  const middle = (to.start + to.end) / 2;
  return { shift: start - middle * (1 - stretch), stretch, middle };
}

// The place itself is on its way there, and the ground goes along with it.
export interface Ride {
  readonly ms: number;
  readonly at: (ms: number) => Stretch;
}

interface Slide {
  readonly course: Course;
  // Runs as long as the slide and tells how far it is.
  readonly clock: Animation;
  readonly stop: () => void;
}

// Where a ground is and how fast. One element can take it over from another.
export class GroundRide {
  readonly motion: PlateMotion;
  slide: Slide | undefined;
  placed = false;

  constructor(feel: Feel) {
    this.motion = new PlateMotion(feel);
  }

  get moving(): boolean {
    return this.slide?.clock.playState === "running";
  }

  get place(): Stretch {
    if (this.slide !== undefined && this.moving)
      return this.slide.course.at(Number(this.slide.clock.currentTime ?? 0));
    const { top, bottom } = this.motion.span;
    return { start: top, end: bottom };
  }

  // Brings the motion to where the ground is seen, and ends the slide.
  stop() {
    const { slide, motion } = this;
    if (slide === undefined) return;
    const { ms } = slide.course;
    motion.follow(this.moving ? Number(slide.clock.currentTime ?? 0) : ms);
    slide.stop();
    this.slide = undefined;
  }
}

// What changes along with the ground, for as long as it is on its way. `own` is its slide without the way of the place.
export type Company = (course: Course, own: Course) => readonly Animation[];

// One element, there from the first paint to the last, that only ever moves along a row by its transform. Its sheet makes
// that of `--ground-shift` and `--ground-stretch`, so the page moves it, on the thread that also changes the colours:
// where letters are readable on one side of its edge alone, a ground that the browser moves beside the page would run
// ahead of their ink.
export class SlidingGround {
  readonly #element: HTMLElement;
  readonly #ride: GroundRide;

  constructor(element: HTMLElement, ride: GroundRide) {
    this.#element = element;
    this.#ride = ride;
  }

  #animate(course: Course, to: Stretch): Animation {
    return this.#element.animate(
      courseFrames(course).map((at) => {
        const { shift, stretch } = groundShape(at, to);
        return {
          "--ground-shift": `${shift.toFixed(3)}px`,
          "--ground-stretch": stretch.toFixed(5),
        };
      }),
      { duration: course.ms },
    );
  }

  #rest(to: Stretch) {
    const { style } = this.#element;
    const { shift, middle } = groundShape(to, to);
    style.width = `${to.end - to.start}px`;
    style.transformOrigin = `${middle}px 50%`;
    style.setProperty("--ground-shift", `${shift}px`);
  }

  // Slides there, and goes on from its place and at its speed when it is on its way already.
  place(
    to: Stretch,
    glides: boolean,
    company: Company = () => [],
    along?: Ride,
  ) {
    const ride = this.#ride;
    const { motion } = ride;
    const goesOn = ride.moving;
    const onItsWay = goesOn ? ride.place : undefined;
    ride.stop();
    const seen = onItsWay ?? ride.place;
    const target = { top: to.start, bottom: to.end };
    if (glides && ride.placed && !still()) {
      shiftBeside(motion, seen, along?.at(0) ?? to, to);
      motion.aim(target);
    } else motion.jump(target);
    ride.placed = true;
    this.#rest(to);
    if ((!motion.moving && !along) || !("animate" in this.#element)) {
      motion.jump(target);
      return;
    }
    const own = motion.moving ? motion.course() : { ms: 0, at: () => to };
    const course = along ? courseAlong(own, along, to) : own;
    const clock = this.#animate(course, to);
    const animations = [clock, ...company(course, own)];
    // A slide that takes over from another one must not wait for the next frame, nor one that goes along with its place.
    const now = this.#element.ownerDocument.timeline.currentTime;
    if ((goesOn || along) && now !== null)
      for (const animation of animations) animation.startTime = now;
    ride.slide = {
      course,
      clock,
      stop: () => {
        for (const animation of animations) animation.cancel();
      },
    };
  }
}

// The motion is that of the ground against its place, counted from where the place will be: at rest on a place that
// moves it has nothing to do.
function shiftBeside(
  motion: PlateMotion,
  seen: Stretch,
  from: Stretch,
  to: Stretch,
) {
  const { top, bottom } = motion.span;
  const shift = {
    top: seen.start - from.start + to.start - top,
    bottom: seen.end - from.end + to.end - bottom,
  };
  if (Math.hypot(shift.top, shift.bottom) > 0.001) motion.shift(shift);
  const isThere =
    !motion.moving &&
    Math.abs(seen.start - from.start) < 0.05 &&
    Math.abs(seen.end - from.end) < 0.05;
  if (isThere) motion.jump({ top: to.start, bottom: to.end });
}

function courseAlong(own: Course, along: Ride, to: Stretch): Course {
  return {
    ms: Math.max(own.ms, along.ms),
    at: (ms) => {
      const slid = own.at(Math.min(ms, own.ms));
      const place = along.at(Math.min(ms, along.ms));
      return {
        start: slid.start + place.start - to.start,
        end: slid.end + place.end - to.end,
      };
    },
  };
}
