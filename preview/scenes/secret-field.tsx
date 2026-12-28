import { Eye, EyeOff } from "lucide-react";
import { IconButton } from "../../registry/ui/button";
import { FieldBox } from "../../registry/ui/field-box";
import { Icon } from "../../registry/ui/icon";
import { Scene, useBeats } from "../src/scene";
import "./secret-field.css";

export default function SecretFieldScene() {
  const beat = useBeats(1300);
  return (
    <Scene name="secret-field" beat={beat} ground="sunken">
      <FieldBox
        size="large"
        trailing={
          <IconButton label="" tone="plain" size="compact" tooltip={false}>
            <Icon icon={beat === 1 ? EyeOff : Eye} />
          </IconButton>
        }
      >
        <span className="ui-field-box__control pv-secret">
          <span>{"•".repeat(10)}</span>
          <span translate="no">wk-7Qx4mN</span>
        </span>
      </FieldBox>
    </Scene>
  );
}
