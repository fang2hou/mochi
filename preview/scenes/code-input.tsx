import { CodeInput } from "../../registry/ui/code-input";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./code-input.css";

export const texts = defineTexts({
  ja: { label: "認証コード", done: "確認済み" },
  zh: { label: "验证码", done: "已验证" },
  en: { label: "Verification code", done: "Confirmed" },
});

const codes = ["482913", "", "482", "482913", "482913"] as const;

// The code comes out of a message, the rest of it at once, and is right.
export default function CodeInputScene() {
  const t = useTexts(texts);
  const beat = useBeats(560, 420, 640, 1100);
  return (
    <Scene name="code-input" beat={beat} ground="desk">
      <CodeInput
        value={codes[beat]}
        feedback={
          beat === 0 || beat === 4 ? "done" : beat === 3 ? "working" : "idle"
        }
        label={t.label}
        doneLabel={t.done}
      />
    </Scene>
  );
}
