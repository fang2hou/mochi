var e={texts:{basic:`基本用法`,above:`顯示於連結上方`,beside:`顯示於連結旁`,scene:`段落內連結`,sceneNote:`滑鼠移入或取得焦點片刻後會展開卡片，游標移到卡片上時會保持開啟。`,person:`許雅筑`,personLink:`雅筑`,planningDept:`產品規劃部`,manager:`產品經理`,personNote:`正在整理新方案級距，預計週二例會分享既有客戶的轉換計畫。`,latest:`最近會議`,latestAt:`每週例會，12月22日`,tasks:`待辦事項`,threeTasks:`3 項，無逾期`,memo:`方案價格調整說明`,document:`文件`,memoAt:`12月19日更新`,memoNote:`比較三種年繳折扣方案，以及既有合約的凍漲期限。`,author:`作者`,comments:`留言`,twoOpen:`2 則待處理`,weekly:`每週例會`,meeting:`會議`,weeklyDay:`每週二`,weeklyTime:`10:00–10:45`,lessNote:`標題超過兩行會自動截斷，省略的區塊不會留下多餘空白。`,longTitle:`長標題`,minutes:`會議記錄`,minutesTitle:`會議記錄：2026 下半年既有合約新費率轉換方案與客戶通知時程規劃`,noText:`不含摘要文字`,noFacts:`不含中繼資料`,colleague:`陳冠宇`,support:`客戶支援部`,titleOnly:`僅顯示標題`,noMark:`不含圖示`,term:`費率凍漲期`,termNote:`方案調價後，既有客戶可維持原費率續約的期間。`,weeklyNote:`上週已確認轉換步驟，本週接著討論客服窗口分工。`,guests:`出席者`,six:`6 人`,nextOne:`下次會議`,nextAt:`12月29日`,p1:`我們決定採用`,p2:`在`,p3:`中提出的方案二，下次`,p4:`確認既有合約的適用條件，並於當天通知相關團隊。`},code:{basic:`import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function Basic() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">雅筑</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={<Avatar name="許雅筑" face="sakura" aria-hidden />}
        >
          <PreviewCardTitle>許雅筑</PreviewCardTitle>
          <PreviewCardMeta items={["產品規劃部", "產品經理"]} />
        </PreviewCardHeader>
        <PreviewCardText>
          正在整理新方案級距，預計週二例會分享既有客戶的轉換計畫。
        </PreviewCardText>
        <DescriptionList
          items={[
            ["最近會議", "每週例會，12月22日"],
            ["待辦事項", "3 項，無逾期"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"in-a-text":`import { Calendar, FileText } from "lucide-react";
import { type ReactNode } from "react";
import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

interface LinkedProps {
  readonly to: string;
  readonly mark: ReactNode;
  readonly title: string;
  readonly detail: readonly string[];
  readonly text: string;
  readonly facts: readonly (readonly [string, string])[];
}

function Linked({ to, mark, title, detail, text, facts }: LinkedProps) {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">{to}</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader mark={mark}>
          <PreviewCardTitle>{title}</PreviewCardTitle>
          <PreviewCardMeta items={detail} />
        </PreviewCardHeader>
        <PreviewCardText>{text}</PreviewCardText>
        <DescriptionList items={facts} />
      </PreviewCardContent>
    </PreviewCard>
  );
}

export function InAText() {
  return (
    <p
      style={{
        maxWidth: 560,
        margin: 0,
        lineHeight: "var(--leading-subtitle)",
      }}
    >
      我們決定採用
      <Linked
        to="雅筑"
        mark={<Avatar name="許雅筑" face="sakura" aria-hidden />}
        title="許雅筑"
        detail={["產品規劃部", "產品經理"]}
        text="正在整理新方案級距，預計週二例會分享既有客戶的轉換計畫。"
        facts={[
          ["最近會議", "每週例會，12月22日"],
          ["待辦事項", "3 項，無逾期"],
        ]}
      />
      在
      <Linked
        to="方案價格調整說明"
        mark={
          <Avatar name="文件">
            <Icon icon={FileText} size={20} />
          </Avatar>
        }
        title="方案價格調整說明"
        detail={["12月19日更新"]}
        text="比較三種年繳折扣方案，以及既有合約的凍漲期限。"
        facts={[
          ["作者", "許雅筑"],
          ["留言", "2 則待處理"],
        ]}
      />
      中提出的方案二，下次
      <Linked
        to="每週例會"
        mark={
          <Avatar name="會議">
            <Icon icon={Calendar} size={20} />
          </Avatar>
        }
        title="每週例會"
        detail={["每週二", "10:00–10:45"]}
        text="上週已確認轉換步驟，本週接著討論客服窗口分工。"
        facts={[
          ["出席者", "6 人"],
          ["下次會議", "12月29日"],
        ]}
      />
      確認既有合約的適用條件，並於當天通知相關團隊。
    </p>
  );
}`,above:`import { Calendar } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function Above() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">每週例會</PreviewCardTrigger>
      <PreviewCardContent side="top" align="center">
        <PreviewCardHeader
          mark={
            <Avatar name="會議">
              <Icon icon={Calendar} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>每週例會</PreviewCardTitle>
          <PreviewCardMeta items={["每週二", "10:00–10:45"]} />
        </PreviewCardHeader>
        <PreviewCardText>
          上週已確認轉換步驟，本週接著討論客服窗口分工。
        </PreviewCardText>
        <DescriptionList
          items={[
            ["出席者", "6 人"],
            ["下次會議", "12月29日"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,beside:`import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function Beside() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">雅筑</PreviewCardTrigger>
      <PreviewCardContent side="right">
        <PreviewCardHeader
          mark={<Avatar name="許雅筑" face="sakura" aria-hidden />}
        >
          <PreviewCardTitle>許雅筑</PreviewCardTitle>
          <PreviewCardMeta items={["產品規劃部", "產品經理"]} />
        </PreviewCardHeader>
        <PreviewCardText>
          正在整理新方案級距，預計週二例會分享既有客戶的轉換計畫。
        </PreviewCardText>
        <DescriptionList
          items={[
            ["最近會議", "每週例會，12月22日"],
            ["待辦事項", "3 項，無逾期"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"long-title":`import { FileText } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function LongTitle() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">會議記錄</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={
            <Avatar name="文件">
              <Icon icon={FileText} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>
            會議記錄：2026 下半年既有合約新費率轉換方案與客戶通知時程規劃
          </PreviewCardTitle>
          <PreviewCardMeta items={["12月19日更新"]} />
        </PreviewCardHeader>
        <PreviewCardText>
          比較三種年繳折扣方案，以及既有合約的凍漲期限。
        </PreviewCardText>
        <DescriptionList
          items={[
            ["作者", "許雅筑"],
            ["留言", "2 則待處理"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"without-text":`import { FileText } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { DescriptionList } from "./ui/metadata";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function WithoutText() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">
        方案價格調整說明
      </PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={
            <Avatar name="文件">
              <Icon icon={FileText} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>方案價格調整說明</PreviewCardTitle>
          <PreviewCardMeta items={["12月19日更新"]} />
        </PreviewCardHeader>
        <DescriptionList
          items={[
            ["作者", "許雅筑"],
            ["留言", "2 則待處理"],
          ]}
        />
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"name-only":`import { Avatar } from "./ui/avatar";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardMeta,
  PreviewCardHeader,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function NameOnly() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">陳冠宇</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={<Avatar name="陳冠宇" face="mugwort" aria-hidden />}
        >
          <PreviewCardTitle>陳冠宇</PreviewCardTitle>
          <PreviewCardMeta items={["客戶支援部"]} />
        </PreviewCardHeader>
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"title-only":`import { FileText } from "lucide-react";
import { Avatar } from "./ui/avatar";
import { Icon } from "./ui/icon";
import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardHeader,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function TitleOnly() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">
        方案價格調整說明
      </PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader
          mark={
            <Avatar name="文件">
              <Icon icon={FileText} size={20} />
            </Avatar>
          }
        >
          <PreviewCardTitle>方案價格調整說明</PreviewCardTitle>
        </PreviewCardHeader>
      </PreviewCardContent>
    </PreviewCard>
  );
}`,"without-mark":`import {
  PreviewCard,
  PreviewCardContent,
  PreviewCardHeader,
  PreviewCardText,
  PreviewCardTitle,
  PreviewCardTrigger,
} from "./ui/preview-card";

export function WithoutMark() {
  return (
    <PreviewCard>
      <PreviewCardTrigger href="#preview-card">費率凍漲期</PreviewCardTrigger>
      <PreviewCardContent>
        <PreviewCardHeader>
          <PreviewCardTitle>費率凍漲期</PreviewCardTitle>
        </PreviewCardHeader>
        <PreviewCardText>
          方案調價後，既有客戶可維持原費率續約的期間。
        </PreviewCardText>
      </PreviewCardContent>
    </PreviewCard>
  );
}`}};export{e as default};