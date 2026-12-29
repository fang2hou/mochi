# chat-thread

Scrolling agent chat container: pins new prompts to the top while replies stream below, auto-follows until the user scrolls up, and prepends older messages without scroll jump.

Not for: a few turns in an already scrolling page (`Conversation` from `message`) or a record list (`list`).

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz chat-thread
```

Files: `chat-thread.tsx`, `chat-thread.css`. Comes with: `button`, `chat-latest`, `chat-scroll`, `icon`, `part`, `scroll-area`, `spinner`, `ui-text`. npm: `lucide-react@^1.91.0`.

## Components

- `ChatThread`: `children?: ReactNode`, `footer?: ReactNode`, `openAt?: ChatThreadStart`, `autoScroll?: boolean`, `streaming?: boolean`, `onLoadEarlier?: () => void`, `loadingEarlier?: boolean`, `actionsRef?: Ref<ChatThreadActions>`, `label?: string`, `latestLabel?: string`, `earlierLabel?: string`; plus the props of `<div>`
  - `children`: One `ChatThreadItem` for each message or marker, as direct children.
  - `footer`: Below the scrolling part and as wide as its column: suggestions, a `Composer`.
  - `openAt`: Where a saved conversation opens.
  - `autoScroll`: Goes along with the text while the reader is at its end.
  - `streaming`: An answer is on its way; the button back to it says so.
  - `onLoadEarlier`: There are earlier messages: asked for shortly before the reader gets to the first one, and by a button.
- `ChatThreadItem`: `message: string`, `startsTurn?: boolean`; plus the props of `<div>` and `render`
  - `message`: The name of the message, for `toMessage`; it stays the same while an answer is written.
  - `startsTurn`: The reader's own question: once sent, it goes to the top and its answer grows below it.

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
