var e={texts:{basic:`基本用法`,forms:`圖示與標題`,titleOnly:`僅顯示標題`,loading:`載入狀態`,searching:`正在搜尋文件…`,documents:`文件`,none:`尚無文件`,noneText:`建立或匯入的文件都會顯示在這裡。`,importIt:`匯入`,create:`新增文件`,results:`搜尋結果`,noMatch:`找不到符合「報價單」的文件`,nothing:`找不到相關結果`},code:{basic:`import { FileText, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";

export function Basic() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>文件</CardTitle>
      </CardHeader>
      <EmptyState
        icon={FileText}
        title="尚無文件"
        description="建立或匯入的文件都會顯示在這裡。"
        actions={
          <>
            <Button tone="ghost">匯入</Button>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              新增文件
            </Button>
          </>
        }
      />
    </Card>
  );
}`,"icon-and-title":`import { SearchXDuotone } from "lucide-extended-react";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function IconAndTitle() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>搜尋結果</CardTitle>
      </CardHeader>
      <EmptyState icon={SearchXDuotone} title="找不到符合「報價單」的文件" />
    </Card>
  );
}`,"title-only":`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function TitleOnly() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState title="找不到相關結果" />
    </Card>
  );
}`,searching:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Spinner } from "./ui/spinner";

export function Searching() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState icon={<Spinner size={24} />} title="正在搜尋文件…" />
    </Card>
  );
}`}};export{e as default};