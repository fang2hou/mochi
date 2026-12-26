import { AtSign, FileUp, Images, Paperclip, Plus } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Attachment, AttachmentList } from "../../registry/ui/attachment";
import { Button, IconButton } from "../../registry/ui/button";
import { Composer } from "../../registry/ui/composer";
import { ContextMeter } from "../../registry/ui/context-meter";
import { Dictation, DictationButton } from "../../registry/ui/dictation";
import { Icon } from "../../registry/ui/icon";
import {
  Menu,
  MenuContent,
  MenuItem,
  MenuTrigger,
} from "../../registry/ui/menu";
import { MessageQueue } from "../../registry/ui/message-queue";
import { ModelPicker } from "../../registry/ui/model-picker";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "コンポーザー", zh: "消息输入框", en: "Composer" },
  group: "agents",
  order: 2,
};

const texts = defineTexts({
  ja: {
    basic: "基本",
    withTools: "ツールの配置",
    toolsNote: "tools を指定すると、入力欄の下段に並びます。",
    file1: "見積書_東和設備.pdf",
    standard: "標準",
    standardNote: "ふだんの仕事に向いています",
    fast: "高速",
    fastNote: "短い質問にすぐ答えます",
    deep: "熟考",
    deepNote: "込み入った課題に時間をかけます",
    brief: "短め",
    medium: "ふつう",
    full: "長め",
    sceneNote:
      "Enter で送信、Shift + Enter で改行し、変換確定の Enter では送信されません。",
    nothing: "送った内容がここに表示されます。",
    withFiles: "添付ファイル付き",
    filesNote:
      "ボタンでの選択に加え、入力欄への貼り付けやドロップでも添付でき、画像はサムネイルで表示されます。",
    model: "モデルの選択",
    modelNote:
      "モデルと思考量を選べ、コンテキストメーターで使用量を確認できます。",
    conversation: "これまでの会話",
    documents: "添付ファイル",
    working: "作業中",
    workingNote:
      "working を指定すると、送信ボタンが停止ボタンに変わり、次の依頼も入力しておけます。",
    queue: "メッセージキュー",
    queueNote:
      "onQueue を指定すると実行中にも送信でき、メッセージは入力欄の上で送信待ちになります。",
    queued: "表の単位は万円にそろえてください。",
    draft: "去年の数字も並べてください。",
    dictate: "音声入力",
    dictateNote:
      "送信ボタンの隣にマイクボタンを置き、音声入力した内容は送信前に編集できます。",
    spoken: "金曜日の午後に空いている会議室を探してください。",
    row: "下段の差し替え",
    rowNote:
      "row を指定すると下段の内容が差し替わり、未確定の言葉は薄く表示されます。",
    heard: "金曜日の午後に空いている",
    uncertain: "会議室をさがして",
    question: "これで合っていますか？",
    remove: "消す",
    keep: "残す",
    talk: "声で話す",
    talkNote: "入力欄が空の間は、送信ボタンの位置から音声会話を開始できます。",
    talks: "ここで音声会話に切り替わります。",
    grows: "長い文章",
    growsNote:
      "maxRows を指定すると、その行数まで伸びて超えた分は内部でスクロールします。",
    disabled: "無効",
    closed: "この会話は終了しました",
    attach: "ファイルを添付",
    more: "追加",
    upload: "パソコンから選ぶ",
    pictures: "写真を選ぶ",
    mention: "社内の人に知らせる",
    compare: "2社の見積もりを比べて、違いを表にまとめてください。",
    next: "終わったら、田村さんにも送れる短い要約を付けてください。",
    long: "来週の営業会議で使う資料を準備しています。\n先月の売上を地域ごとにまとめて、前の年の同じ月と比べてください。\n特に関西は大口の契約が2件あったので、それを除いた数字も並べてほしいです。\n表は1枚に収めて、数字の単位は百万円にそろえてください。\n最後に、部長から聞かれそうな質問を3つ挙げて、それぞれ短い答えも考えてください。",
  },
  zh: {
    basic: "基本用法",
    withTools: "工具按钮",
    toolsNote: "传入 tools 的内容显示在输入框下方。",
    file1: "报价单_东和设备.pdf",
    standard: "标准",
    standardNote: "适合日常工作",
    fast: "快速",
    fastNote: "简短的问题马上回答",
    deep: "深思",
    deepNote: "遇到复杂的问题多花些时间",
    brief: "较短",
    medium: "适中",
    full: "较长",
    sceneNote:
      "按 Enter 发送，Shift + Enter 换行，输入法选词时按 Enter 不会发送。",
    nothing: "发送的内容会显示在这里。",
    withFiles: "添加附件",
    filesNote: "支持点击按钮选择、粘贴或拖拽添加附件，图片会显示缩略图。",
    model: "模型与上下文",
    modelNote: "发送前可选择模型与思考时间，圆环显示当前上下文用量。",
    conversation: "历史对话",
    documents: "附件",
    working: "执行中",
    workingNote: "发送按钮变为停止按钮，可提前输入下一条消息。",
    queue: "排队发送",
    queueNote: "传入 onQueue 后，执行中发送的消息会进入输入框上方的待发队列。",
    queued: "表格的单位请统一用万元。",
    draft: "请把去年的数字也列出来。",
    dictate: "语音输入",
    dictateNote: "语音输入按钮位于发送按钮旁，识别内容可修改后再发送。",
    spoken: "请找一间周五下午有空的会议室。",
    row: "替换底部行",
    rowNote: "传入 row 替换底部整行，未确定的文字以浅色显示。",
    heard: "请找一间周五下午",
    uncertain: "有空的会议室",
    question: "最后几个字听对了吗？",
    remove: "去掉",
    keep: "保留",
    talk: "语音对话",
    talkNote: "未输入内容时，发送按钮位置可开启语音对话。",
    talks: "这时会切换到语音对话。",
    grows: "长文本",
    growsNote: "增高至设定行数后改为内部滚动。",
    disabled: "禁用",
    closed: "对话已结束",
    attach: "添加文件",
    more: "添加",
    upload: "从电脑选择",
    pictures: "选择图片",
    mention: "通知同事",
    compare: "请比较这两家的报价，把不同的地方整理成表格。",
    next: "做完以后，再写一段可以直接发给陈立群的简短说明。",
    long: "我在准备下周销售会议的材料。\n请把上个月的销售额按地区汇总，并和去年同期比较。\n华东有两笔大额合同，请另外列出扣除这两笔之后的数字。\n表格控制在一页以内，单位统一用万元。\n最后请想三个经理可能会问的问题，并各写一句简短的回答。",
  },
  en: {
    basic: "Basic",
    withTools: "With tools",
    toolsNote: "Renders tools in the row below the input.",
    file1: "Quote Harbor Works.pdf",
    standard: "Standard",
    standardNote: "For everyday work",
    fast: "Fast",
    fastNote: "Quick answers to short questions",
    deep: "Thorough",
    deepNote: "Deeper reasoning for complex work",
    brief: "Brief",
    medium: "Normal",
    full: "Long",
    sceneNote:
      "Press Enter to send or Shift+Enter for a new line; Enter during IME composition won’t send.",
    nothing: "Sent messages appear here.",
    withFiles: "Attachments",
    filesNote:
      "Attach files via the button, paste, or drag and drop, with thumbnails for images.",
    model: "Model picker",
    modelNote:
      "Choose a model and reasoning effort before sending, with a ring showing context usage.",
    conversation: "Conversation history",
    documents: "Attachments",
    working: "Working state",
    workingNote:
      "Turns the send button into a stop button while letting you draft the next message.",
    queue: "Message queue",
    queueNote:
      "Pass onQueue to queue messages above the composer while the agent is working.",
    queued: "Please show all amounts in thousands.",
    draft: "Put last year’s numbers next to them.",
    dictate: "Dictation",
    dictateNote:
      "Adds a dictation button beside send for editing speech before you send.",
    spoken: "Find a meeting room that’s free on Friday afternoon.",
    row: "Custom row",
    rowNote:
      "The row prop replaces the bottom row, and uncertain text appears muted while still changing.",
    heard: "Find a meeting room",
    uncertain: " that’s free on Friday",
    question: "Is this right?",
    remove: "Remove",
    keep: "Keep",
    talk: "Voice conversation",
    talkNote:
      "When the composer is empty, the send button starts a voice conversation.",
    talks: "Voice conversation started.",
    grows: "Max rows",
    growsNote: "Grows up to maxRows, then scrolls vertically.",
    disabled: "Disabled",
    closed: "This conversation is closed",
    attach: "Attach file",
    more: "Add",
    upload: "Upload from computer",
    pictures: "Choose images",
    mention: "Notify a colleague",
    compare:
      "Please compare these two quotes and put the differences in a table.",
    next: "When you’re done, add a short summary I can forward to James.",
    long: "I’m preparing for next week’s sales meeting.\nPlease total last month’s sales by region and compare them with the same month last year.\nThe North had two very large contracts, so show the numbers without those as well.\nKeep the table to one page, with all amounts in thousands.\nThen list three questions our director is likely to ask, with a short answer for each.",
  },
});

