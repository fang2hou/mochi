import { Button } from "../../registry/ui/button";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import {
  Collapsible,
  CollapsibleIcon,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "../../registry/ui/collapsible";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import { Timeline, TimelineItem } from "../../registry/ui/timeline";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "折りたたみ", zh: "折叠面板", en: "Collapsible" },
  group: "layout",
};

export const texts = defineTexts({
  ja: {
    groups: "基本",
    counted: "件数付き",
    disabled: "無効",
    scene: "確認リスト",
    groupsNote: "",
    own: "任意のボタンから開閉",
    ownNote:
      "任意のボタンをトリガーにできます。CollapsibleIconを入れると、2つの矢印が開閉に合わせて向きを変えます。",
    list: "確認リスト",
    contract: "契約について",
    c1: "開始日の確認",
    c2: "支払い条件",
    c3: "解約時の取り扱い",
    running: "運用について",
    r1: "問い合わせ窓口",
    r2: "障害時の連絡手段",
    other: "その他",
    nothing: "項目はありません",
    count: (count: number) => `${count}件`,
    history: "変更履歴",
    historyText:
      "12月17日に佐藤さんが開始日を変更しました。12月15日に鈴木さんが支払い条件を追加しました。",
    file: "業務委託契約書",
    fileState: "第4版、12月17日更新",
    by1: "佐藤 美咲",
    change1: "開始日を4月1日に変更",
    at1: "12月17日",
    by2: "鈴木 健太",
    change2: "支払いを月末締めに変更",
    at2: "12月15日",
    by3: "高橋 直人",
    change3: "解約の通知期限を60日前に変更",
    at3: "12月11日",
  },
  zh: {
    groups: "基本用法",
    counted: "带数量",
    disabled: "禁用",
    scene: "分组核对清单",
    groupsNote: "",
    own: "自定义触发按钮",
    ownNote:
      "可以用任意按钮触发。按钮里放上 CollapsibleIcon，两个箭头会随展开和收起转向。",
    list: "分组核对清单",
    contract: "关于合同",
    c1: "合同生效日期",
    c2: "付款条件",
    c3: "提前解约约定",
    running: "关于运营",
    r1: "客服联系方式",
    r2: "故障应急联系方式",
    other: "其他",
    nothing: "没有内容",
    count: (count: number) => `${count} 项`,
    history: "修改记录",
    historyText:
      "12 月 17 日，林晓雯更改了开始日期。12 月 15 日，陈宇添加了付款条件。",
    file: "服务合同",
    fileState: "第4版，12月17日更新",
    by1: "林晓雯",
    change1: "把生效日期改为4月1日",
    at1: "12月17日",
    by2: "陈宇",
    change2: "把付款方式改为每月月底结算",
    at2: "12月15日",
    by3: "王思远",
    change3: "把解约通知期延长到60天",
    at3: "12月11日",
  },
  en: {
    groups: "Basic",
    counted: "With count",
    disabled: "Disabled",
    scene: "Checklist",
    groupsNote: "",
    own: "Custom trigger",
    ownNote:
      "Pass any button as the trigger. CollapsibleIcon turns its two arrows as the section opens and closes.",
    list: "Checklist",
    contract: "Contract",
    c1: "Confirm the start date",
    c2: "Payment terms",
    c3: "Cancellation terms",
    running: "Operations",
    r1: "Who to contact",
    r2: "How to report an outage",
    other: "Other",
    nothing: "No items yet",
    count: (count: number) => String(count),
    history: "History",
    historyText:
      "Maya changed the start date on Dec 17. Owen added the payment terms on Dec 15.",
    file: "Service agreement",
    fileState: "Version 4, updated Dec 17",
    by1: "Maya Chen",
    change1: "moved the start date to April 1",
    at1: "Dec 17",
    by2: "Owen Hart",
    change2: "switched to monthly billing",
    at2: "Dec 15",
    by3: "Daniel Reed",
    change3: "set the notice period to 60 days",
    at3: "Dec 11",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Collapsible style={{ width: 420 }}>
      <CollapsibleTrigger>{t.history}</CollapsibleTrigger>
      <CollapsiblePanel>{t.historyText}</CollapsiblePanel>
    </Collapsible>
  );
}

function WithCount() {
  const t = useTexts(texts);
  return (
    <Collapsible defaultOpen style={{ width: 420 }}>
      <CollapsibleTrigger trailing={t.count(2)}>{t.running}</CollapsibleTrigger>
      <CollapsiblePanel>
        <List size="compact">
          <ListItem>
            <ListRow>
              <ListText title={t.r1} />
            </ListRow>
          </ListItem>
          <ListItem>
            <ListRow>
              <ListText title={t.r2} />
            </ListRow>
          </ListItem>
        </List>
      </CollapsiblePanel>
    </Collapsible>
  );
}

function OwnButton() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 460 }}>
      <CardHeader>
        <CardTitle>{t.file}</CardTitle>
        <CardDescription>{t.fileState}</CardDescription>
      </CardHeader>
      <Collapsible>
        <CollapsibleTrigger
          render={
            <Button tone="ghost" size="small" trailing={<CollapsibleIcon />} />
          }
        >
          {t.history}
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <Timeline style={{ paddingTop: "var(--space-5)" }}>
            <TimelineItem by={t.by1} title={t.change1} at={t.at1} />
            <TimelineItem by={t.by2} title={t.change2} at={t.at2} />
            <TimelineItem by={t.by3} title={t.change3} at={t.at3} />
          </Timeline>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Collapsible disabled style={{ width: 420 }}>
      <CollapsibleTrigger trailing={t.count(0)}>{t.other}</CollapsibleTrigger>
      <CollapsiblePanel>{t.nothing}</CollapsiblePanel>
    </Collapsible>
  );
}

function Checklist() {
  const t = useTexts(texts);
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>{t.list}</CardTitle>
      </CardHeader>
      <Collapsible defaultOpen>
        <CollapsibleTrigger trailing={t.count(3)}>
          {t.contract}
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title={t.c1} />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title={t.c2} />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title={t.c3} />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
      <Collapsible>
        <CollapsibleTrigger trailing={t.count(2)}>
          {t.running}
        </CollapsibleTrigger>
        <CollapsiblePanel>
          <List size="compact">
            <ListItem>
              <ListRow>
                <ListText title={t.r1} />
              </ListRow>
            </ListItem>
            <ListItem>
              <ListRow>
                <ListText title={t.r2} />
              </ListRow>
            </ListItem>
          </List>
        </CollapsiblePanel>
      </Collapsible>
    </Card>
  );
}

export default function CollapsibleDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.groups} note={t.groupsNote} of={Basic} />
      <Example title={t.counted} of={WithCount} />
      <Example title={t.own} note={t.ownNote} ground="desk" of={OwnButton} />
      <Example title={t.disabled} of={Disabled} />
      <Example title={t.scene} ground="desk" of={Checklist} />
    </Examples>
  );
}
