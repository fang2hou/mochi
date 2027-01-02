import {
  Laptop,
  type LucideIcon,
  Plus,
  Smartphone,
  Tablet,
  Trash2,
  Upload,
  UserRoundX,
} from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  useEffect,
  useRef,
  useState,
} from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
  ConfirmDialog,
} from "../../registry/ui/alert-dialog";
import { Avatar } from "../../registry/ui/avatar";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardHeader,
  CardTitle,
} from "../../registry/ui/card";
import { ContentTransition } from "../../registry/ui/content-transition";
import { EmptyState } from "../../registry/ui/empty-state";
import { ErrorBanner, Notice } from "../../registry/ui/notice";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { InlineMeta } from "../../registry/ui/metadata";
import { Page, PageBody, PageColumn } from "../../registry/ui/page";
import { PageHeader, PageTitle } from "../../registry/ui/page-header";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Select } from "../../registry/ui/select";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Switch } from "../../registry/ui/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "../../registry/ui/tabs";
import { ToastProvider, useToast } from "../../registry/ui/toast";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "設定", zh: "设置", en: "Settings" },
  group: "screens",
  topic: "app",
};

export const texts = defineTexts({
  ja: {
    exampleSettings: "すべての設定",
    exampleStates: "読み込み中とエラー",
    title: "設定",
    profile: "プロフィール",
    notifications: "通知",
    security: "セキュリティ",
    picture: "プロフィール画像",
    upload: "画像をアップロード",
    remove: "削除",
    name: "名前",
    nameValue: "森本 結衣",
    mail: "メールアドレス",
    mailWrong: "yui.morimoto@example.com の形式で入力してください",
    language: "言語",
    timeZone: "タイムゾーン",
    zoneNear: "東京",
    zoneFar: "ロンドン",
    zoneOther: "シンガポール",
    save: "変更を保存",
    discard: "破棄",
    browserOff: "このブラウザでは通知がオフになっています",
    turnOn: "オンにする",
    browserOn: "このブラウザでは通知がオンになっています",
    sendTest: "テスト通知を送信",
    testSent: "通知は正常に届いています",
    mentions: "メンションと返信",
    assigned: "自分が担当のタスク",
    invitations: "会議の招待",
    news: "製品アップデート",
    digest: "まとめメール",
    daily: "毎日",
    weekly: "毎週",
    never: "受け取らない",
    passkeys: "パスキー",
    addPasskey: "パスキーを追加",
    laptop: "ノートPC",
    phone: "スマートフォン",
    newKey: "このデバイス",
    addedLaptop: "3月12日に追加",
    addedPhone: "11月3日に追加",
    addedNow: "たった今追加",
    removeKey: (name: string) => `「${name}」のパスキーを削除しますか？`,
    removeKeyText: "削除しても、メールに届くコードでログインできます。",
    devices: "ログイン中のデバイス",
    thisDevice: "このデバイス",
    laptopPlace: "東京",
    phonePlace: "横浜",
    oldPlace: "福岡",
    activeNow: "現在アクティブ",
    activeToday: "今日 9:40",
    activeOld: "12月2日",
    tablet: "タブレット",
    signOut: "ログアウト",
    deleteAccount: "アカウントの削除",
    deleteNow: "削除",
    deleteText: "ファイルとメッセージは30日後に削除されます。",
    deleteTitle: "アカウントを削除しますか？",
    typeAddress: (address: string) =>
      `確認のため ${address} と入力してください`,
    cancel: "キャンセル",
    deleted: "アカウントを削除しました",
    deletedText: "2027年1月27日まで復元できます。",
    restore: "アカウントを復元",
    state: "状態",
    stateLoading: "読み込み中",
    stateTaken: "使用済み",
    stateOffline: "未保存",
    taken: "このメールアドレスは別のアカウントで使われています。",
    notSaved: "変更を保存できませんでした",
    notSavedText:
      "通信環境を確認してください。入力した内容はそのまま残っています。",
    tryAgain: "再試行",
    languageValue: "ja",
    myMail: "yui.morimoto@example.com",
    takenMail: "morimoto@example.com",
  },
  zh: {
    exampleSettings: "全部设置",
    exampleStates: "加载与错误状态",
    title: "设置",
    profile: "个人资料",
    notifications: "通知",
    security: "安全",
    picture: "头像",
    upload: "上传头像",
    remove: "移除",
    name: "姓名",
    nameValue: "林知夏",
    mail: "邮箱地址",
    mailWrong: "请输入类似 zhixia@example.com 的邮箱地址",
    language: "语言",
    timeZone: "时区",
    zoneNear: "上海",
    zoneFar: "伦敦",
    zoneOther: "新加坡",
    save: "保存更改",
    discard: "放弃",
    browserOff: "此浏览器的通知已关闭",
    turnOn: "开启",
    browserOn: "此浏览器的通知已开启",
    sendTest: "发送测试通知",
    testSent: "通知功能正常",
    mentions: "提及与回复",
    assigned: "指派给你的任务",
    invitations: "会议邀请",
    news: "产品动态",
    digest: "邮件摘要",
    daily: "每天",
    weekly: "每周",
    never: "从不",
    passkeys: "通行密钥",
    addPasskey: "添加通行密钥",
    laptop: "笔记本电脑",
    phone: "手机",
    newKey: "此设备",
    addedLaptop: "添加于 3 月 12 日",
    addedPhone: "添加于 11 月 3 日",
    addedNow: "刚刚添加",
    removeKey: (name: string) => `要移除“${name}”上的通行密钥吗？`,
    removeKeyText: "移除后，你仍可通过邮件验证码登录。",
    devices: "已登录的设备",
    thisDevice: "此设备",
    laptopPlace: "上海",
    phonePlace: "杭州",
    oldPlace: "成都",
    activeNow: "当前在线",
    activeToday: "今天 09:40",
    activeOld: "12 月 2 日",
    tablet: "平板电脑",
    signOut: "退出登录",
    deleteAccount: "删除账号",
    deleteNow: "删除",
    deleteText: "你的文件和消息将在 30 天后删除。",
    deleteTitle: "确定要删除账号吗？",
    typeAddress: (address: string) => `输入 ${address} 以确认`,
    cancel: "取消",
    deleted: "账号已删除",
    deletedText: "你可以在 2027 年 1 月 27 日前恢复账号。",
    restore: "恢复账号",
    state: "状态",
    stateLoading: "加载中",
    stateTaken: "已占用",
    stateOffline: "未保存",
    taken: "此邮箱地址已被其他账号使用。",
    notSaved: "更改未能保存",
    notSavedText: "请检查网络连接。你输入的内容仍在页面上。",
    tryAgain: "重试",
    languageValue: "zh",
    myMail: "zhixia@example.com",
    takenMail: "lin@example.com",
  },
  en: {
    exampleSettings: "All settings",
    exampleStates: "Loading and errors",
    title: "Settings",
    profile: "Profile",
    notifications: "Notifications",
    security: "Security",
    picture: "Picture",
    upload: "Upload a picture",
    remove: "Remove",
    name: "Name",
    nameValue: "Maya Reed",
    mail: "Email address",
    mailWrong: "Enter an address like maya@example.com",
    language: "Language",
    timeZone: "Time zone",
    zoneNear: "New York",
    zoneFar: "London",
    zoneOther: "Singapore",
    save: "Save changes",
    discard: "Discard",
    browserOff: "Notifications are off in this browser",
    turnOn: "Turn on",
    browserOn: "Notifications are on in this browser",
    sendTest: "Send a test",
    testSent: "Notifications are working",
    mentions: "Mentions and replies",
    assigned: "Tasks assigned to you",
    invitations: "Meeting invitations",
    news: "Product news",
    digest: "Email summary",
    daily: "Daily",
    weekly: "Weekly",
    never: "Never",
    passkeys: "Passkeys",
    addPasskey: "Add a passkey",
    laptop: "Laptop",
    phone: "Phone",
    newKey: "This device",
    addedLaptop: "Added Mar 12",
    addedPhone: "Added Nov 3",
    addedNow: "Added just now",
    removeKey: (name: string) => `Remove the passkey on “${name}”?`,
    removeKeyText: "You can still sign in with a code sent by email.",
    devices: "Signed-in devices",
    thisDevice: "This device",
    laptopPlace: "Chicago",
    phonePlace: "Milwaukee",
    oldPlace: "Denver",
    activeNow: "Active now",
    activeToday: "Today at 9:40 AM",
    activeOld: "Dec 2",
    tablet: "Tablet",
    signOut: "Sign out",
    deleteAccount: "Delete account",
    deleteNow: "Delete",
    deleteText: "Your files and messages will be deleted after 30 days.",
    deleteTitle: "Delete your account?",
    typeAddress: (address: string) => `Type ${address} to confirm`,
    cancel: "Cancel",
    deleted: "Account deleted",
    deletedText: "You can restore it until Jan 27, 2027.",
    restore: "Restore account",
    state: "State",
    stateLoading: "Loading",
    stateTaken: "Taken",
    stateOffline: "Not saved",
    taken: "Another account uses this address.",
    notSaved: "Your changes weren’t saved",
    notSavedText:
      "Check your connection. Everything you entered is still here.",
    tryAgain: "Try again",
    languageValue: "en",
    myMail: "maya@example.com",
    takenMail: "reed@example.com",
  },
});

