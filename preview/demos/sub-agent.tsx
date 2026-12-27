import { useEffect, useState } from "react";
import { Button } from "../../registry/ui/button";
import { SubAgent } from "../../registry/ui/sub-agent";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "サブエージェント", zh: "子 Agent", en: "Subagent" },
  group: "agents",
  order: 11,
};

export const texts = defineTexts({
  ja: {
    basic: "完了",
    basicNote:
      "完了すると報告を残して1行にまとまり、クリックすると展開できます。",
    open: "展開したまま表示",
    running: "作業中",
    failed: "失敗",
    scene: "手分けして調べる",
    again: "もう一度再生",
    venue: "会場担当",
    venueText: "40人が入れる会場を駅の近くで探す",
    collecting: "駅から歩いて10分以内の会場を集めています",
    collected: "駅から歩いて10分以内の会場を12件集めました",
    checking: "3月14日の空き状況を確認しています",
    checked: "3月14日に空いている会場を4件に絞りました",
    venueResult:
      "条件に合う会場は4件です。いちばん安いのは市民会館の第1会議室で、半日18,000円です。",
    lunch: "昼食担当",
    lunchText: "昼食の弁当を3社で比べる",
    looking: "40個から配達できる店を探しています",
    looked: "40個から配達できる店を3社見つけました",
    asking: "アレルギー対応を確認しています",
    asked: "アレルギー対応を確認しました",
    comparing: "1個あたりの値段を比べています",
    compared: "1個あたりの値段を比べました",
    lunchResult:
      "3社とも前日の正午まで個数を変更できます。卵と小麦を使わない弁当に対応しているのは1社だけでした。",
    material: "資料担当",
    materialText: "昨年の参加者アンケートをまとめる",
    searched: "共有フォルダを検索しました",
    locked: "アンケートの集計ファイルを開けませんでした",
    materialResult:
      "ファイルにパスワードが設定されています。作成者の木下さんにパスワードを確認できれば再開できます。",
  },
  zh: {
    basic: "已完成",
    basicNote: "任务完成后收起为一行摘要，点击可展开查看步骤和汇报。",
    open: "默认展开",
    running: "进行中",
    failed: "失败",
    scene: "并行执行",
    again: "重新播放",
    venue: "场地",
    venueText: "在地铁站附近找一个能坐 40 人的场地",
    collecting: "正在收集离地铁站步行 10 分钟以内的场地",
    collected: "找到 12 个离地铁站步行 10 分钟以内的场地",
    checking: "正在确认 3 月 14 日是否空闲",
    checked: "3 月 14 日空闲的还剩 4 个",
    venueResult:
      "符合条件的场地有 4 个，最便宜的是市民中心一号会议室，半天 900 元。",
    lunch: "餐食",
    lunchText: "比较三家公司的午餐盒饭",
    looking: "正在筛选能送 40 份工作餐的商家",
    looked: "找到三家可送 40 份工作餐的商家",
    asking: "正在确认能否按忌口备餐",
    asked: "确认了三家能否按忌口备餐",
    comparing: "正在比较每份的价格",
    compared: "比较了每份的价格",
    lunchResult:
      "三家都能在前一天中午前调整份数，只有一家能单做不含鸡蛋和小麦的餐盒。",
    material: "资料",
    materialText: "整理去年的参会反馈",
    searched: "在共享文件夹里找到了反馈表",
    locked: "反馈的汇总文件打不开",
    materialResult: "文件已加密，向孙晓雯拿到密码后即可继续处理。",
  },
  en: {
    basic: "Done",
    basicNote:
      "Finished subagents show their report and collapse the steps into an expandable row.",
    open: "Expanded",
    running: "Running",
    failed: "Failed",
    scene: "Multiple subagents",
    again: "Play again",
    venue: "Venue",
    venueText: "Find a room for 40 people close to the station",
    collecting: "Collecting venues within ten minutes of the station",
    collected: "Collected 12 venues within ten minutes of the station",
    checking: "Checking which are free on March 14",
    checked: "Four of them are free on March 14",
    venueResult:
      "Four venues fit. The cheapest is Room 1 at the community center, at $95 for half a day.",
    lunch: "Lunch",
    lunchText: "Compare boxed lunches from three caterers",
    looking: "Looking for caterers who deliver 40 lunches",
    looked: "Found three caterers who deliver 40 lunches",
    asking: "Asking how they handle allergies",
    asked: "Asked how they handle allergies",
    comparing: "Comparing the price of each lunch",
    compared: "Compared the price of each lunch",
    lunchResult:
      "All three allow headcount changes until noon the day before. Only one offers egg- and wheat-free options.",
    material: "Materials",
    materialText: "Summarize last year’s feedback forms",
    searched: "Found the forms in the shared folder",
    locked: "Couldn’t open last year’s feedback file",
    materialResult:
      "The file is password-protected. Emma created it last year and should be able to help.",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <SubAgent
      name={t.venue}
      text={t.venueText}
      state="done"
      durationMs={8700}
      steps={[
        { id: "collect", state: "done", text: t.collected, durationMs: 3400 },
        { id: "check", state: "done", text: t.checked, durationMs: 5300 },
      ]}
      result={t.venueResult}
      style={{ width: 560 }}
    />
  );
}

function HeldOpen() {
  const t = useTexts(texts);
  return (
    <SubAgent
      defaultOpen
      name={t.venue}
      text={t.venueText}
      state="done"
      durationMs={8700}
      result={t.venueResult}
      style={{ width: 560 }}
    />
  );
}

function Running() {
  const t = useTexts(texts);
  const [since] = useState(() => Date.now() - 4000);
  return (
    <SubAgent
      name={t.venue}
      text={t.venueText}
      state="running"
      since={since}
      steps={[
        { id: "collect", state: "done", text: t.collected, durationMs: 3400 },
        { id: "check", state: "running", text: t.checking },
      ]}
      style={{ width: 560 }}
    />
  );
}

function Failed() {
  const t = useTexts(texts);
  return (
    <SubAgent
      name={t.material}
      text={t.materialText}
      state="failed"
      durationMs={6100}
      steps={[
        { id: "search", state: "done", text: t.searched },
        { id: "open", state: "failed", text: t.locked },
      ]}
      result={t.materialResult}
      style={{ width: 560 }}
    />
  );
}

function Team() {
  const t = useTexts(texts);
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
        {t.again}
      </Button>
      <SubAgent
        key={`venue-${since}`}
        style={{ justifySelf: "stretch" }}
        name={t.venue}
        text={t.venueText}
        state={step < 2 ? "running" : "done"}
        since={since}
        durationMs={step < 2 ? undefined : 4000}
        steps={[
          {
            id: "collect",
            state: step < 1 ? "running" : "done",
            text: step < 1 ? t.collecting : t.collected,
          },
          {
            id: "check",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text: step < 2 ? t.checking : t.checked,
          },
        ]}
        result={step < 2 ? undefined : t.venueResult}
      />
      <SubAgent
        key={`lunch-${since}`}
        style={{ justifySelf: "stretch" }}
        name={t.lunch}
        text={t.lunchText}
        state={step < 3 ? "running" : "done"}
        since={since}
        durationMs={step < 3 ? undefined : 6000}
        steps={[
          {
            id: "look",
            state: step < 2 ? "running" : "done",
            text: step < 2 ? t.looking : t.looked,
          },
          {
            id: "ask",
            state: step < 1 ? "waiting" : step < 2 ? "running" : "done",
            text: step < 2 ? t.asking : t.asked,
          },
          {
            id: "compare",
            state: step < 2 ? "waiting" : step < 3 ? "running" : "done",
            text: step < 3 ? t.comparing : t.compared,
          },
        ]}
        result={step < 3 ? undefined : t.lunchResult}
      />
    </div>
  );
}

export default function SubAgentDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.open} of={HeldOpen} />
      <Example title={t.running} of={Running} />
      <Example title={t.failed} of={Failed} />
      <Example title={t.scene} of={Team} />
    </Examples>
  );
}
