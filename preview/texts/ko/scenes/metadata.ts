import type { FurtherTexts } from "../../../src/define-texts";

export default {
  texts: {
    when: ["일시", "금요일 오후 6시", "금요일 오후 7시"],
    where: ["장소", "화덕피자집"],
    who: ["인원", "12명"],
  },
} satisfies FurtherTexts<typeof import("../../../scenes/metadata")>;
