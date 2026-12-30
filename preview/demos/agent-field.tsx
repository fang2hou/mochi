import { useState } from "react";
import { AgentField } from "../../registry/ui/agent-field";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "AI抽出フィールド",
    zh: "AI 提取字段",
    en: "AI-extracted field",
  },
  group: "evidence",
};

export const texts = defineTexts({
  ja: {
    readings: "読み取り候補の選択",
    readingsNote:
      "判断がつかない項目には readings で候補を渡します。クリックひとつで値が確定し、編集が閉じます。",
    long: "長い番号の比較",
    longNote: "長い番号は数桁ずつ区切り、候補間で異なる数字を強調します。",
    tax: "登録番号",
    taxValue: "T8180001062418",
    taxOther: "T3180001062418",
    taxAsks:
      "この番号での登録が見当たりません。証明書のフッターには別の数字が印字されています。",
    found: "登録あり",
    notFound: "登録なし",
    footer: "証明書のフッター",
    table: "証明書の表",
    changed: "登録情報の更新",
    changedNote:
      "before と source を渡すと、以前の登録値と新しい値の抽出元を並べて表示します。",
    certain: "確度の高い値",
    certainNote:
      "asks を渡さない項目は控えめに表示されます。クリックすれば手動で修正できます。",
    empty: "該当なし",
    choice: "選択肢のみに限定",
    choiceNote: "onlyReadings を指定すると自由入力欄を非表示にします。",
    checked: "確認済みと修正済み",
    readOnly: "読み取り専用",
    amount: "金額",
    amountValue: "¥3,880",
    amountOther: "¥3,380",
    amountAsks:
      "レシートの合計欄とカード支払額が一致しません。明細の合計はカード支払額と同じ3,880円です。",
    amountNote: "明細の合計と一致",
    street: "番地・建物名",
    streetValue: "錦2-14-8 錦ビル5F",
    streetBefore: "栄3-8-12 栄南ビル3F",
    streetAsks: "6月に移転しています。マスタは旧住所のままです。",
    streetSource: "履歴事項全部証明書",
    changedFlag: "変更あり",
    city: "市区町村",
    cityValue: "名古屋市中区",
    phone: "電話番号",
    phoneAsks: "提出書類から電話番号が見つかりませんでした。",
    missingFlag: "未記載",
    category: "経費科目",
    client: "接待交際費",
    travel: "会議費",
    categoryAsks: "2名分の昼食です。直前に取引先との打ち合わせが入っています。",
    contact: "担当者",
    contactValue: "高橋 健一",
    contactCorrection: "佐々木 美咲",
  },
  zh: {
    readings: "从候选值中选择",
    readingsNote:
      "无法确定字段值时，将候选值传给 readings。选中一项后，字段采用该值并收起。",
    long: "分组比对长编号",
    longNote: "长编号会分段显示，并标出存在差异的数字。",
    tax: "纳税人识别号",
    taxValue: "913304026971418275",
    taxOther: "913304026971413275",
    taxAsks: "未查到该编号对应的企业，营业执照页脚印的是另一个数字。",
    found: "已查到登记",
    notFound: "未查到登记",
    footer: "营业执照页脚",
    table: "营业执照表格",
    changed: "对比变更内容",
    changedNote: "用 before 显示修改前的内容，用 source 标注新内容的来源。",
    certain: "已确定的值",
    certainNote:
      "未传入 asks 时，不显示待核对提示。提供 onCheck 后，可展开字段并手动修改。",
    empty: "未提取到内容",
    choice: "固定候选项",
    choiceNote: "开启 onlyReadings 后不显示自由输入框。",
    checked: "已核对与已修改",
    readOnly: "只读状态",
    amount: "金额",
    amountValue: "¥128.00",
    amountOther: "¥123.00",
    amountAsks:
      "小票合计行与刷卡金额不一致。明细相加为 128 元，与刷卡金额一致。",
    amountNote: "与明细一致",
    street: "详细地址",
    streetValue: "南湖区凌公塘路 215 号",
    streetBefore: "秀洲区洪兴路 88 号",
    streetAsks: "对方今年 6 月搬迁了，系统里还是旧地址。",
    streetSource: "营业执照",
    changedFlag: "已变更",
    city: "城市",
    cityValue: "嘉兴市",
    phone: "电话",
    phoneAsks: "材料中未找到电话号码。",
    missingFlag: "缺失",
    category: "费用类别",
    client: "业务招待",
    travel: "差旅餐费",
    categoryAsks: "双人午餐，餐前刚结束一场客户会议。",
    contact: "联系人",
    contactValue: "周明远",
    contactCorrection: "林舒雅",
  },
  en: {
    readings: "Pick from likely readings",
    readingsNote:
      "Pass readings when the agent isn't sure. Clicking one accepts it and closes the field.",
    long: "Compare long numbers",
    longNote:
      "Long numbers are shown in groups, with the differing digit highlighted.",
    tax: "EIN",
    taxValue: "93-0418276",
    taxOther: "93-0413276",
    taxAsks:
      "No company is registered under this number. The certificate footer shows a different digit.",
    found: "Found in registry",
    notFound: "Not in registry",
    footer: "Certificate footer",
    table: "Certificate table",
    changed: "Flag a changed value",
    changedNote:
      "Pass before and source to show the previous value and where the new one came from.",
    certain: "Confident value",
    certainNote:
      "Without asks, the field stays quiet until opened to edit by hand.",
    empty: "Missing value",
    choice: "Fixed choices",
    choiceNote: "Set onlyReadings to hide the custom text input.",
    checked: "Checked and corrected",
    readOnly: "Read-only",
    amount: "Amount",
    amountValue: "$42.80",
    amountOther: "$42.30",
    amountAsks:
      "The total line and the card payment on the receipt don't match. The line items add up to $42.80, matching the card payment.",
    amountNote: "Matches line items",
    street: "Street",
    streetValue: "2150 Mill Street",
    streetBefore: "88 Harbor Road",
    streetAsks:
      "They moved in June, and our record still shows the old address.",
    streetSource: "Articles of incorporation",
    changedFlag: "Changed",
    city: "City",
    cityValue: "Salem",
    phone: "Phone",
    phoneAsks: "No phone number appeared in the uploaded documents.",
    missingFlag: "Missing",
    category: "Category",
    client: "Client meal",
    travel: "Travel meal",
    categoryAsks:
      "Lunch for two right after a client meeting on your calendar.",
    contact: "Contact",
    contactValue: "Mark Dunn",
    contactCorrection: "Rachel Ortiz",
  },
});

