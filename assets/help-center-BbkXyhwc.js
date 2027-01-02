var e={texts:{exampleHome:`查找解答與聯絡客服`,exampleStates:`載入中、無結果與錯誤`,ask:`需要什麼協助？`,search:`搜尋說明文章`,often:`熱門文章`,found:`文章`,home:`說明`,signIn:`登入`,invoices:`請款單`,payments:`收款`,team:`團隊`,plan:`方案`,data:`匯入與匯出`,code:`收不到登入驗證碼`,codeLead:`驗證碼通常會在1分鐘內寄達。若未收到，請試試以下方法。`,codeSteps:[`檢查垃圾郵件匣。`,`重新索取驗證碼，僅最新一組有效。`,`向公司資訊人員確認是否擋掉了我們寄出的信件。`],phone:`遺失了登入用的手機`,phoneLead:`使用復原碼即可重新登入。`,phoneSteps:[`在登入頁面選擇「使用復原碼」。`,`輸入設定兩步驟驗證時保存的其中一組復原碼。`,`前往「安全性」設定你的新手機。`],address:`修改已寄出請款單上的地址`,addressLead:`已寄出的請款單會保留原紀錄，你可以另開一份更正單取代。`,addressSteps:[`開啟該筆請款單，選擇「更正」。`,`輸入新地址並確認其餘內容。`,`寄出後，客戶會在同一封信中收到原單據與更正單。`],remind:`提醒客戶付款`,remindLead:`自付款期限隔日起，即可寄送付款提醒給客戶。`,remindSteps:[`開啟「請款單」，以「已逾期」篩選。`,`勾選要跟進的請款單。`,`選擇「寄送提醒」並確認信件內容。`],declined:`客戶刷卡失敗`,declinedLead:`只有客戶的發卡銀行知道確切的拒絕原因。`,declinedSteps:[`請客戶改用其他卡片或銀行轉帳。`,`開啟該筆請款單，選擇「重新寄送付款連結」。`],refund:`退還款項`,refundLead:`退款會退回原付款卡片，最多需5個工作天入帳。`,refundSteps:[`開啟該筆收款，選擇「退款”。`,`輸入全額或部分金額。`,`確認後，系統會寄信通知客戶。`],invite:`邀請成員加入團隊`,inviteLead:`每位成員皆以自己的信箱登入，不必共用密碼。`,inviteSteps:[`開啟「團隊」，選擇「邀請」。`,`輸入信箱並選擇權限角色。`,`邀請連結的有效期限為7天。`],leave:`成員離職時的帳號移交`,leaveLead:`移除成員後，對方處理過的所有資料都會保留下來。`,leaveSteps:[`開啟「團隊」並選取該名成員。`,`指定接手其客戶的同事。`,`選擇「移除」，對方的存取權限會立即停用。`],receipt:`下載方案付款收據`,receiptLead:`自註冊以來的每一筆收據皆可在此下載。`,receiptSteps:[`開啟「設定」，前往「方案」。`,`選擇「收據」並挑選月份。`],cancel:`取消訂閱方案`,cancelLead:`隨時都能取消，在已付費週期結束前仍可繼續使用。`,cancelSteps:[`開啟「設定」，前往「方案」。`,`選擇「取消方案」並確認。`,`下載你的請款單資料，我們會保留90天。`],export:`匯出請款單給會計師`,exportLead:`所有請款單與收款紀錄會彙整成同一個檔案。`,exportSteps:[`開啟「請款單」，選擇「匯出」。`,`選擇期間與會計師需要的格式。`,`寄出檔案或分享連結。`],import:`從試算表匯入客戶名單`,importLead:`只要準備好每列一位客戶的CSV檔案即可。`,importSteps:[`開啟「客戶」，選擇「匯入」。`,`將各欄對應至系統欄位。`,`確認預覽內容後執行匯入。`],helped:`這篇文章有幫助嗎？`,thanks:`很高興能幫上忙。`,sorry:`請留言給我們，我們會協助你處理。`,person:`還需要協助嗎？`,personOpen:`18:00前通常會在10分鐘內回覆。`,personClosed:`我們將於明天9:00恢復服務，每則訊息都會回覆。`,write:`寫信給我們`,number:`02-0100-0142`,sam:`林宥辰`,ida:`陳品妤`,leo:`張哲維`,about:`問題類別`,choose:`選擇類別`,what:`詳細情況`,whatHint:`請簡述原本預期的結果，以及實際看到的情況`,replyTo:`接收回覆的信箱`,mail:`yahsin@example.com`,mailWrong:`請輸入如name@example.com格式的電子郵件地址。`,send:`傳送`,cancelForm:`取消`,sentTitle:`已收到你的訊息`,sentText:e=>`林宥辰會在14:40左右回覆至${e}。`,done:`完成`,state:`狀態`,stateLoading:`載入中`,stateNone:`無結果`,stateFailed:`錯誤`,none:e=>`找不到與「${e}」相關的文章`,noneText:`請換個關鍵字試試，或直接寫信給我們。`,noneWord:`傳真`,showAll:`顯示所有類別`,failed:`搜尋暫時無法使用`,failedText:`請檢查網路連線後再試一次。`,tryAgain:`重試`},code:{"help-center":`import {
  ArrowLeftRight,
  CreditCard,
  KeyRound,
  type LucideIcon,
  MailCheck,
  BadgeCheck,
  Phone,
  ReceiptText,
  SearchX,
  Users,
} from "lucide-react";
import { useState } from "react";
import { Avatar, AvatarGroup } from "./ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "./ui/breadcrumb";
import { Button } from "./ui/button";
import { Card, CardLink, CardTitle } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import { EmptyState } from "./ui/empty-state";
import { FeedbackButton } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { List, ListItem, ListLabel, ListRow, ListText } from "./ui/list";
import { MessageRating, type Rating } from "./ui/message";
import { Page, PageBody, PageColumn } from "./ui/page";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { SearchField } from "./ui/search-field";
import { Separator } from "./ui/separator";
import { Select } from "./ui/select";
import { Textarea } from "./ui/textarea";

type SubjectId = "signIn" | "invoices" | "payments" | "team" | "plan" | "data";

interface Subject {
  readonly id: SubjectId;
  readonly icon: LucideIcon;
  readonly name: string;
}

interface Article {
  readonly id: string;
  readonly subject: SubjectId;
  readonly title: string;
  readonly lead: string;
  readonly steps: readonly string[];
}

function useSubjects(): readonly Subject[] {
  return [
    { id: "signIn", icon: KeyRound, name: "登入" },
    { id: "invoices", icon: ReceiptText, name: "請款單" },
    { id: "payments", icon: CreditCard, name: "收款" },
    { id: "team", icon: Users, name: "團隊" },
    { id: "plan", icon: BadgeCheck, name: "方案" },
    { id: "data", icon: ArrowLeftRight, name: "匯入與匯出" },
  ];
}

function useArticles(): readonly Article[] {
  return [
    {
      id: "code",
      subject: "signIn",
      title: "收不到登入驗證碼",
      lead: "驗證碼通常會在1分鐘內寄達。若未收到，請試試以下方法。",
      steps: [
        "檢查垃圾郵件匣。",
        "重新索取驗證碼，僅最新一組有效。",
        "向公司資訊人員確認是否擋掉了我們寄出的信件。",
      ],
    },
    {
      id: "address",
      subject: "invoices",
      title: "修改已寄出請款單上的地址",
      lead: "已寄出的請款單會保留原紀錄，你可以另開一份更正單取代。",
      steps: [
        "開啟該筆請款單，選擇「更正」。",
        "輸入新地址並確認其餘內容。",
        "寄出後，客戶會在同一封信中收到原單據與更正單。",
      ],
    },
    {
      id: "export",
      subject: "data",
      title: "匯出請款單給會計師",
      lead: "所有請款單與收款紀錄會彙整成同一個檔案。",
      steps: [
        "開啟「請款單」，選擇「匯出」。",
        "選擇期間與會計師需要的格式。",
        "寄出檔案或分享連結。",
      ],
    },
    {
      id: "phone",
      subject: "signIn",
      title: "遺失了登入用的手機",
      lead: "使用復原碼即可重新登入。",
      steps: [
        "在登入頁面選擇「使用復原碼」。",
        "輸入設定兩步驟驗證時保存的其中一組復原碼。",
        "前往「安全性」設定你的新手機。",
      ],
    },
    {
      id: "remind",
      subject: "invoices",
      title: "提醒客戶付款",
      lead: "自付款期限隔日起，即可寄送付款提醒給客戶。",
      steps: [
        "開啟「請款單」，以「已逾期」篩選。",
        "勾選要跟進的請款單。",
        "選擇「寄送提醒」並確認信件內容。",
      ],
    },
    {
      id: "declined",
      subject: "payments",
      title: "客戶刷卡失敗",
      lead: "只有客戶的發卡銀行知道確切的拒絕原因。",
      steps: [
        "請客戶改用其他卡片或銀行轉帳。",
        "開啟該筆請款單，選擇「重新寄送付款連結」。",
      ],
    },
    {
      id: "refund",
      subject: "payments",
      title: "退還款項",
      lead: "退款會退回原付款卡片，最多需5個工作天入帳。",
      steps: [
        "開啟該筆收款，選擇「退款”。",
        "輸入全額或部分金額。",
        "確認後，系統會寄信通知客戶。",
      ],
    },
    {
      id: "invite",
      subject: "team",
      title: "邀請成員加入團隊",
      lead: "每位成員皆以自己的信箱登入，不必共用密碼。",
      steps: [
        "開啟「團隊」，選擇「邀請」。",
        "輸入信箱並選擇權限角色。",
        "邀請連結的有效期限為7天。",
      ],
    },
    {
      id: "leave",
      subject: "team",
      title: "成員離職時的帳號移交",
      lead: "移除成員後，對方處理過的所有資料都會保留下來。",
      steps: [
        "開啟「團隊」並選取該名成員。",
        "指定接手其客戶的同事。",
        "選擇「移除」，對方的存取權限會立即停用。",
      ],
    },
    {
      id: "receipt",
      subject: "plan",
      title: "下載方案付款收據",
      lead: "自註冊以來的每一筆收據皆可在此下載。",
      steps: ["開啟「設定」，前往「方案」。", "選擇「收據」並挑選月份。"],
    },
    {
      id: "cancel",
      subject: "plan",
      title: "取消訂閱方案",
      lead: "隨時都能取消，在已付費週期結束前仍可繼續使用。",
      steps: [
        "開啟「設定」，前往「方案」。",
        "選擇「取消方案」並確認。",
        "下載你的請款單資料，我們會保留90天。",
      ],
    },
    {
      id: "import",
      subject: "data",
      title: "從試算表匯入客戶名單",
      lead: "只要準備好每列一位客戶的CSV檔案即可。",
      steps: [
        "開啟「客戶」，選擇「匯入」。",
        "將各欄對應至系統欄位。",
        "確認預覽內容後執行匯入。",
      ],
    },
  ];
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

interface ArticleListProps {
  readonly heading?: string;
  readonly articles: readonly Article[];
  readonly onOpen: (id: string) => void;
}

function ArticleList({ heading, articles, onOpen }: ArticleListProps) {
  const subjects = useSubjects();
  return (
    <section>
      {heading !== undefined && (
        <ListLabel style={{ paddingInline: "var(--space-10)" }}>
          {heading}
        </ListLabel>
      )}
      <Card style={{ padding: "var(--space-6) var(--space-2)" }}>
        <List divided arrow>
          {articles.map(({ id, subject, title }) => (
            <ListItem key={id}>
              <ListRow onClick={() => onOpen(id)}>
                <ListText
                  title={title}
                  description={
                    subjects.find((each) => each.id === subject)?.name
                  }
                />
              </ListRow>
            </ListItem>
          ))}
        </List>
      </Card>
    </section>
  );
}

interface ContactDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly subject: SubjectId | undefined;
}

function ContactDialog({ open, onOpenChange, subject }: ContactDialogProps) {
  const subjects = useSubjects();
  const [about, setAbout] = useState(subject);
  const [what, setWhat] = useState("");
  const [mail, setMail] = useState<string>("yahsin@example.com");
  const [stage, setStage] = useState<"writing" | "sending" | "sent">("writing");
  const [isChecked, setIsChecked] = useState(false);
  const [wasOpen, setWasOpen] = useState(open);
  if (open !== wasOpen) {
    setWasOpen(open);
    if (open) {
      setAbout(subject);
      if (stage === "sent") {
        setWhat("");
        setStage("writing");
      }
    }
  }
  const isRight = /^\\S+@\\S+\\.\\S+$/.test(mail);
  const send = async () => {
    setIsChecked(true);
    if (!isRight) return;
    setStage("sending");
    await new Promise((resolve) => {
      window.setTimeout(resolve, 900);
    });
    setStage("sent");
  };
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>寫信給我們</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <ContentTransition value={stage === "sent"}>
            {stage === "sent" ? (
              <EmptyState
                icon={MailCheck}
                title="已收到你的訊息"
                description={\`林宥辰會在14:40左右回覆至\${mail}。\`}
              />
            ) : (
              <div style={column}>
                <Field>
                  <FieldLabel>問題類別</FieldLabel>
                  <Select
                    label="問題類別"
                    placeholder="選擇類別"
                    value={about}
                    onValueChange={setAbout}
                    options={subjects.map(({ id, icon, name }) => ({
                      value: id,
                      icon,
                      label: name,
                    }))}
                    style={{ width: "100%" }}
                  />
                </Field>
                <Field>
                  <FieldLabel>詳細情況</FieldLabel>
                  <Textarea
                    aria-label="詳細情況"
                    placeholder="請簡述原本預期的結果，以及實際看到的情況"
                    minRows={4}
                    value={what}
                    onValueChange={setWhat}
                  />
                </Field>
                <Field invalid={isChecked && !isRight}>
                  <FieldLabel>接收回覆的信箱</FieldLabel>
                  <Input
                    type="email"
                    autoComplete="email"
                    value={mail}
                    onChange={(event) => setMail(event.target.value)}
                  />
                  <FieldMessage
                    error={
                      isChecked && !isRight
                        ? "請輸入如name@example.com格式的電子郵件地址。"
                        : undefined
                    }
                  />
                </Field>
              </div>
            )}
          </ContentTransition>
        </DialogBody>
        <DialogFooter>
          {stage === "sent" ? (
            <DialogClose render={<Button tone="primary" />}>完成</DialogClose>
          ) : (
            <>
              <DialogClose render={<Button tone="ghost" />}>取消</DialogClose>
              <FeedbackButton
                tone="primary"
                disabled={what.trim() === ""}
                feedback={stage === "sending" ? "working" : "idle"}
                onClick={() => void send()}
              >
                傳送
              </FeedbackButton>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Person({ subject }: { readonly subject?: SubjectId | undefined }) {
  const [isWriting, setIsWriting] = useState(false);
  return (
    <Card>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "var(--space-8)",
        }}
      >
        <div
          style={{
            display: "flex",
            flex: "1 1 260px",
            flexDirection: "column",
            gap: "var(--space-4)",
          }}
        >
          <AvatarGroup>
            <Avatar name="林宥辰" face="matcha" size="small" />
            <Avatar name="陳品妤" face="sakura" size="small" />
            <Avatar name="張哲維" face="chestnut" size="small" />
          </AvatarGroup>
          <div>
            <strong style={{ display: "block" }}>還需要協助嗎？</strong>
            <span style={{ color: "var(--color-text-2)" }}>
              18:00前通常會在10分鐘內回覆。
            </span>
          </div>
        </div>
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}
        >
          <Button
            tone="secondary"
            leading={<Icon icon={Phone} />}
            nativeButton={false}
            render={<a href={\`tel:\${"02-0100-0142".replace(/[^+\\d]/g, "")}\`} />}
          >
            02-0100-0142
          </Button>
          <Button tone="primary" onClick={() => setIsWriting(true)}>
            寫信給我們
          </Button>
        </div>
      </div>
      <ContactDialog
        open={isWriting}
        onOpenChange={setIsWriting}
        subject={subject}
      />
    </Card>
  );
}

interface PathProps {
  readonly levels: readonly (readonly [name: string, onGo: () => void])[];
  readonly here: string;
}

function Path({ levels, here }: PathProps) {
  return (
    <Breadcrumb>
      <BreadcrumbList>
        {levels.map(([name, onGo]) => (
          <BreadcrumbItem key={name}>
            <BreadcrumbLink render={<button type="button" />} onClick={onGo}>
              {name}
            </BreadcrumbLink>
          </BreadcrumbItem>
        ))}
        <BreadcrumbItem>
          <BreadcrumbPage>{here}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function ArticleText({ article }: { readonly article: Article }) {
  const [rating, setRating] = useState<Rating>();
  return (
    <Card>
      <Prose>
        <h1>{article.title}</h1>
        <p>{article.lead}</p>
        <ol>
          {article.steps.map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </Prose>
      <Separator />
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: "var(--space-8)",
        }}
      >
        <strong role="status">
          {rating === undefined
            ? "這篇文章有幫助嗎？"
            : rating === "good"
              ? "很高興能幫上忙。"
              : "請留言給我們，我們會協助你處理。"}
        </strong>
        <div style={{ display: "flex", gap: "var(--group-gap)" }}>
          <MessageRating value={rating} onValueChange={setRating} />
        </div>
      </div>
    </Card>
  );
}

function NothingFound({
  word,
  onClear,
}: {
  readonly word: string;
  readonly onClear: () => void;
}) {
  return (
    <EmptyState
      icon={SearchX}
      title={\`找不到與「\${word}」相關的文章\`}
      description="請換個關鍵字試試，或直接寫信給我們。"
      actions={
        <Button tone="secondary" onClick={onClear}>
          顯示所有類別
        </Button>
      }
    />
  );
}

export function HelpCenter() {
  const subjects = useSubjects();
  const articles = useArticles();
  const [word, setWord] = useState("");
  const [subjectId, setSubjectId] = useState<SubjectId>();
  const [articleId, setArticleId] = useState<string>();

  const needle = word.trim().toLowerCase();
  const found = articles.filter(({ title, lead, steps }) =>
    [title, lead, ...steps].join(" ").toLowerCase().includes(needle),
  );
  const article = articles.find(({ id }) => id === articleId);
  const subject = subjects.find(
    ({ id }) => id === (article?.subject ?? subjectId),
  );
  const goHome = () => {
    setSubjectId(undefined);
    setArticleId(undefined);
    setWord("");
  };
  const goSubject = (id: SubjectId) => {
    setSubjectId(id);
    setArticleId(undefined);
  };
  const place = articleId ?? subjectId ?? "home";
  return (
    <div style={{ width: "100%", height: 760 }}>
      <Page>
        <PageBody
          columns="minmax(0, 640px)"
          style={{ justifyContent: "center" }}
        >
          <ScrollArea key={place}>
            <PageColumn>
              {article !== undefined && subject !== undefined ? (
                <>
                  <Path
                    levels={[
                      ["說明", goHome],
                      [subject.name, () => goSubject(subject.id)],
                    ]}
                    here={article.title}
                  />
                  <ArticleText key={article.id} article={article} />
                </>
              ) : subject !== undefined ? (
                <>
                  <Path levels={[["說明", goHome]]} here={subject.name} />
                  <ArticleList
                    articles={articles.filter(
                      (each) => each.subject === subject.id,
                    )}
                    onOpen={setArticleId}
                  />
                </>
              ) : (
                <>
                  <h1
                    style={{
                      margin: "var(--space-8) 0 0",
                      color: "var(--color-text-strong)",
                      fontSize: "var(--text-page)",
                      lineHeight: "var(--leading-page)",
                      textAlign: "center",
                    }}
                  >
                    需要什麼協助？
                  </h1>
                  <SearchField
                    size="large"
                    placeholder="搜尋說明文章"
                    value={word}
                    onValueChange={setWord}
                  />
                  {needle === "" ? (
                    <>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(max(144px, 30%), 1fr))",
                          gap: "var(--space-6)",
                        }}
                      >
                        {subjects.map(({ id, icon, name }) => (
                          <Card key={id} size="small">
                            <Icon icon={icon} size={20} />
                            <CardTitle style={{ marginTop: "auto" }}>
                              <CardLink
                                render={<button type="button" />}
                                onClick={() => goSubject(id)}
                              >
                                {name}
                              </CardLink>
                            </CardTitle>
                          </Card>
                        ))}
                      </div>
                      <ArticleList
                        heading="熱門文章"
                        articles={articles.slice(0, 3)}
                        onOpen={setArticleId}
                      />
                    </>
                  ) : found.length === 0 ? (
                    <Card>
                      <NothingFound
                        word={word.trim()}
                        onClear={() => setWord("")}
                      />
                    </Card>
                  ) : (
                    <ArticleList
                      heading="文章"
                      articles={found}
                      onOpen={setArticleId}
                    />
                  )}
                </>
              )}
              <Person subject={subject?.id} />
            </PageColumn>
          </ScrollArea>
        </PageBody>
      </Page>
    </div>
  );
}`,"search-states":`import { SearchX } from "lucide-react";
import { type ReactNode, useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function NothingFound({
  word,
  onClear,
}: {
  readonly word: string;
  readonly onClear: () => void;
}) {
  return (
    <EmptyState
      icon={SearchX}
      title={\`找不到與「\${word}」相關的文章\`}
      description="請換個關鍵字試試，或直接寫信給我們。"
      actions={
        <Button tone="secondary" onClick={onClear}>
          顯示所有類別
        </Button>
      }
    />
  );
}

type State = "loading" | "retrying" | "none" | "failed";

export function SearchStates() {
  const [state, setState] = useState<State>("none");
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("none"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  const content: ReactNode =
    state === "failed" ? (
      <ErrorBanner
        title="搜尋暫時無法使用"
        actions={
          <Button
            tone="danger"
            size="compact"
            onClick={() => setState("retrying")}
          >
            重試
          </Button>
        }
      >
        請檢查網路連線後再試一次。
      </ErrorBanner>
    ) : (
      <NothingFound word="傳真" onClear={() => setState("loading")} />
    );
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="狀態"
        options={[
          { value: "loading", label: "載入中" },
          { value: "none", label: "無結果" },
          { value: "failed", label: "錯誤" },
        ]}
        value={isLoading ? "loading" : state}
        onValueChange={setState}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 280 }}>
        <ContentTransition
          value={state}
          loading={isLoading}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={4} />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {content}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};