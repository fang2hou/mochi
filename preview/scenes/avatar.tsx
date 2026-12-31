import { Avatar } from "../../registry/ui/avatar";
import type { MochiFace } from "../../registry/ui/avatar-mochi";
import { Scene, useBeats } from "../src/scene";
import "./avatar.css";

const above = [
  "kinako",
  "yuzu",
  "sesame",
  "sakura",
  "mugwort",
  "plain",
] as const;
const left = ["mandarin", "chocolate"] as const;
const right = ["matcha", "red-bean"] as const;
const below = [
  "plain",
  "mugwort",
  "chestnut",
  "kinako",
  "sakura",
  "sesame",
] as const;

function Row({ faces }: { readonly faces: readonly MochiFace[] }) {
  return faces.map((face) => <Avatar key={face} size="large" face={face} />);
}

export default function AvatarScene() {
  const beat = useBeats(620);
  return (
    <Scene name="avatar" beat={beat}>
      <div className="pv-team">
        <div>
          <Row faces={above} />
        </div>
        <div>
          <Row faces={left} />
          <Avatar size="large" face="strawberry" className="pv-team__one" />
          <Row faces={right} />
        </div>
        <div>
          <Row faces={below} />
        </div>
      </div>
    </Scene>
  );
}
