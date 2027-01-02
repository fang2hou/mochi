var e={texts:{readings:`挑選判讀結果`,readingsNote:`無法確定欄位值時，將候選值傳給 readings。選取候選值後，欄位會套用該值並收合。`,long:`分組比對長編號`,longNote:`長編號會分段顯示，並標示出有差異的數字。`,tax:`統一編號`,taxValue:`42618590`,taxOther:`42613590`,taxAsks:`查無此編號對應的公司，證明頁尾印的是另一個數字。`,found:`查有登記`,notFound:`查無登記`,footer:`證明頁尾`,table:`證明表格`,changed:`資料變更提示`,changedNote:`用 before 顯示修改前的內容，用 source 標示新內容的來源。`,certain:`已確定的欄位`,certainNote:`未傳入 asks 時不顯示待確認提示；有提供 onCheck 時，仍可展開欄位並手動修改。`,empty:`找不到資料`,choice:`固定選項`,choiceNote:`設定 onlyReadings 可隱藏自行輸入的文字框。`,checked:`已確認與已修正狀態`,readOnly:`唯讀模式`,amount:`金額`,amountValue:`NT$680`,amountOther:`NT$630`,amountAsks:`收據的合計欄與信用卡金額不一致。品項加總為 NT$680，與信用卡金額相符。`,amountNote:`與明細加總相符`,street:`街道地址`,streetValue:`工業區三十八路215號`,streetBefore:`海港路88號`,streetAsks:`對方於 6 月遷址，系統裡仍是舊地址。`,streetSource:`公司登記證明書`,changedFlag:`已變更`,city:`縣市鄉鎮`,cityValue:`臺中市西屯區`,phone:`電話`,phoneAsks:`在文件中找不到電話號碼。`,missingFlag:`缺漏`,category:`費用類別`,client:`客戶餐敘`,travel:`差旅餐費`,categoryAsks:`兩人份午餐，時間緊接在客戶會議之後。`,contact:`聯絡人`,contactValue:`周志豪`,contactCorrection:`林詠晴`},code:{readings:`import { useState } from "react";
import { AgentField } from "./ui/agent-field";

export function Readings() {
  const [checked, setChecked] = useState(false);
  const [correction, setCorrection] = useState<string>();
  return (
    <AgentField
      label="金額"
      value="NT$680"
      correction={correction}
      asks="收據的合計欄與信用卡金額不一致。品項加總為 NT$680，與信用卡金額相符。"
      readings={[
        { value: "NT$680", note: "與明細加總相符", fits: true },
        { value: "NT$630" },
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
      label="統一編號"
      value="42618590"
      correction={correction}
      asks="查無此編號對應的公司，證明頁尾印的是另一個數字。"
      readings={[
        { value: "42613590", note: "查有登記", source: "證明頁尾", fits: true },
        {
          value: "42618590",
          note: "查無登記",
          source: "證明表格",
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
      label="街道地址"
      value="工業區三十八路215號"
      correction={correction}
      before="海港路88號"
      source="公司登記證明書"
      asks="對方於 6 月遷址，系統裡仍是舊地址。"
      flag="已變更"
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
      label="縣市鄉鎮"
      value="臺中市西屯區"
      correction={correction}
      source="公司登記證明書"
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
      label="電話"
      value=""
      correction={correction}
      asks="在文件中找不到電話號碼。"
      flag="缺漏"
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
      label="費用類別"
      value="客戶餐敘"
      correction={correction}
      asks="兩人份午餐，時間緊接在客戶會議之後。"
      readings={[{ value: "客戶餐敘" }, { value: "差旅餐費" }]}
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
  const [correction, setCorrection] = useState<string | undefined>("林詠晴");
  return (
    <AgentField
      label="聯絡人"
      value="周志豪"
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
      label="街道地址"
      value="工業區三十八路215號"
      checked
      style={{ width: 420 }}
    />
  );
}`}};export{e as default};