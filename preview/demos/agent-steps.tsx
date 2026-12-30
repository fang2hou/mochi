import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { CodeCommand } from "../../registry/ui/code-block";
import { AgentSteps, AgentStepList } from "../../registry/ui/agent-steps";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: {
    ja: "エージェントの実行ログ",
    zh: "Agent 执行记录",
    en: "Agent activity log",
  },
  group: "agents",
};

export const texts = defineTexts({
  ja: {
    basic: "完了したステップ",
    basicNote: "1行にまとまり、クリックすると各ステップを展開できます。",
    running: "作業中",
    failed: "失敗",
    list: "ステップの一覧",
    listNote: "カードなど、すでに見出しがある枠の中に並べるときに使います。",
    scene: "実行から完了まで",
    again: "もう一度再生",
    export: "11月分の請求書を出力しました",
    compare: "入金記録と1件ずつ照合しました",
    comparing: "入金記録と1件ずつ照合しています",
    find: "支払期日を過ぎた請求書を3件見つけました",
    finding: "支払期日を過ぎた請求書を探しています",
    looked: "顧客台帳で取引先の担当者を確認しました",
    drafted: "支払いをお願いするメールの下書きを作成しました",
    lookup: "取引先ごとの担当者を調べます",
    lost: "取引先ごとの担当者を調べられませんでした",
    draft: "支払いをお願いするメールの下書きを作成します",
    found:
      "請求書は全部で128件あり、そのうち125件は入金を確認できました。残りの3件は、期日を30日以上過ぎています。",
    noAccess:
      "顧客台帳の閲覧権限がありません。管理者に権限を申請すると、ここから再開できます。",
  },
  zh: {
    basic: "已完成",
    basicNote: "完成后自动收起为一行，点击可展开查看步骤。",
    running: "进行中",
    failed: "失败",
    list: "只显示步骤列表",
    listNote: "适合外层容器已经有标题的场景。",
    scene: "完整运行过程",
    again: "重新播放",
    export: "导出了 11 月的发票",
    compare: "逐笔核对了到账记录",
    comparing: "正在逐笔核对到账记录",
    find: "发现有 3 张发票已经逾期",
    finding: "正在找出逾期的发票",
    looked: "在客户档案里查到了对应联系人",
    drafted: "写好了提醒付款的邮件草稿",
    lookup: "查询这几家客户的联系人",
    lost: "未能查到客户联系人",
    draft: "起草提醒付款的邮件",
    found:
      "一共 128 张发票，其中 125 张已经确认到账，剩下 3 张逾期都超过了 30 天。",
    noAccess: "没有客户档案的查看权限，联系管理员开通后即可从这一步继续。",
  },
  en: {
    basic: "Completed",
    basicNote:
      "Finished runs collapse to a summary row that expands when clicked.",
    running: "Running",
    failed: "Failed",
    list: "Step list only",
    listNote:
      "Render the step list on its own when the surrounding container already has a header.",
    scene: "Live run",
    again: "Play again",
    export: "Exported November invoices",
    compare: "Compared each invoice with received payments",
    comparing: "Comparing each invoice with received payments",
    find: "Found three overdue invoices",
    finding: "Checking for overdue invoices",
    looked: "Looked up customer contacts",
    drafted: "Drafted a payment reminder email",
    lookup: "Look up customer contacts",
    lost: "Couldn’t look up customer contacts",
    draft: "Draft a payment reminder email",
    found:
      "125 of 128 invoices are paid. The remaining three are over 30 days overdue.",
    noAccess:
      "I don’t have permission to view customer records. Once an admin grants access, I can pick up right from here.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={38_000}
      steps={[
        {
          id: "export",
          state: "done",
          text: t.export,
          durationMs: 6200,
          detail: (
            <CodeCommand command="ledger export invoices --month 2026-11" />
          ),
        },
        { id: "compare", state: "done", text: t.compare, durationMs: 14_300 },
        {
          id: "find",
          state: "done",
          text: t.find,
          durationMs: 4100,
          detail: t.found,
        },
        { id: "lookup", state: "done", text: t.looked, durationMs: 7600 },
        { id: "draft", state: "done", text: t.drafted, durationMs: 5800 },
      ]}
    />
  );
}

function Running() {
  const t = useTexts(texts);
  const [since] = useState(() => Date.now() - 24_000);
  return (
    <AgentSteps
      style={{ width: 560 }}
      since={since}
      steps={[
        { id: "export", state: "done", text: t.export, durationMs: 6200 },
        { id: "compare", state: "running", text: t.comparing },
        { id: "lookup", state: "waiting", text: t.lookup },
      ]}
    />
  );
}

function Failed() {
  const t = useTexts(texts);
  return (
    <AgentSteps
      style={{ width: 560 }}
      durationMs={24_600}
      steps={[
        { id: "export", state: "done", text: t.export, durationMs: 6200 },
        { id: "lookup", state: "failed", text: t.lost, detail: t.noAccess },
        { id: "draft", state: "waiting", text: t.draft },
      ]}
    />
  );
}

function ListOnly() {
  const t = useTexts(texts);
  return (
    <AgentStepList
      style={{ width: 560 }}
      steps={[
        { id: "export", state: "done", text: t.export, durationMs: 6200 },
        { id: "compare", state: "running", text: t.comparing },
        { id: "draft", state: "waiting", text: t.draft },
      ]}
    />
  );
}

function AtWork() {
  const t = useTexts(texts);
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
        {t.again}
      </Button>
      <AgentSteps
        key={since}
        style={{ justifySelf: "stretch" }}
        since={since}
        durationMs={done === 5 ? 8500 : undefined}
        steps={[
          { id: "export", state: stateOf(0), text: t.export },
          {
            id: "compare",
            state: stateOf(1),
            text: done > 1 ? t.compare : t.comparing,
          },
          {
            id: "find",
            state: stateOf(2),
            text: done > 2 ? t.find : t.finding,
          },
          {
            id: "lookup",
            state: stateOf(3),
            text: done > 3 ? t.looked : t.lookup,
          },
          {
            id: "draft",
            state: stateOf(4),
            text: done > 4 ? t.drafted : t.draft,
          },
        ]}
      />
    </div>
  );
}

export default function AgentStepsDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.running} of={Running} />
      <Example title={t.failed} of={Failed} />
      <Example title={t.list} note={t.listNote} of={ListOnly} />
      <Example title={t.scene} of={AtWork} />
    </Examples>
  );
}
