var e={texts:{basic:`已完成`,basicNote:`子 Agent 完成後會顯示結論報告，並將執行步驟收合為可展開的一列。`,open:`保持展開`,running:`執行中`,failed:`執行失敗`,scene:`多個子 Agent 協作`,again:`重新播放`,venue:`場地`,venueText:`尋找車站附近可容納 40 人的會議空間`,collecting:`正在蒐集車站步行 10 分鐘內的場地`,collected:`已找到 12 個車站步行 10 分鐘內的場地`,checking:`正在確認 3月14日有空的場地`,checked:`其中 4 個場地 3月14日有空`,venueResult:`共有 4 個場地符合需求，最划算的是活動中心第 1 會議室，半天租金 3,000 元。`,lunch:`午餐`,lunchText:`比較 3 家便當外送廠商`,looking:`正在尋找可外送 40 個便當的廠商`,looked:`已找到 3 家可外送 40 個便當的廠商`,asking:`正在詢問過敏原客製方式`,asked:`已確認過敏原客製方式`,comparing:`正在比較各家便當單價`,compared:`已比較各家便當單價`,lunchResult:`3 家都可以在前一天中午前調整數量，其中只有 1 家提供無蛋、無麩質餐點。`,material:`資料整理`,materialText:`彙整去年的活動回饋問卷`,searched:`已在共用資料夾找到問卷檔案`,locked:`無法開啟去年的回饋問卷檔`,materialResult:`檔案設有密碼保護。這份檔案去年是由許雅筑建立的，可以請她協助開啟。`},code:{basic:`import { Subagent } from "./ui/sub-agent";

export function Basic() {
  return (
    <Subagent
      name="場地"
      text="尋找車站附近可容納 40 人的會議空間"
      state="done"
      durationMs={8700}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "已找到 12 個車站步行 10 分鐘內的場地",
          durationMs: 3400,
        },
        {
          id: "check",
          state: "done",
          text: "其中 4 個場地 3月14日有空",
          durationMs: 5300,
        },
      ]}
      result="共有 4 個場地符合需求，最划算的是活動中心第 1 會議室，半天租金 3,000 元。"
      style={{ width: 560 }}
    />
  );
}`,"held-open":`import { Subagent } from "./ui/sub-agent";

export function HeldOpen() {
  return (
    <Subagent
      defaultOpen
      name="場地"
      text="尋找車站附近可容納 40 人的會議空間"
      state="done"
      durationMs={8700}
      result="共有 4 個場地符合需求，最划算的是活動中心第 1 會議室，半天租金 3,000 元。"
      style={{ width: 560 }}
    />
  );
}`,running:`import { useState } from "react";
import { Subagent } from "./ui/sub-agent";

export function Running() {
  const [since] = useState(() => Date.now() - 4000);
  return (
    <Subagent
      name="場地"
      text="尋找車站附近可容納 40 人的會議空間"
      state="running"
      since={since}
      steps={[
        {
          id: "collect",
          state: "done",
          text: "已找到 12 個車站步行 10 分鐘內的場地",
          durationMs: 3400,
        },
        { id: "check", state: "running", text: "正在確認 3月14日有空的場地" },
      ]}
      style={{ width: 560 }}
    />
  );
}`,failed:`import { Subagent } from "./ui/sub-agent";

export function Failed() {
  return (
    <Subagent
      name="資料整理"
      text="彙整去年的活動回饋問卷"
      state="failed"
      durationMs={6100}
      steps={[
        { id: "search", state: "done", text: "已在共用資料夾找到問卷檔案" },
        { id: "open", state: "failed", text: "無法開啟去年的回饋問卷檔" },
      ]}
      result="檔案設有密碼保護。這份檔案去年是由許雅筑建立的，可以請她協助開啟。"
      style={{ width: 560 }}
    />
  );
}`,team:`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Subagent } from "./ui/sub-agent";

export function Team() {
  const [step, setStep] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (step === 3) return undefined;
    const timer = window.setTimeout(() => setStep(step + 1), 2000);
    return () => window.clearTimeout(timer);
  }, [step]);
  return (
    <div
      style={{
        display: "grid",
        gap: "var(--space-5)",
        justifyItems: "start",
        width: 560,
      }}
    >
      <Button
        tone="quiet"
        size="compact"
        onClick={() => {
          setStep(0);
          setSince(Date.now());
        }}
      >
        重新播放
      </Button>
      <Subagent
        key={\`venue-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="場地"
        text="尋找車站附近可容納 40 人的會議空間"
        state={step < 2 ? "running" : "done"}
        since={since}
        durationMs={step < 2 ? undefined : 4000}
        steps={[
          {
            id: "collect",
            state: step < 1 ? "running" : "done",
            text:
              step < 1
                ? "正在蒐集車站步行 10 分鐘內的場地"
                : "已找到 12 個車站步行 10 分鐘內的場地",
          },
          {
            id: "check",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text:
              step < 2
                ? "正在確認 3月14日有空的場地"
                : "其中 4 個場地 3月14日有空",
          },
        ]}
        result={
          step < 2
            ? undefined
            : "共有 4 個場地符合需求，最划算的是活動中心第 1 會議室，半天租金 3,000 元。"
        }
      />
      <Subagent
        key={\`lunch-\${since}\`}
        style={{ justifySelf: "stretch" }}
        name="午餐"
        text="比較 3 家便當外送廠商"
        state={step < 3 ? "running" : "done"}
        since={since}
        durationMs={step < 3 ? undefined : 6000}
        steps={[
          {
            id: "look",
            state: step < 2 ? "running" : "done",
            text:
              step < 2
                ? "正在尋找可外送 40 個便當的廠商"
                : "已找到 3 家可外送 40 個便當的廠商",
          },
          {
            id: "ask",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text: step < 2 ? "正在詢問過敏原客製方式" : "已確認過敏原客製方式",
          },
          {
            id: "compare",
            state: step < 2 ? "waiting" : step < 3 ? "running" : "done",
            text: step < 3 ? "正在比較各家便當單價" : "已比較各家便當單價",
          },
        ]}
        result={
          step < 3
            ? undefined
            : "3 家都可以在前一天中午前調整數量，其中只有 1 家提供無蛋、無麩質餐點。"
        }
      />
    </div>
  );
}`}};export{e as default};