import { Badge } from "../../registry/ui/badge";
import { Surface } from "../../registry/ui/surface";
import { Scene, useBeats } from "../src/scene";
import "./api-reference.css";

export default function ApiReferenceScene() {
  const beat = useBeats(420, 500);
  return (
    <Scene name="api-reference" beat={beat} ground="sunken">
      <Surface radius="section" className="pv-endpoint">
        <code className="pv-endpoint__path">
          <b>POST</b> /invoices
        </code>
        <div className="pv-endpoint__answer">
          <Badge tone="success">201 Created</Badge>
          <code className="pv-endpoint__made">
            <span>&quot;id&quot;: </span>
            <b>&quot;inv_4K2&quot;</b>
            <br />
            <span>&quot;status&quot;: </span>
            <b>&quot;draft&quot;</b>
          </code>
        </div>
      </Surface>
    </Scene>
  );
}
