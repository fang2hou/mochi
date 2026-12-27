import { defineTexts, useTexts } from "../src/language";
import { PhrasedText } from "../src/phrased-text";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/preview-card.css";
import "../../registry/ui/citation.css";
import "./citation.css";

export const texts = defineTexts({
  ja: {
    said: "忘年会は12月18日",
    title: "忘年会の案内",
    place: "社内掲示板",
    quote: "「18日（金）19時、駅前にて」",
  },
  zh: {
    said: "年会定在 1 月 16 日",
    title: "年会通知",
    place: "公司公告栏",
    quote: "“周六下午两点，三楼礼堂。”",
  },
  en: {
    said: "Party on June 18",
    title: "Summer party",
    place: "Office memo",
    quote: "“Friday the 18th, 7 PM, on the roof.”",
  },
});

export default function CitationScene() {
  const t = useTexts(texts);
  const beat = useBeats(520, 700);
  return (
    <Scene name="citation" beat={beat}>
      <p className="pv-stated">
        <PhrasedText text={t.said} />
        <span
          className="ui-inline-citation ui-tabular"
          data-popup-open={beat === 1 ? undefined : ""}
        >
          1
        </span>
      </p>
      <div className="ui-preview-card pv-origin">
        <div>
          <strong className="ui-preview-card__title">{t.title}</strong>
          <span className="ui-preview-card__detail">{t.place}</span>
        </div>
        <span className="ui-preview-card__text">
          <PhrasedText text={t.quote} />
        </span>
      </div>
    </Scene>
  );
}
