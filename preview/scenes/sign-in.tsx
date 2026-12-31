import { Fingerprint } from "lucide-react";
import { Avatar } from "../../registry/ui/avatar";
import { FeedbackButton } from "../../registry/ui/feedback";
import { Icon } from "../../registry/ui/icon";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./sign-in.css";

export const texts = defineTexts({
  ja: {
    name: "森本 結衣",
    welcome: "おかえりなさい、森本さん",
    signIn: "ログイン",
  },
  zh: {
    name: "林知夏",
    welcome: "欢迎回来，知夏",
    signIn: "登录",
  },
  en: {
    name: "Maya Reed",
    welcome: "Welcome back, Maya",
    signIn: "Sign in",
  },
});

export default function SignInScene() {
  const t = useTexts(texts);
  const beat = useBeats(900, 1200);
  return (
    <Scene name="sign-in" beat={beat} ground="desk">
      <div className="pv-welcome">
        <Avatar size="large" name={t.name} face="strawberry" />
        <strong className="pv-welcome__words">{t.welcome}</strong>
        <FeedbackButton
          tone="primary"
          leading={<Icon icon={Fingerprint} />}
          feedback={beat === 1 ? "working" : beat === 2 ? "done" : "idle"}
        >
          {t.signIn}
        </FeedbackButton>
      </div>
    </Scene>
  );
}
