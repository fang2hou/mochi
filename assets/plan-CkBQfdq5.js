var e={texts:{basic:`尚未開始`,basicNote:`執行前會先列出預計任務，點擊標題列即可收合。`,stuck:`受阻狀態`,finished:`已完成`,finishedNote:`傳入 defaultOpen={false} 可預設只顯示進度摘要，展開後再看明細。`,named:`自訂標題`,scene:`逐步執行`,again:`重新播放`,title:`新進人員報到準備`,check:`確認 3 位新進人員的部門分發`,order:`向總務申請筆電與門禁卡`,account:`開通內部系統帳號`,mail:`擬定報到首日歡迎信`,tell:`寄送首日行程表給各主管`,missing:`正在等人資核發其中 1 位新人的員工編號，拿到後就會立即完成帳號開通。`},code:{basic:`import { Plan } from "./ui/plan";

export function Basic() {
  return (
    <Plan
      style={{ width: 560 }}
      steps={[
        { id: "check", state: "waiting", text: "確認 3 位新進人員的部門分發" },
        { id: "order", state: "waiting", text: "向總務申請筆電與門禁卡" },
        { id: "account", state: "waiting", text: "開通內部系統帳號" },
      ]}
    />
  );
}`,"with-title":`import { Plan } from "./ui/plan";

export function WithTitle() {
  return (
    <Plan
      title="新進人員報到準備"
      style={{ width: 560 }}
      steps={[
        { id: "check", state: "done", text: "確認 3 位新進人員的部門分發" },
        { id: "order", state: "running", text: "向總務申請筆電與門禁卡" },
        { id: "account", state: "waiting", text: "開通內部系統帳號" },
      ]}
    />
  );
}`,stuck:`import { Plan } from "./ui/plan";

export function Stuck() {
  return (
    <Plan
      title="新進人員報到準備"
      style={{ width: 560 }}
      steps={[
        { id: "check", state: "done", text: "確認 3 位新進人員的部門分發" },
        { id: "order", state: "done", text: "向總務申請筆電與門禁卡" },
        {
          id: "account",
          state: "failed",
          text: "開通內部系統帳號",
          detail:
            "正在等人資核發其中 1 位新人的員工編號，拿到後就會立即完成帳號開通。",
        },
        { id: "mail", state: "waiting", text: "擬定報到首日歡迎信" },
        { id: "tell", state: "waiting", text: "寄送首日行程表給各主管" },
      ]}
    />
  );
}`,finished:`import { Plan } from "./ui/plan";

export function Finished() {
  return (
    <Plan
      title="新進人員報到準備"
      defaultOpen={false}
      style={{ width: 560 }}
      steps={[
        { id: "check", state: "done", text: "確認 3 位新進人員的部門分發" },
        { id: "order", state: "done", text: "向總務申請筆電與門禁卡" },
        { id: "account", state: "done", text: "開通內部系統帳號" },
        { id: "mail", state: "done", text: "擬定報到首日歡迎信" },
        { id: "tell", state: "done", text: "寄送首日行程表給各主管" },
      ]}
    />
  );
}`,"at-work":`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Plan } from "./ui/plan";

export function AtWork() {
  const items = [
    "確認 3 位新進人員的部門分發",
    "向總務申請筆電與門禁卡",
    "開通內部系統帳號",
    "擬定報到首日歡迎信",
    "寄送首日行程表給各主管",
  ];
  const [done, setDone] = useState(0);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1800);
    return () => window.clearTimeout(timer);
  }, [done]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button tone="quiet" size="compact" onClick={() => setDone(0)}>
        重新播放
      </Button>
      <Plan
        title="新進人員報到準備"
        style={{ justifySelf: "stretch" }}
        steps={items.map((text, index) => ({
          id: text,
          text,
          state: index < done ? "done" : index === done ? "running" : "waiting",
        }))}
      />
    </div>
  );
}`}};export{e as default};