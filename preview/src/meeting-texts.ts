import type { Script } from "./chat-script";
import { defineTexts } from "./define-texts";
import type { PersonId } from "./meeting-times";

export interface MeetingTexts {
  readonly title: string;
  readonly note: string;
  readonly ask: string;
  readonly subject: string;
  readonly people: Readonly<
    Record<
      PersonId,
      {
        readonly name: string;
        // As colleagues call the person, for a narrow column.
        readonly short: string;
        readonly place: string;
      }
    >
  >;
  // How many minutes the clocks of `far` go ahead of those here, or behind them.
  readonly offset: number;
  // At the head of a narrow column.
  readonly farShort: string;
  readonly length: string;
  readonly proposals: string;
  readonly best: string;
  readonly straight: (name: string) => string;
  readonly early: (name: string, time: string) => string;
  readonly send: string;
  readonly sendNote: string;
  readonly without: (names: string) => string;
  readonly sent: string;
  readonly taken: (name: string) => string;
  readonly takenNote: (next: string) => string;
  readonly take: (time: string) => string;
  readonly update: string;
  readonly updateNote: string;
  readonly updated: string;
  readonly answers: string;
  readonly declined: string;
  readonly scripts: Readonly<Record<string, Script>>;
}

export const meetingTexts = defineTexts<MeetingTexts>({
  ja: {
    title: "日程調整",
    note: "5人分のカレンダーと2つのタイムゾーンから、全員が集まれる1時間を見つけます。見えるのは空いているかどうかだけで、予定の中身は表示されません。",
    ask: "来週、佐藤さん、鈴木さん、高橋さん、渡辺さんとリリース前のレビューを1時間入れたいです。渡辺さんはベルリンにいます。",
    subject: "リリース前レビュー",
    people: {
      me: { name: "あなた", short: "あなた", place: "東京" },
      a: { name: "佐藤 美咲", short: "佐藤", place: "東京" },
      b: { name: "鈴木 健太", short: "鈴木", place: "東京" },
      c: { name: "高橋 直樹", short: "高橋", place: "東京" },
      far: { name: "渡辺 遥", short: "渡辺", place: "ベルリン" },
    },
    offset: -480,
    farShort: "ベルリン",
    length: "所要時間",
    proposals: "候補の日時",
    best: "全員空いており、9:00前の参加もありません",
    straight: (name) =>
      `全員空いていますが、${name}さんは直前まで別の予定があります`,
    early: (name, time) =>
      `全員空いていますが、${name}さんの現地時刻は${time}です`,
    send: "4人に招待を送る",
    sendNote: "すぐにメールで招待が届きます。",
    without: (names) => `${names}は参加できません。`,
    sent: "招待を送信済み",
    taken: (name) => `${name}さんに別の予定が入りました`,
    takenNote: (next) =>
      `招待はまだ送信されていません。次の候補は${next}です。`,
    take: (time) => `${time}にする`,
    update: "4人に新しい日時を送る",
    updateNote: "送信済みの招待が更新され、2通目は届きません。",
    updated: "新しい日時を送信済み",
    answers: "回答状況",
    declined: "前半30分しか出られません",
    scripts: {
      "来週、佐藤さん、鈴木さん、高橋さん、渡辺さんとリリース前のレビューを1時間入れたいです。渡辺さんはベルリンにいます。":
        {
          steps: [
            {
              plan: "5人分のカレンダーの空き時間を確認しています",
              result: "5人分のカレンダーを照合しました",
              detail: "空き状況のみを取得し、予定の件名は読み取りません。",
              ms: 2200,
            },
            {
              plan: "ベルリンとの時差を計算しています",
              result: "ベルリンの勤務時間を反映しました",
              ms: 1300,
            },
          ],
          text: "全員が空いている1時間枠は数か所だけです。最初の候補がいちばん無理がありません。カレンダー上をクリックやドラッグして別の時間を選ぶこともできます。",
          work: { kind: "meeting" },
        },
      sent: {
        text: "**{when}** で招待を送りました。出欠の回答はここに届きます。",
        work: {
          kind: "answers",
          given: { start: "{start}", taken: "{taken}" },
          isResult: true,
        },
      },
      answered: {
        text: "3人が参加で回答しました。高橋さんは最初の30分だけ出られるそうです。1時間のままにしますか？",
        next: ["30分で十分です"],
      },
      "30分で十分です": {
        steps: [
          {
            plan: "30分で空いている枠を探しています",
            result: "選べる枠が増えました",
            ms: 1400,
          },
        ],
        text: "30分にすると、今の時間のまま高橋さんも最後まで参加できます。時間を動かしたい場合は、新しく空いた枠も選べます。",
        work: {
          kind: "meeting",
          without: ["half"],
          given: { start: "{start}", taken: "{taken}" },
        },
      },
      updated: {
        text: "新しい日時を **{when}** で送信しました。",
        work: {
          kind: "answers",
          without: ["half"],
          given: { start: "{start}", taken: "{taken}" },
          isResult: true,
        },
      },
      settled: {
        text: "4人全員が参加で回答し、全員のカレンダーにレビューが入りました。",
      },
    },
  },
  zh: {
    title: "约会议时间",
    note: "五份日历、两个时区，找出大家都能参加的一小时。只显示忙闲状态，不暴露任何日程内容。",
    ask: "帮我约一下下周上线复盘会的时间，1 小时，叫上知夏、周雯、宇航和顾言，顾言在柏林。",
    subject: "上线复盘会",
    people: {
      me: { name: "你", short: "你", place: "上海" },
      a: { name: "林知夏", short: "知夏", place: "上海" },
      b: { name: "周雯", short: "周雯", place: "上海" },
      c: { name: "陈宇航", short: "宇航", place: "上海" },
      far: { name: "顾言", short: "顾言", place: "柏林" },
    },
    offset: -420,
    farShort: "柏林",
    length: "时长",
    proposals: "建议时段",
    best: "全员有空，且无人早于 9:00",
    straight: (name) => `全员有空，${name}刚结束上一场会`,
    early: (name, time) => `全员有空，但${name}那边是 ${time}`,
    send: "向 4 人发送邀请",
    sendNote: "邀请会立即通过邮件发出。",
    without: (names) => `${names}无法参加。`,
    sent: "邀请已发送",
    taken: (name) => `${name}的这个时段刚被别人约走`,
    takenNote: (next) => `邀请尚未发出。下一个合适的时段是 ${next}。`,
    take: (time) => `改用 ${time}`,
    update: "向 4 人发送新时间",
    updateNote: "直接更新原有邀请，不会重复发送第二封。",
    updated: "新时间已发送",
    answers: "参会回复",
    declined: "半小时后我得先走",
    scripts: {
      "帮我约一下下周上线复盘会的时间，1 小时，叫上知夏、周雯、宇航和顾言，顾言在柏林。":
        {
          steps: [
            {
              plan: "正在查询 5 份日历的空闲时段",
              result: "已比对 5 份日历",
              detail: "仅读取忙闲状态，不包含日程标题。",
              ms: 2200,
            },
            {
              plan: "正在换算柏林时差",
              result: "已结合柏林工作时间筛选",
              ms: 1300,
            },
          ],
          text: "下周五个人都有空的整点时段不多，建议选第一个。你也可以在日历上点击或拖拽改选其他时间。",
          work: { kind: "meeting" },
        },
      sent: {
        text: "**{when}** 的会议邀请已发出，大家的回复会实时显示在下面。",
        work: {
          kind: "answers",
          given: { start: "{start}", taken: "{taken}" },
          isResult: true,
        },
      },
      answered: {
        text: "已有三位接受邀请。陈宇航只能参加前半小时，要维持一小时不变吗？",
        next: ["30 分钟够了"],
      },
      "30 分钟够了": {
        steps: [
          {
            plan: "正在按半小时重新查找时段",
            result: "找到更多可选空闲时段",
            ms: 1400,
          },
        ],
        text: "改成 30 分钟的话，就用刚才的时间，陈宇航也能全程参加。另外还多出几个可选时段，想挪时间也可以选。",
        work: {
          kind: "meeting",
          without: ["half"],
          given: { start: "{start}", taken: "{taken}" },
        },
      },
      updated: {
        text: "新时间已发出：**{when}**。",
        work: {
          kind: "answers",
          without: ["half"],
          given: { start: "{start}", taken: "{taken}" },
          isResult: true,
        },
      },
      settled: { text: "四位都已接受，复盘会已写入所有人的日历。" },
    },
  },
  en: {
    title: "Find a time",
    note: "Five calendars across two time zones to find one hour that works. You see who is free, never what they are doing.",
    ask: "Can you find an hour next week for the launch review with Priya, Grace, Daniel, and Mateo? Mateo is in San Francisco.",
    subject: "Launch review",
    people: {
      me: { name: "You", short: "You", place: "New York" },
      a: { name: "Priya Shah", short: "Priya", place: "New York" },
      b: { name: "Grace Miller", short: "Grace", place: "New York" },
      c: { name: "Daniel Brooks", short: "Daniel", place: "New York" },
      far: { name: "Mateo Reyes", short: "Mateo", place: "San Francisco" },
    },
    offset: -180,
    farShort: "SF",
    length: "Duration",
    proposals: "Suggested times",
    best: "Everyone is free, nobody starts before 9:00",
    straight: (name) =>
      `Everyone is free, ${name} comes straight from another meeting`,
    early: (name, time) => `Everyone is free, but it’s ${time} for ${name}`,
    send: "Send invite to 4 people",
    sendNote: "Email invites go out right away.",
    without: (names) => `${names} can’t make it.`,
    sent: "Invite sent",
    taken: (name) => `${name} was just booked for this slot`,
    takenNote: (next) => `No invite went out. The next best time is ${next}.`,
    take: (time) => `Switch to ${time}`,
    update: "Send new time to 4 people",
    updateNote: "Updates the existing invite instead of sending a second one.",
    updated: "New time sent",
    answers: "Responses",
    declined: "I need to leave after 30 minutes",
    scripts: {
      "Can you find an hour next week for the launch review with Priya, Grace, Daniel, and Mateo? Mateo is in San Francisco.":
        {
          steps: [
            {
              plan: "Checking 5 calendars for open slots",
              result: "Compared 5 calendars",
              detail: "Free or busy blocks only, no event titles.",
              ms: 2200,
            },
            {
              plan: "Aligning with San Francisco hours",
              result: "Factored in working hours in San Francisco",
              ms: 1300,
            },
          ],
          text: "Only a few one-hour windows work for all five of you. I’d go with the first option, or you can click or drag anywhere on the grid to pick another time.",
          work: { kind: "meeting" },
        },
      sent: {
        text: "Sent the invite for **{when}**. Responses will show up here.",
        work: {
          kind: "answers",
          given: { start: "{start}", taken: "{taken}" },
          isResult: true,
        },
      },
      answered: {
        text: "Three people accepted, and Daniel can stay for the first 30 minutes. Want to keep it at an hour?",
        next: ["30 minutes is enough"],
      },
      "30 minutes is enough": {
        steps: [
          {
            plan: "Checking 30-minute slots",
            result: "Found more open times",
            ms: 1400,
          },
        ],
        text: "At 30 minutes, Daniel can stay for the whole meeting in your current slot. More times open up too if you’d rather move it.",
        work: {
          kind: "meeting",
          without: ["half"],
          given: { start: "{start}", taken: "{taken}" },
        },
      },
      updated: {
        text: "Sent the updated time: **{when}**.",
        work: {
          kind: "answers",
          without: ["half"],
          given: { start: "{start}", taken: "{taken}" },
          isResult: true,
        },
      },
      settled: {
        text: "All four accepted. The review is on everyone’s calendar.",
      },
    },
  },
});
