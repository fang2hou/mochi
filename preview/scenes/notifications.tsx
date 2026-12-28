import { Bell, CakeSlice } from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./notifications.css";

export const texts = defineTexts({
  ja: {
    who: "藤原 葵",
    what: "給湯室にケーキがあります",
  },
  zh: {
    who: "周予安",
    what: "茶水间有蛋糕吃",
  },
  en: {
    who: "Maya Reed",
    what: "Cake in the kitchen",
  },
});

export default function NotificationsScene() {
  const t = useTexts(texts);
  const beat = useBeats(300, 800, 700);
  return (
    <Scene name="notifications" beat={beat}>
      <div className="pv-ringing">
        <IconButton
          label={t.what}
          tone="secondary"
          count={beat === 1 ? 2 : 3}
          tooltip={false}
        >
          <Icon icon={Bell} size={20} className="pv-ringing__bell" />
        </IconButton>
        <List className="pv-ringing__news">
          <ListItem>
            <ListRow unread>
              <Icon icon={CakeSlice} sign />
              <ListText title={t.who} description={t.what} />
            </ListRow>
          </ListItem>
        </List>
      </div>
    </Scene>
  );
}
