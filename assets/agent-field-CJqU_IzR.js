var e={texts:{readings:`후보 값 고르기`,readingsNote:`값을 하나로 확정할 수 없으면 후보를 readings에 전달합니다. 후보를 선택하면 해당 값이 적용되고 필드가 닫힙니다.`,long:`긴 번호 끊어 비교하기`,longNote:`긴 번호는 읽기 쉽게 끊어 표시하고, 서로 다른 숫자를 강조합니다.`,tax:`사업자등록번호`,taxValue:`125-81-48276`,taxOther:`125-81-43276`,taxAsks:`이 번호로 등록된 기업이 없습니다. 증명서 바닥글에는 다른 숫자가 적혀 있습니다.`,found:`등록 확인됨`,notFound:`조회 결과 없음`,footer:`증명서 바닥글`,table:`증명서 표`,changed:`변경된 값 확인`,changedNote:`before에는 기존 값을, source에는 새 값의 출처를 넘깁니다.`,certain:`확실한 값`,certainNote:`asks가 없으면 확인 요청을 표시하지 않습니다. onCheck를 제공하면 필드를 열어 값을 수정할 수 있습니다.`,empty:`찾지 못한 값`,choice:`정해진 선택지만 표시`,choiceNote:`onlyReadings를 켜면 직접 입력하는 칸을 숨깁니다.`,checked:`확인 및 수정 완료`,readOnly:`읽기 전용`,amount:`금액`,amountValue:`38,000원`,amountOther:`33,000원`,amountAsks:`영수증의 합계란과 카드 결제 금액이 일치하지 않습니다. 항목 합계는 카드 결제 금액과 같은 38,000원입니다.`,amountNote:`항목 합계와 일치`,street:`도로명 주소`,streetValue:`산업로 215`,streetBefore:`창업로 88`,streetAsks:`6월에 이전했습니다. 기존 정보에는 아직 이전 주소가 남아 있습니다.`,streetSource:`법인등록증명서`,changedFlag:`변경됨`,city:`시군구`,cityValue:`수원시 영통구`,phone:`전화번호`,phoneAsks:`문서에서 전화번호를 찾지 못했습니다.`,missingFlag:`누락`,category:`분류`,client:`접대비`,travel:`출장 식비`,categoryAsks:`고객사 미팅 직후에 결제한 2인 점심 식사입니다.`,contact:`담당자`,contactValue:`이민호`,contactCorrection:`정수연`},code:{readings:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Readings() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="금액"
      value="38,000원"
      correction={correction}
      asks="영수증의 합계란과 카드 결제 금액이 일치하지 않습니다. 항목 합계는 카드 결제 금액과 같은 38,000원입니다."
      readings={[
        { value: "38,000원", note: "항목 합계와 일치", fits: true },
        { value: "33,000원" },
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
}`,"long-number":`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function LongNumber() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="사업자등록번호"
      value="125-81-48276"
      correction={correction}
      asks="이 번호로 등록된 기업이 없습니다. 증명서 바닥글에는 다른 숫자가 적혀 있습니다."
      readings={[
        {
          value: "125-81-43276",
          note: "등록 확인됨",
          source: "증명서 바닥글",
          fits: true,
        },
        {
          value: "125-81-48276",
          note: "조회 결과 없음",
          source: "증명서 표",
          fits: false,
        },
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
}`,"changed-value":`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function ChangedValue() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="도로명 주소"
      value="산업로 215"
      correction={correction}
      before="창업로 88"
      source="법인등록증명서"
      asks="6월에 이전했습니다. 기존 정보에는 아직 이전 주소가 남아 있습니다."
      flag="변경됨"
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
}`,certain:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Certain() {
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="시군구"
      value="수원시 영통구"
      correction={correction}
      source="법인등록증명서"
      onCheck={setCorrection}
      style={{ width: 420 }}
    />
  );
}`,empty:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Empty() {
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="전화번호"
      value=""
      correction={correction}
      asks="문서에서 전화번호를 찾지 못했습니다."
      flag="누락"
      checked={correction !== undefined}
      onCheck={setCorrection}
      onReopen={() => setCorrection(undefined)}
      style={{ width: 420 }}
    />
  );
}`,"fixed-choices":`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function FixedChoices() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="분류"
      value="접대비"
      correction={correction}
      asks="고객사 미팅 직후에 결제한 2인 점심 식사입니다."
      readings={[{ value: "접대비" }, { value: "출장 식비" }]}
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
}`,checked:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Checked() {
  const [correction, setCorrection] = useState<string | undefined>("정수연");
  return (
    <AgentField
      label="담당자"
      value="이민호"
      correction={correction}
      checked
      onCheck={setCorrection}
      style={{ width: 420 }}
    />
  );
}`,"read-only":`import { AgentField } from "./ui/agent-field";

export function ReadOnly() {
  return (
    <AgentField
      label="도로명 주소"
      value="산업로 215"
      checked
      style={{ width: 420 }}
    />
  );
}`}};export{e as default};