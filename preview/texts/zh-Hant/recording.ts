import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    playing: "播放錄音",
    playingNote:
      "此處無實際音訊，改以計時器推進。搭配音訊時，可將 position 設為 () => audio.currentTime * 1000。",
    hearing: "即時轉寫文字",
    hearingNote:
      "heardMs 代表目前已辨識到的毫秒數，逐字稿與重點標記只會顯示到該時間點。",
    gap: "無法辨識的片段",
    wave: "僅顯示波形",
    label: "與花藝師通話",
    one: "我們總共需要十二桌的桌花。",
    two: "拜託不要選味道太濃的花材。",
    three: "然後四點以前一定要全部擺好。",
    tables: "十二桌桌花",
    smell: "避免濃烈花香",
    time: "16:00 前送達",
    again: "重新播放",
  },
} satisfies FurtherTexts<typeof import("../../demos/recording")>;
