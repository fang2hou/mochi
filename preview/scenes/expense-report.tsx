import { Badge } from "../../registry/ui/badge";
import { formatMoney } from "../../registry/ui/money-format";
import { useUiLocale } from "../../registry/ui/ui-text";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./expense-report.css";

export const texts = defineTexts({
  ja: {
    dinner: "会食費",
    missing: "未添付",
    attached: "添付済み",
    currency: "JPY",
    rate: 100,
  },
  zh: {
    dinner: "客户晚餐",
    missing: "缺票据",
    attached: "已附票据",
    currency: "CNY",
    rate: 5,
  },
  en: {
    dinner: "Client dinner",
    missing: "No receipt",
    attached: "Receipt added",
    currency: "USD",
    rate: 1,
  },
});

export default function ExpenseReportScene() {
  const t = useTexts(texts);
  const locale = useUiLocale();
  const beat = useBeats(1600);
  const isThere = beat === 1;
  return (
    <Scene name="expense-report" beat={beat} ground="sunken">
      <div className="pv-voucher">
        <span className="pv-voucher__place">
          <svg viewBox="0 0 64 84" aria-hidden>
            <path
              className="pv-voucher__paper"
              d="M4 4h56v74l-7-5-7 5-7-5-7 5-7-5-7 5-7-5-7 5Z"
            />
            <path
              className="pv-voucher__print"
              d="M22 16h20M14 30h20M14 40h24M14 50h16M46 30h4M46 40h4M46 50h4"
            />
            <path className="pv-voucher__sum" d="M34 62h16" />
          </svg>
        </span>
        <div className="pv-voucher__words">
          <span>{t.dinner}</span>
          <strong>
            {formatMoney(64 * t.rate, {
              currency: t.currency,
              locale,
              short: true,
            })}
          </strong>
          <span className="pv-voucher__state">
            <Badge tone="warning" data-shown={!isThere}>
              {t.missing}
            </Badge>
            <Badge tone="success" data-shown={isThere}>
              {t.attached}
            </Badge>
          </span>
        </div>
      </div>
    </Scene>
  );
}
