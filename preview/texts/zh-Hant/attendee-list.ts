import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    before: "寄出邀請前",
    beforeNote: "有空的成員維持低調顯示，busy、off 與 night 則會醒目標示。",
    answers: "陸續收到回覆",
    answersNote: "新狀態會原地淡入切換，並交由螢幕閱讀器朗讀。",
    note: "附帶留言的回覆",
    noteNote: "傳入 note 後會取代原本的城市與當地時間。",
    again: "重新播放",
    priya: "陳雅婷",
    grace: "林冠宇",
    daniel: "張哲維",
    mateo: "周子軒",
    here: "台北",
    london: "舊金山",
    tokyo: "柏林",
    hereTime: "週三 14:00",
    londonTime: "週二 22:00",
    tokyoTime: "週三 07:00",
    leaves: "我半小時後得先離開",
  },
} satisfies FurtherTexts<typeof import("../../demos/attendee-list")>;
