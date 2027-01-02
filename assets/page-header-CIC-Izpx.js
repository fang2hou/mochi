var e={texts:{basic:`基本用法`,emptyTitle:`未命名狀態`,loadingTitle:`載入中`,narrowTitle:`窄寬度`,places:`搭配導覽與操作按鈕`,placesNote:``,rename:`行內重新命名`,renameNote:`點擊標題或編輯按鈕即可改名；按 Enter 儲存，按 Esc 取消。`,narrow:`載入與窄寬度處理`,narrowNote:`空間不足時會優先截斷標題文字，確保狀態徽章完整顯示。`,help:`說明`,settings:`設定`,title:`上線計畫`,knowledge:`文件庫`,switch:`切換檢視`,all:`全部`,preparing:`準備中`,untitled:`未命名`,long:`Q2 工程團隊招募計畫與新人報到時程`,check:`待確認`},code:{basic:`import { BookOpen } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Basic() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="文件庫" />
      </PageHeader>
    </div>
  );
}`,"fixed-places":`import { BookOpen, CircleQuestionMark, Settings } from "lucide-react";
import { Button, IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import {
  PageHeader,
  PageHeaderActions,
  PageHeaderNav,
  PageTitle,
} from "./ui/page-header";

export function FixedPlaces() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={BookOpen} title="文件庫" />
        <PageHeaderNav aria-label="切換檢視">
          <Button tone="quiet" size="small">
            全部
          </Button>
        </PageHeaderNav>
        <PageHeaderActions>
          <IconButton label="說明" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="設定" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`,renaming:`import { FileText } from "lucide-react";
import { useState } from "react";
import { Badge } from "./ui/badge";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Renaming() {
  const [title, setTitle] = useState("上線計畫");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          status={<Badge tone="info">準備中</Badge>}
          maxLength={100}
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,untitled:`import { FileText } from "lucide-react";
import { useState } from "react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Untitled() {
  const [title, setTitle] = useState("");
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title={title}
          placeholder="未命名"
          onRename={setTitle}
        />
      </PageHeader>
    </div>
  );
}`,loading:`import { FileText } from "lucide-react";
import { PageHeader, PageTitle } from "./ui/page-header";

export function Loading() {
  return (
    <div style={{ width: "100%" }}>
      <PageHeader>
        <PageTitle icon={FileText} title={undefined} />
      </PageHeader>
    </div>
  );
}`,narrow:`import { CircleQuestionMark, FileText, Settings } from "lucide-react";
import { Badge } from "./ui/badge";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";

export function Narrow() {
  return (
    <div style={{ width: 520 }}>
      <PageHeader>
        <PageTitle
          icon={FileText}
          title="Q2 工程團隊招募計畫與新人報到時程"
          status={<Badge tone="warning">待確認</Badge>}
        />
        <PageHeaderActions>
          <IconButton label="說明" tone="ghost">
            <Icon icon={CircleQuestionMark} size={20} />
          </IconButton>
          <IconButton label="設定" tone="ghost" tooltipAlign="end">
            <Icon icon={Settings} size={20} />
          </IconButton>
        </PageHeaderActions>
      </PageHeader>
    </div>
  );
}`}};export{e as default};