var e={texts:{allowed:`已核准`,allowedAlways:`一律允許`,refused:`已拒絕`,scene:`基本核准`,sceneNote:`使用者可一鍵核准或拒絕，也能先輸入替代指示。`,instead:`例如：僅限本月`,again:`重新詢問`,mail:`我想寄信提醒 3 家客戶尚有未結清的請款發票。`,mailFacts:[[`收件人`,`3 家客戶的財會窗口`],[`主旨`,`11 月份請款提醒`],[`預計寄出`,`今天 15:00`]],always:`提供一律允許選項`,alwaysNote:`針對例行操作提供「一律允許」選項，省去每次重複確認。`,command:`我需要執行這行指令來更新業績彙整表。`,consent:`僅限同意或拒絕`,consentNote:`像錄音同意這類只需要是非決定的情境，傳入 hideReply 即可隱藏文字輸入框。`,record:`我想錄下這場會議，以便後續整理會議記錄。`,calendar:`我想將下週的團隊例會從週二 10:00 改到週四 14:00。`,calendarFacts:[[`出席者`,`許雅筑、陳冠宇及其他 4 人`]],share:`我想將報價單資料夾開放給公司外部人員存取。`,shareFacts:[[`檢視權限`,`知道連結的所有人`]],folder:`我想將會議記錄儲存至「2026 規劃」資料夾。`,said:`請改將各客戶自己的報價單轉成 PDF 分別寄出。`,by:`許雅筑`},code:{basic:`import { useState } from "react";
import { Approval, type Decision } from "./ui/approval";
import { Button } from "./ui/button";

export function Basic() {
  const [decision, setDecision] = useState<Decision>();
  const [round, setRound] = useState(0);
  return (
    <div
      style={{
        display: "grid",
        justifyItems: "center",
        gap: "var(--space-6)",
        width: 560,
      }}
    >
      <Approval
        key={round}
        request="我想寄信提醒 3 家客戶尚有未結清的請款發票。"
        facts={[
          ["收件人", "3 家客戶的財會窗口"],
          ["主旨", "11 月份請款提醒"],
          ["預計寄出", "今天 15:00"],
        ]}
        decision={decision}
        onDecide={setDecision}
      />
      <Button
        tone="quiet"
        size="compact"
        disabled={decision === undefined}
        onClick={() => {
          setDecision(undefined);
          setRound(round + 1);
        }}
      >
        重新詢問
      </Button>
    </div>
  );
}`,"with-always":`import { Approval } from "./ui/approval";
import { CodeCommand } from "./ui/code-block";

export function WithAlways() {
  return (
    <Approval
      request="我需要執行這行指令來更新業績彙整表。"
      allowAlways
      insteadPlaceholder="例如：僅限本月"
      style={{ width: 560 }}
    >
      <CodeCommand command="make sales-summary PERIOD=2026-12 REGION=all --no-print-directory" />
    </Approval>
  );
}`,"yes-or-no":`import { Approval } from "./ui/approval";

export function YesOrNo() {
  return (
    <Approval
      request="我想錄下這場會議，以便後續整理會議記錄。"
      hideReply
      style={{ width: 560 }}
    />
  );
}`,allowed:`import { Approval } from "./ui/approval";

export function Allowed() {
  return (
    <Approval
      request="我想將下週的團隊例會從週二 10:00 改到週四 14:00。"
      facts={[["出席者", "許雅筑、陳冠宇及其他 4 人"]]}
      decision="allowed"
      decidedBy={["許雅筑", "14:32"]}
      style={{ width: 560 }}
    />
  );
}`,"allowed-always":`import { Approval } from "./ui/approval";

export function AllowedAlways() {
  return (
    <Approval
      request="我想將會議記錄儲存至「2026 規劃」資料夾。"
      decision="always"
      style={{ width: 560 }}
    />
  );
}`,refused:`import { Approval } from "./ui/approval";

export function Refused() {
  return (
    <Approval
      request="我想將報價單資料夾開放給公司外部人員存取。"
      facts={[["檢視權限", "知道連結的所有人"]]}
      decision="refused"
      reply="請改將各客戶自己的報價單轉成 PDF 分別寄出。"
      decidedBy={["許雅筑", "14:35"]}
      style={{ width: 560 }}
    />
  );
}`}};export{e as default};