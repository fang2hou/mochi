import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "일본 주소",
    basicNote:
      "150-0001을 입력하거나 목록에서 지역을 선택하면 이어서 번지와 건물명을 입력할 수 있습니다.",
    china: "중국 본토 주소",
    chinaNote: "“hangzhou”나 “hz”처럼 병음과 첫 글자로도 검색할 수 있습니다.",
    several: "여러 지역에 걸친 우편번호",
    severalHint: "619-0214로 시험해 보세요",
    filled: "값이 입력된 상태",
    filledNote:
      "선택한 지역을 누르면 해당 단계로 돌아가며, 다른 항목을 고르기 전까지 뒷부분 주소는 유지됩니다.",
    invalid: "입력 오류",
    missing: "주소를 입력해 주세요",
    disabled: "비활성화",
    sizes: "크기",
    service: "자체 주소 데이터 연동",
    serviceNote:
      "컴포넌트는 주소 데이터를 내장하지 않으므로 하위 지역, 우편번호 해당 지역 및 선택적 검색 결과를 반환하는 함수를 전달합니다.",
    scene: "배송지 입력 폼",
    recipient: "수령인 이름",
    person: "김서연",
    deliverTo: "배송지 주소",
    noAddress: "아직 입력된 주소가 없습니다",
    save: "배송지 저장",
    advice: "사용 가이드",
    adviceDo:
      "전체 주소를 하나의 필드로 묶어 직접 입력, 붙여넣기, 단계별 선택을 모두 지원합니다.",
    adviceDont:
      "도도부현, 시구정촌, 정역을 별도의 선택 상자로 나누면 긴 목록을 세 번이나 거쳐야 합니다.",
    prefecture: "도도부현",
    city: "시구정촌",
    town: "정역",
    adviceDoCode:
      "우편번호 마지막 자리를 입력하는 즉시 주소를 자동으로 조회합니다.",
    codeHint: "예: 150-0001",
    adviceDontCode:
      "우편번호를 입력한 뒤 별도의 검색 버튼을 다시 누르게 하지 않습니다.",
    code: "우편번호",
    lookUp: "주소 검색",
  },
} satisfies FurtherTexts<typeof import("../../demos/address-field")>;
