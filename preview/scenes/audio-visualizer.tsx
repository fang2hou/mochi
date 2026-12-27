import { Scene } from "../src/scene";
import { VoiceWave } from "../src/voice-wave";
import "./audio-visualizer.css";

const lines = 61;
const step = 12;

// Loudest in the middle and never even, like a voice that goes on.
const loudness = Array.from({ length: lines }, (_, index) => {
  const away = Math.abs(index - (lines - 1) / 2) / (lines / 2);
  const own = 0.62 + 0.38 * Math.sin(index * 2.4) * Math.cos(index * 0.9);
  return own * (1 - 0.7 * away ** 1.4);
});

const wave = loudness.map((share, index) => ({
  share,
  delayMs: Math.abs(index - (lines - 1) / 2) * 150 - 9000,
}));

export default function AudioVisualizerScene() {
  return (
    <Scene name="audio-visualizer" ground="gold">
      <VoiceWave
        lines={wave}
        step={step}
        thick={5}
        reach={44}
        quiet={0.35}
        waveMs={3600}
      />
    </Scene>
  );
}
