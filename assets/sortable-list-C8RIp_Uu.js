var e={texts:{agenda:`會議議程`,agendaNote:`拖曳把手調整順序，也可以選取把手後用方向鍵移動。`,fixedRow:`固定的列`,fixedRowNote:`固定的列留在原位，只有其他列會互換位置。`,controls:`高度不同、帶操作的列`,scrolling:`可捲動的列表`,scrollingNote:`拖到邊緣附近時，列表會繼續捲動。`,agendaName:`議程`,budget:`下一季預算`,hiring:`招募進度`,office:`辦公室搬遷`,questions:`提問時間`,min5:`5 分鐘`,min10:`10 分鐘`,min15:`15 分鐘`,min20:`20 分鐘`,columnsName:`匯出的欄位`,name:`姓名`,team:`部門`,mail:`電子郵件`,joined:`到職日`,firstDayName:`到職第一天`,laptop:`領取電腦`,laptopNote:`在三樓服務台`,tour:`參觀辦公室`,lunch:`和團隊吃午餐`,lunchNote:`中午在一樓集合`,required:e=>`將「${e}」設為必做`,remove:e=>`刪除「${e}」`,visitName:`今天的拜訪順序`,station:`車站旁的書店`,bakery:`坡上的麵包店`,clinic:`中央診所`,school:`綠地國小`,library:`市立圖書館`,florist:`街角花店`,museum:`地方文物館`,cafe:`河邊咖啡館`},code:{agenda:`import { useState } from "react";
import { SortableList } from "./ui/sortable-list";

export function Agenda() {
  const [topics, setTopics] = useState([
    { id: "budget", title: "下一季預算", length: "20 分鐘" },
    { id: "hiring", title: "招募進度", length: "10 分鐘" },
    { id: "office", title: "辦公室搬遷", length: "15 分鐘" },
    { id: "questions", title: "提問時間", length: "5 分鐘" },
  ]);
  return (
    <SortableList
      label="議程"
      items={topics}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setTopics}
      style={{ width: 360 }}
    >
      {({ title, length }) => (
        <>
          <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          <span
            className="ui-tabular"
            style={{
              color: "var(--color-text-3)",
              fontSize: "var(--text-note)",
              whiteSpace: "nowrap",
            }}
          >
            {length}
          </span>
        </>
      )}
    </SortableList>
  );
}`,"fixed-row":`import { useState } from "react";
import { SortableList } from "./ui/sortable-list";

export function FixedRow() {
  const [columns, setColumns] = useState([
    { id: "name", title: "姓名" },
    { id: "team", title: "部門" },
    { id: "mail", title: "電子郵件" },
    { id: "joined", title: "到職日" },
  ]);
  return (
    <SortableList
      label="匯出的欄位"
      items={columns}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      isFixed={({ id }) => id === "name"}
      onItemsChange={setColumns}
      style={{ width: 280 }}
    >
      {({ title }) => title}
    </SortableList>
  );
}`,"with-controls":`import { Trash2 } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { SortableList } from "./ui/sortable-list";
import { Switch } from "./ui/switch";

export function WithControls() {
  const [steps, setSteps] = useState([
    { id: "laptop", title: "領取電腦", note: "在三樓服務台", isRequired: true },
    { id: "tour", title: "參觀辦公室", isRequired: false },
    {
      id: "lunch",
      title: "和團隊吃午餐",
      note: "中午在一樓集合",
      isRequired: false,
    },
  ]);
  return (
    <SortableList
      label="到職第一天"
      items={steps}
      itemKey={({ id }) => id}
      itemName={({ title }) => title}
      onItemsChange={setSteps}
      style={{ width: 360 }}
    >
      {({ id, title, note, isRequired }) => (
        <>
          <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
            <span>{title}</span>
            {note !== undefined && (
              <span
                style={{
                  color: "var(--color-text-2)",
                  fontSize: "var(--text-note)",
                  lineHeight: "var(--leading-note)",
                }}
              >
                {note}
              </span>
            )}
          </span>
          <Switch
            size="small"
            label={\`將「\${title}」設為必做\`}
            checked={isRequired}
            onCheckedChange={(checked) =>
              setSteps((all) =>
                all.map((each) =>
                  each.id === id ? { ...each, isRequired: checked } : each,
                ),
              )
            }
          />
          <IconButton
            label={\`刪除「\${title}」\`}
            size="compact"
            tone="plain"
            tooltip={false}
            disabled={steps.length === 1}
            onClick={() =>
              setSteps((all) => all.filter((each) => each.id !== id))
            }
          >
            <Icon icon={Trash2} />
          </IconButton>
        </>
      )}
    </SortableList>
  );
}`,scrolling:`import { useState } from "react";
import { ScrollArea } from "./ui/scroll-area";
import { SortableList } from "./ui/sortable-list";

export function Scrolling() {
  const [visits, setVisits] = useState([
    { id: "station", title: "車站旁的書店" },
    { id: "bakery", title: "坡上的麵包店" },
    { id: "clinic", title: "中央診所" },
    { id: "school", title: "綠地國小" },
    { id: "library", title: "市立圖書館" },
    { id: "florist", title: "街角花店" },
    { id: "museum", title: "地方文物館" },
    { id: "cafe", title: "河邊咖啡館" },
  ]);
  return (
    <ScrollArea style={{ width: 320, height: 240 }}>
      <SortableList
        label="今天的拜訪順序"
        items={visits}
        itemKey={({ id }) => id}
        itemName={({ title }) => title}
        onItemsChange={setVisits}
        style={{ padding: "var(--space-4) var(--space-8) var(--space-8)" }}
      >
        {({ title }, index) => (
          <>
            <span
              className="ui-tabular"
              style={{ minWidth: "1.2em", color: "var(--color-text-3)" }}
            >
              {index + 1}
            </span>
            <span style={{ flex: 1, minWidth: 0 }}>{title}</span>
          </>
        )}
      </SortableList>
    </ScrollArea>
  );
}`}};export{e as default};