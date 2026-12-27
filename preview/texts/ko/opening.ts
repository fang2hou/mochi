import {
  createCommand,
  componentsJson,
  listCommand,
  themeImports,
} from "../../../tooling/agent-setup";
import { brand, installCommand, setupCommand } from "../../../tooling/brand";
import { block, repositoryAddress, skillAgents } from "../../src/agent-prompt";
import { perAgent } from "../../src/agent-setup-texts";
import type { FurtherTexts } from "../../src/define-texts";

export default {
  openingTexts: {
    line: "말랑하고 쫀득한 손맛의 React 컴포넌트",
    ground:
      "손끝에 착 붙는 반응과 섬세한 전환, 새 시대의 에이전트 앱을 위한 UI 키트",
    start: "시작하기",
    folder: "컴포넌트 경로 설정",
    folderNote:
      "프로젝트 루트에 components.json을 만들어 컴포넌트가 저장될 폴더를 CLI에 알려 줍니다.",
    add: "컴포넌트 설치",
    addNote: "전체를 한 번에 받거나 필요한 컴포넌트만 골라 설치합니다.",
    theme: "토큰과 기본 스타일 불러오기",
    themeNote:
      "진입점 파일 맨 위에 한 번만 추가하세요. 각 컴포넌트의 CSS는 컴포넌트가 알아서 불러옵니다.",
    dark: "다크 모드 적용",
    darkNote:
      "기본으로 시스템 설정을 따릅니다. 특정 영역만 고정하려면 해당 요소에 dark나 light 클래스를 붙이세요.",
    closing: "말랑쫀득한 손맛이 마음에 드셨다면, 스타 하나가 큰 기쁨이 돼요.",
  },
  agentSetupTexts: {
    title: "코딩 에이전트에게 초기 설정 맡기기",
    lead: "Claude Code나 Codex 같은 코딩 에이전트에 프롬프트 하나만 붙여넣으세요. mochi 설치부터 스킬 추가, shadcn MCP 연결, 빌드 확인까지 알아서 마칩니다.",
    copy: "프롬프트 복사",
    read: "프롬프트 보기",
    promptTitle: "초기 설정 프롬프트",
    close: "닫기",
    byHand: "직접 설정하기",
    agent: "에이전트",
    other: "기타",
    command: "명령어",
    configuration: "설정",
    ask: "이렇게 요청해 보세요",
    skill: "스킬",
    skillText:
      "어떤 컴포넌트를 고르고 어떻게 고쳐 쓸지, 어떤 디자인 규칙을 지킬지 에이전트에게 알려 줍니다.",
    skillNote: perAgent({
      claude: ".claude/skills 폴더에 설치됩니다.",
      codex: ".agents/skills 폴더에 설치됩니다.",
      other: "설치할 에이전트 폴더를 CLI에서 물어봅니다.",
    }),
    skillRequest: "mochi로 설정 페이지 만들어 줘",
    mcpText:
      "shadcn MCP 서버를 연결해 에이전트가 필요한 mochi 컴포넌트를 직접 찾아 설치하게 합니다.",
    mcpNote: perAgent({
      claude:
        ".mcp.json에 기록됩니다. 다음에 Claude Code를 실행할 때 shadcn 서버를 승인해 주세요.",
      codex:
        "전역 설정인 ~/.codex/config.toml에 기록됩니다. Codex를 다시 시작하면 적용됩니다.",
      other:
        "에이전트의 mcpServers 설정(예: Pi라면 .pi/mcp.json)에 아래 내용을 추가하세요. OpenCode처럼 자체 형식을 쓰는 도구는 해당 MCP 문서를 참고하세요.",
    }),
    mcpRequest: `${brand.repository}에서 날짜 선택 컴포넌트 찾아 줘`,
  },
  prompts: ({
    manager,
    claude,
    codex,
    other,
  }) => `이 프로젝트에 mochi를 설정하고 에이전트 스킬과 MCP 서버까지 연결해 주세요.

mochi는 Base UI와 순수 CSS로 만든 React 19 컴포넌트 라이브러리입니다. shadcn CLI가 컴포넌트 소스 파일을 프로젝트 안에 직접 복사합니다.
저장소: ${repositoryAddress}
미리보기: ${brand.site}

기본 규칙
- 먼저 프로젝트 구조를 살펴보고 기존 규칙과 관례를 따르세요.
- 기존 파일이나 설정을 덮어쓰거나 지울 때, 또는 프로젝트 바깥을 건드릴 때는 먼저 물어보세요.
- --overwrite 옵션은 절대 쓰지 마세요. CLI가 덮어쓸지 물으면 아니오를 선택하고 변경 차이를 보여 주세요.
- 아래 명령어는 ${manager} 기준입니다. 프로젝트에 다른 패키지 매니저의 잠금 파일이 있으면 그에 맞춰 명령어를 바꿔 실행하세요(bunx, pnpm dlx, npx). 잠금 파일이 없을 때는 ${manager}이 설치되어 있으면 그대로 쓰고, 설치되어 있지 않으면 현재 환경에서 쓸 수 있는 패키지 매니저를 쓰세요.
- git이 설치되어 있는지 확인하세요.
- 커밋은 만들지 마세요.

1. 프로젝트 환경 확인
mochi는 React 19, TypeScript, 그리고 CSS import를 지원하는 번들러(Vite, Next.js 등)가 필요합니다. 이 폴더에 아직 React 앱이 없다면 먼저 물어본 뒤 아래 명령어로 앱을 만들고 패키지를 설치하세요.
${block(createCommand(manager))}

2. mochi 추가
Tailwind CSS v4를 쓰는 프로젝트라면 A를, 아니라면 B를 따르세요.

A. Tailwind CSS v4를 쓰는 경우
프로젝트 루트에서 아래 명령어를 실행하세요. 스크립트가 컴포넌트를 추가하고, Tailwind를 불러오는 스타일시트와 연결하며, AGENTS.md에 구분 표시가 된 디자인 규칙 블록을 추가합니다. components.json은 없을 때만 새로 만들고, 스크립트 자체 파일은 프로젝트에 남기지 않습니다.
${block(setupCommand(manager, "button"))}
- 기본적으로 페이지의 글꼴, 글자 크기, 스크롤 방식은 그대로 유지됩니다. 새 앱이라면 mochi 스타일을 페이지 전체에 적용할지 먼저 물어보고, 적용하기로 하면 --page를 붙이세요.
- 제가 AGENTS.md나 CLAUDE.md를 수정하지 않기를 원하면 --no-agents를 붙이세요.
- 스크립트가 마지막에 출력하는 안내를 보여 주고, 그 내용을 적용하기 전에 먼저 물어보세요. tokens.css나 base.css를 직접 import하지 마세요.

B. Tailwind CSS v4를 쓰지 않는 경우
프로젝트 루트에 components.json이 없다면 아래 내용으로 만드세요. 컴포넌트는 aliases에 지정한 폴더에 들어갑니다(소스 폴더 구조가 다르면 src/ui를 프로젝트에 맞게 바꾸세요).
${block(componentsJson, "json")}
components.json이 이미 있다면 건드리지 말고, 아래 명령어에 --path src/mochi를 넘긴 뒤 import 경로도 그에 맞춰 바꾸세요.
${block(`${installCommand(manager, "button")} --yes`)}
앱의 진입점 파일(src/main.tsx, Next.js라면 app/layout.tsx)에서 토큰과 기본 스타일을 한 번 불러오세요. Tailwind v3를 쓰는 프로젝트라면 Tailwind 뒤에, 앱 자체 스타일시트보다는 앞에 두어야 합니다.
${block(themeImports, "ts")}

어느 쪽이든 <html>의 lang 속성을 앱 UI 언어에 맞게 지정하세요.

3. 스킬 설치
mochi 스킬이 이미 설치되어 있으면 아래 명령어가 기존 파일을 덮어쓰므로 먼저 물어보세요. 사용 중인 에이전트에 맞는 명령어를 실행하세요.
- Claude Code: ${claude.skill}
- Codex: ${codex.skill}
- 기타 에이전트: ${other.skill} --agent <name> --yes
  <name> 값은 ${skillAgents} 목록에서 확인하세요.

4. shadcn MCP 서버 연결
shadcn MCP 서버는 GitHub에서 mochi를 바로 읽어 오므로 components.json에 별도 레지스트리를 등록할 필요가 없습니다. 이미 shadcn 서버가 설정되어 있다면 그대로 두세요.
- Claude Code: ${claude.mcp}
- Codex: ${codex.mcp}
  이 명령어는 프로젝트 바깥의 ~/.codex/config.toml을 수정하므로 먼저 물어보세요.
- 기타 에이전트: mcpServers 설정 파일을 쓴다면 기존 서버가 지워지지 않게 아래 항목만 합쳐 넣으세요.
${block(other.mcp, "json")}
  OpenCode처럼 다른 설정 형식을 쓰는 도구라면 해당 문서의 안내에 따라 같은 서버를 추가하세요.

5. 동작 확인
- ${listCommand(manager)} 명령어를 실행해 mochi 컴포넌트 목록이 나오는지 확인하세요.
- 3단계에서 안내된 폴더에 SKILL.md가 있는지 확인하세요.
- 타입 검사와 프로덕션 빌드를 실행해 모두 통과하는지 확인하세요.
- MCP 서버를 쓰기 위해 재시작이나 승인이 필요하면 알려 주세요. 이미 켜져 있다면 ${brand.repository}에서 dialog를 조회해 동작을 확인하세요.

작업을 마치면 새로 만들거나 수정한 파일, 건너뛴 항목, 제가 이어서 해야 할 일을 정리해 주세요. 앞으로 mochi로 UI를 만들 때는 항상 mochi 스킬부터 읽으세요.`,
  wallTexts: {
    basics: "기본 컨트롤",
    save: "저장",
    saving: "저장 중",
    saved: "저장됨",
    cancel: "취소",
    remove: "삭제",
    removeTitle: "이 항목을 삭제할까요?",
    removeText: "삭제하면 되돌릴 수 없습니다.",
    removeIt: "삭제",
    mail: "이메일 주소",
    message: "문의 내용",
    messageHint: "무엇을 도와드릴까요?",
    team: "부서",
    teams: ["영업", "재무", "운영", "개발"],
    show: "표시할 열",
    columns: ["담당자", "마감일", "우선순위"],
    period: "기간",
    periods: ["일간", "주간", "월간"],
    badges: ["완료", "진행 중", "대기"],
    checkBox: "체크박스",
    radios: "라디오 그룹",
    switch: "스위치",

    chat: "사내 문서 검색",
    example: "데모",
    question: "유지보수 계약을 해지하려면 며칠 전에 통보해야 하나요?",
    answers: [
      {
        text: "갱신일 최소 60일 전까지 서면으로 통보해야 해요.",
        source: 1,
      },
      {
        text: "기한을 넘기면 같은 조건으로 1년 자동 연장돼요.",
        source: 2,
      },
    ],
    sources: [
      {
        title: "유지보수 표준계약서",
        place: "제8조 계약 기간",
        excerpt:
          "계약을 갱신하지 않으려는 당사자는 만료일 60일 전까지 서면으로 통지하여야 한다.",
      },
      {
        title: "계약 업무 편람",
        place: "12쪽",
        excerpt:
          "기한 내 해지 통지가 없으면 종전과 동일한 조건으로 1년간 자동 연장된다.",
      },
    ],
    draft: "해지 통보서 초안도 써 줄 수 있어요?",
    reply:
      "초안을 작성했어요. “당사는 이번 약정 기간 만료와 함께 유지보수 계약을 종료하고자 합니다.” 발송 주소는 계약서 마지막 쪽에 적혀 있어요.",
    unknown:
      "이 데모는 미리 준비된 답변만 보여 주며 입력한 내용은 브라우저 밖으로 전송되지 않습니다.",
    attach: "파일 첨부",
    scope: "검색 범위",
    scopes: ["계약서", "사내 규정", "회의록"],

    run: "견적서 작성",
    steps: [
      { plan: "문의 내용 확인", result: "200개, 월말 납기" },
      {
        plan: "유사 견적 조회",
        result: "과거 견적 3건 확인",
        detail: "동일 부품 150~300개 수량 기준입니다.",
      },
      {
        plan: "현재 단가 확인",
        result: "개당 14,500원",
        detail: "10월에 개당 14,500원으로 조정되었습니다.",
      },
      { plan: "견적서 초안 생성", result: "견적서.pdf 생성 완료" },
      { plan: "합계 금액 검산", result: "합계 일치 확인" },
    ],
    quote: "견적서.pdf",
    writingQuote: "작성 중",
    runAgain: "다시 실행",

    approval: "견적 도우미",
    approvalState: {
      open: "승인 대기",
      allowed: "발송됨",
      refused: "취소됨",
    },
    ask: "고객에게 이메일로 이 견적서를 보낼까요?",
    mailFacts: [
      ["받는 사람", "윤지혜 과장"],
      ["제목", "요청하신 견적서 전달드립니다"],
      ["첨부", "견적서.pdf"],
      ["합계", "₩2,900,000"],
    ],
    allow: "보내기",
    refuse: "보내지 않기",
    allowed: "이메일 발송됨",
    refused: "발송 취소됨",

    create: "새 에이전트",
    agentName: "이름",
    agentNameValue: "견적 도우미",
    instructions: "지침",
    instructionsValue:
      "고객 문의를 읽고 과거 견적과 최신 단가표를 참고해 유효기간 30일짜리 견적서를 작성합니다. 발송 전에는 반드시 담당 영업 사원의 승인을 받습니다.",
    toolbox: "사용할 도구",
    toolNames: ["문서 검색", "견적서 생성", "이메일 발송", "일정 확인"],
    createIt: "에이전트 만들기",
    creating: "만드는 중",
    created: "생성됨",

    claims: "경비 정산",
    claimList: [
      { title: "부산 출장 KTX 승차권", person: "박지훈", amount: 119600 },
      { title: "전시회 부스 참가비", person: "최유진", amount: 1650000 },
      { title: "직무 교육 수강료", person: "이수빈", amount: 250000 },
      { title: "고객사 저녁 식대", person: "한동현", amount: 148000 },
    ],
    content: "내역",
    state: "상태",
    amount: "금액",
    status: { waiting: "대기", approved: "승인", returned: "반려" },
    money: (value) => `₩${value.toLocaleString("ko-KR")}`,
    chooseAll: "대기 중인 내역 전체 선택",
    choose: (title) => `“${title}” 선택`,
    chosen: (count) => `${count}건 선택됨`,
    approve: "승인",
    approving: "승인 중",
    approved: "승인됨",

    enquiries: "고객 문의",
    enquiriesOf: (count) => `문의 ${count}건`,
    unit: "이번 달",
    change: "12% 증가",
    byMonth: "월별",
    byTeam: "부서별",
    enquiryTeams: ["영업", "고객지원", "재무", "운영"],
    view: "분류 기준",
    byAgent: "AI 처리",
    byPerson: "담당자 처리",

    members: "멤버",
    invite: "초대",
    inviting: "발송 중",
    invited: "초대장 발송됨",
    inviteMail: "초대할 이메일 주소",
    pending: "초대됨",
    roleOf: (name) => `${name}의 권한`,
    roles: { admin: "관리자", editor: "편집자", viewer: "뷰어" },

    settings: "알림",
    finished: "에이전트 작업이 끝나면 알림",
    asked: "승인이 필요할 때 알림",
    digest: "매주 요약 이메일 받기",
    sound: "알림음 재생",
    volume: "음량",

    event: "팀 떡메치기 모임",
    going: (count) => `${count}명 참석`,
    answer: "참석 여부",
    yes: "참석",
    maybe: "미정",
    no: "불참",
    you: "나",
    people: [
      { name: "김서연", team: "디자인" },
      { name: "박지훈", team: "개발" },
      { name: "이수빈", team: "기획" },
      { name: "정우진", team: "디자인" },
      { name: "최유진", team: "홍보" },
      { name: "한동현", team: "개발" },
      { name: "윤하은", team: "디자인" },
      { name: "강민재", team: "기획" },
    ],

    skill: "에이전트 스킬",
    request: "mochi로 설정 페이지 만들어 줘",
    done: [
      "스위치와 레이아웃 컴포넌트 설치",
      "중첩 모서리 토큰으로 카드 스타일 적용",
      "레이블, 포커스 상태, 다크 모드 점검",
    ],
  },
} satisfies FurtherTexts<
  typeof import("../../src/texts") &
    typeof import("../../src/agent-setup-texts") &
    typeof import("../../src/agent-prompt") &
    typeof import("../../src/wall-texts")
>;
