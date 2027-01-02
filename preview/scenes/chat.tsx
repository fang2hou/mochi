import { AgentIcon } from "../../registry/ui/agent-icons";
import { Composer } from "../../registry/ui/composer";
import { Icon } from "../../registry/ui/icon";
import { Message, MessageContent } from "../../registry/ui/message";
import { TextMorph } from "../../registry/ui/text-morph";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./chat.css";

export const texts = defineTexts({
  ja: {
    asked: "出張の経費を精算して",
    reading: "領収書を読んでいます",
    done: "7枚を申請しました",
    placeholder: "メッセージを入力",
  },
  zh: {
    asked: "帮我报销出差费用",
    reading: "正在读取票据",
    done: "7 张票据已提交",
    placeholder: "输入消息",
  },
  en: {
    asked: "File my travel expenses",
    reading: "Reading your receipts",
    done: "7 receipts filed",
    placeholder: "Message",
  },
});

const stay = () => undefined;

export default function ChatScene() {
  const t = useTexts(texts);
  const beat = useBeats(1600);
  return (
    <Scene name="chat" beat={beat} ground="desk">
      <div className="pv-errand">
        <Message from="user">
          <MessageContent>{t.asked}</MessageContent>
        </Message>
        <p className="pv-errand__answer">
          <Icon icon={AgentIcon} size={20} />
          <TextMorph
            text={beat === 1 ? t.done : t.reading}
            variants={[t.done, t.reading]}
          />
        </p>
        <Composer
          value=""
          placeholder={t.placeholder}
          onSend={stay}
          onValueChange={stay}
        />
      </div>
    </Scene>
  );
}
