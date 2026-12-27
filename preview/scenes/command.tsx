import { Search } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { Kbd } from "../../registry/ui/kbd";
import { optionClass } from "../../registry/ui/option-list";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import { TypedText } from "../src/typed-text";
import "../../registry/ui/command.css";
import "./command.css";

export const texts = defineTexts({
  ja: {
    query: "会議",
    items: ["会議メモ", "会議室を予約", "新規会議を作成"],
    group: "検索結果",
    shortcutKeys: ["M", "G", "T"],
  },
  zh: {
    query: "会议",
    items: ["会议纪要", "会议室预订", "新建会议"],
    group: "搜索结果",
    shortcutKeys: ["M", "G", "T"],
  },
  en: {
    query: "me",
    items: ["Meeting notes", "Members", "Message the team"],
    group: "Results",
    shortcutKeys: ["M", "G", "T"],
  },
});

export default function CommandScene() {
  const t = useTexts(texts);
  const beat = useBeats(360, 360, 700);
  const at = [0, 0, 1, 2][beat];
  return (
    <Scene name="command" beat={beat} ground="desk">
      <div className="ui-command ui-lined">
        <div className="ui-command__head">
          <span className="ui-command__lead">
            <Icon icon={Search} size={20} />
          </span>
          <TypedText text={t.query} />
        </div>
        <div className="ui-command__list">
          {t.items.map((item, index) => (
            <div
              key={item}
              className={optionClass("ui-command__item")}
              data-highlighted={index === at ? "" : undefined}
            >
              <span className="ui-option__text ui-ink-box">
                <span className="ui-command__name">{item}</span>
              </span>
              <span className="ui-shortcut">
                <Kbd>{t.shortcutKeys[index]}</Kbd>
              </span>
            </div>
          ))}
        </div>
      </div>
    </Scene>
  );
}
