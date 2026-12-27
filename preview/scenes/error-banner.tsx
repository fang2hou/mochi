import { Button } from "../../registry/ui/button";
import { ErrorBanner } from "../../registry/ui/error-banner";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./error-banner.css";

export const texts = defineTexts({
  ja: {
    failed: "未送信",
    again: "再送",
    lines: ["田中さま", "見積書です。", "ご確認ください。"],
  },
  zh: {
    failed: "没发出去",
    again: "重试",
    lines: ["王经理，您好：", "报价单已附上，", "方便时请您看一下。"],
  },
  en: {
    failed: "Not sent",
    again: "Retry",
    lines: ["Dear Ms. Reed,", "Here is our quote.", "Let me know!"],
  },
});

export default function ErrorBannerScene() {
  const t = useTexts(texts);
  const beat = useBeats(200, 1100);
  return (
    <Scene name="error-banner" beat={beat}>
      <div className="pv-mail">
        <ErrorBanner
          role={undefined}
          action={
            <Button
              tone="ghost"
              size="compact"
              data-held={beat === 1 ? "" : undefined}
            >
              {t.again}
            </Button>
          }
        >
          {t.failed}
        </ErrorBanner>
        {t.lines.map((line) => (
          <p key={line}>{line}</p>
        ))}
      </div>
    </Scene>
  );
}
