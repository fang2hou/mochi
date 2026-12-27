import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "寬度",
    basicNote: "拖曳邊緣的控點即可改變寬度，連點兩下可恢復初始寬度。",
    both: "寬度與高度",
    height: "高度",
    limits: "最小與最大尺寸",
    limitsNote:
      "可透過 minSize 與 maxSize 限制尺寸範圍，並以 snaps 設定拖曳時的吸附尺寸。",
    controlled: "受控尺寸",
    disabled: "停用狀態",
    advice: "設計準則",
    doText: "用來讓讀者親自檢視元件在不同寬度下的自適應表現。",
    dontText: "請勿用它來切分應用程式的版面區域，這類需求應使用可調大小面板。",
    letterTitle: "團隊聚餐改期通知",
    letterText:
      "原訂本週四中午的團隊聚餐因遇到版本發布，將順延至週五12點半。地點一樣在敦化南路的義式餐廳，訂位人數已先幫大家保留。若當天無法出席，請在週三下班前跟怡君說一聲。",
    device: "裝置尺寸",
    phone: "手機",
    tablet: "平板",
    projects: "專案",
  },
} satisfies FurtherTexts<typeof import("../../demos/resizable-frame")>;
