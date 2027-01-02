"use client";

import { ArrowDown, TableOfContents } from "lucide-react";
import {
  type ComponentProps,
  type ReactNode,
  type Ref,
  type RefObject,
  useEffect,
  useImperativeHandle,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import { Button, IconButton } from "./button";
import {
  type ChatScroll,
  type ChatThreadStart,
  followChat,
} from "./chat-scroll";
import { type LatestPlace, watchLatestPlace } from "./chat-latest";
import { Icon } from "./icon";
import {
  Menu,
  MenuContent,
  MenuGroup,
  MenuGroupLabel,
  MenuItem,
  MenuTrigger,
} from "./menu";
import { classes, type PartProps, usePart } from "./part";
import { presenceProps, usePresence } from "./presence";
import { ScrollArea } from "./scroll-area";
import { Spinner } from "./spinner";
import { LimitedText, type TextLines } from "./text-lines";
import { useUiText } from "./ui-text";
import "./chat-thread.css";

export type { ChatThreadStart } from "./chat-scroll";

export interface ChatThreadActions {
  // To the last line, and from there on along with the text.
  readonly scrollToEnd: () => void;
  // Brings a message to the top and marks it for a moment. False when it is not in the thread.
  readonly scrollToMessage: (id: string) => boolean;
  // Which of these messages the reader is at: the last one that has come to the top.
  readonly currentMessage: (among: readonly string[]) => string | undefined;
  // Said before a change the reader has asked for in the middle of the text, such as another version of a message:
  // what they are looking at keeps its place, also at the end.
  readonly keepPosition: () => void;
}

export interface ChatThreadProps extends Omit<
  ComponentProps<"div">,
  "children"
> {
  /** Direct `ChatThreadItem` children representing each message or divider in the conversation. */
  readonly children?: ReactNode;
  /**
   * Pinned content below the scroll viewport matching the thread column width, such as prompt suggestions and a
   * `Composer`.
   */
  readonly footer?: ReactNode;
  /** Initial scroll anchor when opening an existing thread: `last-turn`, `end`, or `start`. */
  readonly openAt?: ChatThreadStart;
  /** Follows incoming content automatically while scrolled to the bottom. */
  readonly autoScroll?: boolean;
  /** Indicates active response generation on the scroll-to-bottom button. */
  readonly streaming?: boolean;
  /**
   * Called to fetch older messages when scrolling near the top or pressing the load button. Omit it when no earlier
   * history exists.
   */
  readonly onLoadEarlier?: () => void;
  /** Shows a loading indicator while older messages are being fetched. */
  readonly loadingEarlier?: boolean;
  /** Ref populated with imperative scroll helpers such as `scrollToEnd` and `scrollToMessage`. */
  readonly actionsRef?: Ref<ChatThreadActions>;
  /** Overrides the default accessible name. */
  readonly label?: string;
  /** Overrides the default label of the button that scrolls to the latest message. */
  readonly latestLabel?: string;
  /** Overrides the default label of the load earlier messages button. */
  readonly earlierLabel?: string;
}

// The scrolling conversation. What is new in it is read out by the messages themselves, so the thread stays silent.
// A part that writes into something that has its height already says where, by `data-writing` on what is being written or
// still to be: the view follows the first such place in the last message instead of the end.
// A part that may be higher than the view and asks for something says where, by `data-asking`: the view comes to rest with
// that place in sight, below its `scroll-margin-top`, and stays there whatever the person does in it.
export function ChatThread({
  children,
  footer,
  openAt = "last-turn",
  autoScroll = true,
  streaming = false,
  onLoadEarlier,
  loadingEarlier = false,
  actionsRef,
  label,
  latestLabel,
  earlierLabel,
  className,
  ...rest
}: ChatThreadProps) {
  const text = useUiText(
    {
      ja: {
        thread: "会話",
        latest: "最新のメッセージへ",
        earlier: "以前のメッセージを表示",
      },
      zh: {
        thread: "对话内容",
        latest: "回到最新消息",
        earlier: "显示更早的消息",
      },
      "zh-Hant": {
        thread: "對話內容",
        latest: "回到最新訊息",
        earlier: "顯示較早的訊息",
      },
      ko: {
        thread: "대화 내용",
        latest: "최신 메시지로 이동",
        earlier: "이전 대화 보기",
      },
      fr: {
        thread: "Conversation",
        latest: "Dernier message",
        earlier: "Messages précédents",
      },
      en: {
        thread: "Conversation",
        latest: "Latest message",
        earlier: "Load earlier messages",
      },
    },
    { thread: label, latest: latestLabel, earlier: earlierLabel },
  );
  const view = useRef<HTMLDivElement>(null);
  const column = useRef<HTMLDivElement>(null);
  const room = useRef<HTMLDivElement>(null);
  const scroll = useRef<ChatScroll>(undefined);
  const latest = useRef<HTMLDivElement>(null);
  const [away, setAway] = useState(false);
  // None while somebody works in the thread or no place is free of controls.
  const [place, setPlace] = useState<LatestPlace>();
  const isShown = away && place !== undefined;
  const wish = useRef({ openAt, autoScroll });
  useLayoutEffect(() => {
    wish.current = { openAt, autoScroll };
  });
  useLayoutEffect(() => {
    if (!view.current || !column.current || !room.current) return undefined;
    const chat = followChat({
      view: view.current,
      column: column.current,
      room: room.current,
      openAt: wish.current.openAt,
      follows: () => wish.current.autoScroll,
      onAway: setAway,
    });
    scroll.current = chat;
    return chat.stop;
  }, []);
  useLayoutEffect(() => {
    if (!away || !view.current || !column.current || !latest.current)
      return undefined;
    return watchLatestPlace({
      view: view.current,
      column: column.current,
      button: () => latest.current?.querySelector("button"),
      onPlace: setPlace,
    });
  }, [away]);
  useEffect(() => {
    if (streaming) scroll.current?.begin();
  }, [streaming]);
  useImperativeHandle(
    actionsRef,
    () => ({
      scrollToEnd: () => scroll.current?.toEnd(),
      scrollToMessage: (id) => scroll.current?.toMessage(id) ?? false,
      currentMessage: (among) => scroll.current?.currentAmong(among),
      keepPosition: () => scroll.current?.stay(),
    }),
    [],
  );
  return (
    <div {...rest} className={classes("ui-chat-thread", className)}>
      <div className="ui-chat-thread__stage">
        <ScrollArea
          viewportRef={view}
          className="ui-chat-thread__scroll"
          viewportClassName="ui-chat-thread__view"
          viewportProps={{
            role: "region",
            "aria-label": text.thread,
            tabIndex: 0,
          }}
        >
          <div ref={column} className="ui-chat-thread__column">
            {onLoadEarlier !== undefined && (
              <Earlier
                view={view}
                column={column}
                loading={loadingEarlier}
                onLoad={onLoadEarlier}
              >
                {text.earlier}
              </Earlier>
            )}
            {children}
          </div>
          <div ref={room} className="ui-chat-thread__room" />
        </ScrollArea>
        <div
          // Elsewhere it comes up anew and does not cross what lies between.
          key={place ?? "center"}
          ref={latest}
          className="ui-chat-thread__latest"
          data-place={place}
          data-shown={isShown || undefined}
          inert={!isShown}
        >
          <Button
            tone="surface"
            size="small"
            leading={streaming ? <Spinner /> : <Icon icon={ArrowDown} />}
            onClick={() => {
              scroll.current?.toEnd();
              view.current?.focus({ preventScroll: true });
            }}
          >
            {text.latest}
          </Button>
        </div>
      </div>
      {footer !== undefined && (
        <div className="ui-chat-thread__foot">{footer}</div>
      )}
    </div>
  );
}

interface EarlierProps {
  readonly view: RefObject<HTMLElement | null>;
  readonly column: RefObject<HTMLElement | null>;
  readonly loading: boolean;
  readonly onLoad: () => void;
  readonly children: ReactNode;
}

function Earlier({ view, column, loading, onLoad, children }: EarlierProps) {
  const row = useRef<HTMLDivElement>(null);
  const asked = useRef<string>(undefined);
  const load = useRef(onLoad);
  useLayoutEffect(() => {
    load.current = onLoad;
  });
  // The first message tells whether the last request has brought anything; if not, only the button asks again.
  useEffect(() => {
    if (loading || row.current === null) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        const first =
          column.current?.querySelector<HTMLElement>("[data-message]")?.dataset[
            "message"
          ];
        if (entry?.isIntersecting !== true || first === asked.current) return;
        asked.current = first;
        load.current();
      },
      { root: view.current, rootMargin: "400px 0px 0px" },
    );
    observer.observe(row.current);
    return () => observer.disconnect();
  }, [loading, view, column]);
  // It goes once there is nothing earlier, and the focus must not go with it.
  useLayoutEffect(() => {
    const own = row.current;
    const frame = view.current;
    return () => {
      if (own?.contains(document.activeElement))
        frame?.focus({ preventScroll: true });
    };
  }, [view]);
  return (
    <div ref={row} className="ui-chat-thread__earlier">
      <Button
        tone="plain"
        size="compact"
        leading={loading ? <Spinner size={14} /> : undefined}
        disabled={loading}
        focusableWhenDisabled
        aria-busy={loading || undefined}
        onClick={onLoad}
      >
        {children}
      </Button>
    </div>
  );
}

