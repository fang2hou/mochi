var e={texts:{fields:`逐項覆核待確認欄位`,fieldsNote:`useReview 會管理各欄位的確認狀態與順序，確認完一欄後焦點會自動移往下一欄。`,groups:`長表單分組顯示`,groupsNote:`group 相同的項目會歸在同一組。`,done:`全部確認完畢`,checkNext:`確認下一項`,name:`公司名稱`,nameValue:`杉嶼紙業股份有限公司`,street:`街道地址`,streetValue:`工業區三十八路215號`,streetBefore:`海港路88號`,streetAsks:`對方於 6 月遷址，系統裡仍是舊地址。`,city:`縣市鄉鎮`,cityValue:`臺中市西屯區`,phone:`電話`,phoneValue:`04-2355-0178`,phoneOther:`04-2355-0173`,phoneAsks:`合約表格與頁尾的最後一碼不一致，哪一個才是正確的？`,terms:`付款期限`,termsValue:`月結 30 天`,termsOther:`月結 45 天`,termsAsks:`合約載明月結 30 天，對方最新來信則提供月結 45 天。`},code:{"open-fields":`import { AgentField } from "./ui/agent-field";
import { ReviewStrip, useReview } from "./ui/review-strip";

const supplier = [
  { id: "name", asks: false },
  { id: "street", asks: true },
  { id: "city", asks: false },
  { id: "phone", asks: true },
  { id: "terms", asks: true },
];

export function OpenFields() {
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
      <AgentField
        label="公司名稱"
        value="杉嶼紙業股份有限公司"
        {...fieldOf("name")}
      />
      <AgentField
        label="街道地址"
        value="工業區三十八路215號"
        before="海港路88號"
        asks="對方於 6 月遷址，系統裡仍是舊地址。"
        {...fieldOf("street")}
      />
      <AgentField label="縣市鄉鎮" value="臺中市西屯區" {...fieldOf("city")} />
      <AgentField
        label="電話"
        value="04-2355-0178"
        asks="合約表格與頁尾的最後一碼不一致，哪一個才是正確的？"
        readings={[{ value: "04-2355-0178" }, { value: "04-2355-0173" }]}
        {...fieldOf("phone")}
      />
      <AgentField
        label="付款期限"
        value="月結 30 天"
        asks="合約載明月結 30 天，對方最新來信則提供月結 45 天。"
        readings={[{ value: "月結 30 天" }, { value: "月結 45 天" }]}
        {...fieldOf("terms")}
      />
    </div>
  );
}`,"in-groups":`import { Button } from "./ui/button";
import { ReviewStrip, useReview } from "./ui/review-strip";

const longForm = Array.from({ length: 36 }, (_, index) => ({
  id: \`field-\${index}\`,
  asks: [9, 14, 16, 26, 30].includes(index),
  group: \`section-\${Math.floor(index / 6)}\`,
}));

export function InGroups() {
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
        確認下一項
      </Button>
    </div>
  );
}`,done:`import { useState } from "react";
import { type Checks, ReviewStrip } from "./ui/review-strip";

const supplier = [
  { id: "name", asks: false },
  { id: "street", asks: true },
  { id: "city", asks: false },
  { id: "phone", asks: true },
  { id: "terms", asks: true },
];

export function Done() {
  const [checks] = useState<Checks>({ street: {}, phone: {}, terms: {} });
  return (
    <ReviewStrip items={supplier} checks={checks} style={{ width: 360 }} />
  );
}`}};export{e as default};