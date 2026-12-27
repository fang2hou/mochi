import type { FurtherTexts } from "../../src/define-texts";

export default {
  meetingTexts: {
    title: "喬會議時間",
    note: "五份行事曆、兩個時區，找出大家都有空的一小時。只顯示誰有空，不公開任何私人行程。",
    ask: "幫我找下週一小時開上線檢討會，找雅婷、冠宇、哲維和子軒，子軒人在柏林。",
    subject: "上線檢討會",
    people: {
      me: { name: "你", short: "你", place: "台北" },
      a: { name: "陳雅婷", short: "雅婷", place: "台北" },
      b: { name: "林冠宇", short: "冠宇", place: "台北" },
      c: { name: "張哲維", short: "哲維", place: "台北" },
      far: { name: "周子軒", short: "子軒", place: "柏林" },
    },
    offset: -420,
    farShort: "柏林",
    length: "時長",
    proposals: "建議時段",
    best: "全員有空，且沒人早於 9:00 開會",
    straight: (name) => `全員有空，${name}剛結束上一場會`,
    early: (name, time) => `全員有空，但${name}那邊是 ${time}`,
    send: "寄送邀請給 4 位與會者",
    sendNote: "對方會立即收到通知信。",
    without: (names) => `${names}無法參加。`,
    sent: "已寄出邀請",
    taken: (name) => `${name}在這個時段剛被約走`,
    takenNote: (next) => `邀請尚未寄出。下一個最合適的時段是 ${next}。`,
    take: (time) => `改選 ${time}`,
    update: "寄送新時段給 4 位與會者",
    updateNote: "會直接更新原有的會議邀請，不會重複寄發第二封。",
    updated: "已送出新時段",
    answers: "回覆狀態",
    declined: "我半小時後得先離開",
    scripts: {
      "幫我找下週一小時開上線檢討會，找雅婷、冠宇、哲維和子軒，子軒人在柏林。":
        {
          steps: [
            {
              plan: "正在查詢 5 份行事曆的空檔",
              result: "已比對 5 份行事曆",
              detail: "僅讀取忙碌與空閒狀態，不含行程名稱。",
              ms: 2200,
            },
            {
              plan: "正在換算柏林當地時間",
              result: "已納入柏林的上班時段",
              ms: 1300,
            },
          ],
          text: "下週五個人都有空的時段不多，建議選第一個。你也可以直接在週曆上點選或拖曳其他時段。",
          work: { kind: "meeting" },
        },
      sent: {
        text: "已寄出 **{when}** 的會議邀請，大家的回覆會顯示在這裡。",
        work: {
          kind: "answers",
          given: { start: "{start}", taken: "{taken}" },
          isResult: true,
        },
      },
      answered: {
        text: "有三位已經接受，不過哲維只能參加前半小時。要維持一小時嗎？",
        next: ["30 分鐘就夠了"],
      },
      "30 分鐘就夠了": {
        steps: [
          {
            plan: "正在重新搜尋半小時的空檔",
            result: "找到更多可用時段",
            ms: 1400,
          },
        ],
        text: "改成 30 分鐘的話，原本的時段哲維就能全程參與；另外也多出幾個空檔，想改期也可以直接選。",
        work: {
          kind: "meeting",
          without: ["half"],
          given: { start: "{start}", taken: "{taken}" },
        },
      },
      updated: {
        text: "已送出更新後的時段：**{when}**。",
        work: {
          kind: "answers",
          without: ["half"],
          given: { start: "{start}", taken: "{taken}" },
          isResult: true,
        },
      },
      settled: { text: "四位都接受了，這場檢討會已排進大家的行事曆。" },
    },
  },
} satisfies FurtherTexts<typeof import("../../src/meeting-texts")>;
