import {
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
import {
  type ComponentProps,
  type CSSProperties,
  useEffect,
  useRef,
  useState,
} from "react";
import { Button } from "../../registry/ui/button";
import { Card } from "../../registry/ui/card";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  Dialog,
  DialogBody,
  DialogCloseButton,
  DialogContent,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "../../registry/ui/dialog";
import {
  Drawer,
  DrawerClose,
  DrawerContent,
  DrawerFooter,
  DrawerHeader,
  DrawerTitle,
} from "../../registry/ui/drawer";
import { EmptyState } from "../../registry/ui/empty-state";
import { ErrorBanner } from "../../registry/ui/error-banner";
import { FeedbackButton } from "../../registry/ui/feedback";
import { Field, FieldLabel, FieldMessage } from "../../registry/ui/field";
import { type ChangedFile, FileChanges } from "../../registry/ui/file-changes";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import {
  List,
  ListItem,
  ListRow,
  ListRowActions,
  ListText,
} from "../../registry/ui/list";
import { DescriptionList } from "../../registry/ui/metadata";
import { Notice } from "../../registry/ui/notice";
import { Page, PageBody, PageColumn } from "../../registry/ui/page";
import {
  PageHeader,
  PageHeaderActions,
  PageTitle,
} from "../../registry/ui/page-header";
import { Prose } from "../../registry/ui/prose";
import { ScrollArea } from "../../registry/ui/scroll-area";
import { SegmentedControl } from "../../registry/ui/segmented-control";
import { SkeletonGroup, SkeletonShape } from "../../registry/ui/skeleton-shape";
import { Switch } from "../../registry/ui/switch";
import { Tabs, TabsList, TabsPanel, TabsTab } from "../../registry/ui/tabs";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "スキル", zh: "技能", en: "Skills" },
  group: "screens",
};

