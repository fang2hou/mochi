import {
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
import { type ReactNode, useEffect, useState } from "react";
import { Avatar, AvatarGroup } from "../../registry/ui/avatar";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "../../registry/ui/breadcrumb";
import { Button } from "../../registry/ui/button";
import { Card, CardLink, CardTitle } from "../../registry/ui/card";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../registry/ui/dialog";
import { EmptyState } from "../../registry/ui/empty-state";
import { ErrorBanner } from "../../registry/ui/error-banner";
import { FeedbackButton } from "../../registry/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  List,
  ListItem,
  ListLabel,
  ListRow,
  ListText,
} from "../../registry/ui/list";
import { MessageRating, type Rating } from "../../registry/ui/message";
import { Page, PageBody, PageColumn } from "../../registry/ui/page";
import { Prose } from "../../registry/ui/prose";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SearchField } from "../../registry/ui/search-field";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Separator } from "../../registry/ui/separator";
import { SimpleSelect } from "../../registry/ui/simple-select";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Textarea } from "../../registry/ui/textarea";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ヘルプセンター", zh: "帮助中心", en: "Help center" },
  group: "screens",
  topic: "support",
};

export const texts = defineTexts({
  ja: {
    exampleHome: "疑問の解決から問い合わせまで",
    exampleStates: "読み込み中、該当なし、エラー",
    ask: "どのようなことでお困りですか？",
    search: "ヘルプを検索",
    often: "よく読まれている記事",
    found: "記事",
    home: "ヘルプ",
    signIn: "ログイン",
    invoices: "請求書",
    payments: "決済",
    team: "チーム",
    plan: "プラン",
    data: "インポートとエクスポート",
    code: "ログイン用の確認コードが届かないとき",
    codeLead:
      "確認コードは1分以内に届きます。届かない場合は、次の点をご確認ください。",
    codeSteps: [
      "迷惑メールフォルダを確認します。",
      "コードを再送信します。有効なのは最新のコードのみです。",
      "当社からのメールが遮断されていないか、社内の情報システム担当者にご確認ください。",
    ],
    phone: "ログイン用のスマホを紛失したとき",
    phoneLead: "リカバリーコードを使ってログインできます。",
    phoneSteps: [
      "ログイン画面で「リカバリーコードを使う」を選びます。",
      "2段階認証の設定時に保存したコードの1つを入力します。",
      "「セキュリティ」から新しいスマホを登録します。",
    ],
    address: "送信済み請求書の宛先変更",
    addressLead:
      "送信済みの請求書はそのまま履歴に残り、修正版を新しく発行して差し替えます。",
    addressSteps: [
      "対象の請求書を開き、「修正して再発行」を選びます。",
      "新しい住所を入力し、ほかの内容を確認します。",
      "送信します。修正前と修正後の両方の書類が1通のメールで取引先に届きます。",
    ],
    remind: "取引先への支払いリマインド",
    remindLead: "支払期日の翌日からリマインドメールを送れます。",
    remindSteps: [
      "「請求書」を開き、「期限超過」で絞り込みます。",
      "リマインドを送りたい請求書を選択します。",
      "「リマインドを送信」を選び、文面を確認します。",
    ],
    declined: "取引先のカード決済エラーへの対応",
    declinedLead:
      "承認されなかった詳しい理由は、カード発行会社にしか開示されません。",
    declinedSteps: [
      "別のカードまたは銀行振込でのお支払いを取引先にお願いしてください。",
      "対象の請求書を開き、「支払いリンクを再送信」を選びます。",
    ],
    refund: "決済の返金手続き",
    refundLead:
      "返金は支払いに使われたカードへ戻され、反映まで最大5営業日かかります。",
    refundSteps: [
      "対象の決済を開き、「返金」を選びます。",
      "全額または一部の金額を入力します。",
      "確定すると、取引先にメールで通知されます。",
    ],
    invite: "チームへのメンバー追加",
    inviteLead:
      "各自のメールアドレスでログインするため、パスワードを共有する必要はありません。",
    inviteSteps: [
      "「チーム」を開き、「招待」を選びます。",
      "メールアドレスを入力し、権限を選びます。",
      "招待リンクの有効期限は7日間です。",
    ],
    leave: "退職メンバーのアクセス権削除",
    leaveLead: "担当していたデータをすべて残したまま、メンバーを削除できます。",
    leaveSteps: [
      "「チーム」を開き、対象のメンバーを選びます。",
      "担当していた取引先の引き継ぎ先を選びます。",
      "「削除」を選ぶと、アクセス権はただちに停止されます。",
    ],
    receipt: "プラン利用料の領収書ダウンロード",
    receiptLead: "ご契約以降のすべての領収書をダウンロードできます。",
    receiptSteps: [
      "「設定」から「プラン」を開きます。",
      "「領収書」を選び、対象の月を選択します。",
    ],
    cancel: "プランの解約手続き",
    cancelLead:
      "解約はいつでも手続きでき、お支払い済みの期間が終わるまでそのまま利用できます。",
    cancelSteps: [
      "「設定」から「プラン」を開きます。",
      "「プランを解約」を選び、確定します。",
      "請求書データをダウンロードしてください。解約後も90日間は保管されます。",
    ],
    export: "税理士向けの請求書エクスポート",
    exportLead:
      "すべての請求書と入金記録を1つのファイルにまとめて出力できます。",
    exportSteps: [
      "「請求書」を開き、「エクスポート」を選びます。",
      "対象期間と、税理士から指定された形式を選びます。",
      "ファイルを送るか、共有リンクを渡します。",
    ],
    import: "表計算ソフトからの取引先インポート",
    importLead: "1行に1件の取引先を記載したCSVファイルがあれば取り込めます。",
    importSteps: [
      "「取引先」を開き、「インポート」を選びます。",
      "ファイルの列を各項目に対応づけます。",
      "プレビューを確認し、インポートを実行します。",
    ],
    helped: "この記事は役に立ちましたか？",
    thanks: "お役に立てて何よりです。",
    sorry:
      "解決できない場合は、下からお問い合わせください。一緒に対応いたします。",
    person: "サポートへのご相談",
    personOpen: "18:00まで、通常10分以内に返信いたします。",
    personClosed:
      "明朝9:00より営業を再開し、いただいたご連絡すべてに返信いたします。",
    write: "メールで相談",
    number: "03-0100-0142",
    sam: "佐伯 涼",
    ida: "井上 彩",
    leo: "森 健一",
    about: "お問い合わせ項目",
    choose: "項目を選択",
    what: "詳しい内容",
    whatHint: "行いたかった操作と、実際の表示をお書きください",
    replyTo: "返信先メールアドレス",
    mail: "aoki@example.com",
    mailWrong: "name@example.comの形式でメールアドレスを入力してください。",
    send: "送信",
    cancelForm: "キャンセル",
    sentTitle: "メッセージの送信完了",
    sentText: (mail: string) =>
      `14:40ごろまでに担当の佐伯から${mail}宛てにご連絡いたします。`,
    done: "完了",
    state: "状態",
    stateLoading: "読み込み中",
    stateNone: "該当なし",
    stateFailed: "エラー",
    none: (word: string) => `「${word}」に関する記事なし`,
    noneText: "別の言葉で検索するか、サポートまでお問い合わせください。",
    noneWord: "ファックス",
    showAll: "すべての項目を表示",
    failed: "検索の読み込みエラー",
    failedText: "通信環境を確認してから、もう一度お試しください。",
    tryAgain: "再試行",
  },
  zh: {
    exampleHome: "查找答案与联系人工",
    exampleStates: "加载中、无结果与出错",
    ask: "需要什么帮助？",
    search: "搜索帮助文章",
    often: "热门文章",
    found: "文章",
    home: "帮助",
    signIn: "登录",
    invoices: "账单",
    payments: "收款",
    team: "团队",
    plan: "套餐",
    data: "导入与导出",
    code: "收不到登录验证码",
    codeLead: "验证码通常会在1分钟内送达。如果没收到，可以按以下方法排查。",
    codeSteps: [
      "检查垃圾邮件文件夹。",
      "重新获取验证码，只有最新的一组有效。",
      "询问公司IT人员是否拦截了我们发出的邮件。",
    ],
    phone: "登录用的手机丢了",
    phoneLead: "你可以使用恢复码重新登录。",
    phoneSteps: [
      "在登录页面选择“使用恢复码”。",
      "输入开启两步验证时保存的任意一组恢复码。",
      "在“安全”设置中绑定新手机。",
    ],
    address: "修改已发送账单上的地址",
    addressLead: "已发送的账单会保留原记录，你可以开具一份更正账单来替代它。",
    addressSteps: [
      "打开该账单，选择“更正”。",
      "输入新地址，并核对其他信息。",
      "点击发送，客户会在同一封邮件中收到原账单和更正账单。",
    ],
    remind: "提醒客户付款",
    remindLead: "从到期日的次日起，你就可以向客户发送付款提醒。",
    remindSteps: [
      "打开“账单”，按“已逾期”筛选。",
      "勾选需要催款的账单。",
      "选择“发送提醒”，确认邮件内容后发送。",
    ],
    declined: "客户的银行卡付款被拒",
    declinedLead: "只有客户的发卡行知道具体的拒付原因。",
    declinedSteps: [
      "请客户换一张卡支付，或改用银行转账。",
      "打开该账单，选择“重新发送付款链接”。",
    ],
    refund: "退还一笔收款",
    refundLead: "退款会原路退回至客户付款的银行卡，最多需要5个工作日到账。",
    refundSteps: [
      "打开该笔收款，选择“退款”。",
      "输入全额或部分退款金额。",
      "确认后，系统会通过邮件通知客户。",
    ],
    invite: "邀请成员加入团队",
    inviteLead: "每位成员使用自己的邮箱登录，无需共用密码。",
    inviteSteps: [
      "打开“团队”，选择“邀请”。",
      "输入对方邮箱并选择角色权限。",
      "邀请链接在7天内有效。",
    ],
    leave: "成员离职时的账号移交",
    leaveLead: "移除成员后，其经手的所有客户与账单记录都会完整保留。",
    leaveSteps: [
      "打开“团队”，选择该成员。",
      "指定接管其名下客户的同事。",
      "选择“移除”，对方的访问权限会立即终止。",
    ],
    receipt: "下载套餐付款收据",
    receiptLead: "自开通以来的每一期付款收据都可以随时下载。",
    receiptSteps: [
      "打开“设置”，进入“套餐”。",
      "选择“收据”，然后挑选对应的月份。",
    ],
    cancel: "取消套餐订阅",
    cancelLead: "你可以随时取消，当前已付费周期结束前仍可正常使用。",
    cancelSteps: [
      "打开“设置”，进入“套餐”。",
      "选择“取消套餐”并确认。",
      "下载你的账单数据，我们会为你保留90天。",
    ],
    export: "导出账单给会计",
    exportLead: "所有账单和收款记录会打包成一个文件导出。",
    exportSteps: [
      "打开“账单”，选择“导出”。",
      "选择时间范围和会计需要的格式。",
      "将文件发给对方，或分享下载链接。",
    ],
    import: "从表格导入客户名单",
    importLead: "只需准备一份每行一位客户的CSV文件即可。",
    importSteps: [
      "打开“客户”，选择“导入”。",
      "将表格各列与系统字段逐一对应。",
      "核对预览无误后执行导入。",
    ],
    helped: "这篇文章有帮助吗？",
    thanks: "很高兴能帮上忙。",
    sorry: "请直接留言给我们，我们来帮你处理。",
    person: "还需要帮助？",
    personOpen: "18:00前通常会在10分钟内回复。",
    personClosed: "我们明天9:00恢复在线，每条留言都会回复。",
    write: "写信给我们",
    number: "010-0100-0142",
    sam: "林晓",
    ida: "周颖",
    leo: "陈宇",
    about: "问题类别",
    choose: "选择类别",
    what: "具体情况",
    whatHint: "请简述你原本想做什么，以及实际看到了什么",
    replyTo: "接收回复的邮箱",
    mail: "wangfang@example.com",
    mailWrong: "请输入格式如name@example.com的邮箱地址。",
    send: "发送",
    cancelForm: "取消",
    sentTitle: "已收到你的留言",
    sentText: (mail: string) => `林晓会在14:40左右回复至${mail}。`,
    done: "完成",
    state: "状态",
    stateLoading: "加载中",
    stateNone: "无结果",
    stateFailed: "出错",
    none: (word: string) => `没有找到与“${word}”相关的文章`,
    noneText: "请换个词试试，或直接写信给我们。",
    noneWord: "传真",
    showAll: "查看全部类别",
    failed: "搜索暂时无法使用",
    failedText: "请检查网络连接后再试一次。",
    tryAgain: "重试",
  },
  en: {
    exampleHome: "From question to answer",
    exampleStates: "Loading, no results, error",
    ask: "How can we help?",
    search: "Search help",
    often: "Popular articles",
    found: "Articles",
    home: "Help",
    signIn: "Signing in",
    invoices: "Invoices",
    payments: "Payments",
    team: "Team",
    plan: "Your plan",
    data: "Import and export",
    code: "My sign-in code isn’t arriving",
    codeLead:
      "Codes arrive within a minute. If yours doesn’t, one of these usually helps.",
    codeSteps: [
      "Check your spam folder.",
      "Request a new code. Only the latest one works.",
      "Ask your IT team whether email from us is blocked.",
    ],
    phone: "I lost the phone I sign in with",
    phoneLead: "A recovery code gets you back in.",
    phoneSteps: [
      "Choose “Use a recovery code” on the sign-in page.",
      "Enter one of the codes you saved when you set up two-step sign-in.",
      "Add your new phone under Security.",
    ],
    address: "Change the address on a sent invoice",
    addressLead:
      "A sent invoice stays on record. You replace it with a corrected one.",
    addressSteps: [
      "Open the invoice and choose Correct.",
      "Enter the new address and check the rest.",
      "Send it. Your customer gets both documents in one email.",
    ],
    remind: "Remind a customer to pay",
    remindLead: "You can send a reminder starting the day after the due date.",
    remindSteps: [
      "Open Invoices and filter by Overdue.",
      "Select the invoices you want to follow up on.",
      "Choose Send reminder and check the wording.",
    ],
    declined: "A customer’s card was declined",
    declinedLead: "Only the customer’s bank knows the exact reason.",
    declinedSteps: [
      "Ask your customer to try another card or pay by bank transfer.",
      "Open the invoice and choose Send payment link again.",
    ],
    refund: "Refund a payment",
    refundLead:
      "Refunds go back to the card used and take up to five business days.",
    refundSteps: [
      "Open the payment and choose Refund.",
      "Enter the full amount or part of it.",
      "Confirm. Your customer gets an email notice.",
    ],
    invite: "Add someone to my team",
    inviteLead:
      "Everyone signs in with their own email address, so nobody shares a password.",
    inviteSteps: [
      "Open Team and choose Invite.",
      "Enter their email address and pick a role.",
      "The invitation is valid for seven days.",
    ],
    leave: "Someone is leaving the company",
    leaveLead: "Remove them while keeping everything they worked on.",
    leaveSteps: [
      "Open Team and select the person.",
      "Choose who takes over their customers.",
      "Choose Remove. Their access ends right away.",
    ],
    receipt: "Download receipts for my plan",
    receiptLead: "Every receipt since you joined is ready to download.",
    receiptSteps: [
      "Open Settings, then Plan.",
      "Choose Receipts and pick a month.",
    ],
    cancel: "Cancel my plan",
    cancelLead:
      "You can cancel any day. Your plan runs until the end of the paid month.",
    cancelSteps: [
      "Open Settings, then Plan.",
      "Choose Cancel plan and confirm.",
      "Download your invoices. We keep them for 90 days.",
    ],
    export: "Export invoices for my accountant",
    exportLead: "You get one file with all invoices and payments.",
    exportSteps: [
      "Open Invoices and choose Export.",
      "Pick the period and the format your accountant wants.",
      "Send the file or share the link.",
    ],
    import: "Bring in customers from a spreadsheet",
    importLead: "A CSV file with one customer per row is all you need.",
    importSteps: [
      "Open Customers and choose Import.",
      "Match the columns to our fields.",
      "Check the preview, then import.",
    ],
    helped: "Did this help?",
    thanks: "Glad to hear it.",
    sorry: "Write to us below and we’ll sort it out.",
    person: "Still need help?",
    personOpen: "We usually reply within 10 minutes, until 6:00 PM.",
    personClosed: "We’re back tomorrow at 9:00 AM and reply to every message.",
    write: "Write to us",
    number: "(415) 555-0142",
    sam: "Sam Ortiz",
    ida: "Ida Novak",
    leo: "Leo Grant",
    about: "What is it about?",
    choose: "Choose a subject",
    what: "What happened?",
    whatHint: "What did you expect, and what did you see?",
    replyTo: "Where should we reply?",
    mail: "dana@example.com",
    mailWrong: "Enter an email address like name@example.com.",
    send: "Send",
    cancelForm: "Cancel",
    sentTitle: "We have your message",
    sentText: (mail: string) => `Sam will reply to ${mail} by about 2:40 PM.`,
    done: "Done",
    state: "State",
    stateLoading: "Loading",
    stateNone: "No results",
    stateFailed: "Error",
    none: (word: string) => `No articles about “${word}”`,
    noneText: "Try another word, or write to us.",
    noneWord: "fax",
    showAll: "Show all subjects",
    failed: "Search isn’t working",
    failedText: "Check your connection and try again.",
    tryAgain: "Try again",
  },
});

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
  const t = useTexts(texts);
  return [
    { id: "signIn", icon: KeyRound, name: t.signIn },
    { id: "invoices", icon: ReceiptText, name: t.invoices },
    { id: "payments", icon: CreditCard, name: t.payments },
    { id: "team", icon: Users, name: t.team },
    { id: "plan", icon: BadgeCheck, name: t.plan },
    { id: "data", icon: ArrowLeftRight, name: t.data },
  ];
}

