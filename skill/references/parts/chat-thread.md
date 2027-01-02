# chat-thread

Scrolling agent chat container: pins new prompts to the top while replies stream below, auto-follows until the user scrolls up, prepends older messages without scroll jump, and lists the user’s questions in a menu that scrolls to them (`ChatThreadQuestions`).

Not for: a few turns in an already scrolling page (`Conversation` from `message`) or a record list (`list`).

```sh
npx @fang2hou/mochi@latest add chat-thread
```

Files: `chat-thread.tsx`, `chat-thread.css`. Comes with: `button`, `chat-latest`, `chat-scroll`, `icon`, `menu`, `part`, `presence`, `scroll-area`, `spinner`, `text-lines`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ChatThread`: plus the props of `<div>`
  - `children?: ReactNode`: Direct `ChatThreadItem` children representing each message or divider in the conversation.
  - `footer?: ReactNode`: Pinned content below the scroll viewport matching the thread column width, such as prompt suggestions and a `Composer`.
  - `openAt?: ChatThreadStart`: Initial scroll anchor when opening an existing thread: `last-turn`, `end`, or `start`.
  - `autoScroll?: boolean`: Follows incoming content automatically while scrolled to the bottom.
  - `streaming?: boolean`: Indicates active response generation on the scroll-to-bottom button.
  - `onLoadEarlier?: () => void`: Called to fetch older messages when scrolling near the top or pressing the load button. Omit it when no earlier history exists.
  - `loadingEarlier?: boolean`: Shows a loading indicator while older messages are being fetched.
  - `actionsRef?: Ref<ChatThreadActions>`: Ref populated with imperative scroll helpers such as `scrollToEnd` and `scrollToMessage`.
  - `label?: string`: Overrides the default accessible name.
  - `latestLabel?: string`: Overrides the default label of the button that scrolls to the latest message.
  - `earlierLabel?: string`: Overrides the default label of the load earlier messages button.
- `ChatThreadItem`: plus the props of `<div>` and `render`
  - `message: string`: Stable message identifier targeted by `scrollToMessage`, preserved across streaming updates.
  - `startsTurn?: boolean`: Marks a user prompt so sending scrolls it to the top while the response streams beneath it.
- `ChatThreadQuestions`: plus the props of `IconButton`
  - `thread: RefObject<ChatThreadActions | null>`: The `actionsRef` of the `ChatThread` the questions belong to.
  - `questions: readonly ChatQuestion[]`: User questions in thread order, each with the `message` of its `ChatThreadItem`, its `text`, and an optional `heading` such as a date. With fewer than two the button is not shown.
  - `lines?: TextLines`: Maximum visible lines before truncating with an ellipsis (showing full text in a tooltip), or `free` for no limit.
  - `label?: string`: Overrides the default accessible name.

## Types

- `ChatThreadStart`: `"last-turn" | "end" | "start"`
- `ChatThreadActions`: `{ scrollToEnd: () => void; scrollToMessage: (id: string) => boolean; currentMessage: (among: readonly string[]) => string | undefined; keepPosition: () => void }`
- `ChatQuestion`: `{ message: string; text: string; heading?: string }`
- `TextLines`: `number | "free"`

## Sample

```tsx
import { ChatThread, ChatThreadItem } from "./chat-thread";
import { Message, MessageContent } from "./message";

<ChatThread>
  <ChatThreadItem message="question" startsTurn>
    <Message from="user">
      <MessageContent>
        What do I need to register a new supplier?
      </MessageContent>
    </Message>
  </ChatThreadItem>
  <ChatThreadItem message="answer">
    <Message from="agent">
      <MessageContent>
        You need the supplier’s registered name, address, bank details, and a
        contact person. Check the bank details against a statement or an
        invoice.
      </MessageContent>
    </Message>
  </ChatThreadItem>
</ChatThread>;
```
