var e={texts:{surfaces:`기본`,disabled:`비활성화`,scene:`설정 목록`,surfacesNote:`기본값으로는 여러 항목을 동시에 펼쳐 둘 수 있습니다.`,linesNote:`카드 안에서는 구분선 스타일이 잘 어울립니다. 한 번에 하나만 펼치려면 multiple={false}를 전달하세요.`,lines:`구분선 스타일`,q1:`초대된 멤버는 무엇을 할 수 있나요?`,a1:`공유된 문서를 읽고 댓글을 남길 수 있습니다. 편집 권한을 주려면 멤버 목록에서 역할을 변경하세요.`,q2:`결제 수단은 언제든 바꿀 수 있나요?`,a2:`언제든 변경할 수 있으며 다음 청구분부터 새 결제 수단이 적용됩니다.`,q3:`탈퇴하면 기존 데이터는 어떻게 되나요?`,a3:`30일 동안은 복구할 수 있고, 기간이 지나면 모두 삭제됩니다.`,reissue:`세금계산서 재발행`,soon:`준비 중인 기능입니다.`,workspace:`워크스페이스 설정`,twelve:`12명`,members:`멤버`,membersText:`관리자 2명, 편집자 6명, 뷰어 4명이 등록되어 있습니다.`,payment:`결제`,paymentText:`다음 결제일은 1월 4일이며, 영수증은 다음 날 발송됩니다.`,check:`확인 필요`,security:`보안`,securityText:`멤버 3명이 아직 2단계 인증을 설정하지 않았습니다.`},code:{basic:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

export function Basic() {
  return (
    <Accordion defaultValue={["invite"]} style={{ width: 560 }}>
      <AccordionItem value="invite">
        <AccordionTrigger>초대된 멤버는 무엇을 할 수 있나요?</AccordionTrigger>
        <AccordionPanel>
          공유된 문서를 읽고 댓글을 남길 수 있습니다. 편집 권한을 주려면 멤버
          목록에서 역할을 변경하세요.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="payment">
        <AccordionTrigger>결제 수단은 언제든 바꿀 수 있나요?</AccordionTrigger>
        <AccordionPanel>
          언제든 변경할 수 있으며 다음 청구분부터 새 결제 수단이 적용됩니다.
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="leave">
        <AccordionTrigger>
          탈퇴하면 기존 데이터는 어떻게 되나요?
        </AccordionTrigger>
        <AccordionPanel>
          30일 동안은 복구할 수 있고, 기간이 지나면 모두 삭제됩니다.
        </AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}`,lines:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Card } from "./ui/card";

export function Lines() {
  return (
    <Card style={{ width: 560 }}>
      <Accordion variant="lines">
        <AccordionItem value="invite">
          <AccordionTrigger>
            초대된 멤버는 무엇을 할 수 있나요?
          </AccordionTrigger>
          <AccordionPanel>
            공유된 문서를 읽고 댓글을 남길 수 있습니다. 편집 권한을 주려면 멤버
            목록에서 역할을 변경하세요.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger>
            결제 수단은 언제든 바꿀 수 있나요?
          </AccordionTrigger>
          <AccordionPanel>
            언제든 변경할 수 있으며 다음 청구분부터 새 결제 수단이 적용됩니다.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="leave">
          <AccordionTrigger>
            탈퇴하면 기존 데이터는 어떻게 되나요?
          </AccordionTrigger>
          <AccordionPanel>
            30일 동안은 복구할 수 있고, 기간이 지나면 모두 삭제됩니다.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}`,disabled:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

export function Disabled() {
  return (
    <Accordion style={{ width: 560 }}>
      <AccordionItem value="invoice" disabled>
        <AccordionTrigger>세금계산서 재발행</AccordionTrigger>
        <AccordionPanel>준비 중인 기능입니다.</AccordionPanel>
      </AccordionItem>
    </Accordion>
  );
}`,settings:`import { CreditCard, Shield, UsersRound } from "lucide-react";
import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";
import { Badge } from "./ui/badge";
import { Card, CardHeader, CardTitle } from "./ui/card";
import { Icon } from "./ui/icon";

export function Settings() {
  return (
    <Card style={{ width: 560 }}>
      <CardHeader>
        <CardTitle>워크스페이스 설정</CardTitle>
      </CardHeader>
      <Accordion variant="lines">
        <AccordionItem value="members">
          <AccordionTrigger
            leading={<Icon icon={UsersRound} />}
            trailing={<Badge>12명</Badge>}
          >
            멤버
          </AccordionTrigger>
          <AccordionPanel>
            관리자 2명, 편집자 6명, 뷰어 4명이 등록되어 있습니다.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger leading={<Icon icon={CreditCard} />}>
            결제
          </AccordionTrigger>
          <AccordionPanel>
            다음 결제일은 1월 4일이며, 영수증은 다음 날 발송됩니다.
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="security">
          <AccordionTrigger
            leading={<Icon icon={Shield} />}
            trailing={<Badge tone="warning">확인 필요</Badge>}
          >
            보안
          </AccordionTrigger>
          <AccordionPanel>
            멤버 3명이 아직 2단계 인증을 설정하지 않았습니다.
          </AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}`}};export{e as default};