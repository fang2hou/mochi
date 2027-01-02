var e={texts:{unread:`未讀列`,notices:`通知`,comment:`陳怡君在預算案中留言`,commentLine:`差旅費可以移到3月嗎？`,approved:`你的休假申請已核准`,approvedLine:`2月9日至2月13日`,invited:`張哲銘邀請你參加會議`,invitedLine:`明天上午10:00`,markRead:`全部標示為已讀`,basic:`基本用法`,compact:`緊湊列高`,busy:`單列載入中`,columns:`多欄位與表頭`,rowActions:`單列操作`,columnsNote:`表頭與各列共用同一套欄位格線。`,rowActionsNote:`操作按鈕獨立成欄，不會遮住標題文字。`,actions:`文件列表`,actionsNote:``,choosing:`選取狀態`,own:`設定項目列`,ownNote:`可直接在列內放入開關、按鈕或連結。`,documents:`文件`,name:`名稱`,updated:`最後更新`,owner:`負責人`,state:`狀態`,move:`移動`,remove:`刪除`,undo:`復原`,recent:`最近開啟的文件`,weekly:`每週摘要報表`,weeklyNote:`每週一早上寄送`,change:`變更`,language:`顯示語言`,japanese:`繁體中文`,terms:`使用條款`,termsNote:`整列皆可點擊開啟連結`,d1:`Q2 營運計畫`,d2:`招募網站文案與照片更新`,d3:`客戶滿意度調查結果`,d4:`辦公室搬遷規畫`,d5:`新人教育訓練教材`,day1:`12月17日`,day2:`12月16日`,day3:`12月12日`,day4:`12月9日`,day5:`12月5日`,sato:`許雅筑`,suzuki:`陳冠宇`,takahashi:`林佳穎`,tanaka:`吳承翰`,ito:`鄭宇珊`,public:`已發布`,draft:`草稿`,check:`待確認`,planning:`企劃部`,dev:`工程部`,press:`公關部`},code:{basic:`import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Basic() {
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title="許雅筑" description="企劃部" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="陳冠宇" description="工程部" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="林佳穎" description="公關部" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,compact:`import { FileText } from "lucide-react";
import { Icon } from "./ui/icon";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";

export function Compact() {
  return (
    <div style={{ width: 320 }}>
      <ListLabel>最近開啟的文件</ListLabel>
      <List size="compact">
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="Q2 營運計畫" />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="招募網站文案與照片更新" />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <Icon icon={FileText} />
            <ListText title="客戶滿意度調查結果" />
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,selected:`import { useState } from "react";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Selected() {
  const [person, setPerson] = useState("sato");
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow selected={person === "sato"} onClick={() => setPerson("sato")}>
          <ListText title="許雅筑" description="企劃部" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "suzuki"}
          onClick={() => setPerson("suzuki")}
        >
          <ListText title="陳冠宇" description="工程部" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow
          selected={person === "takahashi"}
          onClick={() => setPerson("takahashi")}
        >
          <ListText title="林佳穎" description="公關部" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,notifications:`import { useState } from "react";
import { Button } from "./ui/button";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Notifications() {
  const [read, setRead] = useState<readonly string[]>(["approved"]);
  const open = (id: string) => setRead([...read, id]);
  return (
    <div style={{ display: "grid", gap: "var(--space-4)", width: 360 }}>
      <Button
        tone="ghost"
        size="small"
        style={{ justifySelf: "end" }}
        onClick={() => setRead(["comment", "invited", "approved"])}
      >
        全部標示為已讀
      </Button>
      <List aria-label="通知">
        <ListItem>
          <ListRow
            unread={!read.includes("comment")}
            onClick={() => open("comment")}
          >
            <ListText
              title="陳怡君在預算案中留言"
              description="差旅費可以移到3月嗎？"
            />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow
            unread={!read.includes("invited")}
            onClick={() => open("invited")}
          >
            <ListText
              title="張哲銘邀請你參加會議"
              description="明天上午10:00"
            />
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow
            unread={!read.includes("approved")}
            onClick={() => open("approved")}
          >
            <ListText
              title="你的休假申請已核准"
              description="2月9日至2月13日"
            />
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,busy:`import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Busy() {
  return (
    <List style={{ width: 320 }}>
      <ListItem>
        <ListRow busy>
          <ListText title="Q2 營運計畫" />
        </ListRow>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="客戶滿意度調查結果" />
        </ListRow>
      </ListItem>
    </List>
  );
}`,columns:`import {
  List,
  ListCell,
  ListHeader,
  ListItem,
  ListRow,
  ListText,
} from "./ui/list";

const layout = {
  columns: "minmax(0, 2fr) 104px minmax(0, 1fr)",
  arrow: true,
};

export function Columns() {
  return (
    <div style={{ width: 640 }}>
      <ListHeader {...layout}>
        <span>名稱</span>
        <span>最後更新</span>
        <span>負責人</span>
      </ListHeader>
      <List divided {...layout}>
        <ListItem>
          <ListRow>
            <ListText title="Q2 營運計畫" />
            <ListCell className="ui-tabular">12月17日</ListCell>
            <ListCell>許雅筑</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title="客戶滿意度調查結果" />
            <ListCell className="ui-tabular">12月12日</ListCell>
            <ListCell>林佳穎</ListCell>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow>
            <ListText title="辦公室搬遷規畫" />
            <ListCell className="ui-tabular">12月9日</ListCell>
            <ListCell>吳承翰</ListCell>
          </ListRow>
        </ListItem>
      </List>
    </div>
  );
}`,actions:`import { Trash2 } from "lucide-react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListRowActions, ListText } from "./ui/list";

export function Actions() {
  return (
    <List size="compact" actions={1} style={{ width: 320 }}>
      <ListItem>
        <ListRow>
          <ListText title="Q2 營運計畫" />
        </ListRow>
        <ListRowActions>
          <IconButton label="刪除" tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
      <ListItem>
        <ListRow>
          <ListText title="招募網站文案與照片更新" />
        </ListRow>
        <ListRowActions>
          <IconButton label="刪除" tone="plain" size="compact">
            <Icon icon={Trash2} />
          </IconButton>
        </ListRowActions>
      </ListItem>
    </List>
  );
}`,settings:`import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Settings() {
  return (
    <Card style={{ width: 560 }}>
      <List divided>
        <ListItem>
          <ListRow render={<div />}>
            <ListText title="每週摘要報表" description="每週一早上寄送" />
            <Button tone="ghost" size="small">
              變更
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<div />}>
            <ListText title="顯示語言" description="繁體中文" />
            <Button tone="ghost" size="small">
              變更
            </Button>
          </ListRow>
        </ListItem>
        <ListItem>
          <ListRow render={<a href="#list" />}>
            <ListText title="使用條款" description="整列皆可點擊開啟連結" />
          </ListRow>
        </ListItem>
      </List>
    </Card>
  );
}`,documents:`import { FolderInput, Trash2 } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { Button, IconButton } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";
import {
  List,
  ListCell,
  ListHeader,
  ListItem,
  listLeaveMs,
  ListRow,
  ListRowActions,
  ListText,
} from "./ui/list";
import { ScrollArea } from "./ui/scroll-area";

const documentColumns = {
  columns: "minmax(160px, 2fr) 104px minmax(96px, 1fr) 112px",
  actions: 2,
  arrow: true,
};

export function Documents() {
  const documents = [
    {
      title: "Q2 營運計畫",
      date: "12月17日",
      owner: "許雅筑",
      state: "已發布",
      tone: "success" as const,
    },
    {
      title: "招募網站文案與照片更新",
      date: "12月16日",
      owner: "陳冠宇",
      state: "草稿",
      tone: "neutral" as const,
    },
    {
      title: "客戶滿意度調查結果",
      date: "12月12日",
      owner: "林佳穎",
      state: "待確認",
      tone: "warning" as const,
    },
    {
      title: "辦公室搬遷規畫",
      date: "12月9日",
      owner: "吳承翰",
      state: "草稿",
      tone: "neutral" as const,
    },
    {
      title: "新人教育訓練教材",
      date: "12月5日",
      owner: "鄭宇珊",
      state: "已發布",
      tone: "success" as const,
    },
  ];
  const [gone, setGone] = useState<readonly string[]>([]);
  const [leaving, setLeaving] = useState<string>();
  const remove = (title: string) => {
    setLeaving(title);
    window.setTimeout(() => {
      setGone((now) => [...now, title]);
      setLeaving(undefined);
    }, listLeaveMs);
  };
  return (
    <div
      style={{
        display: "grid",
        gridTemplateColumns: "minmax(0, 1fr)",
        justifyItems: "start",
        gap: "var(--space-8)",
      }}
    >
      <Card
        style={{
          display: "flex",
          flexDirection: "column",
          width: 860,
          maxWidth: "100%",
          height: 380,
        }}
      >
        <CardHeader>
          <CardTitle>文件</CardTitle>
        </CardHeader>
        <ScrollArea
          horizontal
          header={
            <ListHeader {...documentColumns}>
              <span>名稱</span>
              <span>最後更新</span>
              <span>負責人</span>
              <span>狀態</span>
            </ListHeader>
          }
        >
          <List divided {...documentColumns}>
            {documents
              .filter(({ title }) => !gone.includes(title))
              .map(({ title, date, owner, state, tone }) => (
                <ListItem key={title} leaving={leaving === title}>
                  <ListRow>
                    <ListText title={title} />
                    <ListCell className="ui-tabular">{date}</ListCell>
                    <ListCell>{owner}</ListCell>
                    <ListCell>
                      <Badge size="row" tone={tone}>
                        {state}
                      </Badge>
                    </ListCell>
                  </ListRow>
                  <ListRowActions>
                    <IconButton label="移動" tone="plain" size="compact">
                      <Icon icon={FolderInput} />
                    </IconButton>
                    <IconButton
                      label="刪除"
                      tone="plain"
                      size="compact"
                      onClick={() => remove(title)}
                    >
                      <Icon icon={Trash2} />
                    </IconButton>
                  </ListRowActions>
                </ListItem>
              ))}
          </List>
        </ScrollArea>
      </Card>
      <Button
        tone="ghost"
        size="small"
        disabled={gone.length === 0}
        onClick={() => setGone([])}
      >
        復原
      </Button>
    </div>
  );
}`}};export{e as default};