import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "일본 주소",
    basicNote:
      "150-0001 같은 우편번호를 입력하거나 이름으로 지역을 선택한 뒤, 같은 줄의 정역 바로 뒤에 번지를 이어서 입력합니다.",
    china: "중국 본토 주소",
    chinaNote:
      "기본적으로 우편번호를 요구하지 않으며, “hangzhou”나 “hz”처럼 병음과 첫 글자로도 지역을 찾을 수 있습니다.",
    several: "여러 지역에 걸친 우편번호",
    severalHint: "452-0961로 시험해 보세요",
    severalCodes: "여러 우편번호를 가진 지역",
    severalCodesHint: "北海道, 札幌市, 中央区, 大通西 순서로 선택해 보세요",
    offices: "대형 빌딩 및 사업소 전용 우편번호",
    officesHint: "106-6101로 시험해 보세요",
    filled: "값이 입력된 상태",
    filledNote:
      "선택한 지역을 누르면 해당 단계로 돌아가며, 우편번호와 지역이 서로 맞지 않게 되더라도 한 번 눌러 바로잡을 수 있습니다.",
    invalid: "입력 오류",
    missing: "주소를 입력해 주세요",
    disabled: "비활성화",
    sizes: "크기",
    parts: "구성 요소 자유 배치",
    partsNote:
      "Address 안에서 우편번호, 주소 줄, 건물명 필드를 자유롭게 배치할 수 있습니다.",
    placesOnly: "번지 없는 지역 선택",
    area: "배송 지역",
    codeOnly: "우편번호 단독 입력",
    service: "자체 주소 서비스 연동",
    serviceNote:
      "특정 경로의 하위 지역, 우편번호에 해당하는 지역 및 선택적 검색 결과를 반환하는 함수를 전달합니다.",
    scene: "배송지 입력 폼",
    recipient: "수령인 이름",
    person: "김서연",
    deliverTo: "배송지 주소",
    noAddress: "아직 입력된 주소가 없습니다",
    letter: "우편 표기 미리보기",
    save: "배송지 저장",
    advice: "사용 가이드",
    adviceDo:
      "우편번호를 먼저 입력받게 하고 지역부터 번지까지는 한 줄에 이어서 작성할 수 있게 합니다.",
    adviceDont:
      "도도부현, 시구정촌, 정역을 각각의 선택 상자로 나누고 번지까지 별도 입력란으로 분리하지 않습니다.",
    prefecture: "도도부현",
    city: "시구정촌",
    town: "정역",
    adviceDoCode:
      "우편번호는 하이픈 유무나 반각과 전각 숫자를 가리지 않고 하나의 필드로 입력받아 즉시 주소를 조회합니다.",
    codeHint: "예: 150-0001",
    adviceDontCode:
      "우편번호 입력란을 두 개로 쪼개거나 입력 후 별도의 주소 검색 버튼을 다시 누르게 하지 않습니다.",
    code: "우편번호",
    lookUp: "주소 검색",
  },
} satisfies FurtherTexts<typeof import("../../demos/address-field")>;
