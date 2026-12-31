import { useEffect } from "react";
import {
  AttendeeList,
  type AttendeeState,
} from "../../registry/ui/attendee-list";
import type { WorkProps } from "./chat-works";
import { useTexts } from "./language";
import { meetingFaces } from "./meeting-faces";
import { meetingTexts } from "./meeting-texts";
import type { PersonId } from "./meeting-times";
import "./time-work.css";

const order = ["b", "far", "a", "c"] as const satisfies readonly PersonId[];
const waits = [1100, 900, 1300, 1000] as const;
const afterLastMs = 900;

// One after the other, as people read their mail.
export function MeetingAnswers({
  work,
  kept,
  onKeep,
  delivered,
  onDeliver,
}: WorkProps) {
  const t = useTexts(meetingTexts);
  const count = typeof kept === "number" ? kept : 0;
  const isUpdate = work.without?.includes("half") === true;
  useEffect(() => {
    if (delivered) return undefined;
    const isLast = count >= order.length;
    const timer = window.setTimeout(
      () => {
        if (isLast) onDeliver(isUpdate ? "settled" : "answered", {});
        else onKeep(count + 1);
      },
      isLast ? afterLastMs : waits[count],
    );
    return () => window.clearTimeout(timer);
  }, [count, delivered, isUpdate, onKeep, onDeliver]);
  const stateOf = (id: (typeof order)[number]): AttendeeState => {
    if (order.indexOf(id) >= count) return "waiting";
    return id === "c" && !isUpdate ? "declined" : "accepted";
  };
  return (
    <AttendeeList
      aria-label={t.answers}
      className="pv-meeting__people"
      people={(["a", "b", "c", "far"] as const).map((id) => {
        const state = stateOf(id);
        return {
          id,
          name: t.people[id].name,
          face: meetingFaces[id],
          place: t.people[id].place,
          state,
          note: state === "declined" ? t.declined : undefined,
        };
      })}
    />
  );
}
