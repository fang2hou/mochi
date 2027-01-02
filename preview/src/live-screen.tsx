import { memo } from "react";
import { ScrollArea } from "../../registry/ui/scroll-area";
import type { ExampleProps } from "./example";
import "./example.css";
import "./live-screen.css";

type LiveScreenProps = Pick<ExampleProps, "of" | "flush" | "ground">;

// A screen as it stands in an app: as high as what holds it, whatever height its code names.
export const LiveScreen = memo(function LiveScreen({
  of: Shown,
  flush = false,
  ground = "surface",
}: LiveScreenProps) {
  return flush ? (
    <div className="pv-live pv-live--whole">
      <Shown />
    </div>
  ) : (
    <ScrollArea className="pv-live">
      <div className="pv-example__stage" data-ground={ground}>
        <Shown />
      </div>
    </ScrollArea>
  );
});
