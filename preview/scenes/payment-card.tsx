import { PaymentCard } from "../../registry/ui/payment-card";
import { networkMarks } from "../../registry/ui/payment-marks";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./payment-card.css";

export const texts = defineTexts({
  ja: { holder: "YUI SATO" },
  zh: { holder: "ZHOU LIN" },
  en: { holder: "Emma Clark" },
});

// It turns over for the code and shows its face again.
export default function PaymentCardScene() {
  const t = useTexts(texts);
  const beat = useBeats(900, 160, 160, 700);
  return (
    <Scene name="payment-card" beat={beat} ground="desk">
      <PaymentCard
        number="4242424242424242"
        name={t.holder}
        expiry="0829"
        code={"123".slice(0, Math.max(0, beat - 1))}
        marks={networkMarks}
        tilt={false}
        {...(beat > 0 && { focus: "code" })}
      />
    </Scene>
  );
}
