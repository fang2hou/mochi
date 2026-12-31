import {
  Archive,
  Bell,
  CalendarPlus,
  FileText,
  Languages,
  Mic,
  MoreHorizontal,
  Pencil,
  Plus,
  Share2,
  Upload,
  UsersRound,
} from "lucide-react";
import { useEffect, useState } from "react";
import { Avatar } from "../../registry/ui/avatar";
import { Button, IconButton } from "../../registry/ui/button";
import { Checkbox } from "../../registry/ui/checkbox";
import { FormControlLabel } from "../../registry/ui/form-control-label";
import {
  Dialog,
  DialogBody,
  DialogClose,
  DialogCloseButton,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogIcon,
  DialogScroll,
  type DialogSize,
  DialogTitle,
  DialogTrigger,
} from "../../registry/ui/dialog";
import { ContentTransition } from "../../registry/ui/content-transition";
import {
  Field,
  FieldLabel,
  Fieldset,
  FieldsetLegend,
} from "../../registry/ui/field";
import { Icon } from "../../registry/ui/icon";
import { Input } from "../../registry/ui/input";
import { List, ListItem, ListRow, ListText } from "../../registry/ui/list";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import {
  Popover,
  PopoverContent,
  PopoverTitle,
  PopoverTrigger,
} from "../../registry/ui/popover";
import { ScrollArea } from "../../registry/ui/scroll-area";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarItem,
  SidebarProvider,
  SidebarTrigger,
} from "../../registry/ui/sidebar";
import { TextMorph } from "../../registry/ui/text-morph";
import { Switch } from "../../registry/ui/switch";
import { Textarea } from "../../registry/ui/textarea";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ダイアログ", zh: "对话框", en: "Dialog" },
  group: "overlays",
};