// Stands in for the server.
const answer = (ms: number) =>
  new Promise<void>((resolve) => {
    window.setTimeout(resolve, ms);
  });

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

const buttons = {
  display: "flex",
  justifyContent: "flex-end",
  gap: "var(--space-4)",
  paddingTop: "var(--space-2)",
} as const;

interface Profile {
  readonly picture: string | undefined;
  readonly name: string;
  readonly mail: string;
  readonly language: string;
  readonly zone: string;
}

type ProfileFieldsProps = Omit<ComponentProps<"div">, "onChange"> & {
  readonly value: Profile;
  readonly onChange: (next: Profile) => void;
  readonly mailError?: string;
};

function ProfileFields({
  value,
  onChange,
  mailError,
  ...rest
}: ProfileFieldsProps) {
  const t = useTexts(texts);
  const chooser = useRef<HTMLInputElement>(null);
  return (
    <div {...rest} style={{ ...column, gap: "var(--space-6)" }}>
      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          alignItems: "center",
          gap: "var(--space-4) var(--space-6)",
        }}
      >
        <Avatar
          size="large"
          name={value.name}
          face="matcha"
          src={value.picture}
        />
        <Button
          tone="secondary"
          size="small"
          leading={<Icon icon={Upload} />}
          onClick={() => chooser.current?.click()}
        >
          {t.upload}
        </Button>
        {value.picture !== undefined && (
          <Button
            tone="ghost"
            size="small"
            onClick={() => onChange({ ...value, picture: undefined })}
          >
            {t.remove}
          </Button>
        )}
        <input
          ref={chooser}
          hidden
          type="file"
          accept="image/*"
          aria-label={t.picture}
          onChange={(event) => {
            const [file] = event.target.files ?? [];
            if (file !== undefined)
              onChange({ ...value, picture: URL.createObjectURL(file) });
            event.target.value = "";
          }}
        />
      </div>
      <Field>
        <FieldLabel>{t.name}</FieldLabel>
        <Input
          autoComplete="name"
          value={value.name}
          onValueChange={(name) => onChange({ ...value, name })}
        />
      </Field>
      <Field invalid={mailError !== undefined}>
        <FieldLabel>{t.mail}</FieldLabel>
        <Input
          type="email"
          autoComplete="email"
          value={value.mail}
          onValueChange={(mail) => onChange({ ...value, mail })}
        />
        {mailError !== undefined && <FieldMessage error={mailError} />}
      </Field>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))",
          gap: "var(--space-6)",
        }}
      >
        <Field>
          <FieldLabel>{t.language}</FieldLabel>
          <Select
            label={t.language}
            value={value.language}
            options={[
              { value: "en", label: "English" },
              { value: "fr", label: "Français" },
              { value: "ja", label: "日本語" },
              { value: "ko", label: "한국어" },
              { value: "zh", label: "简体中文" },
              { value: "zh-Hant", label: "繁體中文" },
            ]}
            onValueChange={(language) => onChange({ ...value, language })}
          />
        </Field>
        <Field>
          <FieldLabel>{t.timeZone}</FieldLabel>
          <Select
            label={t.timeZone}
            value={value.zone}
            options={[
              { value: "near", label: t.zoneNear },
              { value: "far", label: t.zoneFar },
              { value: "other", label: t.zoneOther },
            ]}
            onValueChange={(zone) => onChange({ ...value, zone })}
          />
        </Field>
      </div>
    </div>
  );
}

