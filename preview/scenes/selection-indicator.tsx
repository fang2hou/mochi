import { LayoutGrid, List } from "lucide-react";
import { SelectionIndicator } from "../../registry/ui/selection-indicator";
import { Scene, useBeats } from "../src/scene";
import "./selection-indicator.css";

export default function SelectionIndicatorScene() {
  const beat = useBeats(1000);
  return (
    <Scene name="selection-indicator" beat={beat}>
      <div className="pv-views">
        <SelectionIndicator />
        <span data-selected={beat === 0 ? "" : undefined}>
          <LayoutGrid size={40} strokeWidth={1.75} />
        </span>
        <span data-selected={beat === 1 ? "" : undefined}>
          <List size={40} strokeWidth={1.75} />
        </span>
      </div>
    </Scene>
  );
}
