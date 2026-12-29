import { createRoot } from "react-dom/client";
import { Progress } from "../registry/ui/progress";
import { useReadingBar, useReadingShare } from "../registry/ui/use-reading";
import "../registry/ui/tokens.css";

const parts = [{ id: "begin" }];

function Reading() {
  const share = useReadingShare(parts);
  const bar = useReadingBar(parts);
  return (
    <>
      <Progress label="Read" value={share * 100} fillRef={bar} />
      <div
        id="scroller"
        style={{ position: "relative", height: 500, overflowY: "auto" }}
      >
        <div style={{ height: 120 }} />
        <article style={{ height: 2500 }}>
          <h2 id="begin">Begin</h2>
        </article>
        <div style={{ height: 900 }} />
      </div>
    </>
  );
}

createRoot(document.getElementById("root")!).render(<Reading />);