function Basic() {
  const t = useTexts(texts);
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 640 }}>
      <Composer onSend={setSent} />
      <p style={{ margin: 0, whiteSpace: "pre-wrap" }} aria-live="polite">
        {sent ?? t.nothing}
      </p>
    </div>
  );
}

function WithTools() {
  const t = useTexts(texts);
  return (
    <Composer
      onSend={(text) => console.log(text)}
      tools={
        <Menu>
          <MenuTrigger
            render={
              <IconButton
                label={t.more}
                size="small"
                tone="plain"
                tooltipSide="top"
              >
                <Icon icon={Plus} />
              </IconButton>
            }
          />
          <MenuContent align="start" label={t.more}>
            <MenuItem>
              <Icon icon={FileUp} />
              {t.upload}
            </MenuItem>
            <MenuItem>
              <Icon icon={Images} />
              {t.pictures}
            </MenuItem>
            <MenuItem>
              <Icon icon={AtSign} />
              {t.mention}
            </MenuItem>
          </MenuContent>
        </Menu>
      }
      style={{ width: 640 }}
    />
  );
}

interface SentFile {
  readonly name: string;
  readonly bytes: number;
  readonly thumbnail?: string;
}

function WithFiles() {
  const t = useTexts(texts);
  const chooser = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<readonly SentFile[]>([
    { name: t.file1, bytes: 184_000 },
  ]);
  const pictures = useRef<string[]>([]);
  useEffect(
    () => () => {
      for (const address of pictures.current) URL.revokeObjectURL(address);
    },
    [],
  );
  const add = (added: readonly File[]) => {
    const shown = added.map((file): SentFile => {
      const { name, size: bytes } = file;
      if (!file.type.startsWith("image/")) return { name, bytes };
      const thumbnail = URL.createObjectURL(file);
      pictures.current.push(thumbnail);
      return { name, bytes, thumbnail };
    });
    setFiles([...files, ...shown]);
  };
  return (
    <div
      style={{
        display: "grid",
        alignContent: "end",
        width: 640,
        minHeight: 131,
      }}
    >
      <input
        ref={chooser}
        type="file"
        multiple
        hidden
        onChange={(event) => {
          add([...(event.target.files ?? [])]);
          event.target.value = "";
        }}
      />
      <Composer
        defaultValue={t.compare}
        onSend={() => setFiles([])}
        onFiles={add}
        attachments={
          <AttachmentList>
            {files.map((file, index) => (
              <Attachment
                key={index}
                size="compact"
                name={file.name}
                bytes={file.bytes}
                thumbnail={file.thumbnail}
                onRemove={() => setFiles(files.filter((each) => each !== file))}
              />
            ))}
          </AttachmentList>
        }
        tools={
          <IconButton
            label={t.attach}
            size="small"
            tone="plain"
            tooltipSide="top"
            onClick={() => chooser.current?.click()}
          >
            <Icon icon={Paperclip} />
          </IconButton>
        }
      />
    </div>
  );
}

