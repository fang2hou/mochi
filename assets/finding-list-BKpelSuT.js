var e={texts:{document:`從文件擷取重點`,documentNote:`點選任一項目即可檢視原文出處。`,kinds:`需求、限制與待確認問題`,kindsNote:`plays 用於對應錄音中的時間點，open 則標示尚無解答的問題。`,plain:`不附出處連結`,lease:`民生東路辦公室租約.pdf`,leaseTitle:`房屋租賃契約`,rent:`月租 NT$45,000`,rentPlace:`第 1 頁`,rentWords:`每月租金：NT$45,000`,notice:`三個月前通知解約`,noticePlace:`第 3 頁`,noticeWords:`提前終止通知期：3 個月`,found:`摘自租約`,call:`摘自通話`,wish:`需求`,limit:`限制`,question:`待確認`,light:`採光良好，放得下兩張辦公桌`,budget:`每月預算上限 NT$48,000`,parking:`是否有附停車位？`},code:{"from-document":`import { useState } from "react";
import { Attachment } from "./ui/attachment";
import { DocumentPage, DocumentRegion, DocumentView } from "./ui/document-view";
import { FindingList } from "./ui/finding-list";

export function FromDocument() {
  const [place, setPlace] = useState("rent");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 400 }}>
      <DocumentView
        label="民生東路辦公室租約.pdf"
        place={place}
        style={{ height: 200 }}
      >
        <DocumentPage>
          <strong>房屋租賃契約</strong>
          <p>
            <DocumentRegion id="rent">每月租金：NT$45,000</DocumentRegion>
          </p>
          <p>
            <DocumentRegion id="notice">提前終止通知期：3 個月</DocumentRegion>
          </p>
        </DocumentPage>
      </DocumentView>
      <Attachment
        size="compact"
        name="民生東路辦公室租約.pdf"
        style={{ width: "100%" }}
      />
      <FindingList
        label="摘自租約"
        current={place}
        onSelect={setPlace}
        findings={[
          { id: "rent", text: "月租 NT$45,000", place: "第 1 頁" },
          { id: "notice", text: "三個月前通知解約", place: "第 3 頁" },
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
        label="摘自通話"
        current={current}
        onSelect={setCurrent}
        findings={[
          {
            id: "light",
            kind: "需求",
            text: "採光良好，放得下兩張辦公桌",
            place: "01:12",
            plays: true,
          },
          {
            id: "budget",
            kind: "限制",
            text: "每月預算上限 NT$48,000",
            place: "03:40",
            plays: true,
          },
          {
            id: "parking",
            kind: "待確認",
            text: "是否有附停車位？",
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
        label="摘自租約"
        findings={[
          { id: "rent", text: "月租 NT$45,000" },
          { id: "notice", text: "三個月前通知解約" },
        ]}
      />
    </div>
  );
}`}};export{e as default};