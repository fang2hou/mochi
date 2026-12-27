import { DataTable } from "../../registry/ui/data-table";
import { defineTexts, useTexts } from "../src/language";
import { Scene, useBeats } from "../src/scene";
import "./data-table.css";

export const texts = defineTexts({
  ja: {
    customer: "取引先",
    amount: "金額",
    rows: [
      ["欅書店", "¥216,000"],
      ["楓クリニック", "¥482,000"],
      ["湊印刷", "¥98,000"],
      ["湖畔ホテル", "¥145,000"],
    ],
  },
  zh: {
    customer: "客户",
    amount: "金额",
    rows: [
      ["橡岭书店", "¥9,500"],
      ["枫林门诊", "¥23,800"],
      ["海港印务", "¥4,600"],
      ["湖畔酒店", "¥6,800"],
    ],
  },
  en: {
    customer: "Customer",
    amount: "Amount",
    rows: [
      ["Oakridge Books", "$1,265"],
      ["Maple Clinic", "$2,975"],
      ["Harbor Print", "$620"],
      ["Lakeside Hotel", "$890"],
    ],
  },
});

const worths = [3, 4, 1, 2] as const;

// The rows change places when the amounts are sorted.
export default function DataTableScene() {
  const t = useTexts(texts);
  const beat = useBeats(700, 700, 500);
  const sort = [
    { id: "amount", desc: true },
    { id: "amount", desc: false },
    { id: "customer", desc: false },
    { id: "amount", desc: true },
  ][beat];
  return (
    <Scene name="data-table" beat={beat} ground="desk">
      <div className="pv-ledger">
        <DataTable
          columns={[
            { id: "customer", header: t.customer, primary: true, size: 152 },
            {
              id: "amount",
              header: t.amount,
              numeric: true,
              size: 116,
              cell: ({ text }) => text,
            },
          ]}
          data={t.rows.map(([customer = "", text = ""], index) => ({
            id: customer,
            customer,
            text,
            amount: worths[index] ?? 0,
          }))}
          sort={sort}
          cardsBelow={0}
        />
      </div>
    </Scene>
  );
}
