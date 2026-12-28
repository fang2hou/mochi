import { Plus } from "lucide-react";
import { IconButton } from "../../../registry/ui/button";
import { Composer } from "../../../registry/ui/composer";
import { Icon } from "../../../registry/ui/icon";
import { describePart, yesOrNo } from "../description";

const ignore = () => undefined;

export default describePart({
  component: "Composer",
  code: "<Composer onSend={send} placeholder={placeholder} />",
  root: ".ui-composer__box",
  variants: {
    action: ["send", "stop", "queue", "talk"],
    filled: yesOrNo,
    state: ["rest", "hover", "focus", "disabled"],
  },
  omit: ({ action, filled }) =>
    (action === "queue" && filled === "false") ||
    (["stop", "talk"].includes(action ?? "") && filled === "true"),
  width: 480,
  target: ({ state }) =>
    state === "focus" ? ".ui-textarea__input" : ".ui-field-box",
  about:
    "Where one writes to an agent, with the button that sends, stops, queues or begins to talk.",
  render: ({ action, filled, state }) => (
    <Composer
      value={
        filled === "true" ? "Compare the two quotes and list what differs." : ""
      }
      onSend={ignore}
      onStop={ignore}
      working={action === "stop" || action === "queue"}
      disabled={state === "disabled"}
      {...(action === "queue" && { onQueue: ignore })}
      {...(action === "talk" && { onTalk: ignore })}
      tools={
        <IconButton
          label="Attach"
          tone="quiet"
          size="small"
          tooltip={false}
          disabled={state === "disabled"}
        >
          <Icon icon={Plus} />
        </IconButton>
      }
    />
  ),
  layers: {
    ".ui-textarea__input:placeholder-shown": { text: "placeholder" },
    ".ui-textarea__input:not(:placeholder-shown)": { text: "value" },
    ".ui-composer__tools": { name: "tools", slot: "tools" },
  },
});
