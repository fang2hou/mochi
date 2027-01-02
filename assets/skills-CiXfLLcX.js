var e={texts:{exampleSkills:`모든 스킬`,exampleStates:`불러오는 중, 비어 있음, 읽기 불가`,title:`스킬`,add:`추가`,addSkill:`스킬 추가`,installed:`설치됨`,available:`사용 가능`,steps:`단계`,step1:`요청에 언급된 수치와 문서를 모읍니다.`,step2:`이전 버전과 비교해 달라진 점을 기록합니다.`,step3:`모든 수치의 출처를 밝혀 결과를 작성합니다.`,rules:`규칙`,rule1:`추측하지 말고 누락된 항목을 표시합니다.`,rule2:`먼저 확인받기 전에는 아무것도 보내지 않습니다.`,newVersion:e=>`${e} 버전을 사용할 수 있습니다`,newlyUses:e=>`새로 사용하는 서비스: ${e}`,update:`업데이트`,uses:`사용 범위`,usesNothing:`스킬 내 텍스트만`,from:`출처`,version:`버전`,remove:`제거`,purpose:`용도`,noSkill:`이름과 설명이 포함된 SKILL.md 파일을 찾을 수 없습니다.`,address:`주소`,chooseFile:`파일 선택`,chooseFolder:`폴더 선택`,back:`이전`,cancel:`취소`,next:`다음`,fromYou:`나`,fromTeam:`우리 팀`,report:`주간 보고서`,reportWhat:`매주 금요일 매출과 남은 업무 요약`,reportUses:`고객 정보, 클라우드 드라이브`,invoices:`청구서 대조`,invoicesWhat:`청구서를 주문 및 결제 내역과 대조`,invoicesUses:`청구서`,invoicesNewUses:`메일(알림 발송용)`,minutes:`경영진 회의 및 부서별 정례 회의록 작성`,minutesWhat:`녹음 내용을 결정 사항과 할 일로 정리`,minutesUses:`캘린더, 클라우드 드라이브`,voice:`문체 가이드`,voiceWhat:`고객에게 보내는 글을 우리 문체로 유지`,travel:`출장 신청`,travelWhat:`신청서를 작성하고 비용을 합산`,travelUses:`캘린더, 메일`,slides:`슬라이드 점검`,slidesWhat:`오타와 서로 맞지 않는 수치를 탐지`,slidesUses:`클라우드 드라이브`,comma:`, `,state:`상태`,stateLoading:`불러오는 중`,stateEmpty:`비어 있음`,stateBroken:`읽기 불가`,broken:`“주간 보고서” 스킬을 읽을 수 없습니다`,brokenText:`SKILL.md 첫 부분에 설명이 없습니다. 설명을 추가한 뒤 다시 읽어 오세요.`,readAgain:`다시 읽기`,none:`아직 스킬이 없습니다`,noneText:`스킬은 특정 업무를 처리하는 방법을 에이전트에게 알려 줍니다.`,hasUpdate:`새 버전`},code:{"all-skills":`import {
  FileChartColumn,
  FileText,
  FileUp,
  FolderUp,
  type LucideIcon,
  Luggage,
  Megaphone,
  NotebookPen,
  Plus,
  Presentation,
  Puzzle,
  ReceiptText,
  Trash2,
} from "lucide-react";
import { type ComponentProps, useRef, useState } from "react";
import { Badge } from "./ui/badge";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "./ui/dialog";
import {
  Drawer,
  DrawerBody,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "./ui/drawer";
import { Notice } from "./ui/notice";
import { FeedbackButton } from "./ui/feedback";
import { Field, FieldLabel, FieldMessage } from "./ui/field";
import { type ChangedFile, FileChanges } from "./ui/file-changes";
import { Icon } from "./ui/icon";
import { Input } from "./ui/input";
import { List, ListItem, ListRow, ListRowActions, ListText } from "./ui/list";
import { DescriptionList } from "./ui/metadata";
import { Page, PageBody, PageColumn } from "./ui/page";
import { PageHeader, PageHeaderActions, PageTitle } from "./ui/page-header";
import { Prose } from "./ui/prose";
import { ScrollArea } from "./ui/scroll-area";
import { Switch } from "./ui/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "./ui/tabs";

interface Skill {
  readonly id: string;
  readonly name: string;
  readonly icon: LucideIcon;
  readonly what: string;
  readonly from: string;
  readonly version: string;
  // What it may use of the agent's tools.
  readonly uses: string;
  readonly on?: boolean;
  readonly update?: {
    readonly version: string;
    readonly uses: string;
    readonly files: readonly ChangedFile[];
  };
}

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

function SkillText({ skill }: { readonly skill: Skill }) {
  return (
    <Prose size="compact">
      <p>{skill.what}</p>
      <h3>단계</h3>
      <ol>
        <li>요청에 언급된 수치와 문서를 모읍니다.</li>
        <li>이전 버전과 비교해 달라진 점을 기록합니다.</li>
        <li>모든 수치의 출처를 밝혀 결과를 작성합니다.</li>
      </ol>
      <h3>규칙</h3>
      <ul>
        <li>추측하지 말고 누락된 항목을 표시합니다.</li>
        <li>먼저 확인받기 전에는 아무것도 보내지 않습니다.</li>
      </ul>
    </Prose>
  );
}

interface SkillDrawerProps {
  readonly skill: Skill | undefined;
  readonly isInstalled: boolean;
  readonly onClose: () => void;
  readonly onAdd: (skill: Skill) => void;
  readonly onUpdate: (skill: Skill) => void;
  readonly onRemove: (skill: Skill) => void;
}

function SkillDrawer({
  skill,
  isInstalled,
  onClose,
  onAdd,
  onUpdate,
  onRemove,
}: SkillDrawerProps) {
  // What was open last stays in the drawer while it closes.
  const [last, setLast] = useState(skill);
  if (skill !== undefined && skill !== last) setLast(skill);
  if (last === undefined) return null;
  const { update } = last;
  return (
    <Drawer
      open={skill !== undefined}
      onOpenChange={(open) => {
        if (!open) onClose();
      }}
    >
      <DrawerContent size="large">
        <DrawerHeader>
          <DrawerTitle>{last.name}</DrawerTitle>
          <DrawerClose />
        </DrawerHeader>
        <DrawerBody style={column}>
          {update !== undefined && (
            <>
              <Notice
                title={\`\${update.version} 버전을 사용할 수 있습니다\`}
                actions={
                  <Button
                    tone="primary"
                    size="compact"
                    onClick={() => onUpdate(last)}
                  >
                    업데이트
                  </Button>
                }
              >
                {\`새로 사용하는 서비스: \${update.uses}\`}
              </Notice>
              <FileChanges files={update.files} style={{ maxWidth: "none" }} />
            </>
          )}
          <DescriptionList
            items={[
              ["사용 범위", last.uses],
              ["출처", last.from],
              ["버전", last.version],
            ]}
          />
          <SkillText skill={last} />
        </DrawerBody>
        <DrawerFooter>
          {isInstalled ? (
            <Button
              tone="ghost"
              leading={<Icon icon={Trash2} />}
              onClick={() => onRemove(last)}
            >
              제거
            </Button>
          ) : (
            <Button tone="primary" onClick={() => onAdd(last)}>
              스킬 추가
            </Button>
          )}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
}

interface FoundSkill {
  readonly name: string;
  readonly what: string;
  readonly from: string;
  readonly uses: string;
}

const lineOf = (head: string, name: string) =>
  new RegExp(\`^\${name}:\\\\s*(.+)$\`, "m").exec(head)?.[1]?.trim();

function readSkill(text: string, from: string): FoundSkill | undefined {
  const head = /^---\\r?\\n([\\s\\S]*?)\\r?\\n---/.exec(text)?.[1] ?? "";
  const name = lineOf(head, "name");
  const what = lineOf(head, "description");
  return name === undefined || what === undefined
    ? undefined
    : { name, what, from, uses: lineOf(head, "allowed-tools") ?? "" };
}

interface AddSkillProps {
  readonly open: boolean;
  readonly onOpenChange: (open: boolean) => void;
  readonly onAdd: (found: FoundSkill) => void;
}

function AddSkill({ open, onOpenChange, onAdd }: AddSkillProps) {
  const file = useRef<HTMLInputElement>(null);
  const folder = useRef<HTMLInputElement>(null);
  const [address, setAddress] = useState("");
  const [isReading, setReading] = useState(false);
  const [error, setError] = useState<string>();
  const [found, setFound] = useState<FoundSkill>();

  const close = (next: boolean) => {
    onOpenChange(next);
    if (next) return;
    setAddress("");
    setError(undefined);
    setFound(undefined);
    setReading(false);
  };
  const take = (skill: FoundSkill | undefined) => {
    setFound(skill);
    setError(
      skill === undefined
        ? "이름과 설명이 포함된 SKILL.md 파일을 찾을 수 없습니다."
        : undefined,
    );
  };
  const readFiles = async (files: readonly File[]) => {
    const skill =
      files.find(({ name }) => name === "SKILL.md") ??
      files.find(({ name }) => name.endsWith(".md"));
    if (files.length === 0) return;
    take(
      skill === undefined
        ? undefined
        : readSkill(await skill.text(), skill.webkitRelativePath || skill.name),
    );
  };
  // Stands in for fetching the address.
  const readAddress = async () => {
    setReading(true);
    await new Promise((resolve) => {
      window.setTimeout(resolve, 1400);
    });
    setReading(false);
    take(
      URL.canParse(address)
        ? {
            name: "출장 신청",
            what: "신청서를 작성하고 비용을 합산",
            from: new URL(address).hostname,
            uses: "캘린더, 메일",
          }
        : undefined,
    );
  };
  const chooser: ComponentProps<"input"> = {
    type: "file",
    hidden: true,
    onChange: (event) => {
      void readFiles([...(event.target.files ?? [])]);
      event.target.value = "";
    },
  };
  return (
    <Dialog open={open} onOpenChange={close}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{found?.name ?? "스킬 추가"}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <ContentTransition value={found === undefined}>
            {found === undefined ? (
              <div style={column}>
                <Field invalid={error !== undefined}>
                  <FieldLabel>주소</FieldLabel>
                  <Input
                    type="url"
                    value={address}
                    onValueChange={(next) => {
                      setAddress(next);
                      setError(undefined);
                    }}
                    onEnter={() => void readAddress()}
                    placeholder="https://example.com/skills/travel"
                  />
                  {error !== undefined && <FieldMessage error={error} />}
                </Field>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns:
                      "repeat(auto-fit, minmax(min(100%, 152px), 1fr))",
                    gap: "var(--space-4)",
                  }}
                >
                  <Button
                    tone="secondary"
                    leading={<Icon icon={FileUp} />}
                    onClick={() => file.current?.click()}
                  >
                    파일 선택
                  </Button>
                  <Button
                    tone="secondary"
                    leading={<Icon icon={FolderUp} />}
                    onClick={() => folder.current?.click()}
                  >
                    폴더 선택
                  </Button>
                </div>
                <input ref={file} accept=".md" {...chooser} />
                <input
                  ref={(input) => {
                    folder.current = input;
                    input?.setAttribute("webkitdirectory", "");
                  }}
                  {...chooser}
                />
              </div>
            ) : (
              <DescriptionList
                items={[
                  ["용도", found.what],
                  [
                    "사용 범위",
                    found.uses === "" ? "스킬 내 텍스트만" : found.uses,
                  ],
                  ["출처", found.from],
                ]}
              />
            )}
          </ContentTransition>
        </DialogBody>
        <DialogFooter>
          <Button
            tone="ghost"
            onClick={() => (found ? setFound(undefined) : close(false))}
          >
            {found ? "이전" : "취소"}
          </Button>
          {found ? (
            <Button
              tone="primary"
              onClick={() => {
                onAdd(found);
                close(false);
              }}
            >
              스킬 추가
            </Button>
          ) : (
            <FeedbackButton
              tone="primary"
              feedback={isReading ? "working" : "idle"}
              disabled={address.trim() === ""}
              onClick={() => void readAddress()}
            >
              다음
            </FeedbackButton>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

export function AllSkills() {
  const [installed, setInstalled] = useState<readonly Skill[]>([
    {
      id: "report",
      name: "주간 보고서",
      icon: FileChartColumn,
      what: "매주 금요일 매출과 남은 업무 요약",
      from: "나",
      version: "1.4",
      uses: "고객 정보, 클라우드 드라이브",
      on: true,
    },
    {
      id: "invoices",
      name: "청구서 대조",
      icon: ReceiptText,
      what: "청구서를 주문 및 결제 내역과 대조",
      from: "skills.example.com",
      version: "2.0",
      uses: "청구서",
      on: true,
      update: {
        version: "2.1",
        uses: "메일(알림 발송용)",
        files: [
          { path: "SKILL.md", change: "edited", added: 14, removed: 6 },
          { path: "scripts/remind.py", change: "added", added: 38 },
        ],
      },
    },
    {
      id: "minutes",
      name: "경영진 회의 및 부서별 정례 회의록 작성",
      icon: NotebookPen,
      what: "녹음 내용을 결정 사항과 할 일로 정리",
      from: "우리 팀",
      version: "3.2",
      uses: "캘린더, 클라우드 드라이브",
      on: true,
    },
    {
      id: "voice",
      name: "문체 가이드",
      icon: Megaphone,
      what: "고객에게 보내는 글을 우리 문체로 유지",
      from: "우리 팀",
      version: "1.0",
      uses: "스킬 내 텍스트만",
      on: false,
    },
  ]);
  const [available, setAvailable] = useState<readonly Skill[]>([
    {
      id: "travel",
      name: "출장 신청",
      icon: Luggage,
      what: "신청서를 작성하고 비용을 합산",
      from: "skills.example.com",
      version: "1.2",
      uses: "캘린더, 메일",
    },
    {
      id: "slides",
      name: "슬라이드 점검",
      icon: Presentation,
      what: "오타와 서로 맞지 않는 수치를 탐지",
      from: "skills.example.com",
      version: "1.1",
      uses: "클라우드 드라이브",
    },
  ]);
  const [tab, setTab] = useState("installed");
  const [opened, setOpened] = useState<string>();
  const [isAdding, setAdding] = useState(false);
  const nextId = useRef(1);

  const add = (skill: Skill) => {
    setInstalled((now) => [{ ...skill, on: true }, ...now]);
    setAvailable((now) => now.filter(({ id }) => id !== skill.id));
    setTab("installed");
    setOpened(undefined);
  };
  const change = (id: string, next: Partial<Skill>) =>
    setInstalled((now) =>
      now.map((each) => (each.id === id ? { ...each, ...next } : each)),
    );
  return (
    <div style={{ width: "100%", height: 640 }}>
      <Page>
        <PageHeader>
          <PageTitle icon={Puzzle} title="스킬" />
          <PageHeaderActions>
            <Button
              tone="primary"
              leading={<Icon icon={Plus} />}
              onClick={() => setAdding(true)}
            >
              추가
            </Button>
          </PageHeaderActions>
        </PageHeader>
        <PageBody
          columns="minmax(0, 640px)"
          style={{ justifyContent: "center" }}
        >
          <ScrollArea>
            <PageColumn>
              <Tabs value={tab} onValueChange={setTab}>
                <TabsList label="스킬">
                  <TabsTab value="installed">설치됨</TabsTab>
                  <TabsTab value="available">사용 가능</TabsTab>
                </TabsList>
                <TabsPanel value="installed">
                  <Card style={{ padding: "var(--space-6)" }}>
                    <List divided actions={2}>
                      {installed.map((skill) => (
                        <ListItem key={skill.id}>
                          <ListRow onClick={() => setOpened(skill.id)}>
                            <Icon icon={skill.icon} sign />
                            <ListText
                              title={skill.name}
                              description={skill.what}
                              status={
                                skill.update !== undefined && (
                                  <Badge>새 버전</Badge>
                                )
                              }
                            />
                          </ListRow>
                          <ListRowActions always>
                            <Switch
                              label={skill.name}
                              checked={skill.on ?? false}
                              onCheckedChange={(on) => change(skill.id, { on })}
                            />
                          </ListRowActions>
                        </ListItem>
                      ))}
                    </List>
                  </Card>
                </TabsPanel>
                <TabsPanel value="available">
                  <Card style={{ padding: "var(--space-6)" }}>
                    <List divided arrow>
                      {available.map((skill) => (
                        <ListItem key={skill.id}>
                          <ListRow onClick={() => setOpened(skill.id)}>
                            <Icon icon={skill.icon} sign />
                            <ListText
                              title={skill.name}
                              description={skill.what}
                            />
                          </ListRow>
                        </ListItem>
                      ))}
                    </List>
                  </Card>
                </TabsPanel>
              </Tabs>
            </PageColumn>
          </ScrollArea>
        </PageBody>
      </Page>
      <SkillDrawer
        skill={[...installed, ...available].find(({ id }) => id === opened)}
        isInstalled={!available.some(({ id }) => id === opened)}
        onClose={() => setOpened(undefined)}
        onAdd={add}
        onUpdate={({ id, uses, update }) =>
          update &&
          change(id, {
            version: update.version,
            uses: \`\${uses}\${", "}\${update.uses}\`,
            update: undefined,
          })
        }
        onRemove={({ id }) => {
          setOpened(undefined);
          setInstalled((now) => now.filter((each) => each.id !== id));
        }}
      />
      <AddSkill
        open={isAdding}
        onOpenChange={setAdding}
        onAdd={(found) =>
          add({
            ...found,
            id: \`added-\${nextId.current++}\`,
            icon: FileText,
            version: "1.0",
            uses: found.uses === "" ? "스킬 내 텍스트만" : found.uses,
          })
        }
      />
    </div>
  );
}`,"skill-states":`import { Plus, Puzzle } from "lucide-react";
import { useEffect, useState } from "react";
import { Button } from "./ui/button";
import { Card } from "./ui/card";
import { ContentTransition } from "./ui/content-transition";
import { EmptyState } from "./ui/empty-state";
import { ErrorBanner } from "./ui/notice";
import { Icon } from "./ui/icon";
import { SegmentedControl } from "./ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "./ui/skeleton-shape";

const column = {
  display: "flex",
  flexDirection: "column",
  gap: "var(--space-8)",
} as const;

export function SkillStates() {
  const [state, setState] = useState("broken");
  const [isTrying, setTrying] = useState(false);
  useEffect(() => {
    if (!isTrying) return undefined;
    const timer = window.setTimeout(() => {
      setTrying(false);
      setState("empty");
    }, 1600);
    return () => window.clearTimeout(timer);
  }, [isTrying]);
  return (
    <div style={{ ...column, alignItems: "center", width: "100%" }}>
      <SegmentedControl
        label="상태"
        options={[
          { value: "loading", label: "불러오는 중" },
          { value: "empty", label: "비어 있음" },
          { value: "broken", label: "읽기 불가" },
        ]}
        value={isTrying ? "loading" : state}
        onValueChange={(next) => {
          setTrying(false);
          setState(next);
        }}
      />
      <Card style={{ width: 640, maxWidth: "100%", minHeight: 280 }}>
        <ContentTransition
          value={state}
          loading={isTrying || state === "loading"}
          skeleton={
            <SkeletonGroup>
              <SkeletonShape shape="row" count={4} />
            </SkeletonGroup>
          }
          style={{ flex: 1 }}
        >
          {state === "broken" ? (
            <ErrorBanner
              title="“주간 보고서” 스킬을 읽을 수 없습니다"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setTrying(true)}
                >
                  다시 읽기
                </Button>
              }
            >
              SKILL.md 첫 부분에 설명이 없습니다. 설명을 추가한 뒤 다시 읽어
              오세요.
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={Puzzle}
              title="아직 스킬이 없습니다"
              description="스킬은 특정 업무를 처리하는 방법을 에이전트에게 알려 줍니다."
              actions={
                <Button tone="primary" leading={<Icon icon={Plus} />}>
                  스킬 추가
                </Button>
              }
              style={{ height: "100%" }}
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}`}};export{e as default};