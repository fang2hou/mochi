var e={texts:{basic:`已完成`,basicNote:`執行完成後會自動收合成摘要列，點擊即可展開明細。`,running:`執行中`,failed:`執行失敗`,list:`僅顯示步驟清單`,listNote:`外層容器已有標題時，可單獨渲染步驟清單。`,scene:`即時執行過程`,again:`重新播放`,export:`已匯出 11 月應收發票`,compare:`已逐筆比對發票與入帳紀錄`,comparing:`正在逐筆比對發票與入帳紀錄`,find:`找出 3 筆逾期未付發票`,finding:`正在檢查逾期未付發票`,looked:`已查詢客戶聯絡窗口`,drafted:`已擬好催款提醒信`,lookup:`查詢客戶聯絡窗口`,lost:`無法查詢客戶聯絡窗口`,draft:`擬定催款提醒信`,found:`128 筆發票中已有 125 筆入帳，其餘 3 筆已逾期超過 30 天。`,noAccess:`目前沒有查看客戶資料的權限，待管理員開通後即可從這裡繼續執行。`},code:{basic:`import { CodeCommand } from "./ui/code-block";
import { AgentSteps } from "./ui/agent-steps";

export function Basic() {
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={38_000}
      steps={[
        {
          id: "export",
          state: "done",
          text: "已匯出 11 月應收發票",
          durationMs: 6200,
          detail: (
            <CodeCommand command="ledger export invoices --month 2026-11" />
          ),
        },
        {
          id: "compare",
          state: "done",
          text: "已逐筆比對發票與入帳紀錄",
          durationMs: 14_300,
        },
        {
          id: "find",
          state: "done",
          text: "找出 3 筆逾期未付發票",
          durationMs: 4100,
          detail: "128 筆發票中已有 125 筆入帳，其餘 3 筆已逾期超過 30 天。",
        },
        {
          id: "lookup",
          state: "done",
          text: "已查詢客戶聯絡窗口",
          durationMs: 7600,
        },
        {
          id: "draft",
          state: "done",
          text: "已擬好催款提醒信",
          durationMs: 5800,
        },
      ]}
    />
  );
}`,running:`import { useState } from "react";
import { AgentSteps } from "./ui/agent-steps";

export function Running() {
  const [since] = useState(() => Date.now() - 24_000);
  return (
    <AgentSteps
      style={{ width: 560 }}
      since={since}
      steps={[
        {
          id: "export",
          state: "done",
          text: "已匯出 11 月應收發票",
          durationMs: 6200,
        },
        { id: "compare", state: "running", text: "正在逐筆比對發票與入帳紀錄" },
        { id: "lookup", state: "waiting", text: "查詢客戶聯絡窗口" },
      ]}
    />
  );
}`,failed:`import { AgentSteps } from "./ui/agent-steps";

export function Failed() {
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={24_600}
      steps={[
        {
          id: "export",
          state: "done",
          text: "已匯出 11 月應收發票",
          durationMs: 6200,
        },
        {
          id: "lookup",
          state: "failed",
          text: "無法查詢客戶聯絡窗口",
          detail:
            "目前沒有查看客戶資料的權限，待管理員開通後即可從這裡繼續執行。",
        },
        { id: "draft", state: "waiting", text: "擬定催款提醒信" },
      ]}
    />
  );
}`,"list-only":`import { AgentStepList } from "./ui/agent-steps";

export function ListOnly() {
  return (
    <AgentStepList
      style={{ width: 560 }}
      steps={[
        {
          id: "export",
          state: "done",
          text: "已匯出 11 月應收發票",
          durationMs: 6200,
        },
        { id: "compare", state: "running", text: "正在逐筆比對發票與入帳紀錄" },
        { id: "draft", state: "waiting", text: "擬定催款提醒信" },
      ]}
    />
  );
}`,"at-work":`import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { AgentSteps } from "./ui/agent-steps";

export function AtWork() {
  const [done, setDone] = useState(0);
  const [since, setSince] = useState(Date.now);
  useEffect(() => {
    if (done === 5) return undefined;
    const timer = window.setTimeout(() => setDone(done + 1), 1700);
    return () => window.clearTimeout(timer);
  }, [done]);
  const stateOf = (index: number) =>
    index < done ? "done" : index === done ? "running" : "waiting";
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
          setDone(0);
          setSince(Date.now());
        }}
      >
        重新播放
      </Button>
      <AgentSteps
        key={since}
        style={{ justifySelf: "stretch" }}
        since={since}
        durationMs={done === 5 ? 8500 : undefined}
        steps={[
          { id: "export", state: stateOf(0), text: "已匯出 11 月應收發票" },
          {
            id: "compare",
            state: stateOf(1),
            text:
              done > 1
                ? "已逐筆比對發票與入帳紀錄"
                : "正在逐筆比對發票與入帳紀錄",
          },
          {
            id: "find",
            state: stateOf(2),
            text: done > 2 ? "找出 3 筆逾期未付發票" : "正在檢查逾期未付發票",
          },
          {
            id: "lookup",
            state: stateOf(3),
            text: done > 3 ? "已查詢客戶聯絡窗口" : "查詢客戶聯絡窗口",
          },
          {
            id: "draft",
            state: stateOf(4),
            text: done > 4 ? "已擬好催款提醒信" : "擬定催款提醒信",
          },
        ]}
      />
    </div>
  );
}`}};export{e as default};