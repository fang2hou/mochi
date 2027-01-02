var e={texts:{counting:`切換重視的條件`,countingNote:`每個條件的 scores 介於 0 到 1 之間；啟用條件會提高該項權重並重新排列選項。`,pictures:`附上圖片與推薦理由`,picturesNote:`reason 與 drawback 各填一句話，because 則說明目前排第一的原因。`,pending:`搜尋進行中`,pendingNote:`pending 代表還在載入的選項數量。`,lamps:`書桌檯燈`,bright:`更亮`,small:`更省空間`,cheap:`更便宜`,arm:`長臂檯燈`,clip:`夾式檯燈`,dome:`圓頂小檯燈`,armPrice:`NT$1,480`,clipPrice:`NT$490`,domePrice:`NT$780`,armReason:`照射範圍夠廣，桌上放雙螢幕也照得亮。`,armDrawback:`底座偏大，很佔桌面空間。`,clipReason:`直接夾在層板上，完全不佔桌面。`,clipDrawback:`亮度偏低，不適合長時間閱讀。`,domeReason:`光線柔和，底座也不佔位。`,domeDrawback:`燈臂固定，無法調整角度。`,because:`桌面不大時，圓頂小檯燈最剛好。`,advice:`老實列出缺點`,adviceDo:`每個選項都要寫出缺點，排第一的推薦款也不例外。`,adviceDont:`不要把每款都誇成首選，三個都說最好等於沒幫上忙。`,praise:`適合所有書桌的完美檯燈。`},code:{"counts-more":`import { RankedChoice } from "./ui/ranked-choice";

export function CountsMore() {
  return (
    <RankedChoice
      style={{ width: 460 }}
      label="書桌檯燈"
      criteria={[
        { id: "bright", label: "更亮" },
        { id: "small", label: "更省空間" },
        { id: "cheap", label: "更便宜" },
      ]}
      items={[
        {
          value: "arm",
          label: "長臂檯燈",
          price: "NT$1,480",
          scores: { bright: 1, small: 0.3, cheap: 0.3 },
        },
        {
          value: "dome",
          label: "圓頂小檯燈",
          price: "NT$780",
          scores: { bright: 0.6, small: 0.7, cheap: 0.6 },
        },
        {
          value: "clip",
          label: "夾式檯燈",
          price: "NT$490",
          scores: { bright: 0.2, small: 1, cheap: 1 },
        },
      ]}
    />
  );
}`,"with-reasons":`import { RankedChoice } from "./ui/ranked-choice";

function LampPicture({ height }: { readonly height: number }) {
  return (
    <svg viewBox="0 0 72 72" fill="none">
      <rect width="72" height="72" rx="18" fill="var(--color-fill-quiet)" />
      <path
        d={\`M24 58V\${58 - height}l16-10\`}
        stroke="var(--color-text-3)"
        strokeWidth="4"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      <path d="M36 14l18 10-4 8-20-8Z" fill="var(--color-accent-fill)" />
      <rect
        x="14"
        y="56"
        width="22"
        height="5"
        rx="2.5"
        fill="var(--color-text-2)"
      />
    </svg>
  );
}

export function WithReasons() {
  return (
    <RankedChoice
      style={{ width: 520 }}
      label="書桌檯燈"
      because="桌面不大時，圓頂小檯燈最剛好。"
      defaultCounting={["small"]}
      criteria={[
        { id: "bright", label: "更亮" },
        { id: "small", label: "更省空間" },
        { id: "cheap", label: "更便宜" },
      ]}
      items={[
        {
          value: "arm",
          label: "長臂檯燈",
          price: "NT$1,480",
          picture: <LampPicture height={30} />,
          scores: { bright: 1, small: 0.2, cheap: 0.3 },
          reason: "照射範圍夠廣，桌上放雙螢幕也照得亮。",
          drawback: "底座偏大，很佔桌面空間。",
        },
        {
          value: "dome",
          label: "圓頂小檯燈",
          price: "NT$780",
          picture: <LampPicture height={22} />,
          scores: { bright: 0.7, small: 0.9, cheap: 0.6 },
          reason: "光線柔和，底座也不佔位。",
          drawback: "燈臂固定，無法調整角度。",
        },
      ]}
    />
  );
}`,searching:`import { RankedChoice } from "./ui/ranked-choice";

export function Searching() {
  return (
    <RankedChoice
      style={{ width: 460 }}
      label="書桌檯燈"
      pending={2}
      criteria={[
        { id: "bright", label: "更亮" },
        { id: "small", label: "更省空間" },
      ]}
      items={[
        {
          value: "arm",
          label: "長臂檯燈",
          price: "NT$1,480",
          scores: { bright: 1, small: 0.3 },
          reason: "照射範圍夠廣，桌上放雙螢幕也照得亮。",
        },
      ]}
    />
  );
}`}};export{e as default};