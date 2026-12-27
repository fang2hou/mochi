import { StateSign, type StateTone } from "../../registry/ui/state-sign";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "../../registry/ui/notice.css";
import "../../registry/ui/toast.css";
import "./toast.css";

export const texts = defineTexts({
  ja: { copied: "コピーしました", saved: "保存しました" },
  zh: { copied: "已复制链接", saved: "纪要已保存" },
  en: { copied: "Link copied", saved: "Notes saved" },
});

interface ToastProps {
  readonly className: string;
  readonly tone: StateTone;
  readonly title: string;
}

const Toast = ({ className, tone, title }: ToastProps) => (
  <div className={`ui-toast ${className}`}>
    <div
      className="ui-notice ui-lined ui-toast__content"
      data-tone={tone}
      data-emphasis="quiet"
    >
      <div className="ui-notice__head">
        <strong className="ui-notice__text ui-notice__title">
          <span className="ui-notice__sign ui-toast__sign">
            <StateSign tone={tone} />
          </span>
          {title}
        </strong>
      </div>
    </div>
  </div>
);

export default function ToastScene() {
  const t = useTexts(texts);
  const beat = useBeats(420, 1000);
  return (
    <Scene name="toast" beat={beat} ground="desk">
      <Toast className="pv-toast-older" tone="neutral" title={t.copied} />
      <Toast className="pv-toast" tone="success" title={t.saved} />
    </Scene>
  );
}
