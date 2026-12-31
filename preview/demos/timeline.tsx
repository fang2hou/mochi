import {
  FilePlus2,
  Flag,
  Gauge,
  UserRoundCheck,
  UserRoundPlus,
} from "lucide-react";
import { useState } from "react";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { DateLabel } from "../../registry/ui/date-label";
import { Input } from "../../registry/ui/input";
import { Prose } from "../../registry/ui/prose";
import { Surface } from "../../registry/ui/surface";
import { Timeline, TimelineItem } from "../../registry/ui/timeline";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "タイムライン", zh: "时间线", en: "Timeline" },
  group: "data",
};

export const texts = defineTexts({
  ja: {
    changelog: "更新履歴",
    v3Title: "エクスポートのバックグラウンド実行",
    v3a: "大きなファイルの準備中もそのまま作業を続けられます",
    v3b: "完了したエクスポートは7日間ダウンロードできます",
    v2Title: "請求書のリンク共有",
    v2a: "リンクごとに有効期限を設定できます",
    v1Title: "検索の高速化",
    v1a: "文字を入力するとすぐに結果が表示されます",
    comments: "返信付きのコメント",
    anna: "佐藤 美咲",
    ben: "高橋 健太",
    clara: "田中 彩",
    me: "鈴木 陽菜",
    comment1: "問3は一度に2つのことを聞いていますが、2問に分けませんか？",
    reply1: "たしかにそうですね。2つの設問に分けました。",
    comment2: "締切日が祝日に重なっているので、1日ずらしましょう。",
    reply: "返信",
    write: "返信を入力",
    post: "送信",
    history: "レコードの変更履歴",
    created: "がこの顧客を作成しました",
    owner: "が担当者を高橋 健太に変更しました",
    limit: "が与信枠を500万円に引き上げました",
    file: "が署名済みの契約書を添付しました",
    ticket: "サポートチケット",
    ask: "今朝から月次レポートをダウンロードできず、真っ白なページが開くだけです。",
    internal: "社内メモ",
    note: "他の2件のアカウントでも同じエラーが出ています。昨夜のアップデート以降に発生しています。",
    priority: "優先度が「高」に設定されました",
    answer:
      "原因を特定し、現在修正を進めております。正午までには再度ダウンロードできるようになります。",
    incident: "障害情報",
    resolved: "復旧済み",
    resolvedText: "30分間、サインインは正常に動作しています。",
    found: "原因特定",
    foundText:
      "期限切れの証明書によりサインインが妨げられており、現在差し替えを進めています。",
    looking: "調査中",
    lookingText: "一部のユーザーでサインインできない事象が発生しています。",
  },
  zh: {
    changelog: "更新日志",
    v3Title: "导出改为后台运行",
    v3a: "准备大文件时可以继续其他操作",
    v3b: "导出的文件会保留 7 天",
    v2Title: "支持通过链接分享账单",
    v2a: "每个链接都可以设置有效期",
    v1Title: "搜索速度提升",
    v1a: "输入时即刻显示结果",
    comments: "带回复的评论",
    anna: "林知夏",
    ben: "周明远",
    clara: "陈思琪",
    me: "沈嘉禾",
    comment1: "第 3 题同时问了两件事，要不要拆成两题？",
    reply1: "有道理，我已经拆成两道题了。",
    comment2: "截止日期正好遇上法定节假日，我们顺延一天吧。",
    reply: "回复",
    write: "写下回复",
    post: "发送",
    history: "记录变更历史",
    created: "创建了此客户",
    owner: "将负责人改为周明远",
    limit: "将信用额度提高到 50,000 元",
    file: "上传了已签署的合同",
    ticket: "客服工单",
    ask: "从今天早上开始月度报表一直无法下载，点开只有空白页。",
    internal: "内部",
    note: "另外 2 个账号也有同样报错，昨晚更新后开始出现。",
    priority: "优先级设为高",
    answer: "我们已定位原因并正在修复，中午前即可恢复下载。",
    incident: "状态页故障通报",
    resolved: "已恢复",
    resolvedText: "登录功能已恢复正常运行 30 分钟。",
    found: "已定位原因",
    foundText: "过期证书导致无法登录，我们正在更换证书。",
    looking: "排查中",
    lookingText: "部分用户目前无法登录。",
  },
  en: {
    changelog: "Changelog",
    v3Title: "Exports now run in the background",
    v3a: "You can keep working while a large file is prepared",
    v3b: "A finished export stays available for seven days",
    v2Title: "Invoices can be shared with a link",
    v2a: "Each link can have an expiration date",
    v1Title: "Search is faster",
    v1a: "Results now appear while you type",
    comments: "Comments with replies",
    anna: "Maya Reed",
    ben: "Sam Patel",
    clara: "Claire Brooks",
    me: "Alex Rivera",
    comment1: "Question three asks two things at once. Should we split it?",
    reply1: "Agreed, I split it into two questions.",
    comment2: "The closing date falls on a holiday. Let’s move it by a day.",
    reply: "Reply",
    write: "Write a reply",
    post: "Post",
    history: "Record history",
    created: "created this customer",
    owner: "changed the account owner to Sam Patel",
    limit: "raised the credit limit to $25,000",
    file: "attached the signed contract",
    ticket: "Support ticket",
    ask: "Since this morning the monthly report won’t download. Only a blank page opens.",
    internal: "Internal",
    note: "Same error in two other accounts, started with last night’s update.",
    priority: "Priority set to high",
    answer:
      "We found the cause and are fixing it. You’ll be able to download it again by noon.",
    incident: "Status page incident",
    resolved: "Resolved",
    resolvedText: "Sign-in has worked normally for 30 minutes.",
    found: "Cause found",
    foundText:
      "An expired certificate blocked sign-in, and we’re replacing it.",
    looking: "Investigating",
    lookingText: "Some people are unable to sign in.",
  },
});

