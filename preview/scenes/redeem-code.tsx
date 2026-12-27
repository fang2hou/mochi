import { RedeemCode } from "../../registry/ui/redeem-code";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./redeem-code.css";

export const texts = defineTexts({
  ja: { gain: "¥500引き" },
  zh: { gain: "立减 ¥15" },
  en: { gain: "$8 off" },
});

const nothing = () => undefined;

export default function RedeemCodeScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 1300);
  return (
    <Scene name="redeem-code" beat={beat} ground="desk">
      <RedeemCode
        value="MHCK-7K2P"
        state={beat === 0 ? "idle" : beat === 1 ? "checking" : "done"}
        gain={t.gain}
        onValueChange={nothing}
        onRedeem={nothing}
        onRemove={nothing}
      />
    </Scene>
  );
}
