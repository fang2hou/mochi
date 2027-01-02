var e={texts:{exampleSkills:`所有技能`,exampleStates:`載入中、空白與無法讀取`,title:`技能`,add:`新增`,addSkill:`新增技能`,installed:`已安裝`,available:`可安裝`,steps:`步驟`,step1:`收集需求中提到的數據與文件。`,step2:`與上一版比對，記下差異之處。`,step3:`撰寫結果，並為每項數據註明來源。`,rules:`規則`,rule1:`缺少的部分請直接標示，不要猜測。`,rule2:`未經確認，不得寄出任何內容。`,newVersion:e=>`已有版本${e}可供更新`,newlyUses:e=>`更新後還會使用${e}`,update:`更新`,uses:`可使用`,usesNothing:`僅限自身文字`,from:`來源`,version:`版本`,remove:`移除`,purpose:`用途`,noSkill:`在該處找不到包含名稱與說明的 SKILL.md。`,address:`網址`,chooseFile:`選擇檔案`,chooseFolder:`選擇資料夾`,back:`上一步`,cancel:`取消`,next:`下一步`,fromYou:`你`,fromTeam:`你的團隊`,report:`每週報告`,reportWhat:`每週五彙整業績與待辦事項`,reportUses:`客戶資料、雲端硬碟`,invoices:`請款單核對`,invoicesWhat:`比對請款單與訂單及付款紀錄`,invoicesUses:`請款單`,invoicesNewUses:`郵件來寄送提醒`,minutes:`管理層例會與各部門工作會議紀錄整理`,minutesWhat:`將錄音內容整理成決議事項與待辦任務`,minutesUses:`行事曆、雲端硬碟`,voice:`行文語氣`,voiceWhat:`讓給客戶的文字保持團隊一致的風格`,travel:`出差申請`,travelWhat:`填寫申請表並加總各項費用`,travelUses:`行事曆、郵件`,slides:`簡報檢查`,slidesWhat:`找出錯別字與前後不一致的數據`,slidesUses:`雲端硬碟`,comma:`、`,state:`狀態`,stateLoading:`載入中`,stateEmpty:`空白`,stateBroken:`無法讀取`,broken:`無法讀取「每週報告」`,brokenText:`SKILL.md 開頭幾行缺少說明。請補上說明後再重新讀取。`,readAgain:`重新讀取`,none:`尚無技能`,noneText:`技能用來告訴 Agent 如何按照你的方式處理特定工作。`,hasUpdate:`有更新`},code:{"all-skills":`import {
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
      <h3>步驟</h3>
      <ol>
        <li>收集需求中提到的數據與文件。</li>
        <li>與上一版比對，記下差異之處。</li>
        <li>撰寫結果，並為每項數據註明來源。</li>
      </ol>
      <h3>規則</h3>
      <ul>
        <li>缺少的部分請直接標示，不要猜測。</li>
        <li>未經確認，不得寄出任何內容。</li>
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
                title={\`已有版本\${update.version}可供更新\`}
                actions={
                  <Button
                    tone="primary"
                    size="compact"
                    onClick={() => onUpdate(last)}
                  >
                    更新
                  </Button>
                }
              >
                {\`更新後還會使用\${update.uses}\`}
              </Notice>
              <FileChanges files={update.files} style={{ maxWidth: "none" }} />
            </>
          )}
          <DescriptionList
            items={[
              ["可使用", last.uses],
              ["來源", last.from],
              ["版本", last.version],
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
              移除
            </Button>
          ) : (
            <Button tone="primary" onClick={() => onAdd(last)}>
              新增技能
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
        ? "在該處找不到包含名稱與說明的 SKILL.md。"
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
            name: "出差申請",
            what: "填寫申請表並加總各項費用",
            from: new URL(address).hostname,
            uses: "行事曆、郵件",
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
          <DialogTitle>{found?.name ?? "新增技能"}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <ContentTransition value={found === undefined}>
            {found === undefined ? (
              <div style={column}>
                <Field invalid={error !== undefined}>
                  <FieldLabel>網址</FieldLabel>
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
                    選擇檔案
                  </Button>
                  <Button
                    tone="secondary"
                    leading={<Icon icon={FolderUp} />}
                    onClick={() => folder.current?.click()}
                  >
                    選擇資料夾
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
                  ["用途", found.what],
                  ["可使用", found.uses === "" ? "僅限自身文字" : found.uses],
                  ["來源", found.from],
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
            {found ? "上一步" : "取消"}
          </Button>
          {found ? (
            <Button
              tone="primary"
              onClick={() => {
                onAdd(found);
                close(false);
              }}
            >
              新增技能
            </Button>
          ) : (
            <FeedbackButton
              tone="primary"
              feedback={isReading ? "working" : "idle"}
              disabled={address.trim() === ""}
              onClick={() => void readAddress()}
            >
              下一步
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
      name: "每週報告",
      icon: FileChartColumn,
      what: "每週五彙整業績與待辦事項",
      from: "你",
      version: "1.4",
      uses: "客戶資料、雲端硬碟",
      on: true,
    },
    {
      id: "invoices",
      name: "請款單核對",
      icon: ReceiptText,
      what: "比對請款單與訂單及付款紀錄",
      from: "skills.example.com",
      version: "2.0",
      uses: "請款單",
      on: true,
      update: {
        version: "2.1",
        uses: "郵件來寄送提醒",
        files: [
          { path: "SKILL.md", change: "edited", added: 14, removed: 6 },
          { path: "scripts/remind.py", change: "added", added: 38 },
        ],
      },
    },
    {
      id: "minutes",
      name: "管理層例會與各部門工作會議紀錄整理",
      icon: NotebookPen,
      what: "將錄音內容整理成決議事項與待辦任務",
      from: "你的團隊",
      version: "3.2",
      uses: "行事曆、雲端硬碟",
      on: true,
    },
    {
      id: "voice",
      name: "行文語氣",
      icon: Megaphone,
      what: "讓給客戶的文字保持團隊一致的風格",
      from: "你的團隊",
      version: "1.0",
      uses: "僅限自身文字",
      on: false,
    },
  ]);
  const [available, setAvailable] = useState<readonly Skill[]>([
    {
      id: "travel",
      name: "出差申請",
      icon: Luggage,
      what: "填寫申請表並加總各項費用",
      from: "skills.example.com",
      version: "1.2",
      uses: "行事曆、郵件",
    },
    {
      id: "slides",
      name: "簡報檢查",
      icon: Presentation,
      what: "找出錯別字與前後不一致的數據",
      from: "skills.example.com",
      version: "1.1",
      uses: "雲端硬碟",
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
          <PageTitle icon={Puzzle} title="技能" />
          <PageHeaderActions>
            <Button
              tone="primary"
              leading={<Icon icon={Plus} />}
              onClick={() => setAdding(true)}
            >
              新增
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
                <TabsList label="技能">
                  <TabsTab value="installed">已安裝</TabsTab>
                  <TabsTab value="available">可安裝</TabsTab>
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
                                  <Badge>有更新</Badge>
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
            uses: \`\${uses}\${"、"}\${update.uses}\`,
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
            uses: found.uses === "" ? "僅限自身文字" : found.uses,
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
        label="狀態"
        options={[
          { value: "loading", label: "載入中" },
          { value: "empty", label: "空白" },
          { value: "broken", label: "無法讀取" },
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
              title="無法讀取「每週報告」"
              actions={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setTrying(true)}
                >
                  重新讀取
                </Button>
              }
            >
              SKILL.md 開頭幾行缺少說明。請補上說明後再重新讀取。
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={Puzzle}
              title="尚無技能"
              description="技能用來告訴 Agent 如何按照你的方式處理特定工作。"
              actions={
                <Button tone="primary" leading={<Icon icon={Plus} />}>
                  新增技能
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