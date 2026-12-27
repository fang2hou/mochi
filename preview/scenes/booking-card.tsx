import { TrainFront } from "lucide-react";
import { BookingCard } from "../../registry/ui/booking-card";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./booking-card.css";

export const texts = defineTexts({
  ja: {
    train: "午前の列車",
    from: "東京",
    to: "金沢",
    seat: "座席",
    seatValue: "12A 窓側",
  },
  zh: {
    train: "早班列车",
    from: "广州",
    to: "长沙",
    seat: "座位",
    seatValue: "12A 靠窗",
  },
  en: {
    train: "Morning train",
    from: "New York",
    to: "Baltimore",
    seat: "Seat",
    seatValue: "12A, window",
  },
});

export default function BookingCardScene() {
  const t = useTexts(texts);
  const beat = useBeats(450, 1500);
  return (
    <Scene name="booking-card" beat={beat}>
      <BookingCard
        icon={TrainFront}
        title={t.train}
        from={{ time: "09:33", place: t.from }}
        to={{ time: "11:59", place: t.to }}
        facts={[[t.seat, t.seatValue]]}
        state={beat === 1 ? "held" : "booked"}
      />
    </Scene>
  );
}
