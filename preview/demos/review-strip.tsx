import { useState } from "react";
import { AgentField } from "../../registry/ui/agent-field";
import { Button } from "../../registry/ui/button";
import {
  type Checks,
  ReviewStrip,
  useReview,
} from "../../registry/ui/review-strip";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "確認バー", zh: "核对条", en: "Review strip" },
  group: "agents",
  order: 29,
};

export const texts = defineTexts({
  ja: {
    fields: "要確認項目のチェック",
    fieldsNote:
      "useReview で確認状態と現在位置を管理します。確定するたびに次の未確認項目へフォーカスが移ります。",
    groups: "長いフォームのグループ分け",
    groupsNote: "同じ group を持つ項目がひとまとまりで並びます。",
    done: "確認完了",
    checkNext: "次を確認",
    name: "会社名",
    nameValue: "株式会社青葉紙業",
    street: "番地・建物名",
    streetValue: "錦2-14-8 錦ビル5F",
    streetBefore: "栄3-8-12 栄南ビル3F",
    streetAsks: "6月に移転しています。マスタは旧住所のままです。",
    city: "市区町村",
    cityValue: "名古屋市中区",
    phone: "電話番号",
    phoneValue: "052-010-4178",
    phoneOther: "052-010-4173",
    phoneAsks:
      "契約書の表とフッターで末尾の数字が異なります。どちらが正しいですか？",
    terms: "支払サイト",
    termsValue: "月末締め翌月末払い",
    termsOther: "月末締め翌々月15日払い",
    termsAsks:
      "契約書は翌月末払いですが、直近のメールでは翌々月15日払いと案内されています。",
  },
  zh: {
    fields: "逐项核对待办字段",
    fieldsNote:
      "useReview 管理已核对状态和当前项，每确认一项焦点自动跳到下一项。",
    groups: "长表单分组展示",
    groupsNote: "group 相同的项会归为一组。",
    done: "已全部核对",
    checkNext: "核对下一项",
    name: "企业名称",
    nameValue: "青禾纸业有限公司",
    street: "详细地址",
    streetValue: "南湖区凌公塘路 215 号",
    streetBefore: "秀洲区洪兴路 88 号",
    streetAsks: "对方今年 6 月搬迁了，系统里还是旧地址。",
    city: "城市",
    cityValue: "嘉兴市",
    phone: "电话",
    phoneValue: "0573-85550178",
    phoneOther: "0573-85550173",
    phoneAsks: "供货协议表格与页脚的最后一位数字不一致，哪一个是正确的？",
    terms: "付款账期",
    termsValue: "30 天",
    termsOther: "45 天",
    termsAsks: "合同写的是 30 天，对方最近一封邮件同意给 45 天。",
  },
  en: {
    fields: "Step through open fields",
    fieldsNote:
      "useReview tracks what is checked and moves focus to the next open field after each check.",
    groups: "Group a long form",
    groupsNote: "Items with the same group value stay together.",
    done: "All checked",
    checkNext: "Check next",
    name: "Company",
    nameValue: "Alder Paper Co.",
    street: "Street",
    streetValue: "2150 Mill Street",
    streetBefore: "88 Harbor Road",
    streetAsks:
      "They moved in June, and our record still shows the old address.",
    city: "City",
    cityValue: "Salem",
    phone: "Phone",
    phoneValue: "(503) 555-0178",
    phoneOther: "(503) 555-0173",
    phoneAsks:
      "The last digit differs between the table and the footer of the agreement. Which one is right?",
    terms: "Payment terms",
    termsValue: "Net 30",
    termsOther: "Net 45",
    termsAsks:
      "The signed agreement says Net 30, while their latest email offers Net 45.",
  },
});

const supplier = [
  { id: "name", asks: false },
  { id: "street", asks: true },
  { id: "city", asks: false },
  { id: "phone", asks: true },
  { id: "terms", asks: true },
];

function OpenFields() {
  const t = useTexts(texts);
  const { checks, current, takesFocus, check, reopen, goTo } = useReview({
    items: supplier,
  });
  const fieldOf = (id: string) => ({
    checked: checks[id] !== undefined,
    correction: checks[id]?.correction,
    open: current === id,
    takesFocus,
    onOpenChange: (open: boolean) => goTo(open ? id : undefined),
    onCheck: (correction?: string) => check(id, correction),
    onReopen: () => reopen(id),
  });
  return (
    <div style={{ width: 460 }}>
      <ReviewStrip
        items={supplier}
        checks={checks}
        current={current}
        onCurrentChange={goTo}
      />
      <AgentField label={t.name} value={t.nameValue} {...fieldOf("name")} />
      <AgentField
        label={t.street}
        value={t.streetValue}
        before={t.streetBefore}
        asks={t.streetAsks}
        {...fieldOf("street")}
      />
      <AgentField label={t.city} value={t.cityValue} {...fieldOf("city")} />
      <AgentField
        label={t.phone}
        value={t.phoneValue}
        asks={t.phoneAsks}
        readings={[{ value: t.phoneValue }, { value: t.phoneOther }]}
        {...fieldOf("phone")}
      />
      <AgentField
        label={t.terms}
        value={t.termsValue}
        asks={t.termsAsks}
        readings={[{ value: t.termsValue }, { value: t.termsOther }]}
        {...fieldOf("terms")}
      />
    </div>
  );
}

const longForm = Array.from({ length: 36 }, (_, index) => ({
  id: `field-${index}`,
  asks: [9, 14, 16, 26, 30].includes(index),
  group: `section-${Math.floor(index / 6)}`,
}));

function InGroups() {
  const t = useTexts(texts);
  const { checks, current, check, goTo, open } = useReview({ items: longForm });
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 560 }}>
      <ReviewStrip
        items={longForm}
        checks={checks}
        current={current}
        onCurrentChange={goTo}
      />
      <Button
        tone="quiet"
        disabled={open === 0}
        onClick={() => current !== undefined && check(current)}
        style={{ justifySelf: "center" }}
      >
        {t.checkNext}
      </Button>
    </div>
  );
}

function Done() {
  const [checks] = useState<Checks>({ street: {}, phone: {}, terms: {} });
  return (
    <ReviewStrip items={supplier} checks={checks} style={{ width: 360 }} />
  );
}

export default function ReviewStripDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.fields} note={t.fieldsNote} of={OpenFields} />
      <Example title={t.groups} note={t.groupsNote} of={InGroups} />
      <Example title={t.done} of={Done} />
    </Examples>
  );
}
