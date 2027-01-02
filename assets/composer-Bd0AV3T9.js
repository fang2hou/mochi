var e={texts:{basic:`기본`,withTools:`도구 메뉴 포함`,toolsNote:``,file1:`타래모루 견적서.pdf`,standard:`표준`,standardNote:`일반적인 업무용`,fast:`빠름`,fastNote:`짧은 질문에 즉각 답변`,deep:`심층`,deepNote:`복잡한 업무를 깊이 있게 추론`,brief:`낮음`,medium:`보통`,full:`높음`,sceneNote:`Enter로 전송하고 Shift+Enter로 줄을 바꿉니다. 한글 등 IME 조합 중에 Enter를 눌러도 바로 전송되지 않고 글자만 확정됩니다.`,nothing:`전송한 메시지가 여기에 표시됩니다.`,withFiles:`첨부 파일`,filesNote:`버튼 클릭, 붙여넣기, 드래그 앤 드롭으로 파일을 첨부합니다.`,model:`모델 선택기`,modelNote:`하단 도구 모음에 ModelPicker와 ContextMeter를 함께 배치합니다.`,conversation:`대화 내역`,documents:`첨부 파일`,working:`작업 중 상태`,workingNote:`에이전트가 실행 중일 때는 전송 버튼이 중지 버튼으로 바뀌며, 다음 메시지를 미리 작성해 둘 수 있습니다.`,queue:`전송 대기열`,queueNote:`onQueue를 전달하면 에이전트가 작업하는 동안 후속 메시지를 입력창 위에 쌓아 둘 수 있습니다.`,queued:`금액 단위는 모두 천 원 단위로 맞춰 주세요.`,draft:`옆에 작년 수치도 나란히 넣어 주세요.`,dictate:`음성 입력`,dictateNote:`voice 슬롯에 DictationButton을 넣으면 음성으로 받아쓴 뒤 전송 전에 내용을 다듬을 수 있습니다.`,spoken:`금요일 오후에 비어 있는 회의실 찾아 주세요.`,row:`하단 줄 교체`,rowNote:`듣는 동안 하단 도구 모음을 바꾸려면 row에 Dictation을 전달하고, 아직 확정되지 않은 어절은 uncertain에 넘기세요.`,heard:`금요일 오후에 비어 있는`,uncertain:` 회의실`,question:`내용이 맞나요?`,remove:`지우기`,keep:`유지`,talk:`음성 대화`,talkNote:`입력창이 비어 있을 때 전송 버튼을 누르면 음성 대화가 시작됩니다.`,talks:`음성 대화를 시작했습니다.`,grows:`최대 줄 수`,growsNote:`입력창이 maxRows까지 늘어난 뒤에는 세로로 스크롤됩니다.`,disabled:`비활성화`,closed:`종료된 대화입니다`,attach:`파일 첨부`,more:`추가`,upload:`컴퓨터에서 업로드`,pictures:`이미지 선택`,mention:`동료 멘션`,compare:`두 견적서를 비교해서 차이점을 표로 정리해 주세요.`,next:`끝나면 박지훈 님께 전달할 짧은 요약도 덧붙여 주세요.`,long:`다음 주 영업 회의 자료를 준비하고 있어요.
지난달 권역별 매출 합계를 내고 작년 같은 달과 비교해 주세요.
수도권에 대형 계약 두 건이 있었으니 그걸 제외한 수치도 따로 보고 싶어요.
전체 내용은 천 원 단위로 한 페이지 표에 들어가야 해요.
본부장님이 물어보실 만한 질문 세 가지와 짧은 답변도 함께 뽑아 주세요.`},code:{basic:`import { useState } from "react";
import { Composer } from "./ui/composer";

export function Basic() {
  const [sent, setSent] = useState<string>();
  return (
    <div style={{ display: "grid", gap: "var(--space-5)", width: 640 }}>
      <Composer onSend={setSent} />
      <p style={{ margin: 0, whiteSpace: "pre-wrap" }} aria-live="polite">
        {sent ?? "전송한 메시지가 여기에 표시됩니다."}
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
                label="추가"
                size="small"
                tone="plain"
                tooltipSide="top"
              >
                <Icon icon={Plus} />
              </IconButton>
            }
          />
          <MenuContent align="start" label="추가">
            <MenuItem>
              <Icon icon={FileUp} />
              컴퓨터에서 업로드
            </MenuItem>
            <MenuItem>
              <Icon icon={Images} />
              이미지 선택
            </MenuItem>
            <MenuItem>
              <Icon icon={AtSign} />
              동료 멘션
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
    { name: "타래모루 견적서.pdf", bytes: 184_000 },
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
        defaultValue="두 견적서를 비교해서 차이점을 표로 정리해 주세요."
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
            label="파일 첨부"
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
              { value: "standard", label: "표준", note: "일반적인 업무용" },
              { value: "fast", label: "빠름", note: "짧은 질문에 즉각 답변" },
              {
                value: "deep",
                label: "심층",
                note: "복잡한 업무를 깊이 있게 추론",
              },
            ]}
            model={model}
            onModelChange={setModel}
            efforts={[
              { value: "brief", label: "낮음" },
              { value: "medium", label: "보통" },
              { value: "full", label: "높음" },
            ]}
            effort={effort}
            onEffortChange={setEffort}
          />
          <ContextMeter
            align="start"
            used={84_000}
            limit={200_000}
            parts={[
              ["대화 내역", 52_000],
              ["첨부 파일", 32_000],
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
          "다음 주 영업 회의 자료를 준비하고 있어요.\\n지난달 권역별 매출 합계를 내고 작년 같은 달과 비교해 주세요.\\n수도권에 대형 계약 두 건이 있었으니 그걸 제외한 수치도 따로 보고 싶어요.\\n전체 내용은 천 원 단위로 한 페이지 표에 들어가야 해요.\\n본부장님이 물어보실 만한 질문 세 가지와 짧은 답변도 함께 뽑아 주세요."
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
      defaultValue="끝나면 박지훈 님께 전달할 짧은 요약도 덧붙여 주세요."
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
    { id: "0", text: "금액 단위는 모두 천 원 단위로 맞춰 주세요." },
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
        defaultValue="옆에 작년 수치도 나란히 넣어 주세요."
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
        since === undefined ? "" : "금요일 오후에 비어 있는 회의실 찾아 주세요."
      }
      voice={<DictationButton onClick={() => setSince(Date.now())} />}
      row={
        since !== undefined && (
          <Dictation
            phase="listening"
            since={since}
            level={0.5}
            onAccept={() => {
              setText(text + "금요일 오후에 비어 있는 회의실 찾아 주세요.");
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
  const [text, setText] = useState("금요일 오후에 비어 있는");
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
      uncertain={asks ? " 회의실" : ""}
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
              내용이 맞나요?
            </span>
            <Button tone="quiet" size="small" onClick={() => answer(text)}>
              지우기
            </Button>
            <Button
              tone="secondary"
              size="small"
              onClick={() => answer(text + " 회의실")}
            >
              유지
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
        {talks && "음성 대화를 시작했습니다."}
      </p>
    </div>
  );
}`,disabled:`import { Composer } from "./ui/composer";

export function Disabled() {
  return (
    <Composer
      disabled
      placeholder="종료된 대화입니다"
      onSend={(text) => console.log(text)}
      style={{ width: 640 }}
    />
  );
}`}};export{e as default};