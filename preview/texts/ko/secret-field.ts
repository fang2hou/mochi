import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    saved: "저장된 상태",
    invalid: "거부됨",
    disabled: "비활성화",
    sizes: "크기",
    key: "API 키",
    save: "저장",
    refused:
      "서버에서 이 키를 거부했습니다. 빠짐없이 복사했는지 확인해 주세요.",
    doNote: "끝 4자리만 보여 주어도 어떤 키인지 구별할 수 있습니다.",
    dontNote: "한 번 저장된 키는 전체 값을 다시 불러오지 않습니다.",
    advice: "권장 사항",
  },
} satisfies FurtherTexts<typeof import("../../demos/secret-field")>;
