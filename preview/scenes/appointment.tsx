import { RadioGroup, RadioTile } from "../../registry/ui/radio-group";
import { useUiLocale } from "../../registry/ui/ui-text";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./appointment.css";

export const texts = defineTexts({
  ja: {
    free: "火曜日の空き枠",
  },
  zh: {
    free: "周二可约时段",
  },
  en: {
    free: "Open on Tuesday",
  },
});

const times = ["09:00", "09:45", "10:30", "11:15"];

export default function AppointmentScene() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const beat = useBeats(1300);
  const clock = new Intl.DateTimeFormat(locale, { timeStyle: "short" });
  return (
    <Scene name="appointment" beat={beat} ground="desk">
      <div className="pv-bookable">
        <strong>{t.free}</strong>
        <RadioGroup
          aria-label={t.free}
          value={beat === 1 ? "10:30" : "09:45"}
          onValueChange={() => undefined}
        >
          {times.map((time) => (
            <RadioTile
              key={time}
              className="pv-bookable__time"
              value={time}
              gone={time === "09:00"}
            >
              {clock.format(new Date(`2027-01-12T${time}`))}
            </RadioTile>
          ))}
        </RadioGroup>
      </div>
    </Scene>
  );
}
