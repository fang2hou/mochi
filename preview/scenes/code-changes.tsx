import { CodeChanges, editsBetween } from "../../registry/ui/code-changes";
import { Scene, useBeats } from "../src/scene";
import "./code-changes.css";

const before = `.tea {
  steep: 9min;
}
`;
const after = `.tea {
  steep: 3min;
}
`;
const changes = [{ id: "steep", edits: editsBetween(before, after) }];

export default function CodeChangesScene() {
  const beat = useBeats(900);
  return (
    <Scene name="code-changes" beat={beat} ground="sunken">
      <div className="pv-steep">
        <CodeChanges code={before} changes={changes} />
      </div>
    </Scene>
  );
}
