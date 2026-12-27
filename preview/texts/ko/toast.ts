import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    promise: "Promise 연동",
    summarise: "요약하기",
    stack: "Provider 없이 사용",
    stackNote:
      "ToastStack은 단독으로 쓸 수도 있고 상위 Provider의 스택에 합쳐질 수도 있습니다.",
    imperativeNote:
      "포인터를 올리면 타이머가 멈추며, 오른쪽이나 아래로 밀어서 닫을 수 있습니다.",
    declarative: "제어 모드",
    declarativeNote:
      "렌더링되는 동안 화면에 계속 남아 있어 연결 끊김처럼 유지해야 하는 오류 알림에 잘 맞습니다.",
    copied: "링크를 복사했습니다",
    oneLine: "한 줄 알림",
    sharedTitle: "회의록을 공유했습니다",
    sharedText:
      "참석자 6명에게 메일로 알림을 보냈습니다. 열람 권한은 회의 설정에서 관리할 수 있습니다.",
    withTitle: "제목 포함",
    several: "여러 개 표시",
    added: (count) => `할 일 ${count}개를 추가했습니다`,
    success: "성공",
    failure: "오류",
    saved: "변경 사항을 저장했습니다",
    notSaved: "저장하지 못했습니다",
    offline: "오프라인 상태입니다. 네트워크 연결을 확인해 주세요.",
    action: "실행 버튼 포함",
    removed: "“2분기 채용 계획”을 삭제했습니다",
    undo: "실행 취소",
    restored: "복원했습니다",
    withUndo: "삭제 후 실행 취소",
    writing: "요약 작성 중…",
    written: "요약이 준비되었습니다",
    notWritten: "요약을 작성하지 못했습니다",
    clear: "오류 지우기",
    raise: "오류 발생시키기",
    retry: "다시 시도",
    listFailed: "체크리스트를 업데이트하지 못했습니다",
    recordingError: "녹음 오류",
    micFailed: "녹음을 시작할 수 없습니다. 마이크 권한을 확인해 주세요.",
  },
} satisfies FurtherTexts<typeof import("../../demos/toast")>;
