var e={texts:{basic:`基本用法`,placeholder:`未選取提示`,invalid:`驗證錯誤`,disabled:`停用`,tag:`搭配徽章`,sizes:`尺寸`,views:{week:`每週`,month:`每月`,quarter:`每季`,year:`每年`},period:`統計週期`,choosePeriod:`選擇週期`,iconText:`圖示與補充說明`,mine:`僅限自己`,mineNote:`只有你能檢視`,team:`團隊成員`,teamNote:`團隊所有成員皆可編輯`,link:`知道連結的任何人`,linkNote:`不需登入即可檢視`,scope:`檢視權限`,long:`長文字選項`,minutes:`會議記錄`,plan:`企劃提案`,report:`每週進度報告`,longReport:`客戶季度業務檢討後續追蹤：高階摘要、關鍵決議與待辦事項`,template:`範本`,usual:`預設`,groups:`分組選項`,zone:`時區`,asia:`亞洲`,europe:`歐洲`,america:`北美洲`,tokyo:`東京、大阪、札幌`,seoul:`首爾`,shanghai:`臺北、香港、上海`,singapore:`新加坡、吉隆坡`,london:`倫敦、都柏林`,paris:`巴黎、柏林、馬德里`,newyork:`紐約、多倫多`,losangeles:`洛杉磯、溫哥華`,many:`可捲動長清單`,startTime:`開始時間`,oclock:`:00`,scene:`多選篩選`,sceneNote:`多選模式下，勾選項目時選單會保持開啟。`,filter:`依類型篩選`,all:`所有類型`,comma:`、`,document:`文件`,event:`活動`,note:`筆記`,noOptions:`無可用選項`,place:`地點`,choosePlace:`選擇地點`,noPlace:`目前無可用地點`,north:`北棟 3 樓`,south:`南棟 1 樓`,online:`線上會議`,light:`入門版`,standard:`標準版`,enterprise:`企業版`,p3:`3 人`,p20:`20 人`,p100:`100 人`,unlimited:`無上限`,perMonth:`月費`,price:`價格`,storage:`儲存空間`,people:`授權人數`,nextBill:`下期帳單`,prices:{light:`NT$300`,standard:`NT$750`,team:`NT$2,400`,enterprise:`NT$7,500`},compare:`方案比較`,compareNote:`在選項陣列中傳入欄位數值，即可對齊人數、容量與價格等資訊。`,teamPlan:`團隊版`,contract:`目前方案`,basicNote:`一般清單可傳陣列給 options；分組、多選或自訂列請改用 SelectItem。`},code:{basic:`import { useState } from "react";
import { Select } from "./ui/select";

export function Basic() {
  const rooms = [
    { value: "north", label: "北棟 3 樓" },
    { value: "south", label: "南棟 1 樓" },
    { value: "online", label: "線上會議" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="地點"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,placeholder:`import { useState } from "react";
import { Select } from "./ui/select";

export function Placeholder() {
  const rooms = [
    { value: "north", label: "北棟 3 樓" },
    { value: "south", label: "南棟 1 樓" },
    { value: "online", label: "線上會議" },
  ];
  const [room, setRoom] = useState<string>();
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="地點"
        placeholder="選擇地點"
        value={room}
        onValueChange={setRoom}
        options={rooms}
      />
    </div>
  );
}`,"no-options":`import { Select } from "./ui/select";

export function NoOptions() {
  return (
    <div style={{ display: "grid", width: 240 }}>
      <Select
        label="地點"
        placeholder="目前無可用地點"
        value={undefined}
        options={[]}
        onValueChange={() => undefined}
      />
    </div>
  );
}`,sizes:`import { useState } from "react";
import { Select } from "./ui/select";

export function Sizes() {
  const rooms = [
    { value: "north", label: "北棟 3 樓" },
    { value: "south", label: "南棟 1 樓" },
    { value: "online", label: "線上會議" },
  ];
  const [room, setRoom] = useState("north");
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Select
        size="large"
        label="地點"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="regular"
        label="地點"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="small"
        label="地點"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
      <Select
        size="compact"
        label="地點"
        value={room}
        options={rooms}
        onValueChange={setRoom}
      />
    </div>
  );
}`,invalid:`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Invalid() {
  return (
    <Select items={{ week: "每週", month: "每月" }}>
      <SelectTrigger
        aria-label="統計週期"
        data-invalid=""
        style={{ width: 180 }}
      >
        <SelectValue placeholder="選擇週期" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="week">每週</SelectItem>
        <SelectItem value="month">每月</SelectItem>
      </SelectContent>
    </Select>
  );
}`,disabled:`import { Select } from "./ui/select";

