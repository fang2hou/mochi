import type { MochiFace } from "../../registry/ui/avatar-mochi";

export const meetingFaces = {
  me: "plain",
  a: "strawberry",
  b: "matcha",
  c: "sesame",
  far: "yuzu",
} as const satisfies Record<string, MochiFace>;
