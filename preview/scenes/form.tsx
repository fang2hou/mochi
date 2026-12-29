import { FeedbackButton } from "../../registry/ui/feedback";
import { Field, FieldLabel } from "../../registry/ui/field";
import { Input } from "../../registry/ui/input";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/form.css";
import "./form.css";

export const texts = defineTexts({
  ja: {
    name: "名前",
    nameValue: "佐藤",
    bring: "差し入れ",
    bringValue: "焼き菓子",
    send: "参加する",
  },
  zh: {
    name: "姓名",
    nameValue: "林悦",
    bring: "带去分享",
    bringValue: "草莓蛋糕",
    send: "我会参加",
  },
  en: {
    name: "Name",
    nameValue: "Claire",
    bring: "I’ll bring",
    bringValue: "Lemon cake",
    send: "I’ll be there",
  },
});

const ignore = () => undefined;

export default function FormScene() {
  const t = useTexts(texts);
  const beat = useBeats(900, 1200);
  return (
    <Scene name="form" beat={beat} ground="sunken">
      <div className="ui-form pv-reply">
        <Field>
          <FieldLabel>{t.name}</FieldLabel>
          <Input value={t.nameValue} onValueChange={ignore} />
        </Field>
        <Field>
          <FieldLabel>{t.bring}</FieldLabel>
          <Input value={t.bringValue} onValueChange={ignore} />
        </Field>
        <FeedbackButton
          tone="primary"
          feedback={beat === 1 ? "working" : beat === 2 ? "done" : "idle"}
        >
          {t.send}
        </FeedbackButton>
      </div>
    </Scene>
  );
}
