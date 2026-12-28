import { FileChartColumn, Luggage, ReceiptText } from "lucide-react";
import { Icon } from "../../registry/ui/icon";
import {
  List,
  ListItem,
  ListRow,
  ListRowActions,
  ListText,
} from "../../registry/ui/list";
import { Switch } from "../../registry/ui/switch";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./skills.css";

export const texts = defineTexts({
  ja: {
    report: "週次レポート",
    invoices: "請求書チェック",
    travel: "出張申請",
  },
  zh: { report: "周报", invoices: "发票核对", travel: "差旅申请" },
  en: {
    report: "Weekly report",
    invoices: "Invoice check",
    travel: "Travel request",
  },
});

export default function SkillsScene() {
  const t = useTexts(texts);
  const beat = useBeats(160, 1400);
  return (
    <Scene name="skills" beat={beat} ground="desk">
      <List className="pv-abilities" divided actions={2}>
        <ListItem>
          <ListRow className="pv-abilities__row" render={<div />}>
            <Icon icon={FileChartColumn} sign />
            <ListText title={t.report} />
          </ListRow>
          <ListRowActions always className="pv-abilities__switch">
            <Switch label={t.report} checked />
          </ListRowActions>
        </ListItem>
        <ListItem>
          <ListRow className="pv-abilities__row" render={<div />}>
            <Icon icon={ReceiptText} sign />
            <ListText title={t.invoices} />
          </ListRow>
          <ListRowActions always className="pv-abilities__switch">
            <Switch
              label={t.invoices}
              checked={beat === 2}
              data-held={beat === 1 ? "" : undefined}
            />
          </ListRowActions>
        </ListItem>
        <ListItem>
          <ListRow className="pv-abilities__row" render={<div />}>
            <Icon icon={Luggage} sign />
            <ListText title={t.travel} />
          </ListRow>
          <ListRowActions always className="pv-abilities__switch">
            <Switch label={t.travel} checked />
          </ListRowActions>
        </ListItem>
      </List>
    </Scene>
  );
}
