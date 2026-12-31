import {
  ChevronDown,
  Mail,
  UserRoundMinus,
  UserRoundPlus,
  UsersRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "../../registry/ui/alert-dialog";
import { Avatar, type AvatarFace } from "../../registry/ui/avatar";
import { Badge } from "../../registry/ui/badge";
import { Button } from "../../registry/ui/button";
import { Card, CardHeader, CardTitle } from "../../registry/ui/card";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "../../registry/ui/combobox";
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
import { ErrorBanner } from "../../registry/ui/notice";
import { FeedbackButton, useFeedback } from "../../registry/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuRadioOptions,
  MenuSeparator,
  MenuTrigger,
} from "../../registry/ui/menu";
import { Page, PageBody, PageColumn } from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { Select } from "../../registry/ui/select";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { ToastProvider, useToast } from "../../registry/ui/toast";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "チーム", zh: "团队", en: "Team" },
  group: "screens",
  topic: "app",
};

export const texts = defineTexts({
  ja: {
    exampleTeam: "メンバーと招待",
    exampleStates: "読み込み中、自分のみ、長い名前、失敗",
    title: "チーム",
    inviteShort: "招待",
    members: "メンバー",
    pending: "招待中",
    owner: "オーナー",
    admin: "管理者",
    member: "メンバー",
    guest: "ゲスト",
    role: "ロール",
    roleOf: (name: string) => `${name}のロール`,
    p1: "森本 結衣",
    p2: "高橋 健太",
    p3: "佐野 葵",
    p4: "藤田 陸",
    p5: "中村 美咲",
    longName: "長谷川 アレクサンドラ優希",
    removeMember: "チームから削除",
    sendAgain: "再送信",
    sentAgain: "たった今送信",
    withdraw: "取り消す",
    sent1: "今日送信",
    sent2: "12月21日に送信",
    expired: "12月14日に期限切れ",
    inviteTitle: "メンバーを招待",
    addresses: "メールアドレス",
    addressesHint: "カンマ区切りで複数入力できます",
    notAddress: (text: string) => `「${text}」はメールアドレスではありません。`,
    alreadyHere: (name: string) =>
      `${name}さんはすでにチームに参加しています。`,
    cancel: "キャンセル",
    invited: (count: number) => `${count}件の招待を送信しました`,
    places: (left: number, total: number) => `${total}席中、残り${left}席`,
    placesFull: "残りの席数を超えています。",
    removeTitle: (name: string) => `${name}さんを削除しますか？`,
    handOver: "タスクの引き継ぎ先",
    nobody: "担当者なしにする",
    remove: "削除",
    removed: (name: string) => `${name}さんを削除しました`,
    undo: "元に戻す",
    state: "状態",
    stateLoading: "読み込み中",
    stateAlone: "自分のみ",
    stateLong: "名前",
    stateFailed: "失敗",
    alone: "まだメンバーはあなただけです",
    aloneText: "一緒に働くメンバーを招待しましょう。",
    notLoaded: "チームを読み込めませんでした",
    notLoadedText: "メンバーのアクセス権に影響はありません。",
    tryAgain: "再試行",
    m1: "yui.morimoto@example.com",
    m2: "kenta.takahashi@example.com",
    m3: "aoi.sano@example.com",
    m4: "riku.fujita@example.com",
    m5: "misaki.nakamura@example.net",
    m6: "sho.ito@example.com",
    m7: "nana.kato@example.org",
    longMail: "alexandra-yuki.hasegawa@example.com",
  },
  zh: {
    exampleTeam: "成员与邀请",
    exampleStates: "加载中、仅自己、长姓名与加载失败",
    title: "团队",
    inviteShort: "邀请",
    members: "成员",
    pending: "已邀请",
    owner: "所有者",
    admin: "管理员",
    member: "成员",
    guest: "访客",
    role: "角色",
    roleOf: (name: string) => `${name}的角色`,
    p1: "林知夏",
    p2: "周明远",
    p3: "陈语桐",
    p4: "陆泽宇",
    p5: "许清禾",
    longName: "额尔德尼巴雅尔",
    removeMember: "移出团队",
    sendAgain: "重新发送",
    sentAgain: "刚刚发送",
    withdraw: "撤回",
    sent1: "今天发送",
    sent2: "12 月 21 日发送",
    expired: "12 月 14 日已过期",
    inviteTitle: "邀请成员",
    addresses: "邮箱地址",
    addressesHint: "多个地址请用逗号分隔",
    notAddress: (text: string) => `“${text}”不是有效的邮箱地址。`,
    alreadyHere: (name: string) => `${name}已在团队中。`,
    cancel: "取消",
    invited: (count: number) => `已发送 ${count} 封邀请`,
    places: (left: number, total: number) =>
      `剩余 ${left} 个席位，共 ${total} 个`,
    placesFull: "邀请人数超出了剩余席位。",
    removeTitle: (name: string) => `要将${name}移出团队吗？`,
    handOver: "任务转交给",
    nobody: "暂不指派",
    remove: "移除",
    removed: (name: string) => `已将${name}移出团队`,
    undo: "撤销",
    state: "状态",
    stateLoading: "加载中",
    stateAlone: "仅自己",
    stateLong: "长姓名",
    stateFailed: "失败",
    alone: "目前只有你一个人",
    aloneText: "邀请与你共事的成员加入。",
    notLoaded: "无法加载团队信息",
    notLoadedText: "所有成员的访问权限均未受影响。",
    tryAgain: "重试",
    m1: "zhixia@example.com",
    m2: "mingyuan@example.com",
    m3: "yutong@example.com",
    m4: "zeyu@example.com",
    m5: "qinghe@example.net",
    m6: "haoran@example.com",
    m7: "jiayi@example.org",
    longMail: "eerdeni.bayaer@example.com",
  },
  en: {
    exampleTeam: "Members and invitations",
    exampleStates: "Loading, alone, long names, failed",
    title: "Team",
    inviteShort: "Invite",
    members: "Members",
    pending: "Invited",
    owner: "Owner",
    admin: "Admin",
    member: "Member",
    guest: "Guest",
    role: "Role",
    roleOf: (name: string) => `${name}’s role`,
    p1: "Maya Reed",
    p2: "Owen Clarke",
    p3: "Ines Duarte",
    p4: "Theo Lang",
    p5: "Ruth Okoye",
    longName: "Alexandria Montgomery-Fitzwilliam",
    removeMember: "Remove from team",
    sendAgain: "Send again",
    sentAgain: "Sent just now",
    withdraw: "Withdraw",
    sent1: "Sent today",
    sent2: "Sent Dec 21",
    expired: "Expired Dec 14",
    inviteTitle: "Invite people",
    addresses: "Email addresses",
    addressesHint: "Separate several with commas",
    notAddress: (text: string) => `“${text}” isn’t an email address.`,
    alreadyHere: (name: string) => `${name} is already on the team.`,
    cancel: "Cancel",
    invited: (count: number) =>
      count === 1 ? `Invitation sent` : `${count} invitations sent`,
    places: (left: number, total: number) => `${left} of ${total} seats left`,
    placesFull: "That’s more people than you have seats for.",
    removeTitle: (name: string) => `Remove ${name}?`,
    handOver: "Tasks go to",
    nobody: "Leave unassigned",
    remove: "Remove",
    removed: (name: string) => `${name} was removed`,
    undo: "Undo",
    state: "State",
    stateLoading: "Loading",
    stateAlone: "Alone",
    stateLong: "Names",
    stateFailed: "Failed",
    alone: "It’s just you so far",
    aloneText: "Invite the people you work with.",
    notLoaded: "Couldn’t load the team",
    notLoadedText: "Nobody has lost access.",
    tryAgain: "Try again",
    m1: "maya@example.com",
    m2: "owen@example.com",
    m3: "ines@example.com",
    m4: "theo@example.com",
    m5: "ruth@example.net",
    m6: "sam@example.com",
    m7: "nora@example.org",
    longMail: "alexandria.montgomery-fitzwilliam@example.com",
  },
});