function useProfile(): Profile {
  const t = useTexts(texts);
  return {
    picture: undefined,
    name: t.nameValue,
    mail: t.myMail,
    language: t.languageValue,
    zone: "near",
  };
}

function ProfileForm() {
  const t = useTexts(texts);
  const [saved, setSaved] = useState(useProfile());
  const [draft, setDraft] = useState(saved);
  const [isWrong, setWrong] = useState(false);
  const { state, run } = useFeedback();
  const isChanged = JSON.stringify(draft) !== JSON.stringify(saved);
  const save = () => {
    if (!/^\S+@\S+\.\S+$/.test(draft.mail)) {
      setWrong(true);
      return;
    }
    void run(async () => {
      await answer(1000);
      setSaved(draft);
    });
  };
  return (
    <Card>
      <form
        noValidate
        style={{ display: "contents" }}
        onSubmit={(event) => {
          event.preventDefault();
          save();
        }}
      >
        <ProfileFields
          value={draft}
          onChange={(next) => {
            setDraft(next);
            setWrong(false);
          }}
          mailError={isWrong ? t.mailWrong : undefined}
        />
        <div style={buttons}>
          {isChanged && state === "idle" && (
            <Button
              tone="ghost"
              onClick={() => {
                setDraft(saved);
                setWrong(false);
              }}
            >
              {t.discard}
            </Button>
          )}
          <FeedbackButton
            type="submit"
            tone="primary"
            feedback={state}
            disabled={!isChanged && state === "idle"}
          >
            {t.save}
          </FeedbackButton>
        </div>
      </form>
    </Card>
  );
}

