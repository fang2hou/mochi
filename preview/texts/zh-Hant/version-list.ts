import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "檢視並還原歷史版本",
    basicNote: "還原舊版時會在清單頂端新增一筆版本，不會覆蓋既有紀錄。",
    popover: "收合於彈出面板",
    versions: "版本紀錄",
    shorter: "精簡篇幅",
    edited: "修改開場問候",
    first: "初稿",
    shorterExtent: "3 處",
    editedExtent: "1 處",
    restored: (name: string) => `已還原：${name}`,
  },
} satisfies FurtherTexts<typeof import("../../demos/version-list")>;