export const texts = defineTexts({
  ja: {
    exampleSkills: "すべてのスキル",
    exampleStates: "読み込み中、空、読み取り不可",
    title: "スキル",
    add: "追加",
    addSkill: "スキルを追加",
    installed: "追加済み",
    available: "利用可能",
    steps: "手順",
    step1: "依頼で指定された数値と資料を集めます。",
    step2: "前回の版と比べ、変わった点を記録します。",
    step3: "すべての数値に出典を添えて結果をまとめます。",
    rules: "ルール",
    rule1: "推測せず、不足している箇所を明記します。",
    rule2: "確認なしに送信しません。",
    newVersion: (version: string) => `バージョン${version}を利用できます`,
    newlyUses: (uses: string) => `新たに使用：${uses}`,
    update: "更新",
    uses: "アクセス先",
    usesNothing: "自身のテキストのみ",
    from: "作成元",
    version: "バージョン",
    remove: "削除",
    purpose: "用途",
    noSkill: "名前と説明が記載された SKILL.md が見つかりませんでした。",
    address: "アドレス",
    chooseFile: "ファイルを選択",
    chooseFolder: "フォルダーを選択",
    back: "戻る",
    cancel: "キャンセル",
    next: "次へ",
    fromYou: "あなた",
    fromTeam: "あなたのチーム",
    report: "週次レポート",
    reportWhat: "毎週金曜に売上と未完了タスクをまとめます",
    reportUses: "顧客情報、クラウドドライブ",
    invoices: "請求書チェック",
    invoicesWhat: "請求書を注文内容や支払記録と照合します",
    invoicesUses: "請求書",
    invoicesNewUses: "メール（リマインダー送信用）",
    minutes: "経営会議および各部門定例ミーティングの議事録作成",
    minutesWhat: "録音から決定事項とタスクを書き起こします",
    minutesUses: "カレンダー、クラウドドライブ",
    voice: "文章のトーン",
    voiceWhat: "顧客向けの文章を自社の文体に整えます",
    travel: "出張申請",
    travelWhat: "申請書に記入し、費用を合計します",
    travelUses: "カレンダー、メール",
    slides: "スライドチェック",
    slidesWhat: "誤字や数値の食い違いを見つけます",
    slidesUses: "クラウドドライブ",
    comma: "、",
    state: "状態",
    stateLoading: "読み込み中",
    stateEmpty: "空",
    stateBroken: "読み取り不可",
    broken: "「週次レポート」を読み取れません",
    brokenText:
      "SKILL.md の先頭行に説明がありません。説明を追加してから再読み込みしてください。",
    readAgain: "再読み込み",
    none: "まだスキルがありません",
    noneText: "スキルには、特定の業務の進め方をエージェント向けに記述します。",
  },
  zh: {
    exampleSkills: "全部技能",
    exampleStates: "加载中、空与无法读取",
    title: "技能",
    add: "添加",
    addSkill: "添加技能",
    installed: "已安装",
    available: "可安装",
    steps: "步骤",
    step1: "收集请求中提到的数字和文档。",
    step2: "与上一版对比，记录变化之处。",
    step3: "撰写结果，并为每个数字注明来源。",
    rules: "规则",
    rule1: "缺失之处直接标明，不要猜测。",
    rule2: "未经确认，不对外发送任何内容。",
    newVersion: (version: string) => `版本${version}已可用`,
    newlyUses: (uses: string) => `新增使用：${uses}`,
    update: "更新",
    uses: "可使用",
    usesNothing: "仅自身文本",
    from: "来源",
    version: "版本",
    remove: "移除",
    purpose: "用途",
    noSkill: "未找到包含名称和说明的 SKILL.md。",
    address: "地址",
    chooseFile: "选择文件",
    chooseFolder: "选择文件夹",
    back: "上一步",
    cancel: "取消",
    next: "下一步",
    fromYou: "你",
    fromTeam: "你的团队",
    report: "周报",
    reportWhat: "每周五汇总销售额与待办事项",
    reportUses: "客户档案、云盘",
    invoices: "发票核对",
    invoicesWhat: "核对发票与订单及付款记录",
    invoicesUses: "发票",
    invoicesNewUses: "邮件（用于发送提醒）",
    minutes: "管理层例会与各部门工作会议纪要整理",
    minutesWhat: "将会议录音整理为决议事项与待办任务",
    minutesUses: "日历、云盘",
    voice: "行文语气",
    voiceWhat: "让发给客户的文字保持团队统一风格",
    travel: "差旅申请",
    travelWhat: "填写申请表并计算各项费用总和",
    travelUses: "日历、邮件",
    slides: "幻灯片检查",
    slidesWhat: "找出错别字和前后不一致的数据",
    slidesUses: "云盘",
    comma: "、",
    state: "状态",
    stateLoading: "加载中",
    stateEmpty: "空",
    stateBroken: "无法读取",
    broken: "无法读取“周报”",
    brokenText: "SKILL.md 开头几行缺少说明。请补充说明后重新读取。",
    readAgain: "重新读取",
    none: "暂无技能",
    noneText: "技能用于告诉智能体如何按你的方式完成特定任务。",
  },
  en: {
    exampleSkills: "All skills",
    exampleStates: "Loading, empty, unreadable",
    title: "Skills",
    add: "Add",
    addSkill: "Add skill",
    installed: "Installed",
    available: "Available",
    steps: "Steps",
    step1: "Gather the figures and documents mentioned in the request.",
    step2: "Compare them with the previous version and note what changed.",
    step3: "Write up the result, citing a source for every figure.",
    rules: "Rules",
    rule1: "Flag anything missing instead of guessing.",
    rule2: "Never send anything without asking first.",
    newVersion: (version: string) => `Version ${version} is available`,
    newlyUses: (uses: string) => `Newly uses: ${uses}`,
    update: "Update",
    uses: "May use",
    usesNothing: "Only its own text",
    from: "From",
    version: "Version",
    remove: "Remove",
    purpose: "Purpose",
    noSkill: "No SKILL.md with a name and description was found there.",
    address: "Address",
    chooseFile: "Choose file",
    chooseFolder: "Choose folder",
    back: "Back",
    cancel: "Cancel",
    next: "Next",
    fromYou: "You",
    fromTeam: "Your team",
    report: "Weekly report",
    reportWhat: "Summarizes sales and open tasks every Friday",
    reportUses: "Customer records, Cloud drive",
    invoices: "Invoice check",
    invoicesWhat: "Compares invoices against orders and payments",
    invoicesUses: "Invoices",
    invoicesNewUses: "Mail, to send reminders",
    minutes: "Minutes of the management and department meetings",
    minutesWhat: "Turns a recording into decisions and tasks",
    minutesUses: "Calendar, Cloud drive",
    voice: "Tone of voice",
    voiceWhat: "Keeps messages to customers in our style",
    travel: "Travel request",
    travelWhat: "Fills out the form and totals the costs",
    travelUses: "Calendar, Mail",
    slides: "Slide check",
    slidesWhat: "Spots typos and numbers that don’t match",
    slidesUses: "Cloud drive",
    comma: ", ",
    state: "State",
    stateLoading: "Loading",
    stateEmpty: "Empty",
    stateBroken: "Unreadable",
    broken: "“Weekly report” can’t be read",
    brokenText:
      "SKILL.md is missing a description in its opening lines. Add one, then read it again.",
    readAgain: "Read again",
    none: "No skills yet",
    noneText: "A skill tells the agent how you handle a specific task.",
  },
});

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

