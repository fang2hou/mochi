import type { CSSProperties } from "react";
import { UiTextProvider, useUiText } from "../../registry/ui/ui-text";
import { useLanguage } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./ui-text.css";

const greetings = {
  ja: { hello: "こんにちは" },
  zh: { hello: "你好" },
  ko: { hello: "안녕하세요" },
  fr: { hello: "Bonjour" },
  en: { hello: "Hello" },
};

const around = ["en", "ja", "zh", "ko", "fr"] as const;

const Greeting = () => useUiText(greetings).hello;

export default function UiTextScene() {
  const shown = useLanguage();
  const own = around.findIndex((language) => language === shown);
  const beat = useBeats(700, 700, 900);
  return (
    <Scene name="ui-text" beat={beat} ground="desk">
      <div className="pv-hello" style={{ "--at": beat } as CSSProperties}>
        {[-1, 0, 1, 2, 3, 4].map((place) => {
          const language = around[(own + place + 5) % 5] ?? "en";
          return (
            <span
              key={place}
              lang={language}
              data-here={place === beat ? "" : undefined}
            >
              <UiTextProvider language={language}>
                <Greeting />
              </UiTextProvider>
            </span>
          );
        })}
      </div>
    </Scene>
  );
}
