import {
  Message,
  MessageActions,
  MessageContent,
  MessageCopyButton,
} from "../../registry/ui/message";
import { ReadAloud } from "../../registry/ui/read-aloud";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./read-aloud.css";

export const texts = defineTexts({
  ja: { answer: "会議室は金曜日に空いています。" },
  zh: { answer: "会议室周五下午空着。" },
  en: { answer: "The room is free on Friday." },
});

export default function ReadAloudScene() {
  const t = useTexts(texts);
  const beat = useBeats(900, 700);
  return (
    <Scene name="read-aloud" beat={beat}>
      <Message from="agent" className="pv-read">
        <MessageContent>{t.answer}</MessageContent>
        <MessageActions>
          <MessageCopyButton />
          <ReadAloud
            state={beat === 1 ? "paused" : "playing"}
            onStateChange={() => undefined}
          />
        </MessageActions>
      </Message>
    </Scene>
  );
}
