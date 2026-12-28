// A lump of fresh dough as three weights on springs: its foot is moved, its top follows the foot, and its face follows
// both a little late. Everything is in shares of its own height, upwards, and nothing in it knows of a script of poses,
// so whatever is asked of it next goes on from where it is and as fast as it goes.

export interface Moving {
  readonly at: number;
  readonly speed: number;
}

export interface Dough {
  readonly foot: Moving;
  readonly top: Moving;
  readonly face: Moving;
  // How far the top stands aside, as a slope.
  readonly lean: Moving;
}

export interface Aim {
  readonly foot: number;
  // How long it would like to be; 1 is as it lies there by itself.
  readonly length: number;
  readonly lean: number;
  // How hard the foot is moved, and how much holds it back: below 1 it swings past its place.
  readonly pull: number;
  readonly calm: number;
}

// How hard the dough itself pulls its top along, and how soon a wave in it dies away.
const body = { pull: 17.5, calm: 0.2 };
const face = { pull: 25, calm: 0.42 };
const aside = { pull: 13, calm: 0.26 };
const faceAt = 0.45;

const stepMs = 4;
const longestMs = 64;
const least = 0.42;
const most = 1.5;

interface Spring {
  // In turns of a radian per second.
  readonly pull: number;
  readonly calm: number;
}

// `along` is how fast the place it goes to moves itself.
function drawn(
  { at, speed }: Moving,
  to: number,
  { pull, calm }: Spring,
  seconds: number,
  along = 0,
): Moving {
  const now =
    speed +
    ((to - at) * pull * pull - 2 * calm * pull * (speed - along)) * seconds;
  return { at: at + now * seconds, speed: now };
}

export const standing = ({ foot, length, lean }: Aim): Dough => {
  const still = (at: number) => ({ at, speed: 0 });
  return {
    foot: still(foot),
    top: still(foot + length),
    face: still(foot + length * faceAt),
    lean: still(lean),
  };
};

const flattest = 0.17;
const longest = 0.19;
const longestPulled = 0.36;
const halfPulled = 70;

// What the page does to dough that sits on it. `haste` is how fast the page moves up, from -1 to 1: up presses it flat,
// down draws it out. `pulled` is by how many pixels the page is pulled past its end, which draws it out whatever the
// haste. Flat it stands up a little, or its eyes would sink behind the edge.
export function carried(aim: Aim, haste: number, pulled: number): Aim {
  const longer =
    pulled > 0
      ? (longestPulled * pulled) / (pulled + halfPulled)
      : -haste * (haste > 0 ? flattest : longest);
  return {
    ...aim,
    foot: aim.foot + Math.max(-longer, 0) * 0.45,
    length: aim.length * (1 + longer),
  };
}

export function kneaded(from: Dough, aim: Aim, passed: number): Dough {
  let dough = from;
  for (let left = Math.min(passed, longestMs); left > 0; left -= stepMs) {
    const seconds = Math.min(left, stepMs) / 1000;
    const foot = drawn(dough.foot, aim.foot, aim, seconds);
    let top = drawn(dough.top, foot.at + aim.length, body, seconds, foot.speed);
    // It gives way only so far, and there it goes along with its foot.
    const length = Math.min(Math.max(top.at - foot.at, least), most);
    if (length !== top.at - foot.at)
      top = { at: foot.at + length, speed: foot.speed };
    dough = {
      foot,
      top,
      face: drawn(
        dough.face,
        foot.at + length * faceAt,
        face,
        seconds,
        foot.speed + (top.speed - foot.speed) * faceAt,
      ),
      lean: drawn(dough.lean, aim.lean, aside, seconds),
    };
  }
  return dough;
}

export interface Pose {
  readonly foot: number;
  readonly tall: number;
  // What it loses in height it gains around, so there is always as much of it.
  readonly wide: number;
  readonly lean: number;
  // How far the face is behind, in shares of the height it has at rest.
  readonly late: number;
}

const latest = 0.09;

export function poseOf({ foot, top, face: eyes, lean }: Dough): Pose {
  const tall = top.at - foot.at;
  const late = (eyes.at - foot.at) / tall - faceAt;
  return {
    foot: foot.at,
    tall,
    wide: 1 / Math.sqrt(tall),
    lean: lean.at,
    late: Math.min(Math.max(late, -latest), latest),
  };
}

// So little nobody sees.
const unseen = 0.0012;
const unseenSpeed = 0.012;

export function rests(dough: Dough, aim: Aim): boolean {
  const there = standing(aim);
  return (["foot", "top", "face", "lean"] as const).every(
    (part) =>
      Math.abs(dough[part].at - there[part].at) < unseen &&
      Math.abs(dough[part].speed) < unseenSpeed,
  );
}
