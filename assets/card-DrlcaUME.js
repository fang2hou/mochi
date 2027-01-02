var e={texts:{basic:`基本用法`,actions:`標題列操作`,footer:`底部操作按鈕`,accent:`強調樣式`,danger:`警示樣式`,sizes:`尺寸`,sizesNote:`large 尺寸會加大內距與標題字級。`,lines:`限制行數`,linesNote:`以 lines 指定一行或多行，超出的部分會以省略號表示，停留時可查看全文。`,moveTitle:`行政部、設計部與客服部搬到三樓新辦公室的時間與注意事項`,moveText:`紙箱週四送達。請在箱子上寫好姓名和樓層，週五下班前放到走廊。`,minutesTitle:`會議記錄`,shared:`已分享`,updated:`12月17日更新`,rename:`重新命名`,minutesText:`共整理出 3 項決議與 5 項待辦事項，所有出席者皆可編輯。`,notices:`通知設定`,noticesText:`隨時都能調整要接收的通知內容`,digest:`每天早上 9:00 寄送當日會議行程與即將到期的截止事項。`,later:`稍後再說`,accept:`開啟通知`,nextQuestion:`下一題提問`,skip:`略過`,checked:`已確認`,question:`請問貴公司希望合約從哪一天正式起算？`,open:`待釐清`,mismatch:`報價單的有效期限與客戶期望的簽約日期不一致。`,scene:`會議議程`,sceneNote:``,agendaTitle:`會議議程`,addItem:`新增議程`,count:e=>`共 ${e} 項`,minutes:e=>`${e} 分鐘`,i1:`確認上次待辦進度`,i2:`敲定正式上線時程`,i3:`方案報價與合約條款`,i4:`客服支援與聯絡窗口`,i5:`資安審查問題回覆`,i6:`確認下次開會日期`,sato:`雅筑`,suzuki:`冠宇`,tanaka:`承翰`,takahashi:`詩涵`,ito:`佳穎`,goods:`商品`,goodsNote:`標題中的CardLink讓整張卡片皆可點擊，內部的按鈕仍可正常運作。`,shirt:`寬鬆亞麻襯衫`,save:`加入收藏`,amount:1280,before:1680,article:`文章`,articleTitle:`檯燈怎麼擺，眼睛才不容易累`,articleDate:`12月12日`,articleTime:`閱讀約6分鐘`,event:`活動`,eventTitle:`親手修好老檯燈`,eventAt:`1月22日（週四）18:30`,eventPlace:`赤峰街工作室`,eventSeats:`剩餘4個名額`,eventJoin:`報名`,currency:`TWD`,stays:`保持可見的底部操作`,staysNote:`設定 sticky 後，捲動長卡片時底部操作仍會保持可見。`,start:`新同事到職準備`,startText:`1月11日（週一）到職`,share:`分享清單`,laptop:`申請筆記型電腦`,mail:`開通信箱與行事曆`,key:`製作門禁卡`,desk:`保留靠窗的座位`,pay:`將匯款帳戶交給會計`,buddy:`安排一位同事協助適應`,lunch:`預訂團隊午餐的餐廳`,tour:`規劃辦公室導覽`,way:`寄送交通資訊與報到時間`,first:`排定第一次一對一面談`,ofAll:(e,t)=>`已完成 ${e}/${t} 項`},code:{basic:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Basic() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>會議記錄</CardTitle>
        <CardDescription>12月17日更新</CardDescription>
      </CardHeader>
      共整理出 3 項決議與 5 項待辦事項，所有出席者皆可編輯。
    </Card>
  );
}`,"header-actions":`import { Pencil } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Icon } from "./ui/icon";

