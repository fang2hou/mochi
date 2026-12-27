export interface RingFrame {
  // Which press came last.
  readonly press: number;
  readonly at: number;
}

// The frames in which a ring goes away from the box that was pressed last, or beyond it.
export function detoursOf(
  frames: readonly RingFrame[],
  goals: readonly number[],
): readonly RingFrame[] {
  const slack = 0.5;
  return frames.filter((frame, index) => {
    const before = frames[index - 1];
    const goal = goals[frame.press];
    if (before?.press !== frame.press || goal === undefined) return false;
    const [was, is] = [before.at - goal, frame.at - goal];
    return (
      Math.abs(is) > Math.abs(was) + slack ||
      (was * is < 0 && Math.abs(is) > slack)
    );
  });
}
