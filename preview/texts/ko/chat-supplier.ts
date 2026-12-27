import type { FurtherTexts } from "../../src/define-texts";

export default {
  supplierTexts: {
    title: "협력사 등록",
    note: "에이전트가 서류 세 장에서 36개 항목을 채웁니다. 판단이 필요한 다섯 개 항목만 확인하면 됩니다.",
    ask: "이 서류들로 솔내제지 협력사 등록 양식 좀 채워 주세요",
    sections: [
      {
        title: "기업 정보",
        fields: [
          {
            id: "name",
            label: "법인명",
            value: "주식회사 솔내제지",
            document: "certificate",
          },
          {
            id: "trade",
            label: "상호",
            value: "솔내제지",
            document: "contract",
          },
          {
            id: "form",
            label: "법인 구분",
            value: "주식회사",
            document: "certificate",
          },
          {
            id: "register",
            label: "법인등록번호",
            value: "130111-0429187",
            document: "certificate",
          },
          {
            id: "founded",
            label: "설립일",
            value: "2009년 4월 3일",
            document: "certificate",
          },
          {
            id: "state",
            label: "시도",
            value: "경기도",
            document: "certificate",
          },
          {
            id: "business",
            label: "취급 품목",
            value: "제지 및 포장재",
            document: "contract",
          },
          {
            id: "website",
            label: "웹사이트",
            value: "solnaepaper.example",
            document: "contract",
          },
        ],
      },
      {
        title: "주소 및 연락처",
        fields: [
          {
            id: "country",
            label: "국가",
            value: "대한민국",
            document: "certificate",
          },
          {
            id: "street",
            label: "도로명 주소",
            value: "산업로 215",
            document: "certificate",
            before: "창업로 88",
            ask: {
              flag: "변경됨",
              why: "6월에 이전했습니다. 2023년 등록 정보에는 이전 주소로 남아 있습니다.",
            },
          },
          {
            id: "city",
            label: "시군구",
            value: "수원시 영통구",
            document: "certificate",
          },
          {
            id: "zip",
            label: "우편번호",
            value: "16229",
            document: "certificate",
          },
          {
            id: "phone",
            label: "대표 전화",
            value: "031-555-0148",
            document: "contract",
            ask: {
              flag: "불일치",
              why: "계약서 표와 바닥글의 끝자리 숫자가 서로 다릅니다. 어느 쪽이 맞나요?",
              readings: [
                { value: "031-555-0148", note: "계약서 표" },
                { value: "031-555-0143", note: "계약서 바닥글" },
              ],
            },
          },
          {
            id: "mail",
            label: "대표 이메일",
            value: "office@solnaepaper.example",
            document: "contract",
          },
        ],
      },
      {
        title: "담당자",
        fields: [
          {
            id: "contact",
            label: "담당자명",
            value: "정수연",
            document: "contract",
            before: "이민호",
            ask: {
              flag: "변경됨",
              why: "새 계약서에는 정수연 님이 서명했습니다. 이전 담당자는 이민호 님이었습니다.",
            },
          },
          {
            id: "role",
            label: "직책",
            value: "영업관리 매니저",
            document: "contract",
          },
          {
            id: "direct",
            label: "직통 전화",
            value: "031-555-0178",
            document: "contract",
          },
          {
            id: "contactMail",
            label: "이메일",
            value: "sy.jung@solnaepaper.example",
            document: "contract",
          },
          {
            id: "orders",
            label: "발주 이메일",
            value: "orders@solnaepaper.example",
            document: "contract",
          },
        ],
      },
      {
        title: "세무 정보",
        fields: [
          {
            id: "tax",
            label: "사업자등록번호",
            value: "125-81-48276",
            document: "certificate",
          },
          { id: "w9", label: "사업자등록증 사본", value: "제출됨" },
          { id: "exempt", label: "부가세 면세", value: "해당 없음" },
          { id: "report", label: "원천징수 대상", value: "해당 없음" },
        ],
      },
      {
        title: "정산 계좌",
        fields: [
          { id: "bank", label: "은행명", value: "한울은행", document: "bank" },
          {
            id: "routing",
            label: "지점 코드",
            value: "094-118",
            document: "bank",
          },
          {
            id: "kind",
            label: "예금 종류",
            value: "보통예금",
            document: "bank",
          },
          {
            id: "account",
            label: "계좌번호",
            value: "447-109265-81",
            document: "bank",
            before: "220-853107-42",
            ask: {
              flag: "변경됨",
              why: "지금까지 입금하던 계좌와 다릅니다. 승인하기 전에 기존에 알고 있던 연락처로 직접 전화해 확인하세요.",
            },
          },
          {
            id: "holder",
            label: "예금주",
            value: "주식회사 솔내제지",
            document: "bank",
          },
          {
            id: "since",
            label: "적용 시작일",
            value: "2027년 1월 1일",
            document: "bank",
          },
        ],
      },
      {
        title: "거래 조건",
        fields: [
          {
            id: "currency",
            label: "결제 통화",
            value: "원화",
            document: "contract",
          },
          {
            id: "terms",
            label: "결제 기한",
            value: "30일",
            document: "contract",
            ask: {
              flag: "불일치",
              why: "계약서에는 30일로 되어 있으나 최근 이메일에서는 45일을 제안했습니다.",
              readings: [
                { value: "30일", note: "계약서 기준" },
                { value: "45일", note: "이메일 기준" },
              ],
            },
          },
          {
            id: "method",
            label: "결제 수단",
            value: "계좌 이체",
            document: "contract",
          },
          {
            id: "freight",
            label: "배송비",
            value: "500,000원 이상 무료",
            document: "contract",
          },
          {
            id: "start",
            label: "계약 시작일",
            value: "2027년 1월 1일",
            document: "contract",
          },
          {
            id: "renewal",
            label: "갱신 주기",
            value: "1년",
            document: "contract",
          },
          { id: "owner", label: "담당 부서", value: "구매팀" },
        ],
      },
    ],
    papers: [
      {
        id: "certificate",
        name: "등록증명서",
        heading: "법인등록증명서",
        issuer: "상업등기소",
        intro: "등기 기록에 따라 아래 사항을 증명합니다.",
        rows: [
          ["name", "법인명"],
          ["form", "법인 구분"],
          ["register", "법인등록번호"],
          ["founded", "설립 연월일"],
          ["state", "시도"],
          ["street", "본점 소재지"],
          ["city", "시군구"],
          ["zip", "우편번호"],
          ["country", "국가"],
          ["tax", "사업자등록번호"],
        ],
        again: ["tax", "125-81-43276"],
        foot: "발급일 2026년 11월 30일",
      },
      {
        id: "bank",
        name: "계좌 확인서",
        heading: "계좌 개설 확인서",
        issuer: "한울은행",
        intro: "아래 계좌가 당행에 개설되어 있음을 확인합니다.",
        rows: [
          ["holder", "예금주"],
          ["bank", "은행명"],
          ["routing", "지점 코드"],
          ["kind", "예금 종류"],
          ["account", "계좌번호"],
          ["since", "정산 적용일"],
        ],
        foot: "2026년 12월 8일",
      },
      {
        id: "contract",
        name: "계약서",
        heading: "물품 공급 계약서",
        issuer: "솔내제지",
        intro: "양 당사자는 아래 조건으로 공급 계약을 체결한다.",
        rows: [
          ["trade", "공급사"],
          ["business", "공급 품목"],
          ["contact", "담당자"],
          ["role", "직책"],
          ["direct", "직통 전화"],
          ["contactMail", "이메일"],
          ["orders", "발주처"],
          ["mail", "대표 이메일"],
          ["website", "웹사이트"],
          ["currency", "결제 통화"],
          ["terms", "결제 기한"],
          ["method", "결제 수단"],
          ["freight", "배송 조건"],
          ["start", "계약 시작일"],
          ["renewal", "갱신 주기"],
          ["phone", "대표 전화"],
        ],
        again: ["phone", "031-555-0143"],
        foot: "체결일 2026년 12월 14일",
      },
    ],
    certain: (count) => `나머지 ${count}개 항목은 서류 내용과 일치합니다`,
    count: (count) => `${count}개 항목`,
    overview: "전체 양식 보기",
    register: "솔내제지 등록하기",
    registering: "등록 중",
    registerNote: "협력사를 생성하고 새 계좌 정보를 회계팀에 승인 요청합니다.",
    registered: "등록 완료",
    rejected: "등록 보류",
    rejectedNote:
      "국세청 사업자 명단에서 확인할 수 없는 사업자등록번호라 저장되지 않았습니다.",
    rejectedAsk: {
      flag: "반려됨",
      why: "국세청에 이 번호로 등록된 사업자가 없습니다. 같은 증명서의 바닥글에는 표의 8이 3으로 인쇄되어 있습니다.",
      readings: [
        {
          value: "125-81-43276",
          note: "조회됨, 주식회사 솔내제지",
          source: "증명서 바닥글",
          fits: true,
        },
        {
          value: "125-81-48276",
          note: "조회 결과 없음",
          source: "증명서 표",
          fits: false,
        },
      ],
    },
    scripts: {
      "이 서류들로 솔내제지 협력사 등록 양식 좀 채워 주세요": {
        sends: [
          { name: "certificate.pdf", bytes: 412000 },
          { name: "bank-letter.pdf", bytes: 158000 },
          { name: "supply-agreement.pdf", bytes: 1240000 },
        ],
        steps: [
          { plan: "서류 3건 읽는 중", result: "서류 3건 인식 완료", ms: 1800 },
          {
            plan: "기존 거래 이력 찾는 중",
            result: "2023년 등록 이력 확인",
            detail: "솔내제지는 2024년 봄까지 거래하던 협력사입니다.",
            ms: 1400,
          },
          {
            plan: "양식 36개 항목 채우는 중",
            result: "양식 36개 항목 입력 완료",
            ms: 1700,
          },
        ],
        text: "양식을 모두 채웠습니다. 36개 항목 가운데 31개는 서류와 정확히 일치합니다. 나머지 다섯 가지는 확인이 필요한데요. 세 가지는 2023년 이후에 바뀐 정보이고, 하나는 전화번호가 두 가지로 인쇄되어 있으며, 하나는 서류 두 건의 내용이 서로 다릅니다.",
        work: { kind: "supplier" },
      },
      registered: {
        text: "솔내제지 등록을 마쳤습니다. 새 정산 계좌는 회계팀에 승인을 요청해 두었으며, 승인이 끝날 때까지 해당 계좌로는 대금이 지급되지 않습니다.",
        next: ["결제 기한은 60일로 바꿀게요"],
      },
      "결제 기한은 60일로 바꿀게요": {
        text: "체결된 계약서 내용과 달라지므로 솔내제지의 동의가 먼저 필요합니다. 변경 요청 메일 초안을 작성해 두었습니다.",
        approval: {
          request:
            "솔내제지에 결제 기한을 {terms}에서 60일로 변경해 달라고 요청할까요?",
          facts: [
            ["수신", "정수연"],
            ["결제 기한", "{terms}에서 60일로 변경"],
            ["합의 전 적용", "{terms} 유지"],
          ],
          allow: "요청 보내기",
          refuse: "보내지 않기",
          allowed: "요청 발송됨",
          refused: "발송 취소됨",
          then: {
            steps: [
              {
                plan: "변경 요청 보내는 중",
                result: "변경 요청 발송 완료",
                ms: 1100,
              },
            ],
            text: "정수연 님에게 요청을 보냈습니다. 동의 회신이 오면 양식에도 반영하겠습니다.",
          },
          instead: { text: "네, 결제 기한은 {terms} 그대로 유지하겠습니다." },
        },
      },
    },
  },
} satisfies FurtherTexts<typeof import("../../src/supplier-texts")>;