export function HeaderActions() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle trailing={<Badge tone="success">已分享</Badge>}>
          會議記錄
        </CardTitle>
        <CardDescription>12月17日更新</CardDescription>
        <CardActions>
          <IconButton label="重新命名" tone="plain" size="small">
            <Icon icon={Pencil} />
          </IconButton>
        </CardActions>
      </CardHeader>
      共整理出 3 項決議與 5 項待辦事項，所有出席者皆可編輯。
    </Card>
  );
}`,"with-footer":`import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";

export function WithFooter() {
  return (
    <Card style={{ width: 360 }}>
      <CardHeader>
        <CardTitle>通知設定</CardTitle>
        <CardDescription>隨時都能調整要接收的通知內容</CardDescription>
      </CardHeader>
      每天早上 9:00 寄送當日會議行程與即將到期的截止事項。
      <CardFooter>
        <Button tone="ghost">稍後再說</Button>
        <Button tone="primary">開啟通知</Button>
      </CardFooter>
    </Card>
  );
}`,"sticky-footer":`import { useState } from "react";
import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { Checkbox, CheckboxGroup } from "./ui/checkbox";
import { FormControlLabel } from "./ui/form-control-label";
import { ScrollArea } from "./ui/scroll-area";
import { Separator } from "./ui/separator";

