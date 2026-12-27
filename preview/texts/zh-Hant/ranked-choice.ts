import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    counting: "切換重視的條件",
    countingNote:
      "每個條件的 scores 介於 0 到 1 之間；啟用條件會提高該項權重並重新排列選項。",
    pictures: "附上圖片與推薦理由",
    picturesNote:
      "reason 與 drawback 各填一句話，because 則說明目前排第一的原因。",
    pending: "搜尋進行中",
    pendingNote: "pending 代表還在載入的選項數量。",
    lamps: "書桌檯燈",
    bright: "更亮",
    small: "更省空間",
    cheap: "更便宜",
    arm: "長臂檯燈",
    clip: "夾式檯燈",
    dome: "圓頂小檯燈",
    armPrice: "NT$1,480",
    clipPrice: "NT$490",
    domePrice: "NT$780",
    armReason: "照射範圍夠廣，桌上放雙螢幕也照得亮。",
    armDrawback: "底座偏大，很佔桌面空間。",
    clipReason: "直接夾在層板上，完全不佔桌面。",
    clipDrawback: "亮度偏低，不適合長時間閱讀。",
    domeReason: "光線柔和，底座也不佔位。",
    domeDrawback: "燈臂固定，無法調整角度。",
    because: "桌面不大時，圓頂小檯燈最剛好。",
    advice: "老實列出缺點",
    adviceDo: "每個選項都要寫出缺點，排第一的推薦款也不例外。",
    adviceDont: "不要把每款都誇成首選，三個都說最好等於沒幫上忙。",
    praise: "適合所有書桌的完美檯燈。",
  },
} satisfies FurtherTexts<typeof import("../../demos/ranked-choice")>;