function Changelog() {
  const t = useTexts(texts);
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        title={<h3>{t.v3Title}</h3>}
        at={<DateLabel at={new Date(2026, 11, 14).getTime()} size="small" />}
        trailing={<Badge leading={null}>3.2</Badge>}
      >
        <Prose size="compact">
          <ul>
            <li>{t.v3a}</li>
            <li>{t.v3b}</li>
          </ul>
        </Prose>
      </TimelineItem>
      <TimelineItem
        title={<h3>{t.v2Title}</h3>}
        at={<DateLabel at={new Date(2026, 11, 1).getTime()} size="small" />}
        trailing={<Badge leading={null}>3.1</Badge>}
      >
        <Prose size="compact">
          <ul>
            <li>{t.v2a}</li>
          </ul>
        </Prose>
      </TimelineItem>
      <TimelineItem
        title={<h3>{t.v1Title}</h3>}
        at={<DateLabel at={new Date(2026, 10, 12).getTime()} size="small" />}
        trailing={<Badge leading={null}>3.0</Badge>}
      >
        <Prose size="compact">
          <ul>
            <li>{t.v1a}</li>
          </ul>
        </Prose>
      </TimelineItem>
    </Timeline>
  );
}

function Comments() {
  const t = useTexts(texts);
  const [draft, setDraft] = useState("");
  const [answers, setAnswers] = useState<
    readonly { readonly text: string; readonly at: number }[]
  >([]);
  return (
    <div style={{ width: 520 }}>
      <Timeline line={false}>
        <TimelineItem
          by={t.anna}
          face="strawberry"
          at={new Date(2026, 11, 17, 10, 24).getTime()}
          replies={
            <>
              <TimelineItem
                by={t.ben}
                face="mugwort"
                at={new Date(2026, 11, 17, 11, 5).getTime()}
              >
                {t.reply1}
              </TimelineItem>
              {answers.map((answer) => (
                <TimelineItem
                  key={answer.at}
                  by={t.me}
                  face="plain"
                  at={answer.at}
                >
                  {answer.text}
                </TimelineItem>
              ))}
            </>
          }
        >
          {t.comment1}
        </TimelineItem>
        <TimelineItem
          by={t.clara}
          face="yuzu"
          at={new Date(2026, 11, 17, 14, 40).getTime()}
        >
          {t.comment2}
        </TimelineItem>
      </Timeline>
      <form
        style={{
          display: "flex",
          gap: "var(--space-4)",
          marginTop: "var(--space-12)",
        }}
        onSubmit={(event) => {
          event.preventDefault();
          if (draft.trim() === "") return;
          setAnswers([...answers, { text: draft.trim(), at: Date.now() }]);
          setDraft("");
        }}
      >
        <Input
          aria-label={t.write}
          placeholder={t.write}
          value={draft}
          onChange={(event) => setDraft(event.target.value)}
        />
        <Button type="submit" tone="secondary">
          {t.post}
        </Button>
      </form>
    </div>
  );
}

