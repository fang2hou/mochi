import { type Checks, ReviewStrip } from "../../registry/ui/review-strip";
import { Scene, useBeats } from "../src/scene";
import "./review-strip.css";

const items = Array.from({ length: 14 }, (_, index) => ({
  id: String(index),
  asks: [3, 6, 11].includes(index),
}));
const ways: readonly {
  readonly checks: Checks;
  readonly current: string | undefined;
}[] = [
  { checks: { 3: {}, 6: {} }, current: "11" },
  { checks: {}, current: "3" },
  { checks: { 3: {} }, current: "6" },
  { checks: { 3: {}, 6: {} }, current: "11" },
  { checks: { 3: {}, 6: {}, 11: {} }, current: undefined },
];

export default function ReviewStripScene() {
  const beat = useBeats(500, 500, 500, 1400);
  return (
    <Scene name="review-strip" beat={beat}>
      <ReviewStrip items={items} {...ways[beat]!} />
    </Scene>
  );
}
