import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "日本地址",
    basicNote:
      "輸入 150-0001 等郵遞區號或依名稱選擇地名，即可在同一行緊接著町域填寫番地。",
    china: "中國大陸地址",
    chinaNote:
      "預設不要求填寫郵遞區號，支援輸入「hangzhou」或「hz」等拼音與字首搜尋地區。",
    several: "對應多個地區的郵遞區號",
    severalHint: "可試著輸入 452-0961",
    severalCodes: "對應多個郵遞區號的地區",
    severalCodesHint: "可依序選擇北海道、札幌市、中央区、大通西",
    offices: "大型大樓與機構專屬郵遞區號",
    officesHint: "可試著輸入 106-6101",
    filled: "已填入值",
    filledNote:
      "點選已選取的地區可回到該層級，若此後郵遞區號與地區不一致，按一下即可修正。",
    invalid: "驗證錯誤",
    missing: "請輸入地址",
    disabled: "停用",
    sizes: "尺寸",
    parts: "自由排列各個欄位",
    partsNote: "在 Address 內部，可自由排列郵遞區號、地址行與大樓室號等欄位。",
    placesOnly: "不含門牌號碼的地區選擇",
    area: "配送區域",
    codeOnly: "僅郵遞區號",
    service: "串接自訂地址服務",
    serviceNote:
      "傳入可回傳指定路徑下層地名、郵遞區號對應地名，以及選用搜尋結果的函式。",
    scene: "收件地址表單",
    recipient: "收件人姓名",
    person: "陳品妤",
    deliverTo: "收件地址",
    noAddress: "尚未輸入地址",
    letter: "郵寄地址預覽",
    save: "儲存收件地址",
    advice: "使用建議",
    adviceDo:
      "先引導輸入郵遞區號，並讓使用者在同一行內連續填寫地區與門牌番地。",
    adviceDont:
      "不要將都道府縣、市區町村與町域拆成多個下拉選單，再把番地分到另一個獨立欄位。",
    prefecture: "都道府縣",
    city: "市區町村",
    town: "町域",
    adviceDoCode:
      "以單一欄位接收郵遞區號，同時接受有無連字號以及半形與全形數字，並在輸完時立即自動查詢。",
    codeHint: "例如：150-0001",
    adviceDontCode:
      "不要將郵遞區號拆成兩個欄位，也不要讓使用者在輸入後還要額外按一次搜尋按鈕。",
    code: "郵遞區號",
    lookUp: "搜尋地址",
  },
} satisfies FurtherTexts<typeof import("../../demos/address-field")>;
