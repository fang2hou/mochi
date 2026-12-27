import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "基本用法",
    basicNote:
      "可輸入 mhck 7k2p 9xw4 測試，空格、連字號、小寫與全形字元都能辨識。",
    results: "驗證結果",
    ownMessage: "自訂提示訊息",
    ownMessageNote:
      "message 會取代預設文字，例如提示訂單還差多少金額才能折抵。",
    advice: "提示解決方式",
    adviceDo: "說明兌換碼無法使用的原因，並保留欄位裡的輸入內容。",
    adviceDont: "只寫無效又清空欄位，使用者不但不知道原因，還得重打一次。",
    gain: "折抵 $100",
    tooSmall: "滿 $1,500 可用，再買 $220 即可折抵。",
    vague: "兌換碼無效。",
    code: "WINTER100",
  },
} satisfies FurtherTexts<typeof import("../../demos/redeem-code")>;
