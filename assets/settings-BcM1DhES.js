var e={texts:{exampleSettings:`전체 설정`,exampleStates:`로딩 및 오류`,title:`설정`,profile:`프로필`,notifications:`알림`,security:`보안`,picture:`프로필 사진`,upload:`사진 업로드`,remove:`제거`,name:`이름`,nameValue:`김서연`,mail:`이메일 주소`,mailWrong:`seoyeon@example.com 형식으로 입력해 주세요`,language:`언어`,timeZone:`시간대`,zoneNear:`서울`,zoneFar:`런던`,zoneOther:`싱가포르`,save:`변경 사항 저장`,discard:`취소`,browserOff:`이 브라우저에서 알림이 꺼져 있습니다`,turnOn:`켜기`,browserOn:`이 브라우저에서 알림이 켜져 있습니다`,sendTest:`테스트 알림 보내기`,testSent:`알림이 정상적으로 작동합니다`,mentions:`멘션 및 답글`,assigned:`나에게 배정된 할 일`,invitations:`회의 초대`,news:`제품 소식`,digest:`요약 메일`,daily:`매일`,weekly:`매주`,never:`안 함`,passkeys:`패스키`,addPasskey:`패스키 추가`,laptop:`노트북`,phone:`휴대폰`,newKey:`이 기기`,addedLaptop:`3월 12일에 추가됨`,addedPhone:`11월 3일에 추가됨`,addedNow:`방금 추가됨`,removeKey:e=>`“${e}”의 패스키를 제거하시겠습니까?`,removeKeyText:`제거하더라도 이메일로 받은 코드로 계속 로그인할 수 있습니다.`,devices:`로그인된 기기`,thisDevice:`이 기기`,laptopPlace:`서울`,phonePlace:`성남`,oldPlace:`부산`,activeNow:`현재 활동 중`,activeToday:`오늘 오전 9:40`,activeOld:`12월 2일`,tablet:`태블릿`,signOut:`로그아웃`,deleteAccount:`계정 삭제`,deleteNow:`삭제`,deleteText:`파일과 메시지는 30일 뒤에 삭제됩니다.`,deleteTitle:`계정을 삭제하시겠습니까?`,typeAddress:e=>`확인을 위해 ${e} 주소를 입력하세요`,cancel:`취소`,deleted:`계정이 삭제되었습니다`,deletedText:`2027년 1월 27일까지 복구할 수 있습니다.`,restore:`계정 복구`,state:`상태`,stateLoading:`로딩`,stateTaken:`사용 중`,stateOffline:`미저장`,taken:`다른 계정에서 이미 사용 중인 주소입니다.`,notSaved:`변경 사항을 저장하지 못했습니다`,notSavedText:`네트워크 연결을 확인해 주세요. 입력한 내용은 그대로 남아 있습니다.`,tryAgain:`다시 시도`,languageValue:`ko`,myMail:`seoyeon@example.com`,takenMail:`kim@example.com`},code:{settings:`import {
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
          사진 업로드
        </Button>
        {value.picture !== undefined && (
          <Button
            tone="ghost"
            size="small"
            onClick={() => onChange({ ...value, picture: undefined })}
          >
            제거
          </Button>
        )}
        <input
          ref={chooser}
          hidden
          type="file"
          accept="image/*"
          aria-label="프로필 사진"
          onChange={(event) => {
            const [file] = event.target.files ?? [];
            if (file !== undefined)
              onChange({ ...value, picture: URL.createObjectURL(file) });
            event.target.value = "";
          }}
        />
      </div>
      <Field>
        <FieldLabel>이름</FieldLabel>
        <Input
          autoComplete="name"
          value={value.name}
          onValueChange={(name) => onChange({ ...value, name })}
        />
      </Field>
      <Field invalid={mailError !== undefined}>
        <FieldLabel>이메일 주소</FieldLabel>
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
          <FieldLabel>언어</FieldLabel>
          <Select
            label="언어"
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
          <FieldLabel>시간대</FieldLabel>
          <Select
            label="시간대"
            value={value.zone}
            options={[
              { value: "near", label: "서울" },
              { value: "far", label: "런던" },
              { value: "other", label: "싱가포르" },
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
    name: "김서연",
    mail: "seoyeon@example.com",
    language: "ko",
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
            isWrong ? "seoyeon@example.com 형식으로 입력해 주세요" : undefined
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
              취소
            </Button>
          )}
          <FeedbackButton
            type="submit"
            tone="primary"
            feedback={state}
            disabled={!isChanged && state === "idle"}
          >
            변경 사항 저장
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
        title={
          isOn
            ? "이 브라우저에서 알림이 켜져 있습니다"
            : "이 브라우저에서 알림이 꺼져 있습니다"
        }
        actions={
          <FeedbackButton
            tone="primary"
            size="compact"
            feedback={state}
            onClick={() => {
              if (isOn)
                toast.add({
                  type: "success",
                  title: "알림이 정상적으로 작동합니다",
                });
              else
                void run(async () => {
                  await answer(700);
                  setOn(true);
                  return false;
                });
            }}
          >
            {isOn ? "테스트 알림 보내기" : "켜기"}
          </FeedbackButton>
        }
      />
      <Card>
        <div style={{ ...column, gap: "var(--space-10)" }}>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            멘션 및 답글
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            나에게 배정된 할 일
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch defaultChecked />}>
            회의 초대
          </FormControlLabel>
          <FormControlLabel controlAtEnd control={<Switch />}>
            제품 소식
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
            <span style={{ fontWeight: 500 }}>요약 메일</span>
            <SegmentedControl
              label="요약 메일"
              size="compact"
              options={[
                { value: "daily", label: "매일" },
                { value: "weekly", label: "매주" },
                { value: "never", label: "안 함" },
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
    { id: "laptop", icon: Laptop, name: "노트북", added: "3월 12일에 추가됨" },
    {
      id: "phone",
      icon: Smartphone,
      name: "휴대폰",
      added: "11월 3일에 추가됨",
    },
  ]);
  const [asked, setAsked] = useState<(typeof keys)[number]>();
  const [isOpen, setOpen] = useState(false);
  const { state, run } = useFeedback();
  const hasNew = keys.some(({ id }) => id === "new");
  return (
    <Card>
      <CardHeader>
        <CardTitle>패스키</CardTitle>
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
                    name: "이 기기",
                    added: "방금 추가됨",
                  },
                ]);
              })
            }
          >
            패스키 추가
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
              제거
            </Button>
          </PlainRow>
        ))}
      </ul>
      <ConfirmDialog
        open={isOpen}
        tone="danger"
        icon={Trash2}
        title={\`“\${asked?.name ?? ""}”의 패스키를 제거하시겠습니까?\`}
        body="제거하더라도 이메일로 받은 코드로 계속 로그인할 수 있습니다."
        confirmLabel="제거"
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
      name: "휴대폰",
      facts: ["성남", "오늘 오전 9:40"],
    },
    {
      id: "tablet",
      icon: Tablet,
      name: "태블릿",
      facts: ["부산", "12월 2일"],
    },
  ].filter(({ id }) => !gone.includes(id));
  return (
    <Card>
      <CardHeader>
        <CardTitle>로그인된 기기</CardTitle>
      </CardHeader>
      <ul style={rows}>
        <PlainRow icon={Laptop} title="노트북" facts={["서울", "현재 활동 중"]}>
          <Badge tone="success">이 기기</Badge>
        </PlainRow>
        {others.map(({ id, icon, name, facts }) => (
          <PlainRow key={id} icon={icon} title={name} facts={facts}>
            <Button
              tone="ghost"
              size="compact"
              onClick={() => setGone([...gone, id])}
            >
              로그아웃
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
        <CardTitle>계정 삭제</CardTitle>
        <CardDescription>파일과 메시지는 30일 뒤에 삭제됩니다.</CardDescription>
      </CardHeader>
      <AlertDialog
        onOpenChange={(open) => {
          if (open) setTyped("");
        }}
      >
        <AlertDialogTrigger render={<Button tone="danger-soft" />}>
          삭제
        </AlertDialogTrigger>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>계정을 삭제하시겠습니까?</AlertDialogTitle>
            <AlertDialogDescription>
              파일과 메시지는 30일 뒤에 삭제됩니다.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogBody>
            <Field>
              <FieldLabel>{\`확인을 위해 \${"seoyeon@example.com"} 주소를 입력하세요\`}</FieldLabel>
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
              취소
            </AlertDialogClose>
            <Button
              tone="danger"
              disabled={typed.trim() !== "seoyeon@example.com"}
              onClick={onDelete}
            >
              삭제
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
            <PageTitle title="설정" />
          </PageHeader>
          <PageBody columns="minmax(0, 560px)" style={narrow}>
            <ScrollArea>
              {isDeleted ? (
                <Card>
                  <EmptyState
                    icon={UserRoundX}
                    title="계정이 삭제되었습니다"
                    description="2027년 1월 27일까지 복구할 수 있습니다."
                    actions={
                      <Button tone="primary" onClick={() => setDeleted(false)}>
                        계정 복구
                      </Button>
                    }
                  />
                </Card>
              ) : (
                <Tabs defaultValue="profile">
                  <PageColumn>
                    <TabsList label="설정" fill widths="own">
                      <TabsTab value="profile">프로필</TabsTab>
                      <TabsTab value="notifications">알림</TabsTab>
                      <TabsTab value="security">보안</TabsTab>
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
          사진 업로드
        </Button>
        {value.picture !== undefined && (
          <Button
            tone="ghost"
            size="small"
            onClick={() => onChange({ ...value, picture: undefined })}
          >
            제거
          </Button>
        )}
        <input
          ref={chooser}
          hidden
          type="file"
          accept="image/*"
          aria-label="프로필 사진"
          onChange={(event) => {
            const [file] = event.target.files ?? [];
            if (file !== undefined)
              onChange({ ...value, picture: URL.createObjectURL(file) });
            event.target.value = "";
          }}
        />
      </div>
      <Field>
        <FieldLabel>이름</FieldLabel>
        <Input
          autoComplete="name"
          value={value.name}
          onValueChange={(name) => onChange({ ...value, name })}
        />
      </Field>
      <Field invalid={mailError !== undefined}>
        <FieldLabel>이메일 주소</FieldLabel>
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
          <FieldLabel>언어</FieldLabel>
          <Select
            label="언어"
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
          <FieldLabel>시간대</FieldLabel>
          <Select
            label="시간대"
            value={value.zone}
            options={[
              { value: "near", label: "서울" },
              { value: "far", label: "런던" },
              { value: "other", label: "싱가포르" },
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
    name: "김서연",
    mail: "seoyeon@example.com",
    language: "ko",
    zone: "near",
  };
}

export function SettingsStates() {
  const start = useProfile();
  const [state, setState] = useState("offline");
  const [draft, setDraft] = useState({ ...start, mail: "kim@example.com" });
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
        label="상태"
        options={[
          { value: "loading", label: "로딩" },
          { value: "taken", label: "사용 중" },
          { value: "offline", label: "미저장" },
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
                <ErrorBanner title="변경 사항을 저장하지 못했습니다">
                  네트워크 연결을 확인해 주세요. 입력한 내용은 그대로 남아
                  있습니다.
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
                    ? "다른 계정에서 이미 사용 중인 주소입니다."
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
                {state === "offline" && !isSaved
                  ? "다시 시도"
                  : "변경 사항 저장"}
              </FeedbackButton>
            </div>
          )}
        </form>{" "}
      </Card>
    </div>
  );
}`}};export{e as default};