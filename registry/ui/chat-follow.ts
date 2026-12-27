// All in pixels. `content` is the height of the messages without the room kept below them, `turnTop` where the view
// begins while the turn started here stands at its top.
export interface ThreadSizes {
  readonly view: number;
  readonly content: number;
  readonly turnTop?: number | undefined;
  // Where the view stands on although its content has become shorter.
  readonly kept?: number | undefined;
}

// How far down the view goes: to the last line, to the new question as long as its answer leaves room, or to where it
// stands already. So the end never comes back, and what is above never goes down.
export const endOf = ({
  view,
  content,
  turnTop = 0,
  kept = 0,
}: ThreadSizes): number => Math.max(0, content - view, turnTop, kept);

// The room below content that is too short for that. What comes next grows into it.
export const roomBelow = (sizes: ThreadSizes): number =>
  sizes.turnTop === undefined && sizes.kept === undefined
    ? 0
    : Math.max(0, endOf(sizes) + sizes.view - sizes.content);

// The place that has to be kept. It is given back once the room below the content is out of sight.
export const keptAt = (sizes: ThreadSizes, top: number): number | undefined => {
  const isRoomSeen = top > endOf({ ...sizes, kept: undefined }) + 0.5;
  return isRoomSeen ? (sizes.kept ?? top) : undefined;
};

// Below the place that is being written, as a share of the view: a bar at the foot of a card and some lines.
const roomToWrite = 0.3;

// Where a person has to do something in a part that may be higher than the view: its upper edge, with `room` above it.
export interface AskedPlace {
  readonly top: number;
  readonly room: number;
}

// It is in full view, and otherwise as much of what comes below as there is room for.
export const askingAt = (
  sizes: ThreadSizes,
  { top, room }: AskedPlace,
): number => Math.min(endOf(sizes), Math.max(0, Math.round(top - room)));

// Where the view goes while it follows. An agent may write in the middle of something that has its height already; then
// it is the lower edge of that place that counts, and not the end.
export const goalOf = (
  sizes: ThreadSizes,
  written: number | undefined,
): number => {
  const end = endOf(sizes);
  if (written === undefined) return end;
  const seen = Math.round(written - sizes.view * (1 - roomToWrite));
  return Math.min(end, Math.max(seen, sizes.turnTop ?? 0, 0));
};

// How much of a growth is followed in the same frame, as one movement with it. Only what opens grows so: from almost
// nothing, a little more in every frame. A line of text is there at once.
export const alongWith = (steps: readonly number[]): number => {
  const [first = 0] = steps;
  const [before = 0, last = 0] = steps.slice(-2);
  const opens = steps.length > 2 && first <= 6 && last <= before * 2 + 2;
  return opens ? last : 0;
};

// Safari bounces at both ends and reports places that do not exist.
export const withinReach = (top: number, lowest: number): number =>
  Math.min(Math.max(0, top), Math.max(0, lowest));

export interface Movement {
  readonly fingers: number;
  // Since the last finger came down: it has moved, the view has scrolled, and the browser has said that this is over.
  readonly dragged: boolean;
  readonly scrolled: boolean;
  readonly ended: boolean;
  // The browser says when a movement is over (`scrollend`).
  readonly tellsEnd: boolean;
  // Milliseconds since the last scroll or the last finger.
  readonly quiet: number;
  readonly top: number;
  readonly lowest: number;
}

export const quietMs = 150;
// In case the browser never says it.
const silentMs = 1000;

// Whether the view may be moved. Safari glides on after the finger in a process of its own: a move from here would stop
// it or show a frame at the wrong place.
export function mayMove(movement: Movement): boolean {
  const { fingers, dragged, scrolled, ended, tellsEnd, quiet } = movement;
  if (fingers > 0) return false;
  if (!dragged && !scrolled) return true;
  if (Math.abs(movement.top - withinReach(movement.top, movement.lowest)) >= 1)
    return false;
  if (ended) return true;
  return quiet >= (scrolled && tellsEnd ? silentMs : quietMs);
}

const nearEnd = 2;

// Whether the view goes on following after the reader has moved it: at the end always, and never after a move up.
export const followsAfter = (
  following: boolean,
  from: number,
  to: number,
  end: number,
): boolean => to >= end - nearEnd || (to >= from && following);

const lineAndActions = 100;

// The last line is out of sight. The empty room below it does not count.
export const isEndHidden = (
  { view, content }: ThreadSizes,
  top: number,
): boolean => content - (top + view) > lineAndActions;

// What a change of the turns means: another conversation, a question just asked, or neither, such as earlier turns.
export function changeOfTurns(
  before: readonly string[],
  now: readonly string[],
): "opened" | "asked" | "same" {
  const last = now.at(-1);
  if (last === undefined || last === before.at(-1)) return "same";
  if (before.length === 0) return now.length === 1 ? "asked" : "opened";
  if (!before.some((id) => now.includes(id))) return "opened";
  return before.includes(last) ? "same" : "asked";
}
