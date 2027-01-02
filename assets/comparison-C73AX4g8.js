var e={texts:{differences:`다른 점만 보기`,differencesNote:`모든 옵션의 값이 같은 행은 따로 모아두며, 펼쳐서 확인할 수 있습니다.`,current:`선택 항목 강조`,currentNote:`best는 해당 행에서 가장 앞서는 값을 표시합니다. 취향에 따라 갈리는 항목에는 비워 두세요.`,unknown:`알 수 없는 값`,unknownNote:`values에서 생략한 항목은 미제공으로 표시됩니다.`,label:`책상 스탠드`,arm:`롱암 스탠드`,clip:`클립 라이트`,dome:`미니 돔`,brightness:`밝기`,armBright:`900 lm`,clipBright:`250 lm`,domeBright:`600 lm`,foot:`받침대 지름`,armFoot:`23cm`,clipFoot:`없음`,domeFoot:`13cm`,price:`가격`,armPrice:`₩68,000`,clipPrice:`₩29,000`,domePrice:`₩45,000`,warranty:`보증 기간`,warrantyValue:`2년`,plug:`전원`,plugValue:`USB-C`,life:`LED 수명`,lifeValue:`25,000시간`,groups:`그룹 및 고정 헤더`,groupsNote:`stickyHead는 스크롤하는 동안 플랜 이름을 화면에 고정하며 true와 false는 체크와 대시로 표시됩니다.`,plans:`플랜`,solo:`개인`,team:`팀`,business:`비즈니스`,enterprise:`기업`,work:`협업`,people:`멤버 수`,guests:`게스트 초대`,history:`버전 기록`,days7:`7일`,days30:`30일`,year1:`1년`,noLimit:`무제한`,security:`보안`,twoStep:`2단계 인증`,sso:`싱글 사인온`,log:`감사 로그`,help:`고객 지원`,email:`이메일`,phone:`전화`,answer:`첫 응답 시간`,hours24:`24시간`,hours4:`4시간`},code:{differences:`import { Comparison } from "./ui/comparison";

export function Differences() {
  return (
    <Comparison
      style={{ width: 520 }}
      label="책상 스탠드"
      items={[
        { id: "arm", label: "롱암 스탠드" },
        { id: "dome", label: "미니 돔" },
        { id: "clip", label: "클립 라이트" },
      ]}
      rows={[
        {
          id: "brightness",
          label: "밝기",
          values: { arm: "900 lm", dome: "600 lm", clip: "250 lm" },
        },
        {
          id: "foot",
          label: "받침대 지름",
          values: { arm: "23cm", dome: "13cm", clip: "없음" },
        },
        {
          id: "warranty",
          label: "보증 기간",
          values: {
            arm: "2년",
            dome: "2년",
            clip: "2년",
          },
        },
        {
          id: "plug",
          label: "전원",
          values: { arm: "USB-C", dome: "USB-C", clip: "USB-C" },
        },
      ]}
    />
  );
}`,"with-choice":`import { Comparison } from "./ui/comparison";

export function WithChoice() {
  return (
    <Comparison
      style={{ width: 520 }}
      label="책상 스탠드"
      current="dome"
      items={[
        { id: "arm", label: "롱암 스탠드" },
        { id: "dome", label: "미니 돔" },
        { id: "clip", label: "클립 라이트" },
      ]}
      rows={[
        {
          id: "brightness",
          label: "밝기",
          values: { arm: "900 lm", dome: "600 lm", clip: "250 lm" },
          best: "arm",
        },
        {
          id: "price",
          label: "가격",
          values: { arm: "₩68,000", dome: "₩45,000", clip: "₩29,000" },
          best: "clip",
        },
      ]}
    />
  );
}`,"not-given":`import { Comparison } from "./ui/comparison";

export function NotGiven() {
  return (
    <Comparison
      style={{ width: 440 }}
      label="책상 스탠드"
      items={[
        { id: "arm", label: "롱암 스탠드" },
        { id: "clip", label: "클립 라이트" },
      ]}
      rows={[
        {
          id: "life",
          label: "LED 수명",
          values: { arm: "25,000시간" },
        },
        {
          id: "price",
          label: "가격",
          values: { arm: "₩68,000", clip: "₩29,000" },
        },
      ]}
    />
  );
}`,"in-groups":`import { Comparison } from "./ui/comparison";
import { ScrollArea } from "./ui/scroll-area";

export function InGroups() {
  return (
    <ScrollArea style={{ width: 560, height: 380 }}>
      <Comparison
        stickyHead
        label="플랜"
        current="team"
        items={[
          { id: "solo", label: "개인" },
          { id: "team", label: "팀" },
          { id: "business", label: "비즈니스" },
          { id: "enterprise", label: "기업" },
        ]}
        rows={[
          {
            id: "people",
            group: "협업",
            label: "멤버 수",
            values: {
              solo: "1",
              team: "10",
              business: "50",
              enterprise: "무제한",
            },
          },
          {
            id: "guests",
            group: "협업",
            label: "게스트 초대",
            values: {
              solo: false,
              team: true,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "history",
            group: "협업",
            label: "버전 기록",
            values: {
              solo: "7일",
              team: "30일",
              business: "1년",
              enterprise: "무제한",
            },
          },
          {
            id: "two-step",
            group: "보안",
            label: "2단계 인증",
            values: {
              solo: false,
              team: true,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "sso",
            group: "보안",
            label: "싱글 사인온",
            values: {
              solo: false,
              team: false,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "log",
            group: "보안",
            label: "감사 로그",
            values: {
              solo: false,
              team: false,
              business: "30일",
              enterprise: "1년",
            },
          },
          {
            id: "email",
            group: "고객 지원",
            label: "이메일",
            values: {
              solo: true,
              team: true,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "phone",
            group: "고객 지원",
            label: "전화",
            values: {
              solo: false,
              team: false,
              business: true,
              enterprise: true,
            },
          },
          {
            id: "answer",
            group: "고객 지원",
            label: "첫 응답 시간",
            values: {
              team: "24시간",
              business: "24시간",
              enterprise: "4시간",
            },
          },
        ]}
      />
    </ScrollArea>
  );
}`}};export{e as default};