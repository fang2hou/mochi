var e={texts:{exampleTeam:`成員與邀請`,exampleStates:`載入中、僅自己、長姓名與載入失敗`,title:`團隊`,inviteShort:`邀請`,members:`成員`,pending:`已邀請`,owner:`擁有者`,admin:`管理員`,member:`成員`,guest:`訪客`,role:`角色`,roleOf:e=>`${e}的角色`,p1:`陳品妤`,p2:`林冠宇`,p3:`張語晴`,p4:`周哲瑋`,p5:`許雅筑`,longName:`伊斯瑪哈單伊斯立端`,removeMember:`從團隊移除`,sendAgain:`重新傳送`,sentAgain:`剛剛傳送`,withdraw:`撤回`,sent1:`今天傳送`,sent2:`於 12月21日傳送`,expired:`於 12月14日過期`,inviteTitle:`邀請成員`,addresses:`電子郵件地址`,addressesHint:`多個地址請以逗號分隔`,notAddress:e=>`「${e}」不是有效的電子郵件地址。`,alreadyHere:e=>`${e}已在團隊中。`,cancel:`取消`,invited:e=>`已傳送 ${e} 封邀請`,places:(e,t)=>`剩餘 ${e} 個席位，共 ${t} 個`,placesFull:`邀請人數超過剩餘席位。`,removeTitle:e=>`要將${e}從團隊移除嗎？`,handOver:`任務交接給`,nobody:`不指派`,remove:`移除`,removed:e=>`已將${e}從團隊移除`,undo:`復原`,state:`狀態`,stateLoading:`載入中`,stateAlone:`僅自己`,stateLong:`長姓名`,stateFailed:`失敗`,alone:`目前只有你一個人`,aloneText:`邀請一起工作的夥伴加入。`,notLoaded:`無法載入團隊資料`,notLoadedText:`所有成員的存取權限皆未受影響。`,tryAgain:`重試`,m1:`pinyu@example.com`,m2:`guanyu@example.com`,m3:`yuqing@example.com`,m4:`zhewei@example.com`,m5:`yazhu@example.net`,m6:`yating@example.com`,m7:`zihan@example.org`,longMail:`yisimahasan.yisiliduan@example.com`},code:{"members-and-invitations":`import { ChevronDown, Mail, UserRoundMinus, UserRoundPlus } from "lucide-react";
import { useState } from "react";
import {
  AlertDialog,
  AlertDialogBody,
  AlertDialogClose,
  AlertDialogContent,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "./ui/alert-dialog";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card, CardHeader, CardTitle } from "./ui/card";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "./ui/combobox";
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
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuRadioOptions,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { ScrollArea } from "./ui/scroll-area";
import { Select } from "./ui/select";
import { ToastProvider, useToast } from "./ui/toast";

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
  return [
    { value: "admin", label: "管理員" },
    { value: "member", label: "成員" },
    { value: "guest", label: "訪客" },
  ] as const satisfies readonly { value: Role; label: string }[];
}

interface MemberRowProps {
  readonly person: Person;
  readonly onRole: (role: Role) => void;
  readonly onRemove: () => void;
}

function MemberRow({ person, onRole, onRemove }: MemberRowProps) {
  const roles = useRoles();
  const label = \`\${person.name}的角色\`;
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
          <Badge leading={null}>擁有者</Badge>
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
                label="角色"
                value={person.role}
                options={roles}
                onValueChange={onRole}
              />
              <MenuSeparator />
              <MenuItem tone="danger" onClick={onRemove}>
                <Icon icon={UserRoundMinus} />
                從團隊移除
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
            重新傳送
          </FeedbackButton>
          <Button tone="ghost" size="compact" onClick={onWithdraw}>
            撤回
          </Button>
        </span>
      </div>
    </li>
  );
}

const isAddress = (text: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(text);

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
      ? \`\${known.name}已在團隊中。\`
      : isTried && rest !== "" && !isAddress(rest)
        ? \`「\${rest}」不是有效的電子郵件地址。\`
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
          <DialogTitle>邀請成員</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={problem !== undefined}>
            <FieldLabel>電子郵件地址</FieldLabel>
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
              <ComboboxChips placeholder="多個地址請以逗號分隔">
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
            <FieldMessage error={free < 0 ? "邀請人數超過剩餘席位。" : problem}>
              {\`剩餘 \${Math.max(0, free)} 個席位，共 \${seats} 個\`}
            </FieldMessage>
          </Field>
          <Field>
            <FieldLabel>角色</FieldLabel>
            <Select
              label="角色"
              value={role}
              options={roles}
              onValueChange={setRole}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>取消</DialogClose>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={(all.length === 0 && rest === "") || free < 0}
            onClick={send}
          >
            邀請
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
          <AlertDialogTitle>{\`要將\${last?.name ?? ""}從團隊移除嗎？\`}</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <Field>
            <FieldLabel>任務交接給</FieldLabel>
            <Select
              label="任務交接給"
              value={heir}
              options={[
                { value: "nobody", label: "不指派" },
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
            取消
          </AlertDialogClose>
          <Button tone="danger" onClick={onRemove}>
            移除
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function usePeople(): readonly Person[] {
  return [
    { mail: "pinyu@example.com", name: "陳品妤", face: "yuzu", role: "owner" },
    {
      mail: "guanyu@example.com",
      name: "林冠宇",
      face: "sakura",
      role: "admin",
    },
    {
      mail: "yuqing@example.com",
      name: "張語晴",
      face: "matcha",
      role: "member",
    },
    {
      mail: "zhewei@example.com",
      name: "周哲瑋",
      face: "chocolate",
      role: "member",
    },
    {
      mail: "yazhu@example.net",
      name: "許雅筑",
      face: "strawberry",
      role: "guest",
    },
  ];
}

function TeamScreen() {
  const toast = useToast();
  const [people, setPeople] = useState(usePeople());
  const [invitations, setInvitations] = useState<readonly Invitation[]>([
    { mail: "yating@example.com", role: "member", sent: "於 12月21日傳送" },
    {
      mail: "zihan@example.org",
      role: "guest",
      sent: "於 12月14日過期",
      isOver: true,
    },
  ]);
  const [isInviting, setInviting] = useState(false);
  const [asked, setAsked] = useState<Person>();
  const remove = (person: Person) => {
    setAsked(undefined);
    setPeople((now) => now.filter(({ mail }) => mail !== person.mail));
    const id = toast.add({
      title: \`已將\${person.name}從團隊移除\`,
      actionProps: {
        children: "復原",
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
        <PageTitle title="團隊" />
        <PageHeaderActions>
          <Button
            tone="primary"
            leading={<Icon icon={UserRoundPlus} />}
            onClick={() => setInviting(true)}
          >
            邀請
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
                  成員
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
                    已邀請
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
                              ? { ...each, sent: "剛剛傳送", isOver: false }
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
            ...mails.map((mail) => ({ mail, role, sent: "今天傳送" })),
            ...now.filter(({ mail }) => !mails.includes(mail)),
          ]);
          toast.add({
            type: "success",
            title: \`已傳送 \${mails.length} 封邀請\`,
          });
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

export function MembersAndInvitations() {
  return (
    <div style={{ width: "100%", height: 760 }}>
      <ToastProvider>
        <TeamScreen />
      </ToastProvider>
    </div>
  );
}`,"team-states":`import {
  ChevronDown,
  UserRoundMinus,
  UserRoundPlus,
  UsersRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Avatar, type AvatarFace } from "./ui/avatar";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import {
  Combobox,
  ComboboxChip,
  ComboboxChips,
  ComboboxContent,
  ComboboxItem,
} from "./ui/combobox";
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
import { ErrorBanner } from "./ui/notice";
import { FeedbackButton, useFeedback } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { Icon } from "./ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuRadioOptions,
  MenuSeparator,
  MenuTrigger,
} from "./ui/menu";
import { SegmentedControl } from "./ui/segmented-control";
import { Select } from "./ui/select";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

type Role = "owner" | "admin" | "member" | "guest";

interface Person {
  readonly mail: string;
  readonly name: string;
  readonly face?: AvatarFace;
  readonly role: Role;
}

const seats = 10;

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
  return [
    { value: "admin", label: "管理員" },
    { value: "member", label: "成員" },
    { value: "guest", label: "訪客" },
  ] as const satisfies readonly { value: Role; label: string }[];
}

interface MemberRowProps {
  readonly person: Person;
  readonly onRole: (role: Role) => void;
  readonly onRemove: () => void;
}

function MemberRow({ person, onRole, onRemove }: MemberRowProps) {
  const roles = useRoles();
  const label = \`\${person.name}的角色\`;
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
          <Badge leading={null}>擁有者</Badge>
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
                label="角色"
                value={person.role}
                options={roles}
                onValueChange={onRole}
              />
              <MenuSeparator />
              <MenuItem tone="danger" onClick={onRemove}>
                <Icon icon={UserRoundMinus} />
                從團隊移除
              </MenuItem>
            </MenuContent>
          </Menu>
        )}
      </div>
    </li>
  );
}

const isAddress = (text: string) => /^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(text);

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
      ? \`\${known.name}已在團隊中。\`
      : isTried && rest !== "" && !isAddress(rest)
        ? \`「\${rest}」不是有效的電子郵件地址。\`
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
          <DialogTitle>邀請成員</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={problem !== undefined}>
            <FieldLabel>電子郵件地址</FieldLabel>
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
              <ComboboxChips placeholder="多個地址請以逗號分隔">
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
            <FieldMessage error={free < 0 ? "邀請人數超過剩餘席位。" : problem}>
              {\`剩餘 \${Math.max(0, free)} 個席位，共 \${seats} 個\`}
            </FieldMessage>
          </Field>
          <Field>
            <FieldLabel>角色</FieldLabel>
            <Select
              label="角色"
              value={role}
              options={roles}
              onValueChange={setRole}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>取消</DialogClose>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={(all.length === 0 && rest === "") || free < 0}
            onClick={send}
          >
            邀請
          </FeedbackButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function usePeople(): readonly Person[] {
  return [
    { mail: "pinyu@example.com", name: "陳品妤", face: "yuzu", role: "owner" },
    {
      mail: "guanyu@example.com",
      name: "林冠宇",
      face: "sakura",
      role: "admin",
    },
    {
      mail: "yuqing@example.com",
      name: "張語晴",
      face: "matcha",
      role: "member",
    },
    {
      mail: "zhewei@example.com",
      name: "周哲瑋",
      face: "chocolate",
      role: "member",
    },
    {
      mail: "yazhu@example.net",
      name: "許雅筑",
      face: "strawberry",
      role: "guest",
    },
  ];
}

export function TeamStates() {
  const everyone = usePeople();
  const [state, setState] = useState("alone");
  const [people, setPeople] = useState<readonly Person[]>([
    everyone[0]!,
    {
      mail: "yisimahasan.yisiliduan@example.com",
      name: "伊斯瑪哈單伊斯立端",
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
        label="狀態"
        widths="own"
        options={[
          { value: "loading", label: "載入中" },
          { value: "alone", label: "僅自己" },
          { value: "long", label: "長姓名" },
          { value: "failed", label: "失敗" },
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
              title="無法載入團隊資料"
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
              所有成員的存取權限皆未受影響。
            </ErrorBanner>
          ) : state === "alone" ? (
            <EmptyState
              icon={UsersRound}
              title="目前只有你一個人"
              description="邀請一起工作的夥伴加入。"
              actions={
                <Button
                  tone="primary"
                  leading={<Icon icon={UserRoundPlus} />}
                  onClick={() => setInviting(true)}
                >
                  邀請成員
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
}`}};export{e as default};