export function StickyFooter() {
  const [done, setDone] = useState(["laptop", "mail", "key"]);
  return (
    <ScrollArea style={{ width: 420, height: 400 }}>
      <Card>
        <CardHeader>
          <CardTitle>新同事到職準備</CardTitle>
          <CardDescription>1月11日（週一）到職</CardDescription>
        </CardHeader>
        <CheckboxGroup
          aria-label="新同事到職準備"
          value={done}
          onValueChange={setDone}
        >
          <FormControlLabel control={<Checkbox value="laptop" />}>
            申請筆記型電腦
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="mail" />}>
            開通信箱與行事曆
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="key" />}>
            製作門禁卡
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="desk" />}>
            保留靠窗的座位
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="pay" />}>
            將匯款帳戶交給會計
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="buddy" />}>
            安排一位同事協助適應
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="lunch" />}>
            預訂團隊午餐的餐廳
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="tour" />}>
            規劃辦公室導覽
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="way" />}>
            寄送交通資訊與報到時間
          </FormControlLabel>
          <FormControlLabel control={<Checkbox value="first" />}>
            排定第一次一對一面談
          </FormControlLabel>
        </CheckboxGroup>
        <Separator />
        <CardFooter sticky>
          <span className="ui-tabular">{\`已完成 \${done.length}/\${10} 項\`}</span>
          <Button tone="primary">分享清單</Button>
        </CardFooter>
      </Card>
    </ScrollArea>
  );
}`,sizes:`import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";

export function Sizes() {
  return (
    <div style={{ display: "flex", flexWrap: "wrap", gap: "var(--space-5)" }}>
      <Card size="regular">
        <CardHeader>
          <CardTitle>通知設定</CardTitle>
          <CardDescription>隨時都能調整要接收的通知內容</CardDescription>
        </CardHeader>
        每天早上 9:00 寄送當日會議行程與即將到期的截止事項。
      </Card>
      <Card size="small">
        <CardHeader>
          <CardTitle>通知設定</CardTitle>
          <CardDescription>隨時都能調整要接收的通知內容</CardDescription>
        </CardHeader>
        每天早上 9:00 寄送當日會議行程與即將到期的截止事項。
      </Card>
      <Card size="large">
        <CardHeader>
          <CardTitle>通知設定</CardTitle>
          <CardDescription>隨時都能調整要接收的通知內容</CardDescription>
        </CardHeader>
        每天早上 9:00 寄送當日會議行程與即將到期的截止事項。
      </Card>
    </div>
  );
}`,lines:`import { Badge } from "./ui/badge";
import { Card, CardDescription, CardTitle } from "./ui/card";

export function Lines() {
  return (
    <div
      style={{
        display: "flex",
        flexWrap: "wrap",
        alignItems: "flex-start",
        justifyContent: "center",
        gap: "var(--space-8)",
      }}
    >
      <Card size="small" style={{ width: 200 }}>
        <CardTitle lines={1} trailing={<Badge leading={null}>3</Badge>}>
          行政部、設計部與客服部搬到三樓新辦公室的時間與注意事項
        </CardTitle>
        <CardDescription lines={1}>
          紙箱週四送達。請在箱子上寫好姓名和樓層，週五下班前放到走廊。
        </CardDescription>
      </Card>
      <Card size="small" style={{ width: 200 }}>
        <CardTitle lines={2}>
          行政部、設計部與客服部搬到三樓新辦公室的時間與注意事項
        </CardTitle>
        <CardDescription lines={2}>
          紙箱週四送達。請在箱子上寫好姓名和樓層，週五下班前放到走廊。
        </CardDescription>
      </Card>
      <Card size="small" style={{ width: 200 }}>
        <CardTitle lines="free">
          行政部、設計部與客服部搬到三樓新辦公室的時間與注意事項
        </CardTitle>
        <CardDescription>
          紙箱週四送達。請在箱子上寫好姓名和樓層，週五下班前放到走廊。
        </CardDescription>
      </Card>
    </div>
  );
}`,accent:`import { Check } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

export function Accent() {
  return (
    <Card tone="accent" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>下一題提問</CardTitle>
        <CardActions>
          <Button tone="surface" size="small">
            略過
          </Button>
          <Button tone="primary" size="small" leading={<Icon icon={Check} />}>
            已確認
          </Button>
        </CardActions>
      </CardHeader>
      請問貴公司希望合約從哪一天正式起算？
    </Card>
  );
}`,danger:`import { Card, CardHeader, CardTitle } from "./ui/card";

export function Danger() {
  return (
    <Card tone="danger" outlined style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>待釐清</CardTitle>
      </CardHeader>
      報價單的有效期限與客戶期望的簽約日期不一致。
    </Card>
  );
}`,product:`import { Heart } from "lucide-react";
import { HeartFilled } from "lucide-extended-react";
import { Card, CardActions, CardLink, CardMedia, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { Price } from "./ui/price";
import { Rating } from "./ui/rating";
import { Toggle } from "./ui/toggle";

function Shirt({ color }: { readonly color: string }) {
  return (
    <svg viewBox="0 0 200 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="200" height="160" fill="var(--color-subtle)" />
      <path
        fill={color}
        d="M82 30 58 42 36 74l20 14 8-10v58h72V78l8 10 20-14-22-32-24-12c-4 8-10 12-18 12s-14-4-18-12Z"
      />
      <path
        fill="none"
        stroke="#00000038"
        strokeWidth="2"
        strokeLinecap="round"
        d="M100 42v94M82 30l18 26 18-26M64 78l2-14M136 78l-2-14"
      />
    </svg>
  );
}

export function Product() {
  return (
    <Card size="small" outlined style={{ width: 220 }}>
      <CardMedia ratio={5 / 4}>
        <Shirt color="#a9b9a0" />
        <CardActions>
          <Toggle
            label="加入收藏"
            size="small"
            pressedIcon={<Icon icon={HeartFilled} />}
          >
            <Icon icon={Heart} />
          </Toggle>
        </CardActions>
      </CardMedia>
      <CardTitle>
        <CardLink href="#/card/product">寬鬆亞麻襯衫</CardLink>
      </CardTitle>
      <Rating value={4.3} count={128} size="small" />
      <Price amount={1280} before={1680} currency="TWD" />
    </Card>
  );
}`,article:`import { Card, CardLink, CardMedia } from "./ui/card";
import { InlineMeta } from "./ui/metadata";

function Desk() {
  return (
    <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="180" fill="#35404a" />
      <path fill="#f3d07d" opacity="0.34" d="M176 62 92 180h190Z" />
      <path fill="#1f262c" d="M0 142h320v38H0Z" />
      <path
        fill="none"
        stroke="#d9d3c5"
        strokeWidth="5"
        strokeLinecap="round"
        d="M242 140V92l-52-38"
      />
      <path
        fill="#d9d3c5"
        d="M160 58c4-18 34-26 44-10l-22 26ZM222 140h40v5h-40Z"
      />
    </svg>
  );
}

export function Article() {
  return (
    <Card outlined style={{ width: 320 }}>
      <CardMedia ratio={16 / 9}>
        <Desk />
      </CardMedia>
      <h3
        style={{
          margin: 0,
          color: "var(--color-text-strong)",
          fontSize: "var(--text-subtitle)",
          lineHeight: "var(--leading-subtitle)",
        }}
      >
        <CardLink href="#/card/article">檯燈怎麼擺，眼睛才不容易累</CardLink>
      </h3>
      <InlineMeta items={["12月12日", "閱讀約6分鐘"]} />
    </Card>
  );
}`,"event-card":`import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardLink,
  CardMedia,
  CardTitle,
} from "./ui/card";

function Lamps() {
  return (
    <svg viewBox="0 0 320 160" preserveAspectRatio="xMidYMid slice" aria-hidden>
      <rect width="320" height="160" fill="#c96f4a" />
      <g fill="none" stroke="#3e2c18" strokeWidth="4">
        <path d="M80 0v52M160 0v82M240 0v40" />
      </g>
      <path
        fill="#f6e6c0"
        d="M52 80a28 28 0 0 1 56 0ZM126 116a34 34 0 0 1 68 0ZM216 64a24 24 0 0 1 48 0Z"
      />
    </svg>
  );
}

export function EventCard() {
  return (
    <Card outlined style={{ width: 320 }}>
      <CardMedia ratio={2}>
        <Lamps />
      </CardMedia>
      <CardHeader>
        <CardTitle>
          <CardLink href="#/card/event-card">親手修好老檯燈</CardLink>
        </CardTitle>
        <CardDescription>1月22日（週四）18:30</CardDescription>
        <CardDescription>赤峰街工作室</CardDescription>
      </CardHeader>
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <Badge>剩餘4個名額</Badge>
        <Button tone="primary" size="small">
          報名
        </Button>
      </div>
    </Card>
  );
}`,agenda:`import { Plus } from "lucide-react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardActions, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import { List, ListCell, ListItem, ListRow, ListText } from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

export function Agenda() {
  const agenda = [
    { title: "確認上次待辦進度", person: "雅筑", length: 10 },
    { title: "敲定正式上線時程", person: "冠宇", length: 20 },
    { title: "方案報價與合約條款", person: "承翰", length: 15 },
    { title: "客服支援與聯絡窗口", person: "詩涵", length: 15 },
    { title: "資安審查問題回覆", person: "佳穎", length: 10 },
    { title: "確認下次開會日期", person: "雅筑", length: 5 },
  ];
  return (
    <Card
      style={{
        display: "flex",
        flexDirection: "column",
        width: 460,
        height: 340,
      }}
    >
      <CardHeader>
        <CardTitle
          trailing={
            <Badge className="ui-tabular">{\`共 \${agenda.length} 項\`}</Badge>
          }
        >
          會議議程
        </CardTitle>
        <CardActions>
          <Button tone="secondary" size="small" leading={<Icon icon={Plus} />}>
            新增議程
          </Button>
        </CardActions>
      </CardHeader>
      <ScrollArea>
        <List size="compact" columns="minmax(0, 1fr) 64px 56px">
          {agenda.map(({ title, person, length }) => (
            <ListItem key={title}>
              <ListRow>
                <ListText title={title} />
                <ListCell>{person}</ListCell>
                <ListCell className="ui-tabular">{\`\${length} 分鐘\`}</ListCell>
              </ListRow>
            </ListItem>
          ))}
        </List>
      </ScrollArea>
    </Card>
  );
}`}};export{e as default};