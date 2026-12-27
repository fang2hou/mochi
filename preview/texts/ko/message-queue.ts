import type { FurtherTexts } from "../../src/define-texts";

export default {
  texts: {
    basic: "기본",
    basicNote:
      "대기 중인 메시지는 내용을 고치거나 지울 수 있고 즉시 보낼 수도 있습니다.",
    scene: "메시지 입력창과 연동",
    sceneNote:
      "Composer에 onQueue를 전달하면 에이전트가 응답하는 동안 보낸 메시지가 입력창 위에 대기합니다.",
    first: "금액 단위는 모두 천 원 단위로 맞춰 주세요.",
    second: "끝나면 박지훈 님께 전달할 짧은 요약도 덧붙여 주세요.",
    draft: "옆에 작년 수치도 나란히 넣어 주세요.",
    sent: "전송됨: ",
  },
} satisfies FurtherTexts<typeof import("../../demos/message-queue")>;