export const texts = defineTexts({
  ja: {
    sizes: "サイズ",
    sizesNote: "モバイル画面では large、wide、full は全画面表示になります。",
    small: "小",
    regular: "標準",
    large: "大",
    wide: "ワイド",
    full: "フルサイズ",
    groups: "複数セクションのフォーム",
    groupsNote:
      "項目が複数のセクションに分かれるフォームには large が適しています。",
    setUp: "会議を準備",
    setUpText: "入力した内容は招待メールに記載されます。",
    basics: "基本",
    name: "会議名",
    nameValue: "4月の導入に向けた打ち合わせ",
    place: "場所",
    placeValue: "3階 会議室B",
    date: "日にち",
    dateValue: "3月12日（木）",
    time: "時間",
    timeValue: "14:00〜15:00",
    records: "記録",
    record: "会議を録音する",
    recordText: "開始前に、参加者へ録音の確認が届きます。",
    summary: "終了後に要約を作成する",
    summaryText: "決定事項とタスクを数分でまとめます。",
    sharing: "共有",
    mailAll: "参加者全員に議事録を送る",
    mailTeam: "同じチームの人も読めるようにする",
    invite: "招待を送る",
    compare: "リストと詳細の2カラム",
    compareNote:
      "fixedHeight を指定すると高さが固定され、項目を切り替えても上下に動きません。",
    history: "変更履歴",
    historyText: "バージョンを選ぶと、その時点の内容を確認できます。",
    version4: "今日 10:24",
    version3: "昨日 18:02",
    version2: "3月5日 15:40",
    version1: "3月5日 15:12",
    editor1: "佐藤 美咲",
    editor2: "鈴木 健太",
    restore: "このバージョンに戻す",
    settings: "設定",
    settingsExample: "サイドバー付きの設定画面",
    settingsNote: "full は幅も高さも一定なので、項目を切り替えてもずれません。",
    general: "表示と言語",
    recording: "録音",
    notices: "通知",
    members: "メンバー",
    largeText: "文字を大きくする",
    largeTextText: "議事録の本文だけに適用されます。",
    weekStart: "週の始まりを月曜日にする",
    weekStartText: "カレンダーと週報の並びが変わります。",
    autoRecord: "会議が始まったら録音する",
    autoRecordText: "予定に入っている会議だけが対象です。",
    silence: "無音区間をスキップする",
    silenceText: "再生時に10秒以上の無音を自動で飛ばします。",
    newMinutes: "議事録ができたとき",
    newMinutesText: "自分が参加した会議だけを知らせます。",
    dueTasks: "タスクの期限が近いとき",
    dueTasksText: "前日の朝9時に届きます。",
    guests: "社外の人の招待を許可する",
    guestsText: "招待された人が見られるのは、その会議だけです。",
    approve: "参加に承認を必要とする",
    approveText: "管理者が承認するまで参加は保留になります。",
    edges: "端まで広がるリスト",
    edgesNote:
      "DialogBody に flush を指定すると左右の余白がなくなり、リストが端まで広がります。",
    handOver: "担当者を変更",
    handOverText: "見積もり確認の新しい担当者を選択します。",
    person1: "佐藤 美咲",
    person2: "鈴木 健太",
    person3: "高橋 由美",
    person4: "田中 大輔",
    person5: "伊藤 彩",
    person6: "渡辺 翔",
    sales: "営業部",
    systems: "情報システム部",
    office: "総務部",
    handIt: "変更する",
    resizing: "開いたままサイズ変更",
    resizingNote:
      "開いたまま size を切り替えると、その場でサイズが変わります。",
    showPreview: "内容を見る",
    hidePreview: "内容を隠す",
    line1: "見積もりは、利用者40名、契約1年を前提に作り直すことになりました。",
    line2: "導入は4月の第2週から始め、最初の2週間は営業部だけで使います。",
    line3:
      "既存の議事録は直近1年分だけを移行し、それより前の分はアーカイブに残します。",
    line4: "権限は部門ごとに分け、管理者は各部門に1名ずつ置きます。",
    line5: "次回は3月12日。それまでに、情報システム部の確認を済ませます。",
    line6: "費用の承認は来週の部長会にかけます。資料は金曜までに用意します。",
    line7: "研修は2回に分け、1回目は基本の操作、2回目は検索と共有を扱います。",
    basicNote: "",
    controlled: "コードから開閉する",
    controlledNote: "open と onOpenChange を渡して開閉を管理します。",
    input: "フォーム",
    long: "本文のスクロール",
    longNote: "ヘッダーとフッターを固定したまま、本文だけがスクロールします。",
    nested: "ネストしたダイアログ",
    locked: "処理中のロック",
    scene: "メニューやポップオーバーとの併用",
    sceneNote:
      "ポップオーバー、ダイアログ、メニューを重ねて開いても、Esc キーで手前から1つずつ閉じます。",
    basic: "基本",
    inputNote: "背景をクリックしても閉じないので、入力中の内容は失われません。",
    lockedNote:
      "locked を指定している間は、Esc キーでも閉じるボタンでも閉じられません。",
    changing: "高さの自動調整",
    changingNote: "",
    nestedNote:
      "Esc キーで手前のダイアログだけが閉じ、フォーカスは開いた元のボタンに戻ります。",
    share: "議事録を共有",
    shareTitle: "議事録を共有しますか？",
    shareText: "参加者全員に、決定事項とタスクをまとめたメールを送ります。",
    cancel: "キャンセル",
    shareIt: "共有する",
    write: "メモを書く",
    notes: "会議のメモ",
    notesText:
      "日本語の変換中に Esc キーを押しても、変換候補が閉じるだけでダイアログは閉じません。",
    topics: "話したいこと",
    topicsHint: "来期の予算と、導入の時期について",
    save: "保存する",
    importTerms: "用語集を取り込む",
    importTitle: "用語集を取り込みます",
    importing: "取り込んでいます。終わるまでこのままお待ちください。",
    importText: "128件の用語を追加します。同じ名前の用語は上書きされます。",
    importIt: "取り込む",
    setAgenda: "議題を決める",
    agenda: "議題",
    agendaText: "話し合う項目と目安の時間を決めておきます。",
    item1: "前回のタスクの確認",
    item2: "見積もりの前提",
    item3: "導入までの日程",
    minutes: (count: number) => `${count}分`,
    fewer: "減らす",
    more: "議題を追加",
    read: "決定事項を読む",
    decisions: "決定事項",
    close: "閉じる",
    nextTime: "次回の予定",
    nextMeeting: "次回の会議",
    when: "3月12日の14:00から1時間",
    editDetails: "詳細を編集",
    topmost: "Esc キーを押すと、一番手前のパネルから順に閉じます。",
    quote: "見積もりの確認",
    actions: "操作",
    rename: "名前を変更",
    postpone: "次回に回す",
    callOff: "取り消す",
    callOffTitle: "会議を取り消しますか？",
    callOffText: "参加者に、取り消しの連絡が届きます。",
    back: "戻る",
  },
  zh: {
    sizes: "尺寸",
    sizesNote: "在手机屏幕上，large、wide 和 full 会自动铺满全屏。",
    small: "小",
    regular: "标准",
    large: "大",
    wide: "宽",
    full: "全屏",
    groups: "分组表单",
    groupsNote: "表单项较多、需要分组时，建议把 size 设为 large。",
    setUp: "创建会议",
    setUpText: "下面填写的信息会直接放进邀请邮件里。",
    basics: "基本信息",
    name: "会议名称",
    nameValue: "4 月上线准备会",
    place: "地点",
    placeValue: "3 楼会议室 B",
    date: "日期",
    dateValue: "3 月 12 日（周四）",
    time: "时间",
    timeValue: "14:00–15:00",
    records: "记录",
    record: "录音",
    recordText: "开始录音前会提示参会人确认。",
    summary: "会后生成摘要",
    summaryText: "会后几分钟内自动整理出定下的事和待办。",
    sharing: "分享",
    mailAll: "把会议纪要发给所有参会人",
    mailTeam: "同团队成员也可查看",
    invite: "发送邀请",
    compare: "列表与详情并排",
    compareNote: "加上 fixedHeight 后，切换左侧条目时对话框高度不会跳动。",
    history: "修改记录",
    historyText: "选中一个版本，查看当时的内容。",
    version4: "今天 10:24",
    version3: "昨天 18:02",
    version2: "3 月 5 日 15:40",
    version1: "3 月 5 日 15:12",
    editor1: "林晓雯",
    editor2: "陈宇",
    restore: "恢复此版本",
    settings: "设置",
    settingsExample: "带侧栏导航的设置",
    settingsNote: "固定宽高后，切换左侧分类时对话框大小不变。",
    general: "显示与语言",
    recording: "录音",
    notices: "通知",
    members: "成员",
    largeText: "放大文字",
    largeTextText: "只影响会议纪要的正文。",
    weekStart: "每周从星期一开始",
    weekStartText: "日历和周报会按此排列。",
    autoRecord: "会议开始时自动录音",
    autoRecordText: "只对日程里的会议生效。",
    silence: "跳过静音片段",
    silenceText: "播放时略过 10 秒以上的沉默。",
    newMinutes: "会议纪要完成时",
    newMinutesText: "只通知自己参加过的会议。",
    dueTasks: "待办临近截止时",
    dueTasksText: "前一天早上 9 点提醒。",
    guests: "允许邀请外部人员",
    guestsText: "外部受邀人只能查看自己参加的那场会议。",
    approve: "加入需管理员审批",
    approveText: "管理员通过前，加入申请会一直保留。",
    edges: "通栏列表",
    edgesNote: "给 DialogBody 加上 flush，列表即可贴边撑满两侧。",
    handOver: "更换负责人",
    handOverText: "确认报价这件事交给谁？",
    person1: "林晓雯",
    person2: "陈宇",
    person3: "赵一帆",
    person4: "王思远",
    person5: "周雨桐",
    person6: "吴子涵",
    sales: "销售部",
    systems: "信息技术部",
    office: "行政部",
    handIt: "确认转交",
    resizing: "打开时切换尺寸",
    resizingNote: "对话框打开时切换 size，宽度会平滑过渡。",
    showPreview: "查看内容",
    hidePreview: "收起内容",
    line1: "报价单按 40 个账号、一年合同期重新出一版。",
    line2: "4 月第二周上线，前两周先在销售部试用。",
    line3: "旧纪要只迁最近一年的，更早的留在归档库里。",
    line4: "权限按部门划分，每个部门设一名管理员。",
    line5: "下次 3 月 12 日开会，会前请信息技术部确认完毕。",
    line6: "费用下周上主管例会审批，材料周五前准备好。",
    line7: "培训分两场：第一场讲基本操作，第二场讲搜索和分享。",
    basicNote: "",
    controlled: "受控模式",
    controlledNote: "用 open 和 onOpenChange 控制打开与关闭。",
    input: "内嵌表单",
    long: "长内容滚动",
    longNote: "标题和底部按钮固定，只有中间内容区滚动。",
    nested: "多层嵌套",
    locked: "任务进行中禁止关闭",
    scene: "安排下次会议",
    sceneNote: "气泡卡片、对话框和菜单叠在一起时，按 Esc 会从最上层依次关闭。",
    basic: "基本用法",
    inputNote: "点击遮罩不会关闭，避免丢失已填内容。",
    lockedNote: "任务完成前，按 Esc 或点击关闭按钮都不会关闭对话框。",
    changing: "高度随内容变化",
    changingNote: "打开状态下增减内容，对话框高度会平滑过渡。",
    nestedNote: "按 Esc 每次只关闭最上层，关闭后焦点回到触发按钮。",
    share: "分享会议纪要",
    shareTitle: "要分享会议纪要吗？",
    shareText: "会给所有参会人发一封邮件，附上会上定下的事和待办。",
    cancel: "取消",
    shareIt: "分享",
    write: "写备忘",
    notes: "会议备忘",
    notesText: "用输入法选词时按 Esc 只会关掉候选框，不会关掉对话框。",
    topics: "想讨论的事",
    topicsHint: "下一季度的预算，以及上线时间",
    save: "保存",
    importTerms: "导入术语表",
    importTitle: "导入术语表",
    importing: "正在导入，请稍候。",
    importText: "将添加 128 条术语，同名的会被覆盖。",
    importIt: "导入",
    setAgenda: "确定议题",
    agenda: "议题",
    agendaText: "增减议题时，对话框高度会平滑变化，不会跳动。",
    item1: "确认上次的待办",
    item2: "报价前提条件",
    item3: "上线前的时间安排",
    minutes: (count: number) => `${count} 分钟`,
    fewer: "减少",
    more: "添加议题",
    read: "查看会上定下的事",
    decisions: "会上定下的事",
    close: "关闭",
    nextTime: "下次安排",
    nextMeeting: "下次会议",
    when: "3 月 12 日 14:00 开始，一小时",
    editDetails: "编辑详情",
    topmost: "按 Esc 只会关掉最上面一层。",
    quote: "确认报价",
    actions: "操作",
    rename: "重命名",
    postpone: "留到下次",
    callOff: "取消会议",
    callOffTitle: "要取消这次会议吗？",
    callOffText: "参会人会收到取消通知。",
    back: "返回",
  },
  en: {
    sizes: "Sizes",
    sizesNote:
      'On mobile, the "large", "wide", and "full" sizes expand to fill the screen.',
    small: "Small",
    regular: "Regular",
    large: "Large",
    wide: "Wide",
    full: "Full",
    groups: "Grouped form",
    groupsNote: 'Set size="large" to give multi-section forms enough room.',
    setUp: "Schedule meeting",
    setUpText: "We’ll send a calendar invite with these details.",
    basics: "Basics",
    name: "Name",
    nameValue: "Q2 rollout prep",
    place: "Location",
    placeValue: "Room B, third floor",
    date: "Date",
    dateValue: "Thursday, Mar 12",
    time: "Time",
    timeValue: "2:00–3:00 PM",
    records: "Recording",
    record: "Record the meeting",
    recordText: "Attendees are asked for consent before recording starts.",
    summary: "Write a summary afterward",
    summaryText: "Decisions and follow-ups, ready within minutes.",
    sharing: "Sharing",
    mailAll: "Email the notes to everyone who attended",
    mailTeam: "Let the rest of the team read them",
    invite: "Send invitations",
    compare: "Split view",
    compareNote:
      "Set fixedHeight so switching versions doesn’t make the dialog jump in height.",
    history: "Version history",
    historyText: "Select a version to view its contents.",
    version4: "Today, 10:24 AM",
    version3: "Yesterday, 6:02 PM",
    version2: "Mar 5, 3:40 PM",
    version1: "Mar 5, 3:12 PM",
    editor1: "Maya Collins",
    editor2: "Owen Hart",
    restore: "Restore this version",
    settings: "Settings",
    settingsExample: "Settings with navigation",
    settingsNote: "",
    general: "Display and language",
    recording: "Recording",
    notices: "Notifications",
    members: "Members",
    largeText: "Larger text",
    largeTextText: "Applies only to meeting notes.",
    weekStart: "Start the week on Monday",
    weekStartText: "Changes the calendar and the weekly report.",
    autoRecord: "Record when a meeting starts",
    autoRecordText: "Only for meetings on your calendar.",
    silence: "Skip silence",
    silenceText: "Skips pauses longer than 10 seconds during playback.",
    newMinutes: "When meeting notes are ready",
    newMinutesText: "Only for meetings you attended.",
    dueTasks: "When a follow-up is due",
    dueTasksText: "Sent at 9:00 AM the day before.",
    guests: "Allow external guests",
    guestsText: "External guests only see the meeting they’re invited to.",
    approve: "Approve new members",
    approveText:
      "New members can’t join until an admin approves their request.",
    edges: "Edge-to-edge list",
    edgesNote:
      "Set flush on DialogBody to remove padding for edge-to-edge lists.",
    handOver: "Assign reviewer",
    handOverText: "Who should review the quote?",
    person1: "Maya Collins",
    person2: "Owen Hart",
    person3: "Ines Moreau",
    person4: "Theo Lindqvist",
    person5: "Priya Shah",
    person6: "James Porter",
    sales: "Sales",
    systems: "IT",
    office: "Operations",
    handIt: "Assign reviewer",
    resizing: "Dynamic width",
    resizingNote:
      "Updating the size prop while open smoothly transitions the dialog’s width.",
    showPreview: "Show preview",
    hidePreview: "Hide preview",
    line1: "The quote will be updated for 40 users on a one-year contract.",
    line2:
      "We go live in the second week of April; for the first two weeks only Sales will use it.",
    line3:
      "Only the past year of meeting notes will migrate. Older notes stay in the archive.",
    line4: "Permissions are set per department, with one admin in each.",
    line5: "We meet again on Mar 12. IT will have finished its review by then.",
    line6:
      "The budget goes to the department heads next week. Materials are due Friday.",
    line7:
      "Training comes in two parts: the basics first, then search and sharing.",
    basicNote: "",
    controlled: "Controlled",
    controlledNote: "",
    input: "With form",
    long: "Long content",
    longNote: "",
    nested: "Nested dialogs",
    locked: "Locked while pending",
    scene: "Stacked overlays",
    sceneNote:
      "When overlays are stacked, pressing Esc closes one layer at a time from the top down.",
    basic: "Basic",
    inputNote:
      "Clicking the backdrop won’t close the dialog, so users don’t lose unsaved input.",
    lockedNote:
      "While an action is running, Esc and the close button are disabled so users can’t interrupt it.",
    changing: "Dynamic height",
    changingNote: "",
    nestedNote: "Esc closes the top dialog and restores focus to its trigger.",
    share: "Share notes",
    shareTitle: "Share meeting notes?",
    shareText:
      "Everyone who attended gets an email with the decisions and follow-ups.",
    cancel: "Cancel",
    shareIt: "Share",
    write: "Add note",
    notes: "Meeting notes",
    notesText:
      "If you use an IME, pressing Esc dismisses candidate suggestions without closing the dialog.",
    topics: "Topic",
    topicsHint: "Next quarter’s budget and the launch date",
    save: "Save",
    importTerms: "Import glossary",
    importTitle: "Import this glossary",
    importing: "Importing terms… Keep this dialog open.",
    importText: "128 terms will be added, overwriting any matching terms.",
    importIt: "Import",
    setAgenda: "Set agenda",
    agenda: "Agenda",
    agendaText: "Add topics and time estimates for the call.",
    item1: "Follow-ups from last time",
    item2: "Quote assumptions",
    item3: "Launch roadmap",
    minutes: (count: number) => `${count} min`,
    fewer: "Remove row",
    more: "Add item",
    read: "View decisions",
    decisions: "Decisions",
    close: "Close",
    nextTime: "Next meeting",
    nextMeeting: "Next meeting",
    when: "Mar 12 at 2:00 PM, for one hour",
    editDetails: "Edit details",
    topmost: "Esc closes only the topmost overlay.",
    quote: "Review the quote",
    actions: "Actions",
    rename: "Rename",
    postpone: "Save for next time",
    callOff: "Cancel meeting",
    callOffTitle: "Cancel meeting?",
    callOffText: "Everyone invited will be notified.",
    back: "Back",
  },
});

