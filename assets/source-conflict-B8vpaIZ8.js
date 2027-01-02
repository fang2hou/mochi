var e={texts:{basic:`서로 다른 두 출처`,basicNote:`에이전트가 임의로 고르지 않습니다. 눌러서 결정하고 언제든 다시 바꿀 수 있습니다.`,action:`해당 시점 바로 듣기`,locked:`선택 완료`,question:`참석 인원이 몇 명인가요?`,twelve:`12명`,fifteen:`15명`,list:`참석자 명단`,mail:`이지은 대리 메일`,row:`14행`,yesterday:`어제`,listQuote:`총 12명, 그중 채식 2명`,mailQuote:`부산 지사에서 세 분 더 오셔서 총 15명입니다.`,useTwelve:`12명으로 진행`,useFifteen:`15명으로 진행`,date:`납품일이 언제인가요?`,friday:`금요일`,monday:`월요일`,call:`통화 녹음`,note:`납품서`,page:`1페이지`,callQuote:`금요일에도 바로 들어갈 수 있습니다.`,noteQuote:`납품 예정일: 3월 8일 월요일`,useFriday:`금요일로 선택`,useMonday:`월요일로 선택`,play:`02:15 재생`},code:{undecided:`import { FileText } from "lucide-react";
import { useState } from "react";
import { SourceConflict } from "./ui/source-conflict";

export function Undecided() {
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="참석 인원이 몇 명인가요?"
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "12",
          label: "12명",
          icon: FileText,
          source: "참석자 명단",
          place: "14행",
          quote: "총 12명, 그중 채식 2명",
          choose: "12명으로 진행",
        },
        {
          value: "15",
          label: "15명",
          icon: FileText,
          source: "이지은 대리 메일",
          place: "어제",
          quote: "부산 지사에서 세 분 더 오셔서 총 15명입니다.",
          choose: "15명으로 진행",
        },
      ]}
    />
  );
}`,"with-moment":`import { FileText, Mic, Play } from "lucide-react";
import { useState } from "react";
import { IconButton } from "./ui/button";
import { Icon } from "./ui/icon";
import { SourceConflict } from "./ui/source-conflict";

export function WithMoment() {
  const [value, setValue] = useState<string>();
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="납품일이 언제인가요?"
      value={value}
      onValueChange={setValue}
      sources={[
        {
          value: "friday",
          label: "금요일",
          icon: Mic,
          source: "통화 녹음",
          place: "02:15",
          quote: "금요일에도 바로 들어갈 수 있습니다.",
          choose: "금요일로 선택",
          action: (
            <IconButton label="02:15 재생" size="compact" tone="plain">
              <Icon icon={Play} size={14} />
            </IconButton>
          ),
        },
        {
          value: "monday",
          label: "월요일",
          icon: FileText,
          source: "납품서",
          place: "1페이지",
          quote: "납품 예정일: 3월 8일 월요일",
          choose: "월요일로 선택",
        },
      ]}
    />
  );
}`,decided:`import { FileText } from "lucide-react";
import { SourceConflict } from "./ui/source-conflict";

export function Decided() {
  return (
    <SourceConflict
      style={{ width: 520 }}
      title="참석 인원이 몇 명인가요?"
      value="15"
      locked
      sources={[
        {
          value: "12",
          label: "12명",
          icon: FileText,
          source: "참석자 명단",
          place: "14행",
          choose: "12명으로 진행",
        },
        {
          value: "15",
          label: "15명",
          icon: FileText,
          source: "이지은 대리 메일",
          place: "어제",
          choose: "15명으로 진행",
        },
      ]}
    />
  );
}`}};export{e as default};