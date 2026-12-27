import { TextMorph } from "../../registry/ui/text-morph";
import { DescriptionList } from "../../registry/ui/metadata";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./metadata.css";

export const texts = defineTexts({
  ja: {
    when: ["日時", "金曜 18:00", "金曜 19:00"],
    where: ["場所", "駅前の居酒屋"],
    who: ["人数", "12名"],
  },
  zh: {
    when: ["时间", "周五 18:00", "周五 19:00"],
    where: ["地点", "楼下火锅店"],
    who: ["人数", "12 人"],
  },
  en: {
    when: ["When", "Friday 6 PM", "Friday 7 PM"],
    where: ["Where", "Pizza place"],
    who: ["Who", "12 of us"],
  },
});

export default function MetadataScene() {
  const t = useTexts(texts);
  const beat = useBeats(1600);
  return (
    <Scene name="metadata" beat={beat} ground="desk">
      <DescriptionList
        items={[
          [
            t.when[0] ?? "",
            <TextMorph key="when" text={t.when[beat + 1] ?? ""} />,
          ],
          [t.where[0] ?? "", t.where[1]],
          [t.who[0] ?? "", t.who[1]],
        ]}
      />
    </Scene>
  );
}
