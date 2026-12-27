import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: { rooms: ["한강", "남산", "소나무"], seats: ["8석", "4석", "12석"] },
} satisfies FurtherTexts<typeof import("../../../scenes/carousel")>;
