import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "找出多人的共同空檔",
    basicNote:
      "可點選、拖曳畫出或移動已選時段，皆以 15 分鐘為單位對齊，也能用方向鍵調整。",
    length: "調整會議時長",
    lengthNote: "只有連續空檔足以容納 minutes 的區段才能選取。",
    zone: "跨時區成員",
    zoneNote: "zone 會並列第二時區並以深色標示夜間，非上班時段則由 away 指定。",
    loading: "行事曆載入中",
    loadingNote: "標為 loading 的成員在載入完成前，暫不計入衝突判斷。",
    read: "唯讀模式",
    readNote: "未傳入 onValueChange 時無法選取時段。",
    minutes: "時長",
    half: "30 分鐘",
    hour: "1 小時",
    anna: "冠宇",
    ben: "哲維",
    far: "子軒",
    farPlace: "柏林",
  },
} satisfies FurtherTexts<typeof import("../../demos/availability")>;
