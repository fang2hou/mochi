var e={texts:{differences:`只顯示差異項目`,differencesNote:`各選項的值相同時，該列會收在可展開的相同項目清單中。`,current:`標示所選與最佳值`,currentNote:`best 用來標出該列最優的數值；若屬於個人偏好則不必填寫。`,unknown:`缺少部分數值`,unknownNote:`未放進 values 的欄位會顯示為未提供。`,label:`書桌檯燈`,arm:`長臂檯燈`,clip:`夾式檯燈`,dome:`圓頂小檯燈`,brightness:`亮度`,armBright:`900 lm`,clipBright:`250 lm`,domeBright:`600 lm`,foot:`底座直徑`,armFoot:`23 cm`,clipFoot:`無`,domeFoot:`13 cm`,price:`價格`,armPrice:`NT$1,480`,clipPrice:`NT$490`,domePrice:`NT$780`,warranty:`保固`,warrantyValue:`2年`,plug:`供電方式`,plugValue:`USB-C`,life:`LED 壽命`,lifeValue:`25,000小時`,groups:`分組與固定表頭`,groupsNote:`stickyHead在捲動時讓方案名稱保持可見，true與false會分別顯示為勾號與短橫線。`,plans:`方案`,solo:`個人`,team:`團隊`,business:`商務`,enterprise:`企業`,work:`團隊協作`,people:`成員人數`,guests:`外部訪客`,history:`版本紀錄`,days7:`7天`,days30:`30天`,year1:`1年`,noLimit:`不限`,security:`安全性`,twoStep:`兩步驟驗證`,sso:`單一登入`,log:`稽核日誌`,help:`客戶支援`,email:`電子郵件`,phone:`電話`,answer:`首次回覆`,hours24:`24小時`,hours4:`4小時`},code:{differences:`import { Comparison } from "./ui/comparison";

export function Differences() {
  return (
    <Comparison
      style={{ width: 520 }}
      label="書桌檯燈"
      items={[
        { id: "arm", label: "長臂檯燈" },
        { id: "dome", label: "圓頂小檯燈" },
        { id: "clip", label: "夾式檯燈" },
      ]}
      rows={[
        {
          id: "brightness",
          label: "亮度",
          values: { arm: "900 lm", dome: "600 lm", clip: "250 lm" },
        },
        {
          id: "foot",
          label: "底座直徑",
          values: { arm: "23 cm", dome: "13 cm", clip: "無" },
        },
        {
          id: "warranty",
          label: "保固",
          values: {
            arm: "2年",
            dome: "2年",
            clip: "2年",
          },
        },
        {
          id: "plug",
          label: "供電方式",
          values: { arm: "USB-C", dome: "USB-C", clip: "USB-C" },
        },
      ]}
    />
  );
}`,"with-choice":`import { Comparison } from "./ui/comparison";

export function WithChoice() {
  return (
    <Comparison
      style={{ width: 520 }}
      label="書桌檯燈"
      current="dome"
      items={[
        { id: "arm", label: "長臂檯燈" },
        { id: "dome", label: "圓頂小檯燈" },
        { id: "clip", label: "夾式檯燈" },
      ]}
      rows={[
        {
          id: "brightness",
          label: "亮度",
          values: { arm: "900 lm", dome: "600 lm", clip: "250 lm" },
          best: "arm",
        },
        {
          id: "price",
          label: "價格",
          values: { arm: "NT$1,480", dome: "NT$780", clip: "NT$490" },
          best: "clip",
        },
      ]}
    />
  );
}`,"not-given":`import { Comparison } from "./ui/comparison";

export function NotGiven() {
  return (
    <Comparison
      style={{ width: 440 }}
      label="書桌檯燈"
      items={[
        { id: "arm", label: "長臂檯燈" },
        { id: "clip", label: "夾式檯燈" },
      ]}
      rows={[
        {
          id: "life",
          label: "LED 壽命",
          values: { arm: "25,000小時" },
        },
        {
          id: "price",
          label: "價格",
          values: { arm: "NT$1,480", clip: "NT$490" },
        },
      ]}
    />
  );
}`,"in-groups":`import { Comparison } from "./ui/comparison";
import { ScrollArea } from "./ui/scroll-area";

export function InGroups() {
  return (
    <ScrollArea style={{ width: 560, height: 380 }}>
      <Comparison
        stickyHead
        label="方案"
        current="team"
        items={[
          { id: "solo", label: "個人" },
          { id: "team", label: "團隊" },
          { id: "business", label: "商務" },
          { id: "enterprise", label: "企業" },
        ]}
        rows={[
          {
            id: "people",
            group: "團隊協作",
            label: "成員人數",
            values: {
              solo: "1",
              team: "10",
              business: "50",
              enterprise: "不限",
            },
          },
          {
            id: "guests",
            group: "團隊協作",
            label: "外部訪客",
            values: {
              solo: false,
              team: true,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "history",
            group: "團隊協作",
            label: "版本紀錄",
            values: {
              solo: "7天",
              team: "30天",
              business: "1年",
              enterprise: "不限",
            },
          },
          {
            id: "two-step",
            group: "安全性",
            label: "兩步驟驗證",
            values: {
              solo: false,
              team: true,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "sso",
            group: "安全性",
            label: "單一登入",
            values: {
              solo: false,
              team: false,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "log",
            group: "安全性",
            label: "稽核日誌",
            values: {
              solo: false,
              team: false,
              business: "30天",
              enterprise: "1年",
            },
          },
          {
            id: "email",
            group: "客戶支援",
            label: "電子郵件",
            values: {
              solo: true,
              team: true,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "phone",
            group: "客戶支援",
            label: "電話",
            values: {
              solo: false,
              team: false,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "answer",
            group: "客戶支援",
            label: "首次回覆",
            values: {
              team: "24小時",
              business: "24小時",
              enterprise: "4小時",
            },
          },
        ]}
      />
    </ScrollArea>
  );
}`}};export{e as default};