function WithModel() {
  const t = useTexts(texts);
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <Composer
      onSend={(text) => console.log(text, model, effort)}
      tools={
        <>
          <ModelPicker
            models={[
              { value: "standard", label: t.standard, note: t.standardNote },
              { value: "fast", label: t.fast, note: t.fastNote },
              { value: "deep", label: t.deep, note: t.deepNote },
            ]}
            model={model}
            onModelChange={setModel}
            efforts={[
              { value: "brief", label: t.brief },
              { value: "medium", label: t.medium },
              { value: "full", label: t.full },
            ]}
            effort={effort}
            onEffortChange={setEffort}
          />
          <ContextMeter
            align="start"
            used={84_000}
            limit={200_000}
            parts={[
              [t.conversation, 52_000],
              [t.documents, 32_000],
            ]}
          />
        </>
      }
      style={{ width: 640 }}
    />
  );
}

function LongText() {
  const t = useTexts(texts);
  return (
    <div
      style={{
        display: "grid",
        alignContent: "end",
        width: 640,
        minHeight: 171,
      }}
    >
      <Composer
        maxRows={5}
        defaultValue={t.long}
        onSend={(text) => console.log(text)}
      />
    </div>
  );
}

function Working() {
  const t = useTexts(texts);
  const [working, setWorking] = useState(true);
  return (
    <Composer
      working={working}
      defaultValue={t.next}
      onSend={() => setWorking(true)}
      onStop={() => setWorking(false)}
      style={{ width: 640 }}
    />
  );
}

