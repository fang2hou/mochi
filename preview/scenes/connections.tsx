import { Calendar, FolderOpen, Mail } from "lucide-react";
import { Badge } from "../../registry/ui/badge";
import { Icon } from "../../registry/ui/icon";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./connections.css";

export const texts = defineTexts({
  ja: {
    calendar: "カレンダー",
    mail: "メール",
    drive: "クラウドドライブ",
    signIn: "再ログイン",
    connected: "接続済み",
  },
  zh: {
    calendar: "日历",
    mail: "邮件",
    drive: "云盘",
    signIn: "重新登录",
    connected: "已连接",
  },
  en: {
    calendar: "Calendar",
    mail: "Mail",
    drive: "Cloud drive",
    signIn: "Sign in again",
    connected: "Connected",
  },
});

export default function ConnectionsScene() {
  const t = useTexts(texts);
  const beat = useBeats(220, 1500);
  const isBack = beat === 2;
  return (
    <Scene name="connections" beat={beat} ground="sunken">
      <List className="pv-services">
        <ListItem>
          <ListRow className="pv-services__row">
            <Icon icon={Calendar} sign />
            <ListText title={t.calendar} />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow className="pv-services__row">
            <Icon icon={Mail} sign />
            <ListText
              title={t.mail}
              status={
                <span className="pv-services__state">
                  <Badge tone="warning" data-shown={!isBack}>
                    {t.signIn}
                  </Badge>
                  <Badge tone="success" data-shown={isBack}>
                    {t.connected}
                  </Badge>
                </span>
              }
            />
          </ListRow>
        </ListItem>
        <ListItem className="pv-services__spare">
          <ListRow className="pv-services__row">
            <Icon icon={FolderOpen} sign />
            <ListText title={t.drive} />
          </ListRow>
        </ListItem>
      </List>
    </Scene>
  );
}
