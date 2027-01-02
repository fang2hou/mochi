var e={texts:{groups:`基本用法`,counted:`顯示數量`,disabled:`停用`,scene:`檢查清單`,groupsNote:``,own:`自訂觸發按鈕`,ownNote:`任何按鈕都能當作觸發按鈕。放入 CollapsibleIcon 後，兩個箭頭會隨展開與收合轉向。`,list:`檢查清單`,contract:`合約`,c1:`確認合約起始日`,c2:`付款條件`,c3:`解約條款`,running:`維運作業`,r1:`緊急聯絡窗口`,r2:`異常通報流程`,other:`其他`,nothing:`尚無項目`,count:e=>String(e),history:`變更紀錄`,historyText:`許雅筑於 12月17日修改了起始日期；陳冠宇於 12月15日新增了付款條件。`,file:`服務合約`,fileState:`第4版，12月17日更新`,by1:`林雅筑`,change1:`將生效日改為4月1日`,at1:`12月17日`,by2:`陳冠宇`,change2:`將付款方式改為每月月底結算`,at2:`12月15日`,by3:`張承翰`,change3:`將解約通知期延長為60天`,at3:`12月11日`},code:{basic:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Basic() {
  return (
    <Collapsible style={{ width: 420 }}>
      <CollapsibleTrigger>變更紀錄</CollapsibleTrigger>
      <CollapsiblePanel>
        許雅筑於 12月17日修改了起始日期；陳冠宇於 12月15日新增了付款條件。
      </CollapsiblePanel>
    </Collapsible>
  );
}`,"with-count":`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function WithCount() {
  return (
    <Collapsible defaultOpen style={{ width: 420 }}>
      <CollapsibleTrigger trailing="2">維運作業</CollapsibleTrigger>
      <CollapsiblePanel>
        <List size="compact">
          <ListItem>
            <ListRow>
              <ListText title="緊急聯絡窗口" />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title="異常通報流程" />
            </ListRow>
          </ListItem>
        </List>
      </CollapsiblePanel>
    </Collapsible>
  );
}`,"own-button":`import { Button } from "./ui/button";
import { Card, CardDescription, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsibleIcon,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { Timeline, TimelineItem } from "./ui/timeline";

export function OwnButton() {
  return (
    <Card style={{ width: 460 }}>
      <CardHeader>
        <CardTitle>服務合約</CardTitle>
        <CardDescription>第4版，12月17日更新</CardDescription>
      </CardHeader>
      <Collapsible>
        <CollapsibleTrigger
          render={
            <Button tone="ghost" size="small" trailing={<CollapsibleIcon />} />
          }
        >
          變更紀錄
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <Timeline style={{ paddingTop: "var(--space-5)" }}>
            <TimelineItem
              by="林雅筑"
              title="將生效日改為4月1日"
              at="12月17日"
            />
            <TimelineItem
              by="陳冠宇"
              title="將付款方式改為每月月底結算"
              at="12月15日"
            />
            <TimelineItem
              by="張承翰"
              title="將解約通知期延長為60天"
              at="12月11日"
            />
          </Timeline>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`,disabled:`import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";

export function Disabled() {
  return (
    <Collapsible disabled style={{ width: 420 }}>
      <CollapsibleTrigger trailing="0">其他</CollapsibleTrigger>
      <CollapsiblePanel>尚無項目</CollapsiblePanel>
    </Collapsible>
  );
}`,checklist:`import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { List, ListItem, ListRow, ListText } from "./ui/list";

export function Checklist() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>檢查清單</CardTitle>
      </CardHeader>
      <Collapsible defaultOpen>
        <CollapsibleTrigger trailing="3">合約</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="確認合約起始日" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="付款條件" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="解約條款" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger trailing="2">維運作業</CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title="緊急聯絡窗口" />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title="異常通報流程" />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}`}};export{e as default};