function NotificationChoices() {
  const t = useTexts(texts);
  const toast = useToast();
  const [isOn, setOn] = useState(false);
  const [digest, setDigest] = useState("weekly");
  const { state, run } = useFeedback();
  return (
    <>
      <Notice
        tone={isOn ? "success" : "info"}
        title={isOn ? t.browserOn : t.browserOff}
        actions={
          <FeedbackButton
            tone="primary"
            size="compact"
            feedback={state}
            onClick={() => {
              if (isOn) toast.add({ type: "success", title: t.testSent });
              else
                void run(async () => {
                  await answer(700);
                  setOn(true);
                  return false;
                });
            }}
          >
            {isOn ? t.sendTest : t.turnOn}
          </FeedbackButton>
        }
      />
      <Card>
        <div style={{ ...column, gap: "var(--space-10)" }}>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            {t.mentions}
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            {t.assigned}
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            {t.invitations}
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch />}>
            {t.news}
          </FormControlLabel>
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "var(--space-4) var(--space-8)",
            }}
          >
            <span style={{ fontWeight: 500 }}>{t.digest}</span>
            <SegmentedControl
              label={t.digest}
              size="compact"
              options={[
                { value: "daily", label: t.daily },
                { value: "weekly", label: t.weekly },
                { value: "never", label: t.never },
              ]}
              value={digest}
              onValueChange={setDigest}
            />
          </div>
        </div>
      </Card>
    </>
  );
}

interface PlainRowProps {
  readonly icon: LucideIcon;
  readonly title: string;
  readonly facts: readonly string[];
  readonly children: ReactNode;
}

function PlainRow({ icon, title, facts, children }: PlainRowProps) {
  return (
    <li
      style={{
        display: "flex",
        alignItems: "center",
        gap: "var(--space-6)",
        minHeight: 44,
      }}
    >
      <Icon icon={icon} sign />
      <span className="ui-ink-box" style={{ flex: 1, minWidth: 0 }}>
        <strong style={{ display: "block" }}>{title}</strong>
        <InlineMeta uniform items={facts} />
      </span>
      {children}
    </li>
  );
}

