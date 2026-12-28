import { RadioGroup, RadioTile } from "../../registry/ui/radio-group";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./product-page.css";

export const texts = defineTexts({
  ja: {
    color: "カラー",
    sage: "セージ",
    navy: "ネイビー",
    rust: "ブリック",
  },
  zh: {
    color: "颜色",
    sage: "灰绿",
    navy: "藏青",
    rust: "锈红",
  },
  en: {
    color: "Color",
    sage: "Sage",
    navy: "Navy",
    rust: "Rust",
  },
});

const colors = ["#a9b9a0", "#46586b", "#b9694a"] as const;

export default function ProductPageScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 900);
  const color = colors[beat]!;
  return (
    <Scene name="product-page" beat={beat} ground="sunken">
      <div className="pv-fitting">
        <svg className="pv-fitting__shirt" viewBox="28 32 144 140" aria-hidden>
          <path
            fill={color}
            d="M80 40 54 52 34 142l19 6 15-52v68h64V96l15 52 19-6-20-90-26-12c-12 6-28 6-40 0Z"
          />
          <g className="pv-fitting__seams">
            <path
              fill={color}
              d="M80 40l-7 14 15 14 12-6 12 6 15-14-7-14-20 21Z"
            />
            <path
              fill="none"
              d="M100 62v102M106 62v102M68 96l3-22M132 96l-3-22M38 128l19 6M162 128l-19 6M112 84h14v16l-7 4-7-4Z"
            />
          </g>
        </svg>
        <RadioGroup aria-label={t.color} value={color}>
          <RadioTile value={colors[0]} swatch={colors[0]}>
            {t.sage}
          </RadioTile>
          <RadioTile value={colors[1]} swatch={colors[1]}>
            {t.navy}
          </RadioTile>
          <RadioTile value={colors[2]} swatch={colors[2]}>
            {t.rust}
          </RadioTile>
        </RadioGroup>
      </div>
    </Scene>
  );
}
