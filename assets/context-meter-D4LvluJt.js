var e={texts:{statesNote:`滑鼠移入或點擊圓環可查看 token 明細；用量達 80% 會轉為琥珀色，達 95% 轉為紅色。`,enough:`Context 用量`,low:`接近上限`,full:`即將額滿`,conversation:`對話紀錄`,files:`附件`,instructions:`系統指示`,lowNote:`移除不再用到的附件，可延長對話可用空間。`,fullNote:`此範例假設應用程式從下一則回覆起摘要較早的訊息。如果需要保留原文，請將相關內容複製到新對話。`},code:{basic:`import { ContextMeter } from "./ui/context-meter";

export function Basic() {
  return (
    <ContextMeter
      align="start"
      used={84_000}
      limit={200_000}
      parts={[
        ["對話紀錄", 46_000],
        ["附件", 32_000],
        ["系統指示", 6000],
      ]}
    />
  );
}`,"almost-used":`import { ContextMeter } from "./ui/context-meter";

export function AlmostUsed() {
  return (
    <ContextMeter
      align="start"
      used={168_000}
      limit={200_000}
      parts={[
        ["對話紀錄", 71_000],
        ["附件", 91_000],
        ["系統指示", 6000],
      ]}
      note="移除不再用到的附件，可延長對話可用空間。"
    />
  );
}`,full:`import { ContextMeter } from "./ui/context-meter";

export function Full() {
  return (
    <ContextMeter
      align="start"
      used={194_000}
      limit={200_000}
      parts={[
        ["對話紀錄", 97_000],
        ["附件", 91_000],
        ["系統指示", 6000],
      ]}
      note="此範例假設應用程式從下一則回覆起摘要較早的訊息。如果需要保留原文，請將相關內容複製到新對話。"
    />
  );
}`}};export{e as default};