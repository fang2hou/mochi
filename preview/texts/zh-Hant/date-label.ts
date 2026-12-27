import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    sizes: "尺寸",
    withYear: "顯示年份",
    langs: "語言與尺寸",
    langsNote: "",
    weekday: "星期對齊",
    weekdayNote: "星期標示採固定寬度，垂直排列多筆日期時能整齊對齊。",
    scene: "會議時程",
    sceneNote: "",
    first: "V2 改版啟動會議",
    second: "月度進度檢討",
    third: "Q2 招募進度同步",
    fourth: "歲末回顧會議",
  },
} satisfies FurtherTexts<typeof import("../../demos/date-label")>;
