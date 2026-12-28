import { Approval } from "../../registry/ui/approval";
import { CalendarDays } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./connections-in-chat.css";

export const texts = defineTexts({
  ja: {
    request: "予定を見てもいいですか？",
    connect: "接続",
    notNow: "今はしない",
    connected: "接続済み",
  },
  zh: {
    request: "可以查看你的日历吗？",
    connect: "连接",
    notNow: "暂不连接",
    connected: "已连接",
  },
  en: {
    request: "May I see your calendar?",
    connect: "Connect",
    notNow: "Not now",
    connected: "Connected",
  },
});

export default function ConnectionsInChatScene() {
  const t = useTexts(texts);
  const beat = useBeats(200, 1500);
  return (
    <Scene name="connections-in-chat" beat={beat}>
      <div className="pv-calendar-request">
        <Icon icon={CalendarDays} size={24} />
        <Approval
          hideReply
          request={t.request}
          allowLabel={t.connect}
          refuseLabel={t.notNow}
          allowedText={t.connected}
          decision={beat === 2 ? "allowed" : undefined}
        />
      </div>
    </Scene>
  );
}