const rows = {
  ...column,
  gap: "var(--space-6)",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Passkeys() {
  const t = useTexts(texts);
  const [keys, setKeys] = useState([
    { id: "laptop", icon: Laptop, name: t.laptop, added: t.addedLaptop },
    { id: "phone", icon: Smartphone, name: t.phone, added: t.addedPhone },
  ]);
  const [asked, setAsked] = useState<(typeof keys)[number]>();
  const [isOpen, setOpen] = useState(false);
  const { state, run } = useFeedback();
  const hasNew = keys.some(({ id }) => id === "new");
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.passkeys}</CardTitle>
        <CardActions>
          <FeedbackButton
            tone="primary"
            size="small"
            leading={<Icon icon={Plus} />}
            feedback={state}
            disabled={hasNew && state === "idle"}
            onClick={() =>
              void run(async () => {
                await answer(1200);
                setKeys((now) => [
                  ...now,
                  {
                    id: "new",
                    icon: Laptop,
                    name: t.newKey,
                    added: t.addedNow,
                  },
                ]);
              })
            }
          >
            {t.addPasskey}
          </FeedbackButton>
        </CardActions>
      </CardHeader>
      <ul style={rows}>
        {keys.map((key) => (
          <PlainRow
            key={key.id}
            icon={key.icon}
            title={key.name}
            facts={[key.added]}
          >
            <Button
              tone="ghost"
              size="compact"
              onClick={() => {
                setAsked(key);
                setOpen(true);
              }}
            >
              {t.remove}
            </Button>
          </PlainRow>
        ))}
      </ul>
      <ConfirmDialog
        open={isOpen}
        tone="danger"
        icon={Trash2}
        title={t.removeKey(asked?.name ?? "")}
        body={t.removeKeyText}
        confirmLabel={t.remove}
        onCancel={() => setOpen(false)}
        onConfirm={() => {
          setKeys((now) => now.filter(({ id }) => id !== asked?.id));
          setOpen(false);
        }}
      />
    </Card>
  );
}

function Devices() {
  const t = useTexts(texts);
  const [gone, setGone] = useState<readonly string[]>([]);
  const others = [
    {
      id: "phone",
      icon: Smartphone,
      name: t.phone,
      facts: [t.phonePlace, t.activeToday],
    },
    {
      id: "tablet",
      icon: Tablet,
      name: t.tablet,
      facts: [t.oldPlace, t.activeOld],
    },
  ].filter(({ id }) => !gone.includes(id));
  return (
    <Card>
      <CardHeader>
        <CardTitle>{t.devices}</CardTitle>
      </CardHeader>
      <ul style={rows}>
        <PlainRow
          icon={Laptop}
          title={t.laptop}
          facts={[t.laptopPlace, t.activeNow]}
        >
          <Badge tone="success">{t.thisDevice}</Badge>
        </PlainRow>
        {others.map(({ id, icon, name, facts }) => (
          <PlainRow key={id} icon={icon} title={name} facts={facts}>
            <Button
              tone="ghost"
              size="compact"
              onClick={() => setGone([...gone, id])}
            >
              {t.signOut}
            </Button>
          </PlainRow>
        ))}
      </ul>
    </Card>
  );
}

interface DeleteAccountProps {
  readonly onDelete: () => void;
}