function WithQueue() {
  const t = useTexts(texts);
  const nextId = useRef(1);
  const [queue, setQueue] = useState([{ id: "0", text: t.queued }]);
  const [working, setWorking] = useState(true);
  const remove = (id: string) =>
    setQueue(queue.filter((each) => each.id !== id));
  return (
    <div
      style={{
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        width: 640,
        minHeight: 176,
      }}
    >
      <MessageQueue
        messages={queue}
        onEdit={(id, text) =>
          setQueue(queue.map((each) => (each.id === id ? { id, text } : each)))
        }
        onRemove={remove}
        onSendNow={remove}
      />
      <Composer
        working={working}
        defaultValue={t.draft}
        onSend={() => setWorking(true)}
        onQueue={(text) =>
          setQueue([...queue, { id: String(nextId.current++), text }])
        }
        onStop={() => setWorking(false)}
      />
    </div>
  );
}

function WithDictation() {
  const t = useTexts(texts);
  const [text, setText] = useState("");
  const [since, setSince] = useState<number>();
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={since === undefined ? "" : t.spoken}
      voice={<DictationButton onClick={() => setSince(Date.now())} />}
      row={
        since !== undefined && (
          <Dictation
            phase="listening"
            since={since}
            level={0.5}
            onAccept={() => {
              setText(text + t.spoken);
              setSince(undefined);
            }}
            onCancel={() => setSince(undefined)}
            onRetry={() => setSince(Date.now())}
          />
        )
      }
      style={{ width: 640 }}
    />
  );
}

function WithRow() {
  const t = useTexts(texts);
  const field = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState(t.heard);
  const [asks, setAsks] = useState(true);
  const answer = (next: string) => {
    flushSync(() => {
      setText(next);
      setAsks(false);
    });
    field.current?.focus();
  };
  return (
    <Composer
      ref={field}
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={asks ? t.uncertain : ""}
      row={
        asks && (
          <div
            style={{
              display: "flex",
              flex: 1,
              alignItems: "center",
              gap: "var(--group-gap)",
            }}
          >
            <span style={{ flex: 1, paddingInline: "var(--space-4)" }}>
              {t.question}
            </span>
            <Button tone="quiet" size="small" onClick={() => answer(text)}>
              {t.remove}
            </Button>
            <Button
              tone="secondary"
              size="small"
              onClick={() => answer(text + t.uncertain)}
            >
              {t.keep}
            </Button>
          </div>
        )
      }
      style={{ width: 640 }}
    />
  );
}

function WithTalk() {
  const t = useTexts(texts);
  const [talks, setTalks] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 640 }}>
      <Composer
        onSend={(text) => console.log(text)}
        onTalk={() => setTalks(true)}
      />
      <p style={{ minHeight: "1lh", margin: 0 }} aria-live="polite">
        {talks && t.talks}
      </p>
    </div>
  );
}

function Disabled() {
  const t = useTexts(texts);
  return (
    <Composer
      disabled
      placeholder={t.closed}
      onSend={(text) => console.log(text)}
      style={{ width: 640 }}
    />
  );
}

export default function ComposerDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} note={t.sceneNote} of={Basic} />
      <Example title={t.withTools} note={t.toolsNote} of={WithTools} />
      <Example title={t.withFiles} note={t.filesNote} of={WithFiles} />
      <Example title={t.model} note={t.modelNote} of={WithModel} />
      <Example title={t.grows} note={t.growsNote} of={LongText} />
      <Example title={t.working} note={t.workingNote} of={Working} />
      <Example title={t.queue} note={t.queueNote} of={WithQueue} />
      <Example title={t.dictate} note={t.dictateNote} of={WithDictation} />
      <Example title={t.row} note={t.rowNote} of={WithRow} />
      <Example title={t.talk} note={t.talkNote} of={WithTalk} />
      <Example title={t.disabled} of={Disabled} />
    </Examples>
  );
}
