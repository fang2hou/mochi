import { VoiceAvatar } from "../../registry/ui/voice-avatar";
import { Scene } from "../src/scene";
import "./voice-avatar.css";

export default function VoiceAvatarScene() {
  return (
    <Scene name="voice-avatar" ground="desk">
      <VoiceAvatar state="speaking" />
    </Scene>
  );
}
