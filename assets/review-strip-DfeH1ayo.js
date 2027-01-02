var e={texts:{fields:`남은 항목 차례대로 확인`,fieldsNote:`useReview가 확인 상태와 다음 순서를 관리합니다. 항목을 확인하면 다음 항목으로 포커스가 넘어갑니다.`,groups:`긴 양식에서 구간 묶기`,groupsNote:`group 값이 같은 항목끼리 나란히 묶여 표시됩니다.`,done:`모두 확인됨`,checkNext:`다음 항목 확인`,name:`회사명`,nameValue:`주식회사 솔내제지`,street:`도로명 주소`,streetValue:`산업로 215`,streetBefore:`창업로 88`,streetAsks:`6월에 이전했습니다. 기존 정보에는 이전 주소로 남아 있습니다.`,city:`시군구`,cityValue:`수원시 영통구`,phone:`전화번호`,phoneValue:`031-555-0178`,phoneOther:`031-555-0173`,phoneAsks:`계약서 표와 바닥글의 끝자리 숫자가 서로 다릅니다. 어느 쪽이 맞나요?`,terms:`결제 기한`,termsValue:`30일`,termsOther:`45일`,termsAsks:`계약서에는 30일로 되어 있으나 최근 이메일에서는 45일을 제안했습니다.`},code:{"open-fields":`import { AgentField } from "./ui/agent-field";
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
        label="회사명"
        value="주식회사 솔내제지"
        {...fieldOf("name")}
      />
      <AgentField
        label="도로명 주소"
        value="산업로 215"
        before="창업로 88"
        asks="6월에 이전했습니다. 기존 정보에는 이전 주소로 남아 있습니다."
        {...fieldOf("street")}
      />
      <AgentField label="시군구" value="수원시 영통구" {...fieldOf("city")} />
      <AgentField
        label="전화번호"
        value="031-555-0178"
        asks="계약서 표와 바닥글의 끝자리 숫자가 서로 다릅니다. 어느 쪽이 맞나요?"
        readings={[{ value: "031-555-0178" }, { value: "031-555-0173" }]}
        {...fieldOf("phone")}
      />
      <AgentField
        label="결제 기한"
        value="30일"
        asks="계약서에는 30일로 되어 있으나 최근 이메일에서는 45일을 제안했습니다."
        readings={[{ value: "30일" }, { value: "45일" }]}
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
        다음 항목 확인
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