export interface ChatThreadItemProps extends Omit<PartProps<"div">, "id"> {
  /** Stable message identifier targeted by `scrollToMessage`, preserved across streaming updates. */
  readonly message: string;
  /** Marks a user prompt so sending scrolls it to the top while the response streams beneath it. */
  readonly startsTurn?: boolean;
}

// Around each message and marker. All of them are laid out: with `content-visibility` the heights would be guesses that
// turn real while a finger scrolls past.
export function ChatThreadItem({
  message,
  startsTurn = false,
  ...rest
}: ChatThreadItemProps) {
  const props = {
    ...rest,
    "data-message": message,
    "data-starts-turn": startsTurn || undefined,
  };
  return usePart("div", "ui-chat-thread__item", props);
}

export interface ChatQuestion {
  // The `message` of its `ChatThreadItem`.
  readonly message: string;
  readonly text: string;
  // Stands above it where a part of the conversation begins, such as a day.
  readonly heading?: string;
}

export type ChatThreadQuestionsProps = Omit<
  ComponentProps<typeof IconButton>,
  "label" | "children"
> & {
  /** The `actionsRef` of the `ChatThread` the questions belong to. */
  readonly thread: RefObject<ChatThreadActions | null>;
  /**
   * User questions in thread order, each with the `message` of its `ChatThreadItem`, its `text`, and an optional
   * `heading` such as a date. With fewer than two the button is not shown.
   */
  readonly questions: readonly ChatQuestion[];
  /**
   * Maximum visible lines before truncating with an ellipsis (showing full text in a tooltip), or `free` for no limit.
   */
  readonly lines?: TextLines;
  /** Overrides the default accessible name. */
  readonly label?: string;
};

