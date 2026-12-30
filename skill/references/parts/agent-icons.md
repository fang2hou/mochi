# agent-icons

Icons for an agent or AI-generated content (`AgentIcon`), subagents (`SubagentIcon`), reasoning (`ThinkingIcon`), and voice conversations (`VoiceIcon`) in custom UI—built-in components include them already. Use `AgentFilledIcon` for an agent without a logo alongside brand logos. Rendered via `Icon`.

Not for: a tool call (`Wrench`), dictation (`Mic`), or star, brain, or robot icons.

```sh
bunx mochi@https://mochi.fang2hou.com/setup.tgz agent-icons
```

Files: `agent-icons.ts`. npm: `lucide-react@^1.91.0`.

## Components

- `AgentIcon`
- `AgentFilledIcon`
- `SubagentIcon`
- `ThinkingIcon`
- `VoiceIcon`

## Sample

```tsx
import { AgentIcon } from "./agent-icons";
import { Button } from "./button";
import { Icon } from "./icon";

<Button tone="ai" leading={<Icon icon={AgentIcon} />}>
  Polish
</Button>;
```