type Role = "owner" | "admin" | "member" | "guest";

interface Person {
  readonly mail: string;
  readonly name: string;
  readonly face?: AvatarFace;
  readonly role: Role;
}

interface Invitation {
  readonly mail: string;
  readonly role: Role;
  readonly sent: string;
  readonly isOver?: boolean;
}

const seats = 10;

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

const list = {
  ...column,
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

const row = {
  display: "flex",
  alignItems: "center",
  gap: "var(--space-6)",
  minHeight: 40,
} as const;

// Where a name and its buttons have no room side by side, the buttons go below it.
const besideSign = {
  display: "flex",
  flex: 1,
  flexWrap: "wrap",
  alignItems: "center",
  gap: "var(--space-3) var(--space-6)",
  minWidth: 0,
} as const;

const quiet = {
  display: "block",
  color: "var(--color-text-2)",
  fontSize: "var(--text-label)",
  lineHeight: "var(--leading-label)",
  overflowWrap: "anywhere",
} as const;

function useRoles() {
  const t = useTexts(texts);
  return [
    { value: "admin", label: t.admin },
    { value: "member", label: t.member },
    { value: "guest", label: t.guest },
  ] as const satisfies readonly { value: Role; label: string }[];
}

interface MemberRowProps {
  readonly person: Person;
  readonly onRole: (role: Role) => void;
  readonly onRemove: () => void;
}

function MemberRow({ person, onRole, onRemove }: MemberRowProps) {
  const t = useTexts(texts);
  const roles = useRoles();
  const label = t.roleOf(person.name);
  return (
    <li style={row}>
      <Avatar
        name={person.name}
        identity={person.mail}
        face={person.face}
        aria-hidden
      />
      <div style={besideSign}>
        <span className="ui-ink-box" style={{ flex: "1 1 auto" }}>
          <strong style={{ display: "block", overflowWrap: "anywhere" }}>
            {person.name}
          </strong>
          <span style={quiet}>{person.mail}</span>
        </span>
        {person.role === "owner" ? (
          <Badge leading={null}>{t.owner}</Badge>
        ) : (
          <Menu>
            <MenuTrigger
              render={
                <Button
                  tone="ghost"
                  size="small"
                  aria-label={label}
                  trailing={<Icon icon={ChevronDown} />}
                  style={{ flex: "none", minWidth: 116 }}
                />
              }
            >
              {roles.find(({ value }) => value === person.role)?.label}
            </MenuTrigger>
            <MenuContent label={label} align="end">
              <MenuRadioOptions
                label={t.role}
                value={person.role}
                options={roles}
                onValueChange={onRole}
              />
              <MenuSeparator />
              <MenuItem tone="danger" onClick={onRemove}>
                <Icon icon={UserRoundMinus} />
                {t.removeMember}
              </MenuItem>
            </MenuContent>
          </Menu>
        )}
      </div>
    </li>
  );
}

interface InvitationRowProps {
  readonly invitation: Invitation;
  readonly onSendAgain: () => void;
  readonly onWithdraw: () => void;
}

function InvitationRow({
  invitation,
  onSendAgain,
  onWithdraw,
}: InvitationRowProps) {
  const t = useTexts(texts);
  const { state, run } = useFeedback();
  return (
    <li style={row}>
      <Icon icon={Mail} sign />
      <div style={besideSign}>
        <span className="ui-ink-box" style={{ flex: "1 1 150px" }}>
          <strong style={{ display: "block", overflowWrap: "anywhere" }}>
            {invitation.mail}
          </strong>
          <span
            style={{
              ...quiet,
              ...(invitation.isOver && { color: "var(--color-danger)" }),
            }}
          >
            {invitation.sent}
          </span>
        </span>
        <span style={{ display: "flex", gap: "var(--group-gap)" }}>
          <FeedbackButton
            tone="secondary"
            size="compact"
            feedback={state}
            onClick={() =>
              void run(async () => {
                await answer(900);
                onSendAgain();
              })
            }
          >
            {t.sendAgain}
          </FeedbackButton>
          <Button tone="ghost" size="compact" onClick={onWithdraw}>
            {t.withdraw}
          </Button>
        </span>
      </div>
    </li>
  );
}

const isAddress = (text: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(text);

interface InviteDialogProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly people: readonly Person[];
  readonly taken: number;
  readonly onInvite: (mails: readonly string[], role: Role) => void;
}

function InviteDialog({
  open,
  onOpenChange,
  people,
  taken,
  onInvite,
}: InviteDialogProps) {
  const t = useTexts(texts);
  const roles = useRoles();
  const [mails, setMails] = useState<string[]>([]);
  const [typed, setTyped] = useState("");
  const [isTried, setTried] = useState(false);
  const [role, setRole] = useState<Role>("member");
  const { state, run } = useFeedback();
  const rest = typed.trim();
  const known = people.find(({ mail }) => mails.includes(mail));
  // An address one has typed and not confirmed counts as well.
  const all =
    isAddress(rest) && !mails.includes(rest) ? [...mails, rest] : mails;
  const free = seats - taken - all.length;
  const problem =
    known !== undefined
      ? t.alreadyHere(known.name)
      : isTried && rest !== "" && !isAddress(rest)
        ? t.notAddress(rest)
        : undefined;
  const send = () => {
    setTried(true);
    if (all.length === 0 || known !== undefined) return;
    if (rest !== "" && !isAddress(rest)) return;
    void run(async () => {
      await answer(1100);
      onInvite(all, role);
      onOpenChange(false);
      return false;
    });
  };
  return (
    <Dialog
      open={open}
      onOpenChange={(next) => {
        onOpenChange(next);
        if (!next) return;
        setMails([]);
        setTyped("");
        setTried(false);
      }}
    >
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.inviteTitle}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={problem !== undefined}>
            <FieldLabel>{t.addresses}</FieldLabel>
            <Combobox
              multiple
              items={[] as string[]}
              value={mails}
              onValueChange={(next: string[]) => {
                setMails(next);
                setTried(false);
              }}
              inputValue={typed}
              onInputValueChange={(next) => {
                setTyped(next);
                setTried(false);
              }}
              create={(text) => (isAddress(text) ? text : undefined)}
            >
              <ComboboxChips placeholder={t.addressesHint}>
                {(chosen: readonly string[]) =>
                  chosen.map((mail) => (
                    <ComboboxChip key={mail}>{mail}</ComboboxChip>
                  ))
                }
              </ComboboxChips>
              <ComboboxContent empty="">
                {(mail: string) => (
                  <ComboboxItem key={mail} value={mail}>
                    {mail}
                  </ComboboxItem>
                )}
              </ComboboxContent>
            </Combobox>
            <FieldMessage error={free < 0 ? t.placesFull : problem}>
              {t.places(Math.max(0, free), seats)}
            </FieldMessage>
          </Field>
          <Field>
            <FieldLabel>{t.role}</FieldLabel>
            <Select
              label={t.role}
              value={role}
              options={roles}
              onValueChange={setRole}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={(all.length === 0 && rest === "") || free < 0}
            onClick={send}
          >
            {t.inviteShort}
          </FeedbackButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

interface RemoveDialogProps {
  readonly person: Person | undefined;
  readonly others: readonly Person[];
  readonly onCancel: () => void;
  readonly onRemove: () => void;
}

function RemoveDialog({
  person,
  others,
  onCancel,
  onRemove,
}: RemoveDialogProps) {
  const t = useTexts(texts);
  const [heir, setHeir] = useState("nobody");
  // Who was asked about stays in the dialog while it closes.
  const [last, setLast] = useState(person);
  if (person !== undefined && person !== last) {
    setLast(person);
    setHeir("nobody");
  }
  return (
    <AlertDialog
      open={person !== undefined}
      onOpenChange={(open) => {
        if (!open) onCancel();
      }}
    >
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>{t.removeTitle(last?.name ?? "")}</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <Field>
            <FieldLabel>{t.handOver}</FieldLabel>
            <Select
              label={t.handOver}
              value={heir}
              options={[
                { value: "nobody", label: t.nobody },
                ...others.map(({ mail, name }) => ({
                  value: mail,
                  label: name,
                })),
              ]}
              onValueChange={setHeir}
            />
          </Field>
        </AlertDialogBody>
        <AlertDialogFooter>
          <AlertDialogClose render={<Button tone="ghost" />}>
            {t.cancel}
          </AlertDialogClose>
          <Button tone="danger" onClick={onRemove}>
            {t.remove}
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function usePeople(): readonly Person[] {
  const t = useTexts(texts);
  return [
    { mail: t.m1, name: t.p1, face: "yuzu", role: "owner" },
    { mail: t.m2, name: t.p2, face: "sakura", role: "admin" },
    { mail: t.m3, name: t.p3, face: "matcha", role: "member" },
    { mail: t.m4, name: t.p4, face: "chocolate", role: "member" },
    { mail: t.m5, name: t.p5, face: "strawberry", role: "guest" },
  ];
}

function TeamScreen() {
  const t = useTexts(texts);
  const toast = useToast();
  const [people, setPeople] = useState(usePeople());
  const [invitations, setInvitations] = useState<readonly Invitation[]>([
    { mail: t.m6, role: "member", sent: t.sent2 },
    { mail: t.m7, role: "guest", sent: t.expired, isOver: true },
  ]);
  const [isInviting, setInviting] = useState(false);
  const [asked, setAsked] = useState<Person>();
  const remove = (person: Person) => {
    setAsked(undefined);
    setPeople((now) => now.filter(({ mail }) => mail !== person.mail));
    const id = toast.add({
      title: t.removed(person.name),
      actionProps: {
        children: t.undo,
        onClick: () => {
          setPeople(people);
          toast.close(id);
        },
      },
    });
  };
  return (
    <Page>
      <PageHeader>
        <PageTitle title={t.title} />
        <PageHeaderActions>
          <Button
            tone="primary"
            leading={<Icon icon={UserRoundPlus} />}
            onClick={() => setInviting(true)}
          >
            {t.inviteShort}
          </Button>
        </PageHeaderActions>
      </PageHeader>
      <PageBody columns="minmax(0, 640px)" style={{ justifyContent: "center" }}>
        <ScrollArea>
          <PageColumn>
            <Card>
              <CardHeader>
                <CardTitle
                  trailing={<Badge leading={null}>{people.length}</Badge>}
                >
                  {t.members}
                </CardTitle>
              </CardHeader>
              <ul style={list}>
                {people.map((person) => (
                  <MemberRow
                    key={person.mail}
                    person={person}
                    onRole={(role) =>
                      setPeople((now) =>
                        now.map((each) =>
                          each.mail === person.mail ? { ...each, role } : each,
                        ),
                      )
                    }
                    onRemove={() => setAsked(person)}
                  />
                ))}
              </ul>
            </Card>
            {invitations.length > 0 && (
              <Card>
                <CardHeader>
                  <CardTitle
                    trailing={
                      <Badge leading={null}>{invitations.length}</Badge>
                    }
                  >
                    {t.pending}
                  </CardTitle>
                </CardHeader>
                <ul style={list}>
                  {invitations.map((invitation) => (
                    <InvitationRow
                      key={invitation.mail}
                      invitation={invitation}
                      onSendAgain={() =>
                        setInvitations((now) =>
                          now.map((each) =>
                            each.mail === invitation.mail
                              ? { ...each, sent: t.sentAgain, isOver: false }
                              : each,
                          ),
                        )
                      }
                      onWithdraw={() =>
                        setInvitations((now) =>
                          now.filter(({ mail }) => mail !== invitation.mail),
                        )
                      }
                    />
                  ))}
                </ul>
              </Card>
            )}
          </PageColumn>
        </ScrollArea>
      </PageBody>
      <InviteDialog
        open={isInviting}
        onOpenChange={setInviting}
        people={people}
        taken={people.length + invitations.length}
        onInvite={(mails, role) => {
          setInvitations((now) => [
            ...mails.map((mail) => ({ mail, role, sent: t.sent1 })),
            ...now.filter(({ mail }) => !mails.includes(mail)),
          ]);
          toast.add({ type: "success", title: t.invited(mails.length) });
        }}
      />
      <RemoveDialog
        person={asked}
        others={people.filter(({ mail }) => mail !== asked?.mail)}
        onCancel={() => setAsked(undefined)}
        onRemove={() => {
          if (asked !== undefined) remove(asked);
        }}
      />
    </Page>
  );
}

function MembersAndInvitations() {
  return (
    <div style={{ width: "100%", height: 760 }}>
      <ToastProvider>
        <TeamScreen />
      </ToastProvider>
    </div>
  );
}

function TeamStates() {
  const t = useTexts(texts);
  const everyone = usePeople();
  const [state, setState] = useState("alone");
  const [people, setPeople] = useState<readonly Person[]>([
    everyone[0]!,
    {
      mail: t.longMail,
      name: t.longName,
      role: "admin",
    },
    everyone[2]!,
  ]);
  const [isInviting, setInviting] = useState(false);
  useEffect(() => {
    if (state !== "retrying") return undefined;
    const timer = window.setTimeout(() => setState("long"), 1600);
    return () => window.clearTimeout(timer);
  }, [state]);
  const isLoading = state === "loading" || state === "retrying";
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label={t.state}
        widths="own"
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "alone", label: t.stateAlone },
          { value: "long", label: t.stateLong },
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
          {state === "failed" ? (
            <ErrorBanner
              title={t.notLoaded}
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  {t.tryAgain}
                </Button>
              }
            >
              {t.notLoadedText}
            </ErrorBanner>
          ) : state === "alone" ? (
            <EmptyState
              icon={UsersRound}
              title={t.alone}
              description={t.aloneText}
              actions={
                <Button
                  tone="primary"
                  leading={<Icon icon={UserRoundPlus} />}
                  onClick={() => setInviting(true)}
                >
                  {t.inviteTitle}
                </Button>
              }
              style={{ height: "100%" }}
            />
          ) : (
            <ul style={list}>
              {people.map((person) => (
                <MemberRow
                  key={person.mail}
                  person={person}
                  onRole={(role) =>
                    setPeople((now) =>
                      now.map((each) =>
                        each.mail === person.mail ? { ...each, role } : each,
                      ),
                    )
                  }
                  onRemove={() =>
                    setPeople((now) =>
                      now.filter(({ mail }) => mail !== person.mail),
                    )
                  }
                />
              ))}
            </ul>
          )}
        </ContentTransition>
      </Card>
      <InviteDialog
        open={isInviting}
        onOpenChange={setInviting}
        people={people}
        taken={1}
        onInvite={() => setState("long")}
      />
    </div>
  );
}

export default function TeamDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleTeam} flush of={MembersAndInvitations} />
      <Example title={t.exampleStates} ground="desk" of={TeamStates} />
    </Examples>
  );
}