function useArticles(): readonly Article[] {
  const t = useTexts(texts);
  return [
    {
      id: "code",
      subject: "signIn",
      title: t.code,
      lead: t.codeLead,
      steps: t.codeSteps,
    },
    {
      id: "address",
      subject: "invoices",
      title: t.address,
      lead: t.addressLead,
      steps: t.addressSteps,
    },
    {
      id: "export",
      subject: "data",
      title: t.export,
      lead: t.exportLead,
      steps: t.exportSteps,
    },
    {
      id: "phone",
      subject: "signIn",
      title: t.phone,
      lead: t.phoneLead,
      steps: t.phoneSteps,
    },
    {
      id: "remind",
      subject: "invoices",
      title: t.remind,
      lead: t.remindLead,
      steps: t.remindSteps,
    },
    {
      id: "declined",
      subject: "payments",
      title: t.declined,
      lead: t.declinedLead,
      steps: t.declinedSteps,
    },
    {
      id: "refund",
      subject: "payments",
      title: t.refund,
      lead: t.refundLead,
      steps: t.refundSteps,
    },
    {
      id: "invite",
      subject: "team",
      title: t.invite,
      lead: t.inviteLead,
      steps: t.inviteSteps,
    },
    {
      id: "leave",
      subject: "team",
      title: t.leave,
      lead: t.leaveLead,
      steps: t.leaveSteps,
    },
    {
      id: "receipt",
      subject: "plan",
      title: t.receipt,
      lead: t.receiptLead,
      steps: t.receiptSteps,
    },
    {
      id: "cancel",
      subject: "plan",
      title: t.cancel,
      lead: t.cancelLead,
      steps: t.cancelSteps,
    },
    {
      id: "import",
      subject: "data",
      title: t.import,
      lead: t.importLead,
      steps: t.importSteps,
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
      {heading !== undefined && <ListLabel>{heading}</ListLabel>}
      <Card style={{ padding: "var(--space-6)" }}>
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
  const t = useTexts(texts);
  const subjects = useSubjects();
  const [about, setAbout] = useState(subject);
  const [what, setWhat] = useState("");
  const [mail, setMail] = useState<string>(t.mail);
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
  const isRight = /^\S+@\S+\.\S+$/.test(mail);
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
          <DialogTitle>{t.write}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <ContentTransition value={stage === "sent"}>
            {stage === "sent" ? (
              <EmptyState
                icon={MailCheck}
                title={t.sentTitle}
                description={t.sentText(mail)}
              />
            ) : (
              <div style={column}>
                <Field>
                  <FieldLabel>{t.about}</FieldLabel>
                  <SimpleSelect
                    label={t.about}
                    placeholder={t.choose}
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
                  <FieldLabel>{t.what}</FieldLabel>
                  <Textarea
                    aria-label={t.what}
                    placeholder={t.whatHint}
                    minRows={4}
                    value={what}
                    onValueChange={setWhat}
                  />
                </Field>
                <Field invalid={isChecked && !isRight}>
                  <FieldLabel>{t.replyTo}</FieldLabel>
                  <Input
                    type="email"
                    autoComplete="email"
                    value={mail}
                    onChange={(event) => setMail(event.target.value)}
                  />
                  <FieldMessage
                    error={isChecked && !isRight ? t.mailWrong : undefined}
                  />
                </Field>
              </div>
            )}
          </ContentTransition>
        </DialogBody>
        <DialogFooter>
          {stage === "sent" ? (
            <DialogClose render={<Button tone="primary" />}>
              {t.done}
            </DialogClose>
          ) : (
            <>
              <DialogClose render={<Button tone="ghost" />}>
                {t.cancelForm}
              </DialogClose>
              <FeedbackButton
                tone="primary"
                disabled={what.trim() === ""}
                feedback={stage === "sending" ? "working" : "idle"}
                onClick={() => void send()}
              >
                {t.send}
              </FeedbackButton>
            </>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Person({ subject }: { readonly subject?: SubjectId | undefined }) {
  const t = useTexts(texts);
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
            <Avatar name={t.sam} size="small" />
            <Avatar name={t.ida} size="small" />
            <Avatar name={t.leo} size="small" />
          </AvatarGroup>
          <div>
            <strong style={{ display: "block" }}>{t.person}</strong>
            <span style={{ color: "var(--color-text-2)" }}>{t.personOpen}</span>
          </div>
        </div>
        <div
          style={{ display: "flex", flexWrap: "wrap", gap: "var(--group-gap)" }}
        >
          <Button
            tone="secondary"
            leading={<Icon icon={Phone} />}
            nativeButton={false}
            render={<a href={`tel:${t.number.replace(/[^+\d]/g, "")}`} />}
          >
            {t.number}
          </Button>
          <Button tone="primary" onClick={() => setIsWriting(true)}>
            {t.write}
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
  const t = useTexts(texts);
  const [rating, setRating] = useState<Rating>();
  return (
    <Card size="large">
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
            ? t.helped
            : rating === "good"
              ? t.thanks
              : t.sorry}
        </strong>
        <MessageRating value={rating} onValueChange={setRating} />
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
  const t = useTexts(texts);
  return (
    <EmptyState
      icon={SearchX}
      title={t.none(word)}
      description={t.noneText}
      actions={
        <Button tone="secondary" onClick={onClear}>
          {t.showAll}
        </Button>
      }
    />
  );
}

function HelpCenter() {
  const t = useTexts(texts);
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
                      [t.home, goHome],
                      [subject.name, () => goSubject(subject.id)],
                    ]}
                    here={article.title}
                  />
                  <ArticleText key={article.id} article={article} />
                </>
              ) : subject !== undefined ? (
                <>
                  <Path levels={[[t.home, goHome]]} here={subject.name} />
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
                    {t.ask}
                  </h1>
                  <SearchField
                    size="large"
                    placeholder={t.search}
                    value={word}
                    onValueChange={setWord}
                  />
                  {needle === "" ? (
                    <>
                      <div
                        style={{
                          display: "grid",
                          gridTemplateColumns:
                            "repeat(auto-fit, minmax(min(100%, 156px), 1fr))",
                          gap: "var(--space-6)",
                        }}
                      >
                        {subjects.map(({ id, icon, name }) => (
                          <Card key={id} size="small">
                            <div
                              style={{
                                display: "flex",
                                flex: 1,
                                alignItems: "center",
                                gap: "var(--space-6)",
                                minHeight: 40,
                              }}
                            >
                              <Icon icon={icon} size={20} />
                              <CardTitle>
                                <CardLink
                                  render={<button type="button" />}
                                  onClick={() => goSubject(id)}
                                >
                                  {name}
                                </CardLink>
                              </CardTitle>
                            </div>
                          </Card>
                        ))}
                      </div>
                      <ArticleList
                        heading={t.often}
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
                      heading={t.found}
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
}

type State = "loading" | "retrying" | "none" | "failed";

function SearchStates() {
  const t = useTexts(texts);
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
        title={t.failed}
        action={
          <Button
            tone="danger"
            size="compact"
            onClick={() => setState("retrying")}
          >
            {t.tryAgain}
          </Button>
        }
      >
        {t.failedText}
      </ErrorBanner>
    ) : (
      <NothingFound word={t.noneWord} onClear={() => setState("loading")} />
    );
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label={t.state}
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "none", label: t.stateNone },
          { value: "failed", label: t.stateFailed },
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
}

export default function HelpCenterDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleHome} flush of={HelpCenter} />
      <Example title={t.exampleStates} ground="desk" of={SearchStates} />
    </Examples>
  );
}