const list = {
  display: "grid",
  gap: "var(--space-4)",
  margin: 0,
  padding: 0,
  listStyle: "none",
} as const;

function Basic() {
  const t = useTexts(texts);

  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.share}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogIcon>
            <Icon icon={Share2} size={20} />
          </DialogIcon>
          <DialogTitle>{t.shareTitle}</DialogTitle>
          <DialogDescription>{t.shareText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose
            render={<Button tone="primary" leading={<Icon icon={Share2} />} />}
          >
            {t.shareIt}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Controlled() {
  const t = useTexts(texts);
  const [open, setOpen] = useState(false);
  return (
    <>
      <Button tone="secondary" onClick={() => setOpen(true)}>
        {t.share}
      </Button>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.shareTitle}</DialogTitle>
            <DialogDescription>{t.shareText}</DialogDescription>
          </DialogHeader>
          <DialogFooter>
            <Button tone="ghost" onClick={() => setOpen(false)}>
              {t.cancel}
            </Button>
            <Button tone="primary" onClick={() => setOpen(false)}>
              {t.shareIt}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}

function Decisions({
  size,
  label,
}: {
  readonly size: DialogSize;
  readonly label: string;
}) {
  const t = useTexts(texts);
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {label}
      </DialogTrigger>
      <DialogContent size={size}>
        <DialogHeader>
          <DialogTitle>{t.decisions}</DialogTitle>
          <DialogDescription>{t.shareText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogScroll>
          <div style={{ display: "grid", gap: "var(--space-4)" }}>
            <span>{t.line1}</span>
            <span>{t.line2}</span>
            <span>{t.line3}</span>
          </div>
        </DialogScroll>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose render={<Button tone="primary" />}>
            {t.shareIt}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Sizes() {
  const t = useTexts(texts);
  return (
    <Variants by="size">
      <Decisions size="small" label={t.small} />
      <Decisions size="regular" label={t.regular} />
      <Decisions size="large" label={t.large} />
      <Decisions size="wide" label={t.wide} />
      <Decisions size="full" label={t.full} />
    </Variants>
  );
}

function FormInGroups() {
  const t = useTexts(texts);
  const pair = {
    display: "grid",
    gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))",
    gap: "var(--space-8)",
  } as const;
  return (
    <Dialog>
      <DialogTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={CalendarPlus} />} />
        }
      >
        {t.setUp}
      </DialogTrigger>
      <DialogContent size="large">
        <DialogHeader>
          <DialogTitle size="large">{t.setUp}</DialogTitle>
          <DialogDescription>{t.setUpText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogScroll>
          <div style={{ display: "grid", gap: "var(--space-16)" }}>
            <Fieldset>
              <FieldsetLegend>{t.basics}</FieldsetLegend>
              <div style={pair}>
                <Field>
                  <FieldLabel>{t.name}</FieldLabel>
                  <Input defaultValue={t.nameValue} />
                </Field>
                <Field>
                  <FieldLabel>{t.place}</FieldLabel>
                  <Input defaultValue={t.placeValue} />
                </Field>
                <Field>
                  <FieldLabel>{t.date}</FieldLabel>
                  <Input defaultValue={t.dateValue} />
                </Field>
                <Field>
                  <FieldLabel>{t.time}</FieldLabel>
                  <Input defaultValue={t.timeValue} />
                </Field>
              </div>
            </Fieldset>
            <Fieldset>
              <FieldsetLegend>{t.records}</FieldsetLegend>
              <div style={pair}>
                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  description={t.recordText}
                >
                  {t.record}
                </FormControlLabel>
                <FormControlLabel
                  control={<Checkbox defaultChecked />}
                  description={t.summaryText}
                >
                  {t.summary}
                </FormControlLabel>
              </div>
            </Fieldset>
            <Fieldset>
              <FieldsetLegend>{t.sharing}</FieldsetLegend>
              <FormControlLabel control={<Checkbox defaultChecked />}>
                {t.mailAll}
              </FormControlLabel>
              <FormControlLabel control={<Checkbox />}>
                {t.mailTeam}
              </FormControlLabel>
            </Fieldset>
          </div>
        </DialogScroll>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose render={<Button tone="primary" />}>
            {t.invite}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function ListAndContent() {
  const t = useTexts(texts);
  const versions = [
    {
      time: t.version4,
      editor: t.editor1,
      lines: [t.line1, t.line2, t.line3, t.line4, t.line5, t.line6, t.line7],
    },
    {
      time: t.version3,
      editor: t.editor2,
      lines: [t.line1, t.line2, t.line3, t.line4],
    },
    { time: t.version2, editor: t.editor1, lines: [t.line1, t.line2] },
    { time: t.version1, editor: t.editor1, lines: [t.line1] },
  ];
  const [chosen, setChosen] = useState(0);
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.history}
      </DialogTrigger>
      <DialogContent size="wide" fixedHeight>
        <DialogHeader>
          <DialogTitle>{t.history}</DialogTitle>
          <DialogDescription>{t.historyText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody flush columns="300px minmax(0, 1fr)">
          <ScrollArea>
            <List style={{ padding: "var(--space-8) 0 var(--space-8) 16px" }}>
              {versions.map(({ time, editor }, index) => (
                <ListItem key={time}>
                  <ListRow
                    selected={index === chosen}
                    onClick={() => setChosen(index)}
                  >
                    <ListText title={time} description={editor} />
                  </ListRow>
                </ListItem>
              ))}
            </List>
          </ScrollArea>
          <DialogScroll>
            <ContentTransition value={chosen} animateHeight={false}>
              {versions[chosen]?.lines.map((line) => (
                <p key={line} style={{ margin: "0 0 var(--space-6)" }}>
                  {line}
                </p>
              ))}
            </ContentTransition>
          </DialogScroll>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose
            render={<Button tone="primary" disabled={chosen === 0} />}
          >
            {t.restore}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function WithNavigation() {
  const t = useTexts(texts);
  const sections = [
    {
      icon: Languages,
      name: t.general,
      rows: [
        [t.largeText, t.largeTextText],
        [t.weekStart, t.weekStartText],
      ],
    },
    {
      icon: Mic,
      name: t.recording,
      rows: [
        [t.autoRecord, t.autoRecordText],
        [t.silence, t.silenceText],
      ],
    },
    {
      icon: Bell,
      name: t.notices,
      rows: [
        [t.newMinutes, t.newMinutesText],
        [t.dueTasks, t.dueTasksText],
      ],
    },
    {
      icon: UsersRound,
      name: t.members,
      rows: [
        [t.guests, t.guestsText],
        [t.approve, t.approveText],
      ],
    },
  ];
  const [shown, setShown] = useState(t.general);
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.settings}
      </DialogTrigger>
      <DialogContent size="full">
        <SidebarProvider breakpoint={664}>
          <DialogHeader>
            <DialogIcon>
              <SidebarTrigger />
            </DialogIcon>
            <DialogTitle>{t.settings}</DialogTitle>
            <DialogCloseButton />
          </DialogHeader>
          <DialogBody flush columns="260px minmax(0, 1fr)">
            <Sidebar label={t.settings}>
              <SidebarContent>
                <SidebarGroup>
                  {sections.map(({ icon, name }) => (
                    <SidebarItem
                      key={name}
                      icon={icon}
                      current={name === shown}
                      onClick={() => setShown(name)}
                    >
                      {name}
                    </SidebarItem>
                  ))}
                </SidebarGroup>
              </SidebarContent>
            </Sidebar>
            <DialogScroll>
              <ContentTransition value={shown} animateHeight={false}>
                <Fieldset style={{ maxWidth: 560 }}>
                  <FieldsetLegend>{shown}</FieldsetLegend>
                  {sections
                    .find(({ name }) => name === shown)
                    ?.rows.map(([name, description]) => (
                      <FormControlLabel
                        key={name}
                        controlAtEnd
                        control={<Switch defaultChecked />}
                        description={description}
                      >
                        {name}
                      </FormControlLabel>
                    ))}
                </Fieldset>
              </ContentTransition>
            </DialogScroll>
          </DialogBody>
        </SidebarProvider>
      </DialogContent>
    </Dialog>
  );
}

function FromEdgeToEdge() {
  const t = useTexts(texts);
  const people = [
    [t.person1, t.sales, "sakura"],
    [t.person2, t.sales, "mugwort"],
    [t.person3, t.systems, "yuzu"],
    [t.person4, t.systems, "chocolate"],
    [t.person5, t.office, "plain"],
    [t.person6, t.office, "strawberry"],
  ] as const;
  const [chosen, setChosen] = useState<string>();
  return (
    <Dialog onOpenChange={(open) => open && setChosen(undefined)}>
      <DialogTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={UsersRound} />} />
        }
      >
        {t.handOver}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.handOver}</DialogTitle>
          <DialogDescription>{t.handOverText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogBody flush>
          <ScrollArea style={{ maxHeight: 272 }}>
            <List style={{ padding: "var(--space-4) 0 var(--space-4) 12px" }}>
              {people.map(([name, team, face]) => (
                <ListItem key={name}>
                  <ListRow
                    selected={name === chosen}
                    onClick={() => setChosen(name)}
                  >
                    <Avatar name={name} face={face} aria-hidden />
                    <ListText title={name} description={team} />
                  </ListRow>
                </ListItem>
              ))}
            </List>
          </ScrollArea>
        </DialogBody>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose
            render={<Button tone="primary" disabled={chosen === undefined} />}
          >
            {t.handIt}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function WithForm() {
  const t = useTexts(texts);

  const [note, setNote] = useState("");
  return (
    <Dialog onOpenChange={(open) => open && setNote("")}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Pencil} />} />}
      >
        {t.write}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle size="large">{t.notes}</DialogTitle>
          <DialogDescription>{t.notesText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <Field>
          <FieldLabel>{t.topics}</FieldLabel>
          <Textarea
            minRows={4}
            value={note}
            placeholder={t.topicsHint}
            onValueChange={setNote}
          />
        </Field>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" />}>{t.cancel}</DialogClose>
          <DialogClose
            render={<Button tone="primary" disabled={note.trim() === ""} />}
          >
            {t.save}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function LongContent() {
  const t = useTexts(texts);
  return (
    <Dialog>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={FileText} />} />}
      >
        {t.read}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle size="large">{t.decisions}</DialogTitle>
          <DialogCloseButton />
        </DialogHeader>
        <DialogScroll style={{ maxHeight: 240 }}>
          <p>{t.line1}</p>
          <p>{t.line2}</p>
          <p>{t.line3}</p>
          <p>{t.line4}</p>
          <p>{t.line5}</p>
          <p>{t.line6}</p>
          <p>{t.line7}</p>
        </DialogScroll>
        <DialogFooter>
          <DialogClose render={<Button tone="primary" />}>
            {t.close}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Growing() {
  const t = useTexts(texts);
  const agenda = [t.item1, t.item2, t.item3];
  const [items, setItems] = useState(agenda.slice(0, 1));
  return (
    <Dialog onOpenChange={(open) => open && setItems(agenda.slice(0, 1))}>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.setAgenda}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.agenda}</DialogTitle>
          <DialogDescription>{t.agendaText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <ul style={list}>
          {items.map((item, index) => (
            <li
              key={item}
              style={{ display: "flex", justifyContent: "space-between" }}
            >
              {item}
              <span>{t.minutes((index + 1) * 10)}</span>
            </li>
          ))}
        </ul>
        <DialogFooter>
          <Button
            tone="ghost"
            disabled={items.length === 1}
            onClick={() => setItems(items.slice(0, -1))}
          >
            {t.fewer}
          </Button>
          <Button
            tone="secondary"
            leading={<Icon icon={Plus} />}
            disabled={items.length === agenda.length}
            onClick={() => setItems(agenda.slice(0, items.length + 1))}
          >
            {t.more}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Widening() {
  const t = useTexts(texts);
  const [preview, setPreview] = useState(false);
  return (
    <Dialog onOpenChange={(open) => open && setPreview(false)}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Share2} />} />}
      >
        {t.share}
      </DialogTrigger>
      <DialogContent size={preview ? "large" : "small"}>
        <DialogHeader>
          <DialogTitle>{t.shareTitle}</DialogTitle>
          <DialogDescription>{t.shareText}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        {preview && (
          <DialogScroll>
            <div style={{ display: "grid", gap: "var(--space-4)" }}>
              <span>{t.line1}</span>
              <span>{t.line2}</span>
              <span>{t.line3}</span>
              <span>{t.line4}</span>
              <span>{t.line5}</span>
            </div>
          </DialogScroll>
        )}
        <DialogFooter>
          <Button tone="ghost" onClick={() => setPreview(!preview)}>
            <TextMorph
              text={preview ? t.hidePreview : t.showPreview}
              variants={[t.showPreview, t.hidePreview]}
            />
          </Button>
          <DialogClose render={<Button tone="primary" />}>
            {t.shareIt}
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Nested() {
  const t = useTexts(texts);
  return (
    <Dialog>
      <DialogTrigger render={<Button tone="secondary" />}>
        {t.editDetails}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{t.nextMeeting}</DialogTitle>
          <DialogDescription>{t.when}</DialogDescription>
          <DialogCloseButton />
        </DialogHeader>
        <DialogFooter>
          <Dialog>
            <DialogTrigger render={<Button tone="ghost" />}>
              {t.callOff}
            </DialogTrigger>
            <DialogContent size="small">
              <DialogHeader>
                <DialogTitle>{t.callOffTitle}</DialogTitle>
                <DialogDescription>{t.callOffText}</DialogDescription>
              </DialogHeader>
              <DialogFooter>
                <DialogClose render={<Button tone="ghost" />}>
                  {t.back}
                </DialogClose>
                <DialogClose render={<Button tone="danger" />}>
                  {t.callOff}
                </DialogClose>
              </DialogFooter>
            </DialogContent>
          </Dialog>
          <DialogClose render={<Button tone="primary" />}>{t.save}</DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function Locked() {
  const t = useTexts(texts);

  const [open, setOpen] = useState(false);
  const [running, setRunning] = useState(false);
  useEffect(() => {
    if (!running) return undefined;
    const timer = window.setTimeout(() => {
      setRunning(false);
      setOpen(false);
    }, 2400);
    return () => window.clearTimeout(timer);
  }, [running]);
  return (
    <Dialog open={open} onOpenChange={setOpen} locked={running}>
      <DialogTrigger
        render={<Button tone="secondary" leading={<Icon icon={Upload} />} />}
      >
        {t.importTerms}
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogIcon>
            <Icon icon={Upload} size={20} />
          </DialogIcon>
          <DialogTitle>{t.importTitle}</DialogTitle>
          <DialogDescription>
            {running ? t.importing : t.importText}
          </DialogDescription>
          <DialogCloseButton disabled={running} />
        </DialogHeader>
        <DialogFooter>
          <DialogClose render={<Button tone="ghost" disabled={running} />}>
            {t.cancel}
          </DialogClose>
          <Button
            tone="primary"
            disabled={running}
            onClick={() => setRunning(true)}
          >
            {t.importIt}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}

function NextMeeting() {
  const t = useTexts(texts);

  return (
    <Popover>
      <PopoverTrigger
        render={
          <Button tone="secondary" leading={<Icon icon={CalendarPlus} />} />
        }
      >
        {t.nextTime}
      </PopoverTrigger>
      <PopoverContent padded align="start">
        <PopoverTitle>{t.nextMeeting}</PopoverTitle>
        <p style={{ margin: 0 }}>{t.when}</p>
        <Dialog>
          <DialogTrigger render={<Button tone="secondary" size="small" />}>
            {t.editDetails}
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.nextMeeting}</DialogTitle>
              <DialogDescription>{t.topmost}</DialogDescription>
              <DialogCloseButton />
            </DialogHeader>
            <ul style={list}>
              <li
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                {t.quote}
                <Menu>
                  <MenuTrigger
                    render={
                      <IconButton label={t.actions} size="compact">
                        <Icon icon={MoreHorizontal} />
                      </IconButton>
                    }
                  />
                  <MenuContent>
                    <MenuItem>
                      <Icon icon={Pencil} />
                      {t.rename}
                    </MenuItem>
                    <MenuItem>
                      <Icon icon={Archive} />
                      {t.postpone}
                    </MenuItem>
                  </MenuContent>
                </Menu>
              </li>
            </ul>
            <DialogFooter>
              <Dialog>
                <DialogTrigger render={<Button tone="ghost" />}>
                  {t.callOff}
                </DialogTrigger>
                <DialogContent size="small">
                  <DialogHeader>
                    <DialogTitle>{t.callOffTitle}</DialogTitle>
                    <DialogDescription>{t.callOffText}</DialogDescription>
                    <DialogCloseButton />
                  </DialogHeader>
                  <DialogFooter>
                    <DialogClose render={<Button tone="ghost" />}>
                      {t.back}
                    </DialogClose>
                    <DialogClose render={<Button tone="danger" />}>
                      {t.callOff}
                    </DialogClose>
                  </DialogFooter>
                </DialogContent>
              </Dialog>
              <DialogClose render={<Button tone="primary" />}>
                {t.save}
              </DialogClose>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </PopoverContent>
    </Popover>
  );
}

export default function DialogDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.basicNote} of={Basic} />
      <Example title={t.controlled} note={t.controlledNote} of={Controlled} />
      <Example title={t.sizes} note={t.sizesNote} of={Sizes} />
      <Example title={t.input} note={t.inputNote} of={WithForm} />
      <Example title={t.groups} note={t.groupsNote} of={FormInGroups} />
      <Example title={t.compare} note={t.compareNote} of={ListAndContent} />
      <Example
        title={t.settingsExample}
        note={t.settingsNote}
        of={WithNavigation}
      />
      <Example title={t.edges} note={t.edgesNote} of={FromEdgeToEdge} />
      <Example title={t.long} note={t.longNote} of={LongContent} />
      <Example title={t.changing} note={t.changingNote} of={Growing} />
      <Example title={t.resizing} note={t.resizingNote} of={Widening} />
      <Example title={t.nested} note={t.nestedNote} of={Nested} />
      <Example title={t.locked} note={t.lockedNote} of={Locked} />
      <Example title={t.scene} note={t.sceneNote} of={NextMeeting} />
    </Examples>
  );
}
