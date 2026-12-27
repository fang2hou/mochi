import { useState } from "react";
import { SimpleSelect } from "../../registry/ui/simple-select";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "シンプルセレクト", zh: "简易选择器", en: "Simple select" },
  group: "inputs",
  order: 8,
};

export const texts = defineTexts({
  ja: {
    one: "基本",
    disabled: "無効",
    sizes: "サイズ",
    notChosen: "プレースホルダー",
    noOptions: "選択肢なし",
    place: "場所",
    choosePlace: "場所を選択",
    noPlace: "利用できる場所がありません",
    north: "北館 3階 会議室",
    south: "南館 1階 応接室",
    online: "オンライン",
    scene: "プランの比較",
    sceneNote:
      "各選択肢の料金や人数が列で揃って並ぶため、開いたまま数値を比較できます。",
    light: "ライト",
    standard: "スタンダード",
    usual: "デフォルト",
    team: "チーム",
    enterprise: "エンタープライズ",
    p3: "3名",
    p20: "20名",
    p100: "100名",
    unlimited: "無制限",
    perMonth: "1か月あたり",
    price: "料金",
    storage: "容量",
    people: "人数",
    plan: "契約プラン",
    nextBill: "次回の請求",
    prices: {
      light: "¥980",
      standard: "¥2,400",
      team: "¥7,800",
      enterprise: "¥24,000",
    },
  },
  zh: {
    one: "基本用法",
    disabled: "禁用",
    sizes: "尺寸",
    notChosen: "未选择",
    noOptions: "无可用选项",
    place: "地点",
    choosePlace: "选择地点",
    noPlace: "暂无可用地点",
    north: "北区 3 楼会议室",
    south: "南区 1 楼接待室",
    online: "线上",
    scene: "套餐对比",
    sceneNote: "选项内的多列数据会自动对齐，方便对比。",
    light: "轻量版",
    standard: "标准版",
    usual: "默认",
    team: "团队版",
    enterprise: "企业版",
    p3: "3 人",
    p20: "20 人",
    p100: "100 人",
    unlimited: "不限",
    perMonth: "每月",
    price: "价格",
    storage: "容量",
    people: "人数",
    plan: "套餐",
    nextBill: "下次账单",
    prices: {
      light: "¥980",
      standard: "¥2,400",
      team: "¥7,800",
      enterprise: "¥24,000",
    },
  },
  en: {
    one: "Basic",
    disabled: "Disabled",
    sizes: "Sizes",
    notChosen: "Placeholder",
    noOptions: "Empty state",
    place: "Location",
    choosePlace: "Select location",
    noPlace: "No locations available",
    north: "North wing, floor 3",
    south: "South wing, floor 1",
    online: "Online",
    scene: "Plan comparison",
    sceneNote:
      "Pass column values in the options array to line up metrics like seats, storage, and price.",
    light: "Starter",
    standard: "Standard",
    usual: "Default",
    team: "Team",
    enterprise: "Enterprise",
    p3: "3",
    p20: "20",
    p100: "100",
    unlimited: "Unlimited",
    perMonth: "Per month",
    price: "Price",
    storage: "Storage",
    people: "Seats",
    plan: "Plan",
    nextBill: "Next bill",
    prices: {
      light: "¥980",
      standard: "¥2,400",
      team: "¥7,800",
      enterprise: "¥24,000",
    },
  },
});

function Basic() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SimpleSelect
        label={t.place}
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}

function Placeholder() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ];
  const [room, setRoom] = useState<string>();
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SimpleSelect
        label={t.place}
        placeholder={t.choosePlace}
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}

function NoOptions() {
  const t = useTexts(texts);
  return (
    <div style={{ display: "grid", width: 240 }}>
      <SimpleSelect
        label={t.place}
        placeholder={t.noPlace}
        value={undefined}
        options={[]}
        onValueChange={() => undefined}
      />
    </div>
  );
}

function Disabled() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ];
  return (
    <div style={{ display: "grid", width: 220 }}>
      <SimpleSelect
        label={t.place}
        disabled
        value="north"
        onValueChange={() => undefined}
        options={rooms}
      />
    </div>
  );
}

function Sizes() {
  const t = useTexts(texts);
  const rooms = [
    { value: "north", label: t.north },
    { value: "south", label: t.south },
    { value: "online", label: t.online },
  ];
  const [room, setRoom] = useState("north");
  return (
    <Variants by="size" wide>
      <SimpleSelect
        size="large"
        label={t.place}
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SimpleSelect
        size="regular"
        label={t.place}
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SimpleSelect
        size="small"
        label={t.place}
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <SimpleSelect
        size="compact"
        label={t.place}
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
    </Variants>
  );
}

function Plans() {
  const t = useTexts(texts);
  const plans = [
    { value: "light", label: t.light, cells: [t.prices.light, "10 GB", t.p3] },
    {
      value: "standard",
      label: t.standard,
      tag: t.usual,
      cells: [t.prices.standard, "100 GB", t.p20],
    },
    { value: "team", label: t.team, cells: [t.prices.team, "500 GB", t.p100] },
    {
      value: "enterprise",
      label: t.enterprise,
      cells: [t.prices.enterprise, "2 TB", t.unlimited],
    },
  ];
  const [plan, setPlan] = useState("standard");
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <div style={{ display: "grid" }}>
        <strong>{t.plan}</strong>
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          {t.nextBill} {chosen?.cells[0]}
        </span>
      </div>
      <div style={{ display: "grid", width: 220 }}>
        <SimpleSelect
          label={t.plan}
          align="end"
          value={plan}
          options={plans}
          columns={{ unit: t.perMonth, names: [t.price, t.storage, t.people] }}
          onValueChange={setPlan}
        />
      </div>
    </div>
  );
}

export default function SimpleSelectDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.one} of={Basic} />
      <Example title={t.notChosen} of={Placeholder} />
      <Example title={t.noOptions} of={NoOptions} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.scene} note={t.sceneNote} of={Plans} />
    </Examples>
  );
}
