import { Avatar, AvatarGroup } from "../../registry/ui/avatar";
import { TextMorph } from "../../registry/ui/text-morph";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./team.css";

export const texts = defineTexts({
  ja: {
    a: "森本 結衣",
    b: "佐野 葵",
    c: "藤田 陸",
    d: "高橋 健太",
    three: "3人",
    four: "4人",
  },
  zh: {
    a: "林知夏",
    b: "陈语桐",
    c: "陆泽宇",
    d: "周明远",
    three: "3 人",
    four: "4 人",
  },
  en: {
    a: "Maya Reed",
    b: "Ines Duarte",
    c: "Theo Lang",
    d: "Owen Clarke",
    three: "3 people",
    four: "4 people",
  },
});

export default function TeamScene() {
  const t = useTexts(texts);
  const beat = useBeats(1700);
  return (
    <Scene name="team" beat={beat}>
      <div className="pv-joined">
        <AvatarGroup>
          <Avatar size="large" name={t.a} face="strawberry" />
          <Avatar size="large" name={t.b} face="matcha" />
          <Avatar size="large" name={t.c} face="yuzu" />
          <Avatar
            size="large"
            name={t.d}
            face="sesame"
            className="pv-joined__new"
          />
        </AvatarGroup>
        <TextMorph
          className="pv-joined__count"
          text={beat === 1 ? t.four : t.three}
        />
      </div>
    </Scene>
  );
}