// The scroll bar runs in the padding of the drawer, so the content keeps its edge.
const besideContent = {
  flex: 1,
  "--scroll-track-inset": "-14px",
} as CSSProperties;

function SkillText({ skill }: { readonly skill: Skill }) {
  const t = useTexts(texts);
  return (
    <Prose size="compact">
      <p>{skill.what}</p>
      <h3>{t.steps}</h3>
      <ol>
        <li>{t.step1}</li>
        <li>{t.step2}</li>
        <li>{t.step3}</li>
      </ol>
      <h3>{t.rules}</h3>
      <ul>
        <li>{t.rule1}</li>
        <li>{t.rule2}</li>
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
  const t = useTexts(texts);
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
        <ScrollArea style={besideContent}>
          <div style={column}>
            {update !== undefined && (
              <>
                <Notice
                  title={t.newVersion(update.version)}
                  actions={
                    <Button
                      tone="primary"
                      size="compact"
                      onClick={() => onUpdate(last)}
                    >
                      {t.update}
                    </Button>
                  }
                >
                  {t.newlyUses(update.uses)}
                </Notice>
                <FileChanges
                  files={update.files}
                  style={{ maxWidth: "none" }}
                />
              </>
            )}
            <DescriptionList
              items={[
                [t.uses, last.uses],
                [t.from, last.from],
                [t.version, last.version],
              ]}
            />
            <SkillText skill={last} />
          </div>
        </ScrollArea>
        <DrawerFooter>
          {isInstalled ? (
            <Button
              tone="ghost"
              leading={<Icon icon={Trash2} />}
              onClick={() => onRemove(last)}
            >
              {t.remove}
            </Button>
          ) : (
            <Button tone="primary" onClick={() => onAdd(last)}>
              {t.addSkill}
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
  new RegExp(`^${name}:\\s*(.+)$`, "m").exec(head)?.[1]?.trim();

// The head of a SKILL.md says what it is called, what it is for and which tools it uses.
function readSkill(text: string, from: string): FoundSkill | undefined {
  const head = /^---\r?\n([\s\S]*?)\r?\n---/.exec(text)?.[1] ?? "";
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
  const t = useTexts(texts);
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
    setError(skill === undefined ? t.noSkill : undefined);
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
            name: t.travel,
            what: t.travelWhat,
            from: new URL(address).hostname,
            uses: t.travelUses,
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
          <DialogTitle>{found?.name ?? t.addSkill}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody>
          <ContentTransition value={found === undefined}>
            {found === undefined ? (
              <div style={column}>
                <Field invalid={error !== undefined}>
                  <FieldLabel>{t.address}</FieldLabel>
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
                    gridTemplateColumns: "1fr 1fr",
                    gap: "var(--space-4)",
                  }}
                >
                  <Button
                    tone="secondary"
                    leading={<Icon icon={FileUp} />}
                    onClick={() => file.current?.click()}
                  >
                    {t.chooseFile}
                  </Button>
                  <Button
                    tone="secondary"
                    leading={<Icon icon={FolderUp} />}
                    onClick={() => folder.current?.click()}
                  >
                    {t.chooseFolder}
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
                  [t.purpose, found.what],
                  [t.uses, found.uses === "" ? t.usesNothing : found.uses],
                  [t.from, found.from],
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
            {found ? t.back : t.cancel}
          </Button>
          {found ? (
            <Button
              tone="primary"
              onClick={() => {
                onAdd(found);
                close(false);
              }}
            >
              {t.addSkill}
            </Button>
          ) : (
            <FeedbackButton
              tone="primary"
              feedback={isReading ? "working" : "idle"}
              disabled={address.trim() === ""}
              onClick={() => void readAddress()}
            >
              {t.next}
            </FeedbackButton>
          )}
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function AllSkills() {
  const t = useTexts(texts);
  const [installed, setInstalled] = useState<readonly Skill[]>([
    {
      id: "report",
      name: t.report,
      icon: FileChartColumn,
      what: t.reportWhat,
      from: t.fromYou,
      version: "1.4",
      uses: t.reportUses,
      on: true,
    },
    {
      id: "invoices",
      name: t.invoices,
      icon: ReceiptText,
      what: t.invoicesWhat,
      from: "skills.example.com",
      version: "2.0",
      uses: t.invoicesUses,
      on: true,
      update: {
        version: "2.1",
        uses: t.invoicesNewUses,
        files: [
          { path: "SKILL.md", change: "edited", added: 14, removed: 6 },
          { path: "scripts/remind.py", change: "added", added: 38 },
        ],
      },
    },
    {
      id: "minutes",
      name: t.minutes,
      icon: NotebookPen,
      what: t.minutesWhat,
      from: t.fromTeam,
      version: "3.2",
      uses: t.minutesUses,
      on: true,
    },
    {
      id: "voice",
      name: t.voice,
      icon: Megaphone,
      what: t.voiceWhat,
      from: t.fromTeam,
      version: "1.0",
      uses: t.usesNothing,
      on: false,
    },
  ]);
  const [available, setAvailable] = useState<readonly Skill[]>([
    {
      id: "travel",
      name: t.travel,
      icon: Luggage,
      what: t.travelWhat,
      from: "skills.example.com",
      version: "1.2",
      uses: t.travelUses,
    },
    {
      id: "slides",
      name: t.slides,
      icon: Presentation,
      what: t.slidesWhat,
      from: "skills.example.com",
      version: "1.1",
      uses: t.slidesUses,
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
          <PageTitle icon={Puzzle} title={t.title} />
          <PageHeaderActions>
            <Button
              tone="primary"
              leading={<Icon icon={Plus} />}
              onClick={() => setAdding(true)}
            >
              {t.add}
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
                <TabsList label={t.title}>
                  <TabsTab value="installed">{t.installed}</TabsTab>
                  <TabsTab value="available">{t.available}</TabsTab>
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
                              description={
                                skill.update === undefined
                                  ? skill.what
                                  : t.newVersion(skill.update.version)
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
            uses: `${uses}${t.comma}${update.uses}`,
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
            id: `added-${nextId.current++}`,
            icon: FileText,
            version: "1.0",
            uses: found.uses === "" ? t.usesNothing : found.uses,
          })
        }
      />
    </div>
  );
}

function SkillStates() {
  const t = useTexts(texts);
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
        label={t.state}
        options={[
          { value: "loading", label: t.stateLoading },
          { value: "empty", label: t.stateEmpty },
          { value: "broken", label: t.stateBroken },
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
              title={t.broken}
              action={
                <Button
                  tone="danger"
                  size="compact"
                  onClick={() => setTrying(true)}
                >
                  {t.readAgain}
                </Button>
              }
            >
              {t.brokenText}
            </ErrorBanner>
          ) : (
            <EmptyState
              icon={Puzzle}
              title={t.none}
              description={t.noneText}
              actions={
                <Button tone="primary" leading={<Icon icon={Plus} />}>
                  {t.addSkill}
                </Button>
              }
              style={{ height: "100%" }}
            />
          )}
        </ContentTransition>
      </Card>
    </div>
  );
}

export default function SkillsDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.exampleSkills} flush of={AllSkills} />
      <Example title={t.exampleStates} ground="desk" of={SkillStates} />
    </Examples>
  );
}
