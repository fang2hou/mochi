import { Search } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./help-center.css";

export const texts = defineTexts({
  ja: {
    word: "スマホ紛失",
    answer: "リカバリーコードの利用",
    other: "新しいスマホの登録",
  },
  zh: {
    word: "手机丢失",
    answer: "使用恢复码登录",
    other: "绑定新手机",
  },
  en: {
    word: "lost phone",
    answer: "Use a recovery code",
    other: "Add a new phone",
  },
});

export default function HelpCenterScene() {
  const t = useTexts(texts);
  const beat = useBeats(260, 260, 900);
  return (
    <Scene name="help-center" beat={beat} ground="sunken">
      <div className="pv-asking">
        <span className="pv-asking__field">
          <Icon icon={Search} size={20} />
          {t.word}
        </span>
        <List className="pv-asking__answers" arrow>
          <ListItem className="pv-asking__answer">
            <ListRow className="pv-asking__row">
              <ListText title={t.answer} />
            </ListRow>
          </ListItem>
          <ListItem className="pv-asking__answer">
            <ListRow className="pv-asking__row">
              <ListText title={t.other} />
            </ListRow>
          </ListItem>
        </List>
      </div>
    </Scene>
  );
}
