import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "日本地址",
    basicNote: "輸入 150-0001 或從清單中選擇地名，接著即可填寫番地與建築資訊。",
    china: "中國大陸地址",
    chinaNote: "支援以拼音或字首篩選，例如「hangzhou」或「hz」。",
    several: "對應多個地區的郵遞區號",
    severalHint: "可試著輸入 619-0214",
    filled: "已填入值",
    filledNote:
      "點選已選取的地區可回到該層級，在改選其他項目之前，後續內容會保留。",
    invalid: "驗證錯誤",
    missing: "請輸入地址",
    disabled: "停用",
    sizes: "尺寸",
    service: "串接自訂地址資料",
    serviceNote:
      "元件本身不內建地址資料，請傳入依路徑取得下層地名、依郵遞區號查詢地名，以及選用的搜尋函式。",
    scene: "收件地址表單",
    recipient: "收件人姓名",
    person: "陳品妤",
    deliverTo: "收件地址",
    noAddress: "尚未輸入地址",
    save: "儲存收件地址",
    advice: "使用建議",
    adviceDo: "以單一欄位承載完整地址，讓使用者可直接輸入、貼上或逐層選擇。",
    adviceDont:
      "將都道府縣、市區町村與町域拆成三個獨立下拉選單，會迫使使用者在長清單中連續選擇三次。",
    prefecture: "都道府縣",
    city: "市區町村",
    town: "町域",
    adviceDoCode: "在輸入郵遞區號最後一碼時立即自動查詢對應地址。",
    codeHint: "例如：150-0001",
    adviceDontCode: "不要讓使用者輸入郵遞區號後還要額外按一次搜尋按鈕。",
    code: "郵遞區號",
    lookUp: "搜尋地址",
  },
} satisfies FurtherTexts<typeof import("../../demos/address-field")>;
