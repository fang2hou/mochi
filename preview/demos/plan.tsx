import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { Plan } from "../../registry/ui/plan";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "実行計画", zh: "执行计划", en: "Plan" },
  group: "agents",
  order: 12,
};

export const texts = defineTexts({
  ja: {
    basic: "開始前",
    basicNote: "見出しをクリックすると手順を折りたためます。",
    stuck: "中断",
    finished: "完了後",
    finishedNote: "折りたたむと完了数だけが表示されます。",
    named: "見出しの変更",
    scene: "開始から完了まで",
    again: "もう一度再生",
    title: "新入社員を迎える準備",
    check: "新入社員3名の配属先と初日の予定を確認する",
    order: "パソコンと入館証を総務部に申し込む",
    account: "社内システムのアカウントを用意する",
    mail: "初日の案内メールを書く",
    tell: "配属先の上司に当日の流れを伝える",
    missing:
      "1名分の社員番号がまだ発番されていません。人事部で決まり次第、作業を再開します。",
  },
  zh: {
    basic: "待执行",
    basicNote: "开始前先列出全部计划步骤，点击标题可收起列表。",
    stuck: "遇到阻碍",
    finished: "已完成",
    finishedNote:
      "设为 defaultOpen={false} 时初始收起，只显示完成进度，点击后再展开。",
    named: "自定义标题",
    scene: "逐步执行",
    again: "重新播放",
    title: "新同事入职准备",
    check: "确认三位新同事的部门和第一天的安排",
    order: "向行政部申请电脑和门禁卡",
    account: "开通公司内部系统的账号",
    mail: "写第一天的说明邮件",
    tell: "把报到当天的安排发给相关主管",
    missing: "还有一位新同事没分配工号，等人事部确认后就能继续开通。",
  },
  en: {
    basic: "Before starting",
    basicNote:
      "The plan lists upcoming tasks up front, and clicking the header collapses it.",
    stuck: "Blocked",
    finished: "Completed",
    finishedNote:
      "Pass defaultOpen={false} to show only the progress line until the user expands it.",
    named: "Custom title",
    scene: "Step-by-step execution",
    again: "Play again",
    title: "New hire onboarding",
    check: "Confirm team assignments for all three new hires",
    order: "Request laptops and badges from workplace ops",
    account: "Set up accounts in internal tools",
    mail: "Draft day-one welcome email",
    tell: "Send day-one schedule to managers",
    missing:
      "Waiting on HR to issue an employee ID for one of the new hires. I’ll finish their account setup as soon as it’s ready.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Plan
      style={{ width: 560 }}
      steps={[
        { id: "check", state: "waiting", text: t.check },
        { id: "order", state: "waiting", text: t.order },
        { id: "account", state: "waiting", text: t.account },
      ]}
    />
  );
}

function Stuck() {
  const t = useTexts(texts);
  return (
    <Plan
      title={t.title}
      style={{ width: 560 }}
      steps={[
        { id: "check", state: "done", text: t.check },
        { id: "order", state: "done", text: t.order },
        { id: "account", state: "failed", text: t.account, detail: t.missing },
        { id: "mail", state: "waiting", text: t.mail },
        { id: "tell", state: "waiting", text: t.tell },
      ]}
    />
  );
}

function Finished() {
  const t = useTexts(texts);
  return (
    <Plan
      title={t.title}
      defaultOpen={false}
      style={{ width: 560 }}
      steps={[
        { id: "check", state: "done", text: t.check },
        { id: "order", state: "done", text: t.order },
        { id: "account", state: "done", text: t.account },
        { id: "mail", state: "done", text: t.mail },
        { id: "tell", state: "done", text: t.tell },
      ]}
    />
  );
}

function WithTitle() {
  const t = useTexts(texts);
  return (
    <Plan
      title={t.title}
      style={{ width: 560 }}
      steps={[
        { id: "check", state: "done", text: t.check },
        { id: "order", state: "running", text: t.order },
        { id: "account", state: "waiting", text: t.account },
      ]}
    />
  );
}

function AtWork() {
  const t = useTexts(texts);
  const items = [t.check, t.order, t.account, t.mail, t.tell];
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
        {t.again}
      </Button>
      <Plan
        title={t.title}
        style={{ justifySelf: "stretch" }}
        steps={items.map((text, index) => ({
          id: text,
          text,
          state: index < done ? "done" : index === done ? "running" : "waiting",
        }))}
      />
    </div>
  );
}

export default function PlanDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.named} of={WithTitle} />
      <Example title={t.stuck} of={Stuck} />
      <Example title={t.finished} note={t.finishedNote} of={Finished} />
      <Example title={t.scene} of={AtWork} />
    </Examples>
  );
}
