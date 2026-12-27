import { AttendeeList } from "../../registry/ui/attendee-list";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./attendee-list.css";

export const texts = defineTexts({
  ja: { one: "佐藤 美咲", other: "鈴木 健太", third: "渡辺 遥" },
  zh: { one: "林知夏", other: "周雯", third: "顾言" },
  en: { one: "Priya Shah", other: "Grace Miller", third: "Mateo Reyes" },
});

export default function AttendeeListScene() {
  const t = useTexts(texts);
  const beat = useBeats(500, 500, 500, 1100);
  // At rest two have answered and one is still to come.
  const count = beat === 0 ? 2 : beat - 1;
  return (
    <Scene name="attendee-list" beat={beat} ground="desk">
      <AttendeeList
        people={[
          {
            id: "one",
            name: t.one,
            state: count > 0 ? "accepted" : "waiting",
          },
          {
            id: "other",
            name: t.other,
            state: count > 1 ? "accepted" : "waiting",
          },
          {
            id: "third",
            name: t.third,
            state: count > 2 ? "accepted" : "waiting",
          },
        ]}
      />
    </Scene>
  );
}
