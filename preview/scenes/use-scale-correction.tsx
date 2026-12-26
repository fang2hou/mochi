import { Scene, useBeats } from "../src/scene";
import "./use-scale-correction.css";

export default function UseScaleCorrectionScene() {
  const beat = useBeats(1300);
  return (
    <Scene name="use-scale-correction" beat={beat} ground="desk">
      <div className="pv-growing">
        <i />
      </div>
    </Scene>
  );
}