function parted(
  questions: readonly ChatQuestion[],
): readonly (readonly ChatQuestion[])[] {
  const parts: ChatQuestion[][] = [];
  for (const question of questions) {
    const last = parts.at(-1);
    if (last === undefined || question.heading !== undefined)
      parts.push([question]);
    else last.push(question);
  }
  return parts;
}

// The menu begins at the question one is at, which a long one would otherwise hide.
function showInMenu(item: HTMLElement | null) {
  requestAnimationFrame(() => {
    item?.focus({ preventScroll: true });
    item?.scrollIntoView({ block: "nearest" });
  });
}

// A button for the head of a conversation: everything one has asked, and a press goes there.
export function ChatThreadQuestions({
  thread,
  questions,
  lines = 2,
  label,
  ...rest
}: ChatThreadQuestionsProps) {
  const text = useUiText(
    {
      ja: { label: "質問の一覧" },
      zh: { label: "提问目录" },
      "zh-Hant": { label: "提問目錄" },
      ko: { label: "질문 목록" },
      fr: { label: "Vos questions" },
      en: { label: "Your questions" },
    },
    { label },
  );
  const [current, setCurrent] = useState<string>();
  const chosen = useRef<string>(undefined);
  const { mounted, closing } = usePresence(
    questions.length > 1,
    "--duration-screen",
  );
  if (!mounted) return null;
  return (
    <span className="ui-chat-questions__place" {...presenceProps(closing)}>
      {/* The menu gives the focus back as it closes, and only then can the message take it. */}
      <Menu
        onOpenChange={(open) => {
          if (!open) return;
          const ids = questions.map(({ message }) => message);
          setCurrent(thread.current?.currentMessage(ids));
        }}
        onOpenChangeComplete={(open) => {
          if (open || chosen.current === undefined) return;
          thread.current?.scrollToMessage(chosen.current);
          chosen.current = undefined;
        }}
      >
        <MenuTrigger
          render={
            <IconButton tone="plain" {...rest} label={text.label}>
              <Icon icon={TableOfContents} size={20} />
            </IconButton>
          }
        />
        <MenuContent label={text.label} className="ui-chat-questions">
          {parted(questions).map((part) => (
            <MenuGroup key={part[0]?.message}>
              {part[0]?.heading !== undefined && (
                <MenuGroupLabel>{part[0].heading}</MenuGroupLabel>
              )}
              {part.map(({ message, text: question }) => {
                const isCurrent = message === current;
                return (
                  <MenuItem
                    key={message}
                    ref={isCurrent ? showInMenu : undefined}
                    aria-current={isCurrent ? "location" : undefined}
                    className="ui-chat-questions__item"
                    onClick={() => {
                      chosen.current = message;
                    }}
                  >
                    <LimitedText lines={lines}>
                      <span>{question}</span>
                    </LimitedText>
                  </MenuItem>
                );
              })}
            </MenuGroup>
          ))}
        </MenuContent>
      </Menu>
    </span>
  );
}
