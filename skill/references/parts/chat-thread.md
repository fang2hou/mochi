# chat-thread

Scrolling agent chat container: pins new prompts to the top while replies stream below, auto-follows until the user scrolls up, and prepends older messages without scroll jump.

Not for: a few turns in an already scrolling page (`Conversation` from `message`) or a record list (`list`).

```sh
npx @fang2hou/mochi@latest add chat-thread
```

Files: `chat-thread.tsx`, `chat-thread.css`. Comes with: `button`, `chat-latest`, `chat-scroll`, `icon`, `part`, `scroll-area`, `spinner`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ChatThread`: plus the props of `<div>`
  - `children?: ReactNode`: One `ChatThreadItem` for each message or marker, each as a direct child.
  - `footer?: ReactNode`: Below the part that scrolls and as wide as its column, such as suggestions and a `Composer`.
  - `openAt?: ChatThreadStart`: Where a saved conversation opens: at the `last-turn`, at its `end` or at its `start`.
  - `autoScroll?: boolean`: Keeps the newest text in view while the reader is at its end.
  - `streaming?: boolean`: Says that an answer is on its way, on the button that leads back to the end.
  - `onLoadEarlier?: () => void`: Called to load earlier messages, shortly before the reader gets to the first one or by a button. Without it there are none.
  - `loadingEarlier?: boolean`: Shows that earlier messages are on their way.
  - `actionsRef?: Ref<ChatThreadActions>`: Takes the functions that move the thread from outside, such as `scrollToEnd` and `scrollToMessage`.
  - `label?: string`: Its name for a screen reader, in place of the built-in one.
  - `latestLabel?: string`: Your own words for the button that leads to the newest message.
  - `earlierLabel?: string`: Your own words for the button that loads earlier messages.
- `ChatThreadItem`: plus the props of `<div>` and `render`
  - `message: string`: The id of the message, for `scrollToMessage`. It stays the same while an answer is written.
  - `startsTurn?: boolean`: Marks the reader's own question: once sent, it goes to the top and its answer grows below it.

## Types

- `ChatThreadStart`: `"last-turn" | "end" | "start"`
- `ChatThreadActions`: `{ scrollToEnd: () => void; scrollToMessage: (id: string) => boolean; keepPosition: () => void }`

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