function History() {
  const t = useTexts(texts);
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        icon={FilePlus2}
        by={t.anna}
        title={t.file}
        at={new Date(2026, 11, 16, 16, 12).getTime()}
      />
      <TimelineItem
        icon={Gauge}
        by={t.clara}
        title={t.limit}
        at={new Date(2026, 11, 9, 9, 30).getTime()}
      />
      <TimelineItem
        icon={UserRoundCheck}
        by={t.clara}
        title={t.owner}
        at={new Date(2026, 10, 27, 13, 8).getTime()}
      />
      <TimelineItem
        icon={UserRoundPlus}
        by={t.anna}
        title={t.created}
        at={new Date(2026, 10, 24, 10, 45).getTime()}
      />
    </Timeline>
  );
}

function Ticket() {
  const t = useTexts(texts);
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        by={t.anna}
        face="strawberry"
        at={new Date(2026, 11, 17, 8, 52).getTime()}
        actions={
          <Button tone="secondary" size="compact">
            {t.reply}
          </Button>
        }
      >
        {t.ask}
      </TimelineItem>
      <TimelineItem
        icon={Flag}
        title={t.priority}
        at={new Date(2026, 11, 17, 8, 58).getTime()}
      />
      <TimelineItem
        by={t.ben}
        face="mugwort"
        at={new Date(2026, 11, 17, 9, 10).getTime()}
        trailing={<Badge>{t.internal}</Badge>}
      >
        <Surface
          tone="sunken"
          radius="control"
          style={{ padding: "var(--space-5) var(--space-6)" }}
        >
          {t.note}
        </Surface>
      </TimelineItem>
      <TimelineItem
        by={t.ben}
        face="mugwort"
        at={new Date(2026, 11, 17, 9, 24).getTime()}
      >
        {t.answer}
      </TimelineItem>
    </Timeline>
  );
}

function Incident() {
  const t = useTexts(texts);
  return (
    <Timeline style={{ width: 520 }}>
      <TimelineItem
        tone="success"
        title={t.resolved}
        at={new Date(2026, 11, 17, 11, 40).getTime()}
      >
        {t.resolvedText}
      </TimelineItem>
      <TimelineItem
        tone="warning"
        title={t.found}
        at={new Date(2026, 11, 17, 10, 55).getTime()}
      >
        {t.foundText}
      </TimelineItem>
      <TimelineItem
        tone="danger"
        title={t.looking}
        at={new Date(2026, 11, 17, 10, 32).getTime()}
      >
        {t.lookingText}
      </TimelineItem>
    </Timeline>
  );
}

export default function TimelineDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.changelog} of={Changelog} />
      <Example title={t.comments} of={Comments} />
      <Example title={t.history} of={History} />
      <Example title={t.ticket} of={Ticket} />
      <Example title={t.incident} of={Incident} />
    </Examples>
  );
}
