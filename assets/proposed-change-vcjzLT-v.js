var e={texts:{inText:`在內文中逐一決定`,inTextNote:`一次只展開一則建議，其餘只有底線和頁邊標記，不影響閱讀。`,thanks:`承蒙各位客戶長期以來之支持與愛護，謹此致上誠摯謝意。`,thanksAfter:`謝謝您一直以來的支持。`,thanksReason:`把客套話換成平常說的話。`,hours:`從下個月起，客服受理時間延長一小時，週六也`,hoursWord:`提供電話受理服務`,hoursWordAfter:`可以打電話來`,hoursWordReason:`更接近口語。`,hoursEnd:`。`,omitted:`另，有關本次調整之詳細緣由，因篇幅所限，恕不逐一說明。`,omittedReason:`這一段只說了「不說明」，拿掉也不影響理解。`,left:e=>`${e} 則建議`,screen:`在編輯畫面中查看`,basic:`採用或保留原樣`,own:`使用者親手撰寫的句子`,ownNote:`加上 own 之後，只有單獨點選該處變更才會取代使用者原本寫的文字。`,words:`逐詞比對與整組替換`,wordsNote:`文字預設會逐詞比對差異，加上 whole 則會將整個數值視為一體替換。`,added:`整句新增與刪除`,together:`一次處理多處連動修改`,togetherNote:`摘要列會列出所有跟著變動的欄位與調整後的結果。`,before:`工作坊定於週二 09:00 在 4 號會議室舉行。`,after:`工作坊定於週四 09:00 在 4 號會議室舉行。`,reason:`週二有兩位同仁出差。`,ownBefore:`現場有手沖咖啡，請自備環保杯。`,ownAfter:`現場備有咖啡與馬克杯。`,ownReason:`新換的會議室附設茶水間。`,price:`NT$36,000`,priceAfter:`NT$29,800`,lunch:`當日附午餐便當。`,taxi:`已事先預約計程車。`,title:`改至週四舉行`,date:`日期`,invitation:`邀請函內文`,dateBefore:`3 月 9 日（週二）`,dateAfter:`3 月 11 日（週四）`,invitationBefore:`請於週五前確認出席。`,invitationAfter:`請於週一前確認出席。`,outcome:`全員皆可出席`},code:{"in-text":`import { ArrowRight } from "lucide-react";
import { useState } from "react";
import { Button } from "./ui/button";
import { ChangeBar } from "./ui/change-bar";
import { Icon } from "./ui/icon";
import { Prose } from "./ui/prose";
import { changeKeys, ProposedChanges } from "./ui/change-in-text";
import { ProposedChange } from "./ui/proposed-change";
import { ScrollArea } from "./ui/scroll-area";

export function InText() {
  const [current, setCurrent] = useState<string | undefined>("thanks");
  const [states, setStates] = useState<
    Readonly<Record<string, "open" | "taken" | "left">>
  >({ thanks: "open", hours: "open", omitted: "open" });
  const open = [
    { id: "thanks", label: "謝謝您一直以來的支持。" },
    { id: "hours", label: "可以打電話來" },
    { id: "omitted", label: "這一段只說了「不說明」，拿掉也不影響理解。" },
  ].filter(({ id }) => states[id] === "open");
  const settle = (id: string, state: "taken" | "left") => {
    const at = open.findIndex((each) => each.id === id);
    setStates({ ...states, [id]: state });
    setCurrent((open[at + 1] ?? open.find((each) => each.id !== id))?.id);
  };
  const step = (by: 1 | -1) => {
    const at = open.findIndex(({ id }) => id === current);
    setCurrent(open[(Math.max(at, 0) + by + open.length) % open.length]?.id);
  };
  return (
    <ScrollArea
      style={{ height: 400 }}
      foot={
        <ChangeBar
          showsKeys
          title={\`\${open.length} 則建議\`}
          places={open}
          current={current}
          onCurrentChange={setCurrent}
          onTakeAll={() => {
            setStates({ thanks: "taken", hours: "taken", omitted: "taken" });
            setCurrent(undefined);
          }}
          onLeaveAll={() => {
            setStates({ thanks: "left", hours: "left", omitted: "left" });
            setCurrent(undefined);
          }}
        />
      }
      onKeyDown={changeKeys({
        onNext: () => step(1),
        onPrevious: () => step(-1),
        onTake: () => current !== undefined && settle(current, "taken"),
        onLeave: () => current !== undefined && settle(current, "left"),
      })}
    >
      <div
        style={{
          maxWidth: 560,
          margin: "0 auto",
          padding: "var(--space-12) 0",
        }}
      >
        <ProposedChanges
          showsKeys
          current={current}
          onCurrentChange={setCurrent}
          style={{ paddingInline: "42px 16px" }}
        >
          <Prose>
            <p>
              <ProposedChange
                id="thanks"
                unit="sentence"
                before="承蒙各位客戶長期以來之支持與愛護，謹此致上誠摯謝意。"
                after="謝謝您一直以來的支持。"
                reason="把客套話換成平常說的話。"
                state={states["thanks"] ?? "open"}
                onTake={() => settle("thanks", "taken")}
                onLeave={() => settle("thanks", "left")}
              />
            </p>
            <p>
              從下個月起，客服受理時間延長一小時，週六也
              <ProposedChange
                id="hours"
                unit="word"
                before="提供電話受理服務"
                after="可以打電話來"
                reason="更接近口語。"
                state={states["hours"] ?? "open"}
                onTake={() => settle("hours", "taken")}
                onLeave={() => settle("hours", "left")}
              />
              。
            </p>
            <p>
              <ProposedChange
                id="omitted"
                unit="paragraph"
                before="另，有關本次調整之詳細緣由，因篇幅所限，恕不逐一說明。"
                after=""
                reason="這一段只說了「不說明」，拿掉也不影響理解。"
                state={states["omitted"] ?? "open"}
                onTake={() => settle("omitted", "taken")}
                onLeave={() => settle("omitted", "left")}
              />
            </p>
          </Prose>
        </ProposedChanges>
        <div style={{ padding: "var(--space-10) 42px 0" }}>
          <Button
            tone="secondary"
            size="small"
            trailing={<Icon icon={ArrowRight} />}
            nativeButton={false}
            render={<a href="#/writing-with-agent" />}
          >
            在編輯畫面中查看
          </Button>
        </div>
      </div>
    </ScrollArea>
  );
}`,"take-or-leave":`import { useState } from "react";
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