function DeleteAccount({ onDelete }: DeleteAccountProps) {
  const t = useTexts(texts);
  const [typed, setTyped] = useState("");
  return (
    <Card
      style={{
        flexFlow: "row wrap",
        alignItems: "center",
        justifyContent: "space-between",
      }}
    >
      <CardHeader style={{ flex: "1 1 240px" }}>
        <CardTitle>{t.deleteAccount}</CardTitle>
        <CardDescription>{t.deleteText}</CardDescription>
      </CardHeader>
      <AlertDialog
        onOpenChange={(open) => {
          if (open) setTyped("");
        }}
      >
        <AlertDialogTrigger render={<Button tone="danger-soft" />}>
          {t.deleteNow}
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>{t.deleteTitle}</AlertDialogTitle>
            <AlertDialogDescription>{t.deleteText}</AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogBody>
            <Field>
              <FieldLabel>{t.typeAddress(t.myMail)}</FieldLabel>
              <Input
                autoComplete="off"
                autoCapitalize="none"
                spellCheck={false}
                value={typed}
                onValueChange={setTyped}
              />
            </Field>
          </AlertDialogBody>
          <AlertDialogFooter>
            <AlertDialogClose render={<Button tone="ghost" />}>
              {t.cancel}
            </AlertDialogClose>
            <Button
              tone="danger"
              disabled={typed.trim() !== t.myMail}
              onClick={onDelete}
            >
              {t.deleteNow}
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

const screen = { width: "100%", height: 720 } as const;
const narrow = { justifyContent: "center" } as const;

function Settings() {
  const t = useTexts(texts);
  const [isDeleted, setDeleted] = useState(false);
  return (
    <div style={screen}>
      <ToastProvider>
        <Page>
          <PageHeader>
            <PageTitle title={t.title} />
          </PageHeader>
          <PageBody columns="minmax(0, 560px)" style={narrow}>
            <ScrollArea>
              {isDeleted ? (
                <Card>
                  <EmptyState
                    icon={UserRoundX}
                    title={t.deleted}
                    description={t.deletedText}
                    actions={
                      <Button tone="primary" onClick={() => setDeleted(false)}>
                        {t.restore}
                      </Button>
                    }
                  />
                </Card>
              ) : (
                <Tabs defaultValue="profile">
                  <PageColumn>
                    <TabsList label={t.title} fill widths="own">
                      <TabsTab value="profile">{t.profile}</TabsTab>
                      <TabsTab value="notifications">{t.notifications}</TabsTab>
                      <TabsTab value="security">{t.security}</TabsTab>
                    </TabsList>
                    <TabsPanel value="profile">
                      <ProfileForm />
                    </TabsPanel>
                    <TabsPanel value="notifications">
                      <PageColumn>
                        <NotificationChoices />
                      </PageColumn>
                    </TabsPanel>
                    <TabsPanel value="security">
                      <PageColumn>
                        <Passkeys />
                        <Devices />
                        <DeleteAccount onDelete={() => setDeleted(true)} />
                      </PageColumn>
                    </TabsPanel>
                  </PageColumn>
                </Tabs>
              )}
            </ScrollArea>
          </PageBody>
        </Page>
      </ToastProvider>
    </div>
  );
}

function SettingsStates() {
  const t = useTexts(texts);
  const start = useProfile();
  const [state, setState] = useState("offline");
  const [draft, setDraft] = useState({ ...start, mail: t.takenMail });
  const { state: feedback, run } = useFeedback();
  const [isSaved, setSaved] = useState(false);
  useEffect(() => setSaved(false), [state]);
  const save = () =>
    void run(async () => {
      await answer(1200);
      if (state === "taken") return false;
      setSaved(true);
      return true;
    });
  return (
    <div style={{ ...column, alignItems: "center", width: 560 }}>
      <SegmentedControl
        label={t.state}
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "taken", label: t.stateTaken },
          { value: "offline", label: t.stateOffline },
        ]}
        value={state}
        onValueChange={setState}
      />
      <Card style={{ width: "100%", minHeight: 420 }}>
        <form
          noValidate
          style={{ display: "contents" }}
          onSubmit={(event) => {
            event.preventDefault();
            save();
          }}
        >
          <ContentTransition
            value={state}
            loading={state === "loading"}
            skeleton={
              <SkeletonGroup>
                <SkeletonShape shape="row" count={5} />
              </SkeletonGroup>
            }
          >
            <div style={column}>
              {state === "offline" && !isSaved && (
                <ErrorBanner title={t.notSaved}>{t.notSavedText}</ErrorBanner>
              )}
              <ProfileFields
                value={draft}
                onChange={(next) => {
                  setDraft(next);
                  if (state === "taken" && next.mail !== draft.mail)
                    setSaved(true);
                }}
                mailError={state === "taken" && !isSaved ? t.taken : undefined}
              />
            </div>
          </ContentTransition>
          {state !== "loading" && (
            <div style={buttons}>
              <FeedbackButton
                type="submit"
                tone="primary"
                feedback={feedback}
                disabled={state === "taken" && !isSaved}
              >
                {state === "offline" && !isSaved ? t.tryAgain : t.save}
              </FeedbackButton>
            </div>
          )}
        </form>{" "}
      </Card>
    </div>
  );
}

export default function SettingsDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleSettings} flush of={Settings} />
      <Example title={t.exampleStates} ground="desk" of={SettingsStates} />
    </Examples>
  );
}
