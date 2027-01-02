var e={texts:{basic:`基本用法`,withTools:`附加工具選單`,toolsNote:``,file1:`澄海科技報價單.pdf`,standard:`標準`,standardNote:`適合日常工作`,fast:`快速`,fastNote:`簡短問題快速回覆`,deep:`深入`,deepNote:`適合複雜問題的深度推理`,brief:`低`,medium:`中`,full:`高`,sceneNote:`按 Enter 傳送，Shift+Enter 換行；輸入法組字時按 Enter 只會確認選字，不會直接送出。`,nothing:`送出的訊息會顯示在這裡。`,withFiles:`附加檔案`,filesNote:`可透過按鈕、貼上或拖曳加入檔案。`,model:`搭配模型選擇器`,modelNote:`可在底部工具列同時放入 ModelPicker 與 ContextMeter。`,conversation:`對話紀錄`,documents:`附件`,working:`執行中狀態`,workingNote:`Agent 執行期間傳送鈕會切換為停止鈕，此時仍可先擬好下一則訊息。`,queue:`訊息佇列`,queueNote:`傳入 onQueue 後，Agent 忙碌時送出的追問會先排在輸入框上方。`,queued:`金額全部以千元為單位顯示。`,draft:`旁邊順便放去年的數字對照。`,dictate:`語音輸入`,dictateNote:`將 DictationButton 放入 voice 插槽，即可口述內容並在送出前修改。`,spoken:`幫我找一間會議室，星期五下午有空的。`,row:`自訂底部列`,rowNote:`收音時可將 Dictation 傳入 row 取代底部工具列，並以 uncertain 顯示尚未定稿的辨識字詞。`,heard:`幫我找一間會議室`,uncertain:`，星期五下午有空的`,question:`這段辨識正確嗎？`,remove:`移除`,keep:`保留`,talk:`語音對話`,talkNote:`傳入 onTalk 後，輸入框空白時按鈕會改為啟動語音對話。`,talks:`已開始語音對話。`,grows:`最大行數`,growsNote:`輸入框最多長高至 maxRows，超過後改為垂直捲動。`,disabled:`停用狀態`,closed:`此對話已結束`,attach:`附加檔案`,more:`新增`,upload:`從電腦上傳`,pictures:`選擇圖片`,mention:`標註同事`,compare:`幫我比較這兩份報價單，把差異整理成表格。`,next:`跑完之後幫我補一段簡短摘要，我要轉寄給冠宇。`,long:`我正在準備下週的業務會議。
可以幫我依地區加總上個月的業績，並跟去年同期比較嗎？
北區有兩筆特別大的訂單，我想另外看扣除這兩筆後的數字。
全部請整理成一頁以千元為單位的表格。
另外也幫我想 3 個處長可能會問的問題，各附簡短回答。`},code:{basic:`import { useState } from "react";
import { Composer } from "./ui/composer";

export function Basic() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 640 }}>
      <Composer onSend={setSent} />
      <p style={{ margin: 0, whiteSpace: "pre-wrap" }} aria-live="polite">
        {sent ?? "送出的訊息會顯示在這裡。"}
      </p>
    </div>
  );
}`,"with-tools":`import { AtSign, FileUp, Images, Plus } from "lucide-react";
import { IconButton } from "./ui/button";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";
import { Menu, MenuContent, MenuItem, MenuTrigger } from "./ui/menu";

export function WithTools() {
  return (
    <Composer
      onSend={(text) => console.log(text)}
      tools={
        <Menu>
          <MenuTrigger
            render={
              <IconButton
                label="新增"
                size="small"
                tone="plain"
                tooltipSide="top"
              >
                <Icon icon={Plus} />
              </IconButton>
            }
          />
          <MenuContent align="start" label="新增">
            <MenuItem>
              <Icon icon={FileUp} />
              從電腦上傳
            </MenuItem>
            <MenuItem>
              <Icon icon={Images} />
              選擇圖片
            </MenuItem>
            <MenuItem>
              <Icon icon={AtSign} />
              標註同事
            </MenuItem>
          </MenuContent>
        </Menu>
      }
      style={{ width: 640 }}
    />
  );
}`,"with-files":`import { Paperclip } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { Attachment, AttachmentList } from "./ui/attachment";
import { IconButton } from "./ui/button";
import { Composer } from "./ui/composer";
import { Icon } from "./ui/icon";

interface SentFile {
  readonly name: string;
  readonly bytes: number;
  readonly thumbnail?: string;
}

export function WithFiles() {
  const chooser = useRef<HTMLInputElement>(null);
  const [files, setFiles] = useState<readonly SentFile[]>([
    { name: "澄海科技報價單.pdf", bytes: 184_000 },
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
        defaultValue="幫我比較這兩份報價單，把差異整理成表格。"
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
            label="附加檔案"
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
}`,"with-model":`import { useState } from "react";
import { Composer } from "./ui/composer";
import { ContextMeter } from "./ui/context-meter";
import { ModelPicker } from "./ui/model-picker";

export function WithModel() {
  const [model, setModel] = useState("standard");
  const [effort, setEffort] = useState("medium");
  return (
    <Composer
      onSend={(text) => console.log(text, model, effort)}
      tools={
        <>
          <ModelPicker
            models={[
              { value: "standard", label: "標準", note: "適合日常工作" },
              { value: "fast", label: "快速", note: "簡短問題快速回覆" },
              { value: "deep", label: "深入", note: "適合複雜問題的深度推理" },
            ]}
            model={model}
            onModelChange={setModel}
            efforts={[
              { value: "brief", label: "低" },
              { value: "medium", label: "中" },
              { value: "full", label: "高" },
            ]}
            effort={effort}
            onEffortChange={setEffort}
          />
          <ContextMeter
            align="start"
            used={84_000}
            limit={200_000}
            parts={[
              ["對話紀錄", 52_000],
              ["附件", 32_000],
            ]}
          />
        </>
      }
      style={{ width: 640 }}
    />
  );
}`,"long-text":`import { Composer } from "./ui/composer";

export function LongText() {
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
        defaultValue={
          "我正在準備下週的業務會議。\\n可以幫我依地區加總上個月的業績，並跟去年同期比較嗎？\\n北區有兩筆特別大的訂單，我想另外看扣除這兩筆後的數字。\\n全部請整理成一頁以千元為單位的表格。\\n另外也幫我想 3 個處長可能會問的問題，各附簡短回答。"
        }
        onSend={(text) => console.log(text)}
      />
    </div>
  );
}`,working:`import { useState } from "react";
import { Composer } from "./ui/composer";

export function Working() {
  const [working, setWorking] = useState(true);
  return (
    <Composer
      working={working}
      defaultValue="跑完之後幫我補一段簡短摘要，我要轉寄給冠宇。"
      onSend={() => setWorking(true)}
      onStop={() => setWorking(false)}
      style={{ width: 640 }}
    />
  );
}`,"with-queue":`import { useRef, useState } from "react";
import { Composer } from "./ui/composer";
import { MessageQueue } from "./ui/message-queue";

export function WithQueue() {
  const nextId = useRef(1);
  const [queue, setQueue] = useState([
    { id: "0", text: "金額全部以千元為單位顯示。" },
  ]);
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
        defaultValue="旁邊順便放去年的數字對照。"
        onSend={() => setWorking(true)}
        onQueue={(text) =>
          setQueue([...queue, { id: String(nextId.current++), text }])
        }
        onStop={() => setWorking(false)}
      />
    </div>
  );
}`,"with-dictation":`import { useState } from "react";
import { Composer } from "./ui/composer";
import { Dictation, DictationButton } from "./ui/dictation";

export function WithDictation() {
  const [text, setText] = useState("");
  const [since, setSince] = useState<number>();
  return (
    <Composer
      value={text}
      onValueChange={setText}
      onSend={() => setText("")}
      uncertain={
        since === undefined ? "" : "幫我找一間會議室，星期五下午有空的。"
      }
      voice={<DictationButton onClick={() => setSince(Date.now())} />}
      row={
        since !== undefined && (
          <Dictation
            phase="listening"
            since={since}
            level={0.5}
            onAccept={() => {
              setText(text + "幫我找一間會議室，星期五下午有空的。");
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
}`,"with-row":`import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import { Button } from "./ui/button";
import { Composer } from "./ui/composer";

export function WithRow() {
  const field = useRef<HTMLTextAreaElement>(null);
  const [text, setText] = useState("幫我找一間會議室");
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
      uncertain={asks ? "，星期五下午有空的" : ""}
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
              這段辨識正確嗎？
            </span>
            <Button tone="quiet" size="small" onClick={() => answer(text)}>
              移除
            </Button>
            <Button
              tone="secondary"
              size="small"
              onClick={() => answer(text + "，星期五下午有空的")}
            >
              保留
            </Button>
          </div>
        )
      }
      style={{ width: 640 }}
    />
  );
}`,"with-talk":`import { useState } from "react";
import { Composer } from "./ui/composer";

export function WithTalk() {
  const [talks, setTalks] = useState(false);
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 640 }}>
      <Composer
        onSend={(text) => console.log(text)}
        onTalk={() => setTalks(true)}
      />
      <p style={{ minHeight: "1lh", margin: 0 }} aria-live="polite">
        {talks && "已開始語音對話。"}
      </p>
    </div>
  );
}`,disabled:`import { Composer } from "./ui/composer";

export function Disabled() {
  return (
    <Composer
      disabled
      placeholder="此對話已結束"
      onSend={(text) => console.log(text)}
      style={{ width: 640 }}
    />
  );
}`}};export{e as default};