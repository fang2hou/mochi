var e={texts:{exampleTeam:`멤버 및 초대`,exampleStates:`로딩, 혼자, 긴 이름, 실패`,title:`팀`,inviteShort:`초대`,members:`멤버`,pending:`초대됨`,owner:`소유자`,admin:`관리자`,member:`멤버`,guest:`게스트`,role:`역할`,roleOf:e=>`${e} 님의 역할`,p1:`김서연`,p2:`박지훈`,p3:`이하윤`,p4:`정우진`,p5:`최수빈`,longName:`황보크리스티나`,removeMember:`팀에서 내보내기`,sendAgain:`다시 보내기`,sentAgain:`방금 보냄`,withdraw:`철회`,sent1:`오늘 보냄`,sent2:`12월 21일에 보냄`,expired:`12월 14일에 만료됨`,inviteTitle:`멤버 초대`,addresses:`이메일 주소`,addressesHint:`여러 주소는 쉼표로 구분`,notAddress:e=>`“${e}” 형식은 올바른 이메일 주소가 아닙니다.`,alreadyHere:e=>`${e} 님은 이미 팀에 있습니다.`,cancel:`취소`,invited:e=>`초대 ${e}건을 보냈습니다`,places:(e,t)=>`전체 ${t}석 중 ${e}석 남음`,placesFull:`남은 좌석보다 초대 인원이 많습니다.`,removeTitle:e=>`${e} 님을 내보내시겠습니까?`,handOver:`할 일 인계 대상`,nobody:`담당자 없음으로 두기`,remove:`내보내기`,removed:e=>`${e} 님을 팀에서 내보냈습니다`,undo:`실행 취소`,state:`상태`,stateLoading:`로딩`,stateAlone:`혼자`,stateLong:`긴 이름`,stateFailed:`실패`,alone:`아직 팀에 나 혼자뿐입니다`,aloneText:`함께 일하는 동료를 초대해 보세요.`,notLoaded:`팀 정보를 불러오지 못했습니다`,notLoadedText:`멤버들의 접근 권한은 그대로 유지됩니다.`,tryAgain:`다시 시도`,m1:`seoyeon@example.com`,m2:`jihoon@example.com`,m3:`hayoon@example.com`,m4:`woojin@example.com`,m5:`subin@example.net`,m6:`minho@example.com`,m7:`jiwoo@example.org`,longMail:`christina.hwangbo@example.com`},code:{"members-and-invitations":`import { ChevronDown, Mail, UserRoundMinus, UserRoundPlus } from "lucide-react";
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
    { value: "admin", label: "관리자" },
    { value: "member", label: "멤버" },
    { value: "guest", label: "게스트" },
  ] as const satisfies readonly { value: Role; label: string }[];
}

interface MemberRowProps {
  readonly person: Person;
  readonly onRole: (role: Role) => void;
  readonly onRemove: () => void;
}

function MemberRow({ person, onRole, onRemove }: MemberRowProps) {
  const roles = useRoles();
  const label = \`\${person.name} 님의 역할\`;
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
          <Badge leading={null}>소유자</Badge>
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
                label="역할"
                value={person.role}
                options={roles}
                onValueChange={onRole}
              />
              <MenuSeparator />
              <MenuItem tone="danger" onClick={onRemove}>
                <Icon icon={UserRoundMinus} />
                팀에서 내보내기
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
            다시 보내기
          </FeedbackButton>
          <Button tone="ghost" size="compact" onClick={onWithdraw}>
            철회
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
      ? \`\${known.name} 님은 이미 팀에 있습니다.\`
      : isTried && rest !== "" && !isAddress(rest)
        ? \`“\${rest}” 형식은 올바른 이메일 주소가 아닙니다.\`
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
          <DialogTitle>멤버 초대</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={problem !== undefined}>
            <FieldLabel>이메일 주소</FieldLabel>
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
              <ComboboxChips placeholder="여러 주소는 쉼표로 구분">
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
            <FieldMessage
              error={free < 0 ? "남은 좌석보다 초대 인원이 많습니다." : problem}
            >
              {\`전체 \${seats}석 중 \${Math.max(0, free)}석 남음\`}
            </FieldMessage>
          </Field>
          <Field>
            <FieldLabel>역할</FieldLabel>
            <Select
              label="역할"
              value={role}
              options={roles}
              onValueChange={setRole}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>취소</DialogClose>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={(all.length === 0 && rest === "") || free < 0}
            onClick={send}
          >
            초대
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
          <AlertDialogTitle>{\`\${last?.name ?? ""} 님을 내보내시겠습니까?\`}</AlertDialogTitle>
        </AlertDialogHeader>
        <AlertDialogBody>
          <Field>
            <FieldLabel>할 일 인계 대상</FieldLabel>
            <Select
              label="할 일 인계 대상"
              value={heir}
              options={[
                { value: "nobody", label: "담당자 없음으로 두기" },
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
            취소
          </AlertDialogClose>
          <Button tone="danger" onClick={onRemove}>
            내보내기
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}

function usePeople(): readonly Person[] {
  return [
    {
      mail: "seoyeon@example.com",
      name: "김서연",
      face: "yuzu",
      role: "owner",
    },
    {
      mail: "jihoon@example.com",
      name: "박지훈",
      face: "sakura",
      role: "admin",
    },
    {
      mail: "hayoon@example.com",
      name: "이하윤",
      face: "matcha",
      role: "member",
    },
    {
      mail: "woojin@example.com",
      name: "정우진",
      face: "chocolate",
      role: "member",
    },
    {
      mail: "subin@example.net",
      name: "최수빈",
      face: "strawberry",
      role: "guest",
    },
  ];
}

function TeamScreen() {
  const toast = useToast();
  const [people, setPeople] = useState(usePeople());
  const [invitations, setInvitations] = useState<readonly Invitation[]>([
    { mail: "minho@example.com", role: "member", sent: "12월 21일에 보냄" },
    {
      mail: "jiwoo@example.org",
      role: "guest",
      sent: "12월 14일에 만료됨",
      isOver: true,
    },
  ]);
  const [isInviting, setInviting] = useState(false);
  const [asked, setAsked] = useState<Person>();
  const remove = (person: Person) => {
    setAsked(undefined);
    setPeople((now) => now.filter(({ mail }) => mail !== person.mail));
    const id = toast.add({
      title: \`\${person.name} 님을 팀에서 내보냈습니다\`,
      actionProps: {
        children: "실행 취소",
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
        <PageTitle title="팀" />
        <PageHeaderActions>
          <Button
            tone="primary"
            leading={<Icon icon={UserRoundPlus} />}
            onClick={() => setInviting(true)}
          >
            초대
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
                  멤버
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
                    초대됨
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
                              ? { ...each, sent: "방금 보냄", isOver: false }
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
            ...mails.map((mail) => ({ mail, role, sent: "오늘 보냄" })),
            ...now.filter(({ mail }) => !mails.includes(mail)),
          ]);
          toast.add({
            type: "success",
            title: \`초대 \${mails.length}건을 보냈습니다\`,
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
    { value: "admin", label: "관리자" },
    { value: "member", label: "멤버" },
    { value: "guest", label: "게스트" },
  ] as const satisfies readonly { value: Role; label: string }[];
}

interface MemberRowProps {
  readonly person: Person;
  readonly onRole: (role: Role) => void;
  readonly onRemove: () => void;
}

function MemberRow({ person, onRole, onRemove }: MemberRowProps) {
  const roles = useRoles();
  const label = \`\${person.name} 님의 역할\`;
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
          <Badge leading={null}>소유자</Badge>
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
                label="역할"
                value={person.role}
                options={roles}
                onValueChange={onRole}
              />
              <MenuSeparator />
              <MenuItem tone="danger" onClick={onRemove}>
                <Icon icon={UserRoundMinus} />
                팀에서 내보내기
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
      ? \`\${known.name} 님은 이미 팀에 있습니다.\`
      : isTried && rest !== "" && !isAddress(rest)
        ? \`“\${rest}” 형식은 올바른 이메일 주소가 아닙니다.\`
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
          <DialogTitle>멤버 초대</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody style={column}>
          <Field invalid={problem !== undefined}>
            <FieldLabel>이메일 주소</FieldLabel>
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
              <ComboboxChips placeholder="여러 주소는 쉼표로 구분">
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
            <FieldMessage
              error={free < 0 ? "남은 좌석보다 초대 인원이 많습니다." : problem}
            >
              {\`전체 \${seats}석 중 \${Math.max(0, free)}석 남음\`}
            </FieldMessage>
          </Field>
          <Field>
            <FieldLabel>역할</FieldLabel>
            <Select
              label="역할"
              value={role}
              options={roles}
              onValueChange={setRole}
            />
          </Field>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>취소</DialogClose>
          <FeedbackButton
            tone="primary"
            feedback={state}
            disabled={(all.length === 0 && rest === "") || free < 0}
            onClick={send}
          >
            초대
          </FeedbackButton>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function usePeople(): readonly Person[] {
  return [
    {
      mail: "seoyeon@example.com",
      name: "김서연",
      face: "yuzu",
      role: "owner",
    },
    {
      mail: "jihoon@example.com",
      name: "박지훈",
      face: "sakura",
      role: "admin",
    },
    {
      mail: "hayoon@example.com",
      name: "이하윤",
      face: "matcha",
      role: "member",
    },
    {
      mail: "woojin@example.com",
      name: "정우진",
      face: "chocolate",
      role: "member",
    },
    {
      mail: "subin@example.net",
      name: "최수빈",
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
      mail: "christina.hwangbo@example.com",
      name: "황보크리스티나",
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
        label="상태"
        widths="own"
        options={[
          { value: "loading", label: "로딩" },
          { value: "alone", label: "혼자" },
          { value: "long", label: "긴 이름" },
          { value: "failed", label: "실패" },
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
              title="팀 정보를 불러오지 못했습니다"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setState("retrying")}
                >
                  다시 시도
                </Button>
              }
            >
              멤버들의 접근 권한은 그대로 유지됩니다.
            </ErrorBanner>
          ) : state === "alone" ? (
            <EmptyState
              icon={UsersRound}
              title="아직 팀에 나 혼자뿐입니다"
              description="함께 일하는 동료를 초대해 보세요."
              actions={
                <Button
                  tone="primary"
                  leading={<Icon icon={UserRoundPlus} />}
                  onClick={() => setInviting(true)}
                >
                  멤버 초대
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