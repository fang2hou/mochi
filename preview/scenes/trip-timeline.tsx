import { Handshake, TrainFront } from "lucide-react";
import { TripTimeline } from "../../registry/ui/trip-timeline";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./trip-timeline.css";

export const texts = defineTexts({
  ja: { train: "金沢行き列車", meeting: "打ち合わせ" },
  zh: { train: "去长沙的列车", meeting: "会议" },
  en: { train: "Train to Baltimore", meeting: "Meeting" },
});

const day = new Date(2027, 0, 20).getTime();
const hour = 3_600_000;

export default function TripTimelineScene() {
  const t = useTexts(texts);
  const beat = useBeats(1900);
  const leaves = day + (beat === 1 ? 10 : 10.8) * hour;
  return (
    <Scene name="trip-timeline" beat={beat} ground="surface">
      <TripTimeline
        days={[
          {
            id: "day",
            label: "",
            start: day + 9.75 * hour,
            stops: [
              {
                id: "train",
                icon: TrainFront,
                start: leaves,
                end: leaves + 1.25 * hour,
                title: t.train,
              },
              {
                id: "meeting",
                icon: Handshake,
                start: day + 12.25 * hour,
                // It runs out over the edge at every size.
                end: day + 22 * hour,
                title: t.meeting,
                main: true,
              },
            ],
          },
        ]}
      />
    </Scene>
  );
}
