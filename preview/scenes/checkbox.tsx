import { Checkbox } from "../../registry/ui/checkbox";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./checkbox.css";

export const texts = defineTexts({
  ja: { room: "会議室の予約", slides: "資料の印刷", invite: "案内を送る" },
  zh: { room: "订会议室", slides: "打印资料", invite: "发出邀请" },
  en: { room: "Book the room", slides: "Print slides", invite: "Send invites" },
});

export default function CheckboxScene() {
  const t = useTexts(texts);
  const beat = useBeats(160, 1300);
  return (
    <Scene name="checkbox" beat={beat}>
      <div className="pv-to-do">
        <FormControlLabel control={<Checkbox checked />}>
          {t.room}
        </FormControlLabel>
        <FormControlLabel control={<Checkbox checked />}>
          {t.slides}
        </FormControlLabel>
        <FormControlLabel
          className="pv-to-do__next"
          control={
            <Checkbox
              checked={beat === 2}
              data-held={beat === 1 ? "" : undefined}
            />
          }
        >
          {t.invite}
        </FormControlLabel>
      </div>
    </Scene>
  );
}