function Readings() {
  const t = useTexts(texts);
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label={t.amount}
      value={t.amountValue}
      correction={correction}
      asks={t.amountAsks}
      readings={[
        { value: t.amountValue, note: t.amountNote, fits: true },
        { value: t.amountOther },
      ]}
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}

function LongNumber() {
  const t = useTexts(texts);
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label={t.tax}
      value={t.taxValue}
      correction={correction}
      asks={t.taxAsks}
      readings={[
        { value: t.taxOther, note: t.found, source: t.footer, fits: true },
        { value: t.taxValue, note: t.notFound, source: t.table, fits: false },
      ]}
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}

function ChangedValue() {
  const t = useTexts(texts);
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label={t.street}
      value={t.streetValue}
      correction={correction}
      before={t.streetBefore}
      source={t.streetSource}
      asks={t.streetAsks}
      flag={t.changedFlag}
      checked={checked}
      defaultOpen
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}

function Certain() {
  const t = useTexts(texts);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label={t.city}
      value={t.cityValue}
      correction={correction}
      source={t.streetSource}
      onCheck={setCorrection}
      style={{ width: 420 }}
    />
  );
}

function Empty() {
  const t = useTexts(texts);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label={t.phone}
      value=""
      correction={correction}
      asks={t.phoneAsks}
      flag={t.missingFlag}
      checked={correction !== undefined}
      onCheck={setCorrection}
      onReopen={() => setCorrection(undefined)}
      style={{ width: 420 }}
    />
  );
}

function FixedChoices() {
  const t = useTexts(texts);
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label={t.category}
      value={t.client}
      correction={correction}
      asks={t.categoryAsks}
      readings={[{ value: t.client }, { value: t.travel }]}
      onlyReadings
      checked={checked}
      onCheck={(next) => {
        setCorrection(next);
        setChecked(true);
      }}
      onReopen={() => {
        setCorrection(undefined);
        setChecked(false);
      }}
      style={{ width: 420 }}
    />
  );
}

function Checked() {
  const t = useTexts(texts);
  const [correction, setCorrection] = useState<string | undefined>(
    t.contactCorrection,
  );
  return (
    <AgentField
      label={t.contact}
      value={t.contactValue}
      correction={correction}
      checked
      onCheck={setCorrection}
      style={{ width: 420 }}
    />
  );
}

function ReadOnly() {
  const t = useTexts(texts);
  return (
    <AgentField
      label={t.street}
      value={t.streetValue}
      checked
      style={{ width: 420 }}
    />
  );
}

export default function AgentFieldDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.readings} note={t.readingsNote} of={Readings} />
      <Example title={t.long} note={t.longNote} of={LongNumber} />
      <Example title={t.changed} note={t.changedNote} of={ChangedValue} />
      <Example title={t.certain} note={t.certainNote} of={Certain} />
      <Example title={t.empty} of={Empty} />
      <Example title={t.choice} note={t.choiceNote} of={FixedChoices} />
      <Example title={t.checked} of={Checked} />
      <Example title={t.readOnly} of={ReadOnly} />
    </Examples>
  );
}
