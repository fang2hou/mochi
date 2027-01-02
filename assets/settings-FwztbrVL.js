var e={texts:{exampleSettings:`所有設定`,exampleStates:`載入與錯誤狀態`,title:`設定`,profile:`個人資料`,notifications:`通知`,security:`安全性`,picture:`頭像`,upload:`上傳頭像`,remove:`移除`,name:`姓名`,nameValue:`陳品妤`,mail:`電子郵件地址`,mailWrong:`請輸入如 pinyu@example.com 的電子郵件地址`,language:`語言`,timeZone:`時區`,zoneNear:`台北`,zoneFar:`倫敦`,zoneOther:`新加坡`,save:`儲存變更`,discard:`捨棄`,browserOff:`此瀏覽器的通知已關閉`,turnOn:`開啟`,browserOn:`此瀏覽器的通知已開啟`,sendTest:`傳送測試通知`,testSent:`通知運作正常`,mentions:`提及與回覆`,assigned:`指派給你的任務`,invitations:`會議邀請`,news:`產品動態`,digest:`郵件摘要`,daily:`每天`,weekly:`每週`,never:`從不`,passkeys:`通行密鑰`,addPasskey:`新增通行密鑰`,laptop:`筆記型電腦`,phone:`手機`,newKey:`此裝置`,addedLaptop:`新增於 3月12日`,addedPhone:`新增於 11月3日`,addedNow:`剛剛新增`,removeKey:e=>`要移除「${e}」上的通行密鑰嗎？`,removeKeyText:`移除後，你仍可使用電子郵件驗證碼登入。`,devices:`已登入的裝置`,thisDevice:`此裝置`,laptopPlace:`台北`,phonePlace:`新竹`,oldPlace:`高雄`,activeNow:`目前使用中`,activeToday:`今天上午 9:40`,activeOld:`12月2日`,tablet:`平板電腦`,signOut:`登出`,deleteAccount:`刪除帳號`,deleteNow:`刪除`,deleteText:`你的檔案與訊息將在 30 天後刪除。`,deleteTitle:`確定要刪除帳號嗎？`,typeAddress:e=>`輸入 ${e} 以確認`,cancel:`取消`,deleted:`帳號已刪除`,deletedText:`你可以在 2027年1月27日 前復原帳號。`,restore:`復原帳號`,state:`狀態`,stateLoading:`載入中`,stateTaken:`已使用`,stateOffline:`未儲存`,taken:`此電子郵件地址已有其他帳號使用。`,notSaved:`變更未儲存`,notSavedText:`請檢查網路連線。你輸入的內容仍保留在畫面上。`,tryAgain:`重試`,languageValue:`zh-Hant`,myMail:`pinyu@example.com`,takenMail:`chen@example.com`},code:{settings:`import {
  Laptop,
  type LucideIcon,
  Plus,
  Smartphone,
  Tablet,
  Trash2,
  Upload,
  UserRoundX,
} from "lucide-react";
import { type ComponentProps, type ReactNode, useRef, useState } from "react";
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
} from "./ui/alert-dialog";
import { Avatar } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import {
  Card,
  CardActions,
  CardDescription,
  CardHeader,
  CardTitle,
} from "./ui/card";
import { EmptyState } from "./ui/empty-state";
import { Notice } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { FormControlLabel } from "./ui/form-control-label";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { InlineMeta } from "./ui/metadata";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { Switch } from "./ui/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";
import { ToastProvider, useToast } from "./ui/toast";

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
          上傳頭像
        </Button>
        {value.picture !== undefined && (
          <Button
            tone="ghost"
            size="small"
            onClick={() => onChange({ ...value, picture: undefined })}
          >
            移除
          </Button>
        )}
        <input
          ref={chooser}
          hidden
          type="file"
          accept="image/*"
          aria-label="頭像"
          onChange={(event) => {
            const [file] = event.target.files ?? [];
            if (file !== undefined)
              onChange({ ...value, picture: URL.createObjectURL(file) });
            event.target.value = "";
          }}
        />
      </div>
      <Field>
        <FieldLabel>姓名</FieldLabel>
        <Input
          autoComplete="name"
          value={value.name}
          onValueChange={(name) => onChange({ ...value, name })}
        />
      </Field>
      <Field invalid={mailError !== undefined}>
        <FieldLabel>電子郵件地址</FieldLabel>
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
          <FieldLabel>語言</FieldLabel>
          <Select
            label="語言"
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
          <FieldLabel>時區</FieldLabel>
          <Select
            label="時區"
            value={value.zone}
            options={[
              { value: "near", label: "台北" },
              { value: "far", label: "倫敦" },
              { value: "other", label: "新加坡" },
            ]}
            onValueChange={(zone) => onChange({ ...value, zone })}
          />
        </Field>
      </div>
    </div>
  );
}

function useProfile(): Profile {
  return {
    picture: undefined,
    name: "陳品妤",
    mail: "pinyu@example.com",
    language: "zh-Hant",
    zone: "near",
  };
}

function ProfileForm() {
  const [saved, setSaved] = useState(useProfile());
  const [draft, setDraft] = useState(saved);
  const [isWrong, setWrong] = useState(false);
  const { state, run } = useFeedback();
  const isChanged = JSON.stringify(draft) !== JSON.stringify(saved);
  const save = () => {
    if (!/^\\S+@\\S+\\.\\S+$/.test(draft.mail)) {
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
          mailError={
            isWrong ? "請輸入如 pinyu@example.com 的電子郵件地址" : undefined
          }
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
              捨棄
            </Button>
          )}
          <FeedbackButton
            type="submit"
            tone="primary"
            feedback={state}
            disabled={!isChanged && state === "idle"}
          >
            儲存變更
          </FeedbackButton>
        </div>
      </form>
    </Card>
  );
}

function NotificationChoices() {
  const toast = useToast();
  const [isOn, setOn] = useState(false);
  const [digest, setDigest] = useState("weekly");
  const { state, run } = useFeedback();
  return (
    <>
      <Notice
        tone={isOn ? "success" : "info"}
        title={isOn ? "此瀏覽器的通知已開啟" : "此瀏覽器的通知已關閉"}
        actions={
          <FeedbackButton
            tone="primary"
            size="compact"
            feedback={state}
            onClick={() => {
              if (isOn) toast.add({ type: "success", title: "通知運作正常" });
              else
                void run(async () => {
                  await answer(700);
                  setOn(true);
                  return false;
                });
            }}
          >
            {isOn ? "傳送測試通知" : "開啟"}
          </FeedbackButton>
        }
      />
      <Card>
        <div style={{ ...column, gap: "var(--space-10)" }}>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            提及與回覆
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            指派給你的任務
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            會議邀請
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch />}>
            產品動態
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
            <span style={{ fontWeight: 500 }}>郵件摘要</span>
            <SegmentedControl
              label="郵件摘要"
              size="compact"
              options={[
                { value: "daily", label: "每天" },
                { value: "weekly", label: "每週" },
                { value: "never", label: "從不" },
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
  const [keys, setKeys] = useState([
    { id: "laptop", icon: Laptop, name: "筆記型電腦", added: "新增於 3月12日" },
    { id: "phone", icon: Smartphone, name: "手機", added: "新增於 11月3日" },
  ]);
  const [asked, setAsked] = useState<(typeof keys)[number]>();
  const [isOpen, setOpen] = useState(false);
  const { state, run } = useFeedback();
  const hasNew = keys.some(({ id }) => id === "new");
  return (
    <Card>
      <CardHeader>
        <CardTitle>通行密鑰</CardTitle>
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
                    name: "此裝置",
                    added: "剛剛新增",
                  },
                ]);
              })
            }
          >
            新增通行密鑰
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
              移除
            </Button>
          </PlainRow>
        ))}
      </ul>
      <ConfirmDialog
        open={isOpen}
        tone="danger"
        icon={Trash2}
        title={\`要移除「\${asked?.name ?? ""}」上的通行密鑰嗎？\`}
        body="移除後，你仍可使用電子郵件驗證碼登入。"
        confirmLabel="移除"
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
  const [gone, setGone] = useState<readonly string[]>([]);
  const others = [
    {
      id: "phone",
      icon: Smartphone,
      name: "手機",
      facts: ["新竹", "今天上午 9:40"],
    },
    {
      id: "tablet",
      icon: Tablet,
      name: "平板電腦",
      facts: ["高雄", "12月2日"],
    },
  ].filter(({ id }) => !gone.includes(id));
  return (
    <Card>
      <CardHeader>
        <CardTitle>已登入的裝置</CardTitle>
      </CardHeader>
      <ul style={rows}>
        <PlainRow
          icon={Laptop}
          title="筆記型電腦"
          facts={["台北", "目前使用中"]}
        >
          <Badge tone="success">此裝置</Badge>
        </PlainRow>
        {others.map(({ id, icon, name, facts }) => (
          <PlainRow key={id} icon={icon} title={name} facts={facts}>
            <Button
              tone="ghost"
              size="compact"
              onClick={() => setGone([...gone, id])}
            >
              登出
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
        <CardTitle>刪除帳號</CardTitle>
        <CardDescription>你的檔案與訊息將在 30 天後刪除。</CardDescription>
      </CardHeader>
      <AlertDialog
        onOpenChange={(open) => {
          if (open) setTyped("");
        }}
      >
        <AlertDialogTrigger render={<Button tone="danger-soft" />}>
          刪除
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>確定要刪除帳號嗎？</AlertDialogTitle>
            <AlertDialogDescription>
              你的檔案與訊息將在 30 天後刪除。
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogBody>
            <Field>
              <FieldLabel>{\`輸入 \${"pinyu@example.com"} 以確認\`}</FieldLabel>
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
              取消
            </AlertDialogClose>
            <Button
              tone="danger"
              disabled={typed.trim() !== "pinyu@example.com"}
              onClick={onDelete}
            >
              刪除
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </Card>
  );
}

const screen = { width: "100%", height: 720 } as const;

const narrow = { justifyContent: "center" } as const;

export function Settings() {
  const [isDeleted, setDeleted] = useState(false);
  return (
    <div style={screen}>
      <ToastProvider>
        <Page>
          <PageHeader>
            <PageTitle title="設定" />
          </PageHeader>
          <PageBody columns="minmax(0, 560px)" style={narrow}>
            <ScrollArea>
              {isDeleted ? (
                <Card>
                  <EmptyState
                    icon={UserRoundX}
                    title="帳號已刪除"
                    description="你可以在 2027年1月27日 前復原帳號。"
                    actions={
                      <Button tone="primary" onClick={() => setDeleted(false)}>
                        復原帳號
                      </Button>
                    }
                  />
                </Card>
              ) : (
                <Tabs defaultValue="profile">
                  <PageColumn>
                    <TabsList label="設定" fill widths="own">
                      <TabsTab value="profile">個人資料</TabsTab>
                      <TabsTab value="notifications">通知</TabsTab>
                      <TabsTab value="security">安全性</TabsTab>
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
}`,"settings-states":`import { Upload } from "lucide-react";
import { type ComponentProps, useEffect, useRef, useState } from "react";
import { Avatar } from "./ui/avatar";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { ErrorBanner } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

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
          上傳頭像
        </Button>
        {value.picture !== undefined && (
          <Button
            tone="ghost"
            size="small"
            onClick={() => onChange({ ...value, picture: undefined })}
          >
            移除
          </Button>
        )}
        <input
          ref={chooser}
          hidden
          type="file"
          accept="image/*"
          aria-label="頭像"
          onChange={(event) => {
            const [file] = event.target.files ?? [];
            if (file !== undefined)
              onChange({ ...value, picture: URL.createObjectURL(file) });
            event.target.value = "";
          }}
        />
      </div>
      <Field>
        <FieldLabel>姓名</FieldLabel>
        <Input
          autoComplete="name"
          value={value.name}
          onValueChange={(name) => onChange({ ...value, name })}
        />
      </Field>
      <Field invalid={mailError !== undefined}>
        <FieldLabel>電子郵件地址</FieldLabel>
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
          <FieldLabel>語言</FieldLabel>
          <Select
            label="語言"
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
          <FieldLabel>時區</FieldLabel>
          <Select
            label="時區"
            value={value.zone}
            options={[
              { value: "near", label: "台北" },
              { value: "far", label: "倫敦" },
              { value: "other", label: "新加坡" },
            ]}
            onValueChange={(zone) => onChange({ ...value, zone })}
          />
        </Field>
      </div>
    </div>
  );
}

function useProfile(): Profile {
  return {
    picture: undefined,
    name: "陳品妤",
    mail: "pinyu@example.com",
    language: "zh-Hant",
    zone: "near",
  };
}

export function SettingsStates() {
  const start = useProfile();
  const [state, setState] = useState("offline");
  const [draft, setDraft] = useState({ ...start, mail: "chen@example.com" });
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
        label="狀態"
        options={[
          { value: "loading", label: "載入中" },
          { value: "taken", label: "已使用" },
          { value: "offline", label: "未儲存" },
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
                <ErrorBanner title="變更未儲存">
                  請檢查網路連線。你輸入的內容仍保留在畫面上。
                </ErrorBanner>
              )}
              <ProfileFields
                value={draft}
                onChange={(next) => {
                  setDraft(next);
                  if (state === "taken" && next.mail !== draft.mail)
                    setSaved(true);
                }}
                mailError={
                  state === "taken" && !isSaved
                    ? "此電子郵件地址已有其他帳號使用。"
                    : undefined
                }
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
                {state === "offline" && !isSaved ? "重試" : "儲存變更"}
              </FeedbackButton>
            </div>
          )}
        </form>{" "}
      </Card>
    </div>
  );
}`}};export{e as default};