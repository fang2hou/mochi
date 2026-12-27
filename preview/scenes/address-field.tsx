import type { CSSProperties } from "react";
import { FieldBox } from "../../registry/ui/field-box";
import { Icon } from "../../registry/ui/icon";
import { PostalIcon } from "../../registry/ui/postal-icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./address-field.css";

export const texts = defineTexts({
  ja: { path: ["東京都", "渋谷区", "神宮前"] },
  zh: { path: ["东京都", "涩谷区", "神宫前"] },
  en: { path: ["Tokyo", "Shibuya", "Jingumae"] },
});

export default function AddressFieldScene() {
  const t = useTexts(texts);
  const beat = useBeats(260, 1100);
  return (
    <Scene name="address-field" beat={beat} ground="gold">
      <div className="pv-destination">
        <FieldBox
          size="large"
          className="pv-destination__code"
          leading={<Icon icon={PostalIcon} size={16} />}
        >
          <span>150-0001</span>
        </FieldBox>
        <FieldBox size="large" data-popup-open>
          <span className="pv-destination__line">
            {[...t.path, "1-2-3"].map((part, index) => (
              <span key={part} style={{ "--turn": index } as CSSProperties}>
                {part}
              </span>
            ))}
          </span>
        </FieldBox>
      </div>
    </Scene>
  );
}
