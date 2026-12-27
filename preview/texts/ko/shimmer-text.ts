import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote: "",
    grounds: "서피스별 표현",
    groundsNote:
      "밝은 서피스와 어두운 서피스 모두에 맞춰 빛의 대비가 자동으로 조절됩니다.",
    quiet: "차분한 텍스트",
    dark: "어두운 배경",
    thinking: "생각하는 중",
    reading: "파일 읽는 중",
    writing: "답변 작성 중",
    checking: "수치 확인 중",
    lines: "여러 줄 텍스트",
    linesNote: "여러 줄에 하나의 빛줄기가 한꺼번에 흘러갑니다.",
    paragraph:
      "지난주 회의록과 영업팀에서 받은 견적서 세 건을 대조하고 있습니다. 차이가 큰 항목을 먼저 정리한 뒤 전체 목록을 이어서 보여 드립니다.",
    large: "큰 제목",
    heading: "다음 분기 예산안 작성 중",
    slow: "속도 조절",
    wide: "넓은 빛줄기",
    colour: "색상 지정",
    cssNote: "컴포넌트나 상위 컨테이너에 CSS 변수를 지정하세요.",
    end: "작업 완료",
    endNote:
      "작업이 끝나면 반짝임이 서서히 사라지며, 동작 줄이기 설정이 켜져 있으면 처음부터 움직이지 않습니다.",
    comparing: "견적서 비교 중",
    compared: "견적서 비교 완료",
    start: "다시 재생",
    stop: "중지",
  },
} satisfies FurtherTexts<typeof import("../../demos/shimmer-text")>;
