import { Availability } from "../../registry/ui/availability";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./availability.css";

export const texts = defineTexts({
  ja: { one: "鈴木", other: "高橋" },
  zh: { one: "周雯", other: "陈宇航" },
  en: { one: "Grace", other: "Daniel" },
});

const monday = new Date(2027, 0, 25).getTime();
const tuesday = new Date(2027, 0, 26).getTime();
const wednesday = new Date(2027, 0, 27).getTime();
const days = [monday, tuesday, wednesday];
const hour = 3_600_000;
const free = { start: tuesday + 14 * hour, end: tuesday + 15.5 * hour };
const later = { start: wednesday + 13 * hour, end: wednesday + 14.5 * hour };

export default function AvailabilityScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="availability" beat={beat}>
      <Availability
        days={days}
        from={12}
        to={17}
        minutes={90}
        people={[
          {
            id: "one",
            name: t.one,
            busy: [
              { start: monday + 12 * hour, end: monday + 14 * hour },
              { start: monday + 15 * hour, end: monday + 17 * hour },
              { start: tuesday + 12 * hour, end: tuesday + 14 * hour },
              { start: wednesday + 14.5 * hour, end: wednesday + 17 * hour },
            ],
          },
          {
            id: "other",
            name: t.other,
            busy: [
              { start: monday + 13 * hour, end: monday + 16 * hour },
              { start: tuesday + 12 * hour, end: tuesday + 13 * hour },
              { start: tuesday + 15.5 * hour, end: tuesday + 17 * hour },
              { start: wednesday + 12 * hour, end: wednesday + 13 * hour },
            ],
          },
        ]}
        proposals={[free, later]}
        value={beat === 1 ? later : free}
      />
    </Scene>
  );
}
