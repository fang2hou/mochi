import { useState } from "react";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { Radio, RadioGroup } from "../../registry/ui/radio-group";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ラジオグループ", zh: "单选框组", en: "Radio group" },
  group: "inputs",
  order: 11,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    row: "横並び",
    withText: "説明文付き",
    cards: "カード形式",
    cardsNote: "重要な選択には card を使います。",
    oneDisabled: "一部のみ無効",
    disabled: "無効",
    scene: "配送方法の選択",
    fee: "送料",
    free: "無料",
    yen: "480円",
    range: "通知の範囲",
    all: "すべての更新",
    mine: "自分宛てのものだけ",
    none: "受け取らない",
    digest: "1日1回まとめて",
    language: "言語",
    delivery: "配送方法",
    standard: "通常配送",
    standardNote: "3〜5日でお届けします。送料は無料です。",
    express: "お急ぎ便",
    expressNote: "翌日にお届けします。送料は480円です。",
    pickup: "店舗で受け取る",
    pickupNote: "準備ができたらメールでお知らせします。",
  },
  zh: {
    basic: "基本用法",
    row: "水平排列",
    withText: "带说明",
    cards: "卡片样式",
    cardsNote: "重要选项可用卡片样式。",
    oneDisabled: "禁用其中一项",
    disabled: "禁用",
    scene: "选择配送方式",
    fee: "运费",
    free: "免费",
    yen: "12 元",
    range: "通知范围",
    all: "所有更新",
    mine: "仅看提及我的",
    none: "不接收",
    digest: "每天汇总一次",
    language: "语言",
    delivery: "配送方式",
    standard: "普通配送",
    standardNote: "3–5 天送达，免运费。",
    express: "加急配送",
    expressNote: "次日送达，运费 12 元。",
    pickup: "到店自取",
    pickupNote: "备好后会发送邮件通知。",
  },
  en: {
    basic: "Basic",
    row: "In a row",
    withText: "With descriptions",
    cards: "As cards",
    cardsNote: "Use cards when the choice matters.",
    oneDisabled: "One of them disabled",
    disabled: "Disabled",
    scene: "Choosing a delivery",
    fee: "Shipping",
    free: "Free",
    yen: "480 yen",
    range: "Which notifications",
    all: "Every update",
    mine: "Only those for me",
    none: "None",
    digest: "One digest a day",
    language: "Language",
    delivery: "Delivery method",
    standard: "Standard",
    standardNote: "Three to five days, free of charge.",
    express: "Express",
    expressNote: "The next day, for 480 yen.",
    pickup: "Collect in store",
    pickupNote: "We will email you when it is ready.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="all" aria-label={t.range}>
      <FormControlLabel control={<Radio value="all" />}>
        {t.all}
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        {t.mine}
      </FormControlLabel>
      <FormControlLabel control={<Radio value="none" />}>
        {t.none}
      </FormControlLabel>
    </RadioGroup>
  );
}

function InRow() {
  const t = useTexts(texts);
  return (
    <RadioGroup
      defaultValue="ja"
      aria-label={t.language}
      style={{ flexDirection: "row", gap: "var(--space-10)" }}
    >
      <FormControlLabel control={<Radio value="ja" />}>日本語</FormControlLabel>
      <FormControlLabel control={<Radio value="zh" />}>
        简体中文
      </FormControlLabel>
      <FormControlLabel control={<Radio value="en" />}>
        English
      </FormControlLabel>
    </RadioGroup>
  );
}

function WithDescription() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="standard" aria-label={t.delivery}>
      <FormControlLabel
        control={<Radio value="standard" />}
        description={t.standardNote}
      >
        {t.standard}
      </FormControlLabel>
      <FormControlLabel
        control={<Radio value="express" />}
        description={t.expressNote}
      >
        {t.express}
      </FormControlLabel>
    </RadioGroup>
  );
}

function Cards() {
  const t = useTexts(texts);
  return (
    <RadioGroup
      defaultValue="standard"
      aria-label={t.delivery}
      style={{ width: 420 }}
    >
      <FormControlLabel
        card
        control={<Radio value="standard" />}
        description={t.standardNote}
      >
        {t.standard}
      </FormControlLabel>
      <FormControlLabel
        card
        control={<Radio value="express" />}
        description={t.expressNote}
      >
        {t.express}
      </FormControlLabel>
      <FormControlLabel
        card
        control={<Radio value="pickup" />}
        description={t.pickupNote}
      >
        {t.pickup}
      </FormControlLabel>
    </RadioGroup>
  );
}

function OneDisabled() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="all" aria-label={t.range}>
      <FormControlLabel control={<Radio value="all" />}>
        {t.all}
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        {t.mine}
      </FormControlLabel>
      <FormControlLabel control={<Radio value="digest" disabled />}>
        {t.digest}
      </FormControlLabel>
    </RadioGroup>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <RadioGroup defaultValue="all" aria-label={t.range} disabled>
      <FormControlLabel control={<Radio value="all" />}>
        {t.all}
      </FormControlLabel>
      <FormControlLabel control={<Radio value="mention" />}>
        {t.mine}
      </FormControlLabel>
    </RadioGroup>
  );
}

function Delivery() {
  const t = useTexts(texts);
  const [delivery, setDelivery] = useState("standard");
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 420 }}>
      <RadioGroup
        value={delivery}
        onValueChange={setDelivery}
        aria-label={t.delivery}
      >
        <FormControlLabel card control={<Radio value="standard" />}>
          {t.standard}
        </FormControlLabel>
        <FormControlLabel card control={<Radio value="express" />}>
          {t.express}
        </FormControlLabel>
      </RadioGroup>
      <div style={{ display: "flex", justifyContent: "space-between" }}>
        <span>{t.fee}</span>
        <strong>{delivery === "express" ? t.yen : t.free}</strong>
      </div>
    </div>
  );
}

export default function RadioGroupDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.row} of={InRow} />
      <Example title={t.withText} of={WithDescription} />
      <Example title={t.cards} note={t.cardsNote} of={Cards} />
      <Example title={t.oneDisabled} of={OneDisabled} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} of={Delivery} />
    </Examples>
  );
}
