import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "已完成",
    basicNote: "推理結束後會收合成單行，點擊即可展開查看。",
    nothing: "等待輸出",
    thinking: "思考中",
    scene: "串流輸出",
    sceneNote: "串流期間區塊會保持展開，並隨新內容自動捲動。",
    again: "重新播放",
    begun:
      "先找下週二或週三下午能容納 8 個人的會議室。\n\n先看週二：大會議室到 15:00 前都有業務教育訓練；另一間雖然有空，但只能坐 6 個人。",
    thought:
      "先找下週二或週三下午能容納 8 個人的會議室。\n\n先看週二：大會議室到 15:00 前都有業務教育訓練；另一間雖然有空，但只能坐 6 個人。\n\n週三比較合適：大會議室 13:00 到 17:00 都有空。查了一下行事曆，冠宇外出拜訪客戶到 14:00。\n\n約週三 14:30 開始，留 30 分鐘讓他趕回公司，其他人的時間也都配合得上。\n\n建議排週三 14:30，並以週四上午作為備案。",
  },
} satisfies FurtherTexts<typeof import("../../demos/reasoning")>;
