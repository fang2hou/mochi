var e={texts:{document:`문서에서 뽑은 사실`,documentNote:`항목을 누르면 원문의 해당 위치가 열립니다.`,kinds:`요청, 조건, 미확인 항목`,kindsNote:`녹음의 특정 시점을 재생할 때는 plays를, 아직 답이 없는 항목에는 open을 넘깁니다.`,plain:`원문 연결 없이 목록만`,lease:`성수동_사무실_임대차계약서.pdf`,leaseTitle:`임대차계약서`,rent:`월 임대료 240만 원`,rentPlace:`1페이지`,rentWords:`월 차임: 2,400,000원`,notice:`해지 통보는 3개월 전`,noticePlace:`3페이지`,noticeWords:`계약 해지 통보 기간: 3개월`,found:`계약서에서 추출`,call:`통화에서 추출`,wish:`요청`,limit:`조건`,question:`미확인`,light:`책상 두 개가 들어가는 밝은 호실`,budget:`월 250만 원 이하`,parking:`무료 주차 공간이 있는가?`},code:{"from-document":`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { FindingList } from "./ui/finding-list";

export function FromDocument() {
  const [place, setPlace] = useState("rent");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 400 }}>
      <DocumentView
        label="성수동_사무실_임대차계약서.pdf"
        place={place}
        style={{ height: 200 }}
      >
        <DocumentPage>
          <strong>임대차계약서</strong>
          <p>
            <DocumentRegion id="rent">월 차임: 2,400,000원</DocumentRegion>
          </p>
          <p>
            <DocumentRegion id="notice">
              계약 해지 통보 기간: 3개월
            </DocumentRegion>
          </p>
        </DocumentPage>
      </DocumentView>
      <Attachment
        size="compact"
        name="성수동_사무실_임대차계약서.pdf"
        style={{ width: "100%" }}
      />
      <FindingList
        label="계약서에서 추출"
        current={place}
        onSelect={setPlace}
        findings={[
          { id: "rent", text: "월 임대료 240만 원", place: "1페이지" },
          { id: "notice", text: "해지 통보는 3개월 전", place: "3페이지" },
        ]}
      />
    </div>
  );
}`,kinds:`import { useState } from "react";
import { FindingList } from "./ui/finding-list";

export function Kinds() {
  const [current, setCurrent] = useState<string>();
  return (
    <div style={{ width: 440 }}>
      <FindingList
        label="통화에서 추출"
        current={current}
        onSelect={setCurrent}
        findings={[
          {
            id: "light",
            kind: "요청",
            text: "책상 두 개가 들어가는 밝은 호실",
            place: "01:12",
            plays: true,
          },
          {
            id: "budget",
            kind: "조건",
            text: "월 250만 원 이하",
            place: "03:40",
            plays: true,
          },
          {
            id: "parking",
            kind: "미확인",
            text: "무료 주차 공간이 있는가?",
            place: "05:05",
            plays: true,
            open: true,
          },
        ]}
      />
    </div>
  );
}`,plain:`import { FindingList } from "./ui/finding-list";

export function Plain() {
  return (
    <div style={{ width: 400 }}>
      <FindingList
        label="계약서에서 추출"
        findings={[
          { id: "rent", text: "월 임대료 240만 원" },
          { id: "notice", text: "해지 통보는 3개월 전" },
        ]}
      />
    </div>
  );
}`}};export{e as default};