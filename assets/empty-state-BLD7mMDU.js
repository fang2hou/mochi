var e={texts:{basic:`기본`,forms:`아이콘과 제목`,titleOnly:`제목만 표시`,loading:`불러오는 상태`,searching:`문서 검색 중…`,documents:`문서`,none:`아직 문서가 없습니다`,noneText:`새로 만들거나 가져온 문서가 여기에 표시됩니다.`,importIt:`가져오기`,create:`새 문서`,results:`검색 결과`,noMatch:`“견적서”와 일치하는 문서가 없습니다`,nothing:`항목 없음`},code:{basic:`import { FileText, Plus } from "lucide-react";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Icon } from "./ui/icon";

export function Basic() {
  return (
    <Card style={{ width: 420 }}>
      <CardHeader>
        <CardTitle>문서</CardTitle>
      </CardHeader>
      <EmptyState
        icon={FileText}
        title="아직 문서가 없습니다"
        description="새로 만들거나 가져온 문서가 여기에 표시됩니다."
        actions={
          <>
            <Button tone="ghost">가져오기</Button>
            <Button tone="primary" leading={<Icon icon={Plus} />}>
              새 문서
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
        <CardTitle>검색 결과</CardTitle>
      </CardHeader>
      <EmptyState
        icon={SearchXDuotone}
        title="“견적서”와 일치하는 문서가 없습니다"
      />
    </Card>
  );
}`,"title-only":`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";

export function TitleOnly() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState title="항목 없음" />
    </Card>
  );
}`,searching:`import { Card } from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Spinner } from "./ui/spinner";

export function Searching() {
  return (
    <Card style={{ width: 420 }}>
      <EmptyState icon={<Spinner size={24} />} title="문서 검색 중…" />
    </Card>
  );
}`}};export{e as default};