import { TimeColumn } from "../../registry/ui/time-column";
import { formatClock, formatSpokenClock } from "../../registry/ui/time-format";
import { TimePicker } from "../../registry/ui/time-picker";
import { useUiLocale } from "../../registry/ui/ui-text";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/popover.css";
import "./time-picker.css";

export const texts = defineTexts({
  ja: "帰宅予定",
  zh: "下班回家",
  en: "Heading home",
});

const ignore = () => undefined;
const at = (minutes: number) => new Date(2026, 0, 7, 0, minutes).getTime();
const evening = [17 * 60 + 30, 18 * 60, 18 * 60 + 30, 19 * 60];

export default function TimePickerScene() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const beat = useBeats(1100);
  const chosen = beat === 0 ? 18 * 60 : 17 * 60 + 30;
  return (
    <Scene name="time-picker" beat={beat} ground="gold">
      <div className="pv-home-time">
        <strong className="pv-home-time__name">{t}</strong>
        <TimePicker
          label={t}
          value={beat === 0 ? "18:00" : "17:30"}
          onValueChange={ignore}
        />
        <div className="ui-popover" data-open="">
          <TimeColumn
            label={t}
            slots={evening.map((value) => ({
              value,
              label: formatClock(at(value), locale),
              spoken: formatSpokenClock(at(value), locale),
              isTaken: false,
            }))}
            selected={chosen}
            anchor={17 * 60 + 30}
            onSelect={ignore}
          />
        </div>
      </div>
    </Scene>
  );
}
