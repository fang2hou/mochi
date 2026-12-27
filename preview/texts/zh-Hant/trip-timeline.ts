import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "單日出差行程",
    basicNote:
      "每段高度依實際時長繪製；未指定 start 與 end 時會自動依首尾推算，並算出中間的空檔。",
    tight: "轉乘時間過短",
    tightNote:
      "兩段間隔短於 tightMinutes 時軸線會收窄，並顯示下一站的 warning。",
    choose: "原地更換班次",
    chooseNote:
      "點擊項目可在下方展開 children；修改時間後只要保留原本的 id，就會移至新時段。",
    nights: "跨夜兩日行程",
    nightsNote: "設定 opens 可讓住宿區段延伸過午夜，銜接隔天行程。",
    day: "1月20日 週三",
    nextDay: "1月21日 週四",
    out: "往高雄列車",
    outNote: "南辰 122 次",
    lateNote: "南辰 126 次",
    ride: "搭捷運前往港灣食品",
    meeting: "港灣食品會議",
    home: "往台北列車",
    homeNote: "南辰 175 次",
    flight: "飛往香港班機",
    flightNote: "海翼航空 208 班機，第一航廈",
    connection: "飛往曼谷班機",
    connectionNote: "海翼航空 31 班機，第二航廈",
    warning: "光是換航廈步行就要 15 分鐘。",
    other: "查看較晚班機",
    trains: "往高雄列車",
    earlier: "提早 30 分鐘",
    later: "延後 30 分鐘",
    same: "票價相同",
    price: "NT$1,380",
    hotel: "灣畔行旅",
    hotelNote: "含早餐",
    hotelPrice: "NT$3,800",
    checkout: "退房",
  },
} satisfies FurtherTexts<typeof import("../../demos/trip-timeline")>;
