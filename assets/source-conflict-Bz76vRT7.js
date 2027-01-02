var e={texts:{basic:`兩份來源說法不一致`,basicNote:`系統不會自行取捨，需由使用者點選要採用的說法，選好後仍可更改。`,action:`播放錄音片段`,locked:`已鎖定選擇`,question:`聚餐總共有幾位出席？`,twelve:`12 位`,fifteen:`15 位`,list:`出席名單`,mail:`佳穎寄來的信`,row:`第 14 列`,yesterday:`昨天`,listQuote:`共 12 位，其中 2 位吃素`,mailQuote:`加上從台中上來的三位，我們現在總共 15 人。`,useTwelve:`以 12 位計算`,useFifteen:`以 15 位計算`,date:`哪一天會到貨？`,friday:`週五`,monday:`週一`,call:`電話錄音`,note:`出貨單`,page:`第 1 頁`,callQuote:`我們這禮拜五就可以先送過去了。`,noteQuote:`預計到貨日：3 月 8 日（週一）`,useFriday:`採用週五`,useMonday:`採用週一`,play:`從 02:15 播放`},code:{undecided:`import { FileText } from "lucide-react";
import { useState } from "react";
import { SourceConflict } from "./ui/source-conflict";

export function Undecided() {
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="聚餐總共有幾位出席？"
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "12",
          label: "12 位",
          icon: FileText,
          source: "出席名單",
          place: "第 14 列",
          quote: "共 12 位，其中 2 位吃素",
          choose: "以 12 位計算",
        },
        {
          value: "15",
          label: "15 位",
          icon: FileText,
          source: "佳穎寄來的信",
          place: "昨天",
          quote: "加上從台中上來的三位，我們現在總共 15 人。",
          choose: "以 15 位計算",
        },
      ]}
    />
  );
}`,"with-moment":`import { FileText, Mic, Play } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { SourceConflict } from "./ui/source-conflict";

export function WithMoment() {
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="哪一天會到貨？"
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "friday",
          label: "週五",
          icon: Mic,
          source: "電話錄音",
          place: "02:15",
          quote: "我們這禮拜五就可以先送過去了。",
          choose: "採用週五",
          action: (
            <IconButton label="從 02:15 播放" size="compact" tone="plain">
              <Icon icon={Play} size={14} />
            </IconButton>
          ),
        },
        {
          value: "monday",
          label: "週一",
          icon: FileText,
          source: "出貨單",
          place: "第 1 頁",
          quote: "預計到貨日：3 月 8 日（週一）",
          choose: "採用週一",
        },
      ]}
    />
  );
}`,decided:`import { FileText } from "lucide-react";
import { SourceConflict } from "./ui/source-conflict";

export function Decided() {
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="聚餐總共有幾位出席？"
      value="15"
      locked
      sources={[
        {
          value: "12",
          label: "12 位",
          icon: FileText,
          source: "出席名單",
          place: "第 14 列",
          choose: "以 12 位計算",
        },
        {
          value: "15",
          label: "15 位",
          icon: FileText,
          source: "佳穎寄來的信",
          place: "昨天",
          choose: "以 15 位計算",
        },
      ]}
    />
  );
}`}};export{e as default};