export function Disabled() {
  const rooms = [
    { value: "north", label: "北棟 3 樓" },
    { value: "south", label: "南棟 1 樓" },
    { value: "online", label: "線上會議" },
  ];
  return (
    <div style={{ display: "grid", width: 220 }}>
      <Select
        label="地點"
        disabled
        value="north"
        onValueChange={() => undefined}
        options={rooms}
      />
    </div>
  );
}`,descriptions:`import { Globe, Lock, UsersRound } from "lucide-react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Descriptions() {
  return (
    <Select
      items={{
        private: "僅限自己",
        team: "團隊成員",
        public: "知道連結的任何人",
      }}
      defaultValue="team"
    >
      <SelectTrigger aria-label="檢視權限" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="private" icon={Lock} description="只有你能檢視">
          僅限自己
        </SelectItem>
        <SelectItem
          value="team"
          icon={UsersRound}
          description="團隊所有成員皆可編輯"
        >
          團隊成員
        </SelectItem>
        <SelectItem
          value="public"
          icon={Globe}
          description="不需登入即可檢視"
          disabled
        >
          知道連結的任何人
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,"with-tag":`import { Badge } from "./ui/badge";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function WithTag() {
  return (
    <Select
      items={{ minutes: "會議記錄", plan: "企劃提案", report: "每週進度報告" }}
      defaultValue="minutes"
    >
      <SelectTrigger aria-label="範本" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="minutes" tag={<Badge>預設</Badge>}>
          會議記錄
        </SelectItem>
        <SelectItem value="plan">企劃提案</SelectItem>
        <SelectItem value="report">每週進度報告</SelectItem>
      </SelectContent>
    </Select>
  );
}`,"long-option":`import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function LongOption() {
  return (
    <Select
      items={{
        report: "每週進度報告",
        long: "客戶季度業務檢討後續追蹤：高階摘要、關鍵決議與待辦事項",
      }}
      defaultValue="long"
    >
      <SelectTrigger aria-label="範本" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="report">每週進度報告</SelectItem>
        <SelectItem value="long">
          客戶季度業務檢討後續追蹤：高階摘要、關鍵決議與待辦事項
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,groups:`import {
  Select,
  SelectContent,
  SelectGroup,
  SelectGroupLabel,
  SelectItem,
  SelectSeparator,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Groups() {
  return (
    <Select
      items={{
        tokyo: "東京、大阪、札幌",
        seoul: "首爾",
        shanghai: "臺北、香港、上海",
        singapore: "新加坡、吉隆坡",
        london: "倫敦、都柏林",
        paris: "巴黎、柏林、馬德里",
        newyork: "紐約、多倫多",
        losangeles: "洛杉磯、溫哥華",
      }}
      defaultValue="tokyo"
    >
      <SelectTrigger aria-label="時區" style={{ width: 280 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>
          <SelectGroupLabel>亞洲</SelectGroupLabel>
          <SelectItem value="tokyo">東京、大阪、札幌</SelectItem>
          <SelectItem value="seoul">首爾</SelectItem>
          <SelectItem value="shanghai">臺北、香港、上海</SelectItem>
          <SelectItem value="singapore">新加坡、吉隆坡</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>歐洲</SelectGroupLabel>
          <SelectItem value="london">倫敦、都柏林</SelectItem>
          <SelectItem value="paris">巴黎、柏林、馬德里</SelectItem>
        </SelectGroup>
        <SelectSeparator />
        <SelectGroup>
          <SelectGroupLabel>北美洲</SelectGroupLabel>
          <SelectItem value="newyork">紐約、多倫多</SelectItem>
          <SelectItem value="losangeles">洛杉磯、溫哥華</SelectItem>
        </SelectGroup>
      </SelectContent>
    </Select>
  );
}`,"many-options":`import { type CSSProperties } from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function ManyOptions() {
  const hours = Object.fromEntries(
    Array.from({ length: 24 }, (_, hour) => [\`h\${hour}\`, hour + ":00"]),
  );
  return (
    <Select items={hours} defaultValue="h9">
      <SelectTrigger aria-label="開始時間" style={{ width: 180 }}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent
        style={{ "--option-popup-height": "260px" } as CSSProperties}
      >
        {Object.entries(hours).map(([value, label]) => (
          <SelectItem key={value} value={value}>
            {label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}`,multiple:`import { BookOpen, Calendar, FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "./ui/select";

export function Multiple() {
  const kinds = { document: "文件", event: "活動", note: "筆記" };
  return (
    <Select multiple defaultValue={["document", "event"]} items={kinds}>
      <SelectTrigger
        aria-label="依類型篩選"
        leading={<Icon icon={FileText} />}
        style={{ width: 280 }}
      >
        <SelectValue>
          {(chosen: readonly (keyof typeof kinds)[]) =>
            chosen.length === 0
              ? "所有類型"
              : chosen.map((kind) => kinds[kind]).join("、")
          }
        </SelectValue>
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="document" icon={FileText}>
          文件
        </SelectItem>
        <SelectItem value="event" icon={Calendar}>
          活動
        </SelectItem>
        <SelectItem value="note" icon={BookOpen}>
          筆記
        </SelectItem>
      </SelectContent>
    </Select>
  );
}`,plans:`import { useState } from "react";
import { Select } from "./ui/select";

export function Plans() {
  const plans = [
    { value: "light", label: "入門版", cells: ["NT$300", "10 GB", "3 人"] },
    {
      value: "standard",
      label: "標準版",
      tag: "預設",
      cells: ["NT$750", "100 GB", "20 人"],
    },
    {
      value: "team",
      label: "團隊版",
      cells: ["NT$2,400", "500 GB", "100 人"],
    },
    {
      value: "enterprise",
      label: "企業版",
      cells: ["NT$7,500", "2 TB", "無上限"],
    },
  ];
  const [plan, setPlan] = useState("standard");
  const chosen = plans.find(({ value }) => value === plan);
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "center",
        gap: "var(--space-8)",
      }}
    >
      <div style={{ display: "grid" }}>
        <strong>目前方案</strong>
        <span
          style={{ color: "var(--color-text-2)", fontSize: "var(--text-note)" }}
        >
          下期帳單 {chosen?.cells[0]}
        </span>
      </div>
      <div style={{ display: "grid", width: 220 }}>
        <Select
          label="目前方案"
          align="end"
          value={plan}
          options={plans}
          columns={{ unit: "月費", names: ["價格", "儲存空間", "授權人數"] }}
          onValueChange={setPlan}
        />
      </div>
    </div>
  );
}`}};export{e as default};