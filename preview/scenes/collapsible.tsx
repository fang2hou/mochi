import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "../../registry/ui/collapsible";
import { defineTexts, useTexts } from "../src/language";
import { PhrasedText } from "../src/phrased-text";
import { Scene, useBeats } from "../src/scene";
import "./collapsible.css";

export const texts = defineTexts({
  ja: {
    first: "先日はありがとう\nございました。",
    more: "続きを読む",
    rest: "お菓子はその日に\nなくなりました。",
    last: "またお会いできる日を楽しみに。",
  },
  zh: {
    first: "谢谢您上次\n远道而来。",
    more: "展开全文",
    rest: "点心当天下午\n就被抢光了。",
    last: "盼着下次再见。",
  },
  en: {
    first: "Thank you for\ncoming by.",
    more: "Read on",
    rest: "The cookies\nare all gone.",
    last: "We hope to see you soon.",
  },
});

export default function CollapsibleScene() {
  const t = useTexts(texts);
  const beat = useBeats(1500);
  return (
    <Scene name="collapsible" beat={beat} ground="desk">
      <div className="pv-thanks">
        <p>
          <PhrasedText text={t.first} />
        </p>
        <Collapsible open={beat === 1}>
          <CollapsibleTrigger>{t.more}</CollapsibleTrigger>
          <CollapsiblePanel>
            <p>
              <PhrasedText text={t.rest} />
            </p>
          </CollapsiblePanel>
        </Collapsible>
        <p>
          <PhrasedText text={t.last} />
        </p>
      </div>
    </Scene>
  );
}
