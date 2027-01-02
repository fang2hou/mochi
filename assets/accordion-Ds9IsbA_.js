var e={texts:{surfaces:`基本用法`,disabled:`停用`,scene:`設定列表`,surfacesNote:`預設可同時展開多個項目。`,linesNote:`在卡片內可改用分隔線樣式；傳入 multiple={false} 則一次只展開一項。`,lines:`分隔線樣式`,q1:`受邀成員有哪些權限？`,a1:`預設可瀏覽共用文件並留言。若需開放編輯，請至成員列表調整身分。`,q2:`可以隨時更換付款方式嗎？`,a2:`隨時都可以，新的付款方式會從下一期帳單開始生效。`,q3:`退租後資料會如何處理？`,a3:`資料會保留 30 天供你還原，期滿後將全數刪除。`,reissue:`補開發票`,soon:`即將推出。`,workspace:`工作區設定`,twelve:`12 人`,members:`成員`,membersText:`2 位管理員、6 位編輯者、4 位檢視者。`,payment:`帳務與付款`,paymentText:`下期扣款日為 1月5日，電子發票將於隔日寄出。`,check:`待確認`,security:`安全性`,securityText:`尚有 3 位成員未完成兩步驟驗證設定。`},code:{basic:`import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "./ui/accordion";

export function Basic() {
  return (
    <Accordion defaultValue={["invite"]} style={{ width: 560 }}>
      <AccordionItem value="invite">
        <AccordionTrigger>受邀成員有哪些權限？</AccordionTrigger>
        <AccordionPanel>
          預設可瀏覽共用文件並留言。若需開放編輯，請至成員列表調整身分。
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="payment">
        <AccordionTrigger>可以隨時更換付款方式嗎？</AccordionTrigger>
        <AccordionPanel>
          隨時都可以，新的付款方式會從下一期帳單開始生效。
        </AccordionPanel>
      </AccordionItem>
      <AccordionItem value="leave">
        <AccordionTrigger>退租後資料會如何處理？</AccordionTrigger>
        <AccordionPanel>
          資料會保留 30 天供你還原，期滿後將全數刪除。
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
          <AccordionTrigger>受邀成員有哪些權限？</AccordionTrigger>
          <AccordionPanel>
            預設可瀏覽共用文件並留言。若需開放編輯，請至成員列表調整身分。
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger>可以隨時更換付款方式嗎？</AccordionTrigger>
          <AccordionPanel>
            隨時都可以，新的付款方式會從下一期帳單開始生效。
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="leave">
          <AccordionTrigger>退租後資料會如何處理？</AccordionTrigger>
          <AccordionPanel>
            資料會保留 30 天供你還原，期滿後將全數刪除。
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
        <AccordionTrigger>補開發票</AccordionTrigger>
        <AccordionPanel>即將推出。</AccordionPanel>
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
        <CardTitle>工作區設定</CardTitle>
      </CardHeader>
      <Accordion variant="lines">
        <AccordionItem value="members">
          <AccordionTrigger
            leading={<Icon icon={UsersRound} />}
            trailing={<Badge>12 人</Badge>}
          >
            成員
          </AccordionTrigger>
          <AccordionPanel>2 位管理員、6 位編輯者、4 位檢視者。</AccordionPanel>
        </AccordionItem>
        <AccordionItem value="payment">
          <AccordionTrigger leading={<Icon icon={CreditCard} />}>
            帳務與付款
          </AccordionTrigger>
          <AccordionPanel>
            下期扣款日為 1月5日，電子發票將於隔日寄出。
          </AccordionPanel>
        </AccordionItem>
        <AccordionItem value="security">
          <AccordionTrigger
            leading={<Icon icon={Shield} />}
            trailing={<Badge tone="warning">待確認</Badge>}
          >
            安全性
          </AccordionTrigger>
          <AccordionPanel>尚有 3 位成員未完成兩步驟驗證設定。</AccordionPanel>
        </AccordionItem>
      </Accordion>
    </Card>
  );
}`}};export{e as default};