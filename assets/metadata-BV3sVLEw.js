var e={texts:{basic:`기본`,even:`동일한 굵기`,evenNote:`제목 아래에 부가 정보를 차분하게 적을 때는 uniform을 전달해 모든 항목의 글자 굵기를 맞춥니다.`,counts:`수치와 레이블`,kindsNote:`짧은 사실 나열에는 InlineMeta, 숫자와 레이블 조합에는 InlineCounts, 항목명과 값 쌍에는 DescriptionList를 씁니다.`,person:`김서연`,team:`기획팀`,place:`서울`,meetings:`회의`,hours:`시간`,tasks:`할 일`,compare:`사용 가이드`,spaced:`여백과 글자 굵기로 항목을 구분하세요.`,barred:`값보다 눈에 띄는 세로줄이나 가운뎃점은 쓰지 마세요.`,scene:`최근 문서`,rows:[[`2분기 운영 계획`,`김서연`,`12월 17일`,`3쪽`],[`고객 설문 결과 분석`,`박지훈`,`12월 16일`,`12쪽`],[`신규 입사자 온보딩 가이드`,`이수빈`,`12월 11일`,`28쪽`]],documents:`문서`,comments:`댓글`,open:`미해결`,stacked:`API 파라미터`,stackedNote:`값이 길 때는 layout="stacked"를 쓰고, 하위 필드는 Collapsible 안에 넣습니다.`,required:`필수`,customer:`청구서를 받는 고객`,due:`결제 마감일이며 생략하면 청구일로부터 30일 뒤로 지정됩니다`,address:`청구지 주소이며 생략하면 고객의 기본 주소를 사용합니다`,fields:`주소 하위 필드`,city:`도시 또는 시군구`,postal:`공백이나 하이픈을 제외한 우편번호`},code:{basic:`import { InlineMeta } from "./ui/metadata";

export function Basic() {
  return <InlineMeta items={["김서연", "기획팀", "서울"]} />;
}`,even:`import { InlineMeta } from "./ui/metadata";

export function Even() {
  return <InlineMeta uniform items={["김서연", "기획팀", "서울"]} />;
}`,counts:`import { InlineCounts } from "./ui/metadata";

export function Counts() {
  return (
    <InlineCounts
      items={[
        ["회의", 24],
        ["시간", 18],
        ["할 일", 5],
      ]}
    />
  );
}`,parameters:`import { Badge } from "./ui/badge";
import {
  Collapsible,
  CollapsiblePanel,
  CollapsibleTrigger,
} from "./ui/collapsible";
import { DescriptionList } from "./ui/metadata";

export function Parameters() {
  return (
    <DescriptionList
      layout="stacked"
      style={{ width: 480 }}
      items={[
        [
          "customer",
          "청구서를 받는 고객",
          <>
            <code>string</code>
            <Badge leading={null}>필수</Badge>
          </>,
        ],
        [
          "due_on",
          "결제 마감일이며 생략하면 청구일로부터 30일 뒤로 지정됩니다",
          <code key="type">date</code>,
        ],
        [
          "address",
          <>
            청구지 주소이며 생략하면 고객의 기본 주소를 사용합니다
            <Collapsible>
              <CollapsibleTrigger>주소 하위 필드</CollapsibleTrigger>
              <CollapsiblePanel framed>
                <DescriptionList
                  layout="stacked"
                  items={[
                    [
                      "city",
                      "도시 또는 시군구",
                      <code key="type">string</code>,
                    ],
                    [
                      "postal_code",
                      "공백이나 하이픈을 제외한 우편번호",
                      <code key="type">string</code>,
                    ],
                  ]}
                />
              </CollapsiblePanel>
            </Collapsible>
          </>,
          <code key="type">object</code>,
        ],
      ]}
    />
  );
}`,"in-a-list":`import { FileText } from "lucide-react";
import { InlineCounts, InlineMeta } from "./ui/metadata";
import { Icon } from "./ui/icon";
import { List, ListItem, ListRow, ListText } from "./ui/list";
import { Surface } from "./ui/surface";

export function InAList() {
  const documents = [
    ["2분기 운영 계획", "김서연", "12월 17일", "3쪽"],
    ["고객 설문 결과 분석", "박지훈", "12월 16일", "12쪽"],
    ["신규 입사자 온보딩 가이드", "이수빈", "12월 11일", "28쪽"],
  ];
  return (
    <Surface style={{ width: 520, padding: "var(--space-4)" }}>
      <List>
        {documents.map(([title, ...facts]) => (
          <ListItem key={title}>
            <ListRow render={<div />}>
              <Icon icon={FileText} sign />
              <ListText
                title={title}
                description={<InlineMeta items={facts} />}
              />
            </ListRow>
          </ListItem>
        ))}
      </List>
      <InlineCounts
        items={[
          ["문서", 3],
          ["댓글", 14],
          ["미해결", 2],
        ]}
        style={{
          display: "block",
          padding: "var(--space-5) var(--space-6)",
          color: "var(--color-text-2)",
          fontSize: "var(--text-note)",
        }}
      />
    </Surface>
  );
}`}};export{e as default};