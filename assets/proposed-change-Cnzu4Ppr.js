var e={texts:{basic:`採用或保留原樣`,own:`使用者親手撰寫的句子`,ownNote:`加上 own 之後，只有單獨點選該處變更才會取代使用者原本寫的文字。`,words:`逐詞比對與整組替換`,wordsNote:`文字預設會逐詞比對差異，加上 whole 則會將整個數值視為一體替換。`,added:`整句新增與刪除`,together:`一次處理多處連動修改`,togetherNote:`摘要列會列出所有跟著變動的欄位與調整後的結果。`,before:`工作坊定於週二 09:00 在 4 號會議室舉行。`,after:`工作坊定於週四 09:00 在 4 號會議室舉行。`,reason:`週二有兩位同仁出差。`,ownBefore:`現場有手沖咖啡，請自備環保杯。`,ownAfter:`現場備有咖啡與馬克杯。`,ownReason:`新換的會議室附設茶水間。`,price:`NT$36,000`,priceAfter:`NT$29,800`,lunch:`當日附午餐便當。`,taxi:`已事先預約計程車。`,title:`改至週四舉行`,date:`日期`,invitation:`邀請函內文`,dateBefore:`3 月 9 日（週二）`,dateAfter:`3 月 11 日（週四）`,invitationBefore:`請於週五前確認出席。`,invitationAfter:`請於週一前確認出席。`,outcome:`全員皆可出席`},code:{"take-or-leave":`import { useState } from "react";
import { ProposedChange } from "./ui/proposed-change";

export function TakeOrLeave() {
  const [state, setState] = useState<"open" | "taken" | "left">("open");
  return (
    <div style={{ width: 480 }}>
      {state === "open" ? (
        <ProposedChange
          before="工作坊定於週二 09:00 在 4 號會議室舉行。"
          after="工作坊定於週四 09:00 在 4 號會議室舉行。"
          reason="週二有兩位同仁出差。"
          onTake={() => setState("taken")}
          onLeave={() => setState("left")}
        />
      ) : (
        <p style={{ margin: 0 }}>
          {state === "taken"
            ? "工作坊定於週四 09:00 在 4 號會議室舉行。"
            : "工作坊定於週二 09:00 在 4 號會議室舉行。"}
        </p>
      )}
    </div>
  );
}`,"own-words":`import { useState } from "react";
import { ProposedChange } from "./ui/proposed-change";

export function OwnWords() {
  const [state, setState] = useState<"open" | "taken" | "left">("open");
  return (
    <div style={{ width: 480 }}>
      {state === "open" ? (
        <ProposedChange
          own
          before="現場有手沖咖啡，請自備環保杯。"
          after="現場備有咖啡與馬克杯。"
          reason="新換的會議室附設茶水間。"
          onTake={() => setState("taken")}
          onLeave={() => setState("left")}
        />
      ) : (
        <p style={{ margin: 0 }}>
          {state === "taken"
            ? "現場備有咖啡與馬克杯。"
            : "現場有手沖咖啡，請自備環保杯。"}
        </p>
      )}
    </div>
  );
}`,"words-and-values":`import { ChangedText } from "./ui/proposed-change";

export function WordsAndValues() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 480 }}>
      <ChangedText
        before="工作坊定於週二 09:00 在 4 號會議室舉行。"
        after="工作坊定於週四 09:00 在 4 號會議室舉行。"
      />
      <ChangedText whole before="NT$36,000" after="NT$29,800" />
    </div>
  );
}`,"added-and-removed":`import { ChangedText } from "./ui/proposed-change";

export function AddedAndRemoved() {
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 480 }}>
      <ChangedText before="" after="當日附午餐便當。" />
      <ChangedText before="已事先預約計程車。" after="" />
    </div>
  );
}`,together:`import { useState } from "react";
import { ChangeSummary, ProposedChange } from "./ui/proposed-change";

export function Together() {
  const [open, setOpen] = useState<readonly string[]>(["date", "invitation"]);
  const [taken, setTaken] = useState<readonly string[]>([]);
  const settle = (id: string, isTaken: boolean) => {
    setOpen(open.filter((each) => each !== id));
    if (isTaken) setTaken([...taken, id]);
  };
  return (
    <div style={{ display: "grid", gap: "var(--space-8)", width: 480 }}>
      {open.includes("date") ? (
        <ProposedChange
          before="3 月 9 日（週二）"
          after="3 月 11 日（週四）"
          onTake={() => settle("date", true)}
          onLeave={() => settle("date", false)}
        />
      ) : (
        <span>
          {taken.includes("date") ? "3 月 11 日（週四）" : "3 月 9 日（週二）"}
        </span>
      )}
      {open.includes("invitation") ? (
        <ProposedChange
          before="請於週五前確認出席。"
          after="請於週一前確認出席。"
          onTake={() => settle("invitation", true)}
          onLeave={() => settle("invitation", false)}
        />
      ) : (
        <span>
          {taken.includes("invitation")
            ? "請於週一前確認出席。"
            : "請於週五前確認出席。"}
        </span>
      )}
      {open.length > 0 && (
        <ChangeSummary
          title="改至週四舉行"
          places={[
            { id: "date", label: "日期" },
            { id: "invitation", label: "邀請函內文" },
          ].filter(({ id }) => open.includes(id))}
          outcome="全員皆可出席"
          onTakeAll={() => {
            setTaken([...taken, ...open]);
            setOpen([]);
          }}
          onLeaveAll={() => setOpen([])}
        />
      )}
    </div>
  );
}`}};export{e as default};