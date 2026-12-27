import { useState } from "react";
import { Attachment } from "../../registry/ui/attachment";
import {
  DocumentPage,
  DocumentPlace,
  DocumentView,
} from "../../registry/ui/document-view";
import { FindingList } from "../../registry/ui/finding-list";
import {
  Example,
  Examples,
  defineTexts,
  type DemoMeta,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "抽出リスト", zh: "要点列表", en: "Finding list" },
  group: "agents",
  order: 35,
};

export const texts = defineTexts({
  ja: {
    document: "文書から抜き出した要点",
    documentNote: "項目を押すと、文書内の該当箇所が開きます。",
    kinds: "要望と条件と未確認事項",
    kindsNote:
      "録音の該当位置を再生する項目には plays を、まだ答えが出ていない項目には open を指定します。",
    plain: "参照先を開かない一覧",
    lease: "神田ビル賃貸借契約書.pdf",
    leaseTitle: "賃貸借契約書",
    rent: "賃料は月額24万円",
    rentPlace: "1ページ",
    rentWords: "月額賃料 240,000円",
    notice: "解約予告は3か月前",
    noticePlace: "3ページ",
    noticeWords: "解約予告期間 3か月前",
    found: "契約書より",
    call: "通話より",
    wish: "要望",
    limit: "条件",
    question: "未確認",
    light: "机を2つ置ける明るい部屋",
    budget: "月額25万円以内",
    parking: "駐車場を借りられるか",
  },
  zh: {
    document: "从文档提取要点",
    documentNote: "点击条目可查看原文位置。",
    kinds: "需求、限制与疑问",
    kindsNote: "plays 用于关联录音片段，open 表示尚未得到答复的问题。",
    plain: "不带原文跳转",
    lease: "文昌路办公室租赁合同.pdf",
    leaseTitle: "房屋租赁合同",
    rent: "月租 6,800 元",
    rentPlace: "第 1 页",
    rentWords: "月租金：人民币 6,800 元",
    notice: "退租需提前三个月通知",
    noticePlace: "第 3 页",
    noticeWords: "提前通知期：3 个月",
    found: "摘自租赁合同",
    call: "摘自通话记录",
    wish: "需求",
    limit: "限制",
    question: "疑问",
    light: "采光好，放得下两张办公桌",
    budget: "月租不超过 7,000 元",
    parking: "园区有停车位吗？",
  },
  en: {
    document: "Findings from a document",
    documentNote: "Select an item to jump to its place in the source.",
    kinds: "Wishes, limits, and open questions",
    kindsNote:
      "Set plays when an item points to a moment in a recording, and open when a question is still unanswered.",
    plain: "Without source links",
    lease: "Mill Street Lease.pdf",
    leaseTitle: "Lease agreement",
    rent: "Rent of $2,400 a month",
    rentPlace: "Page 1",
    rentWords: "Monthly rent: $2,400",
    notice: "Three months’ notice",
    noticePlace: "Page 3",
    noticeWords: "Notice period: 3 months",
    found: "From the lease",
    call: "From the call",
    wish: "Wish",
    limit: "Limit",
    question: "Open",
    light: "Bright room with space for two desks",
    budget: "Up to $2,500 a month",
    parking: "Is parking included?",
  },
});

function FromDocument() {
  const t = useTexts(texts);
  const [place, setPlace] = useState("rent");
  return (
    <div style={{ display: "grid", gap: "var(--space-6)", width: 400 }}>
      <DocumentView label={t.lease} place={place} style={{ height: 200 }}>
        <DocumentPage>
          <strong>{t.leaseTitle}</strong>
          <p>
            <DocumentPlace id="rent">{t.rentWords}</DocumentPlace>
          </p>
          <p>
            <DocumentPlace id="notice">{t.noticeWords}</DocumentPlace>
          </p>
        </DocumentPage>
      </DocumentView>
      <Attachment size="compact" name={t.lease} style={{ width: "100%" }} />
      <FindingList
        label={t.found}
        current={place}
        onSelect={setPlace}
        findings={[
          { id: "rent", text: t.rent, place: t.rentPlace },
          { id: "notice", text: t.notice, place: t.noticePlace },
        ]}
      />
    </div>
  );
}

function Kinds() {
  const t = useTexts(texts);
  const [current, setCurrent] = useState<string>();
  return (
    <div style={{ width: 440 }}>
      <FindingList
        label={t.call}
        current={current}
        onSelect={setCurrent}
        findings={[
          {
            id: "light",
            kind: t.wish,
            text: t.light,
            place: "01:12",
            plays: true,
          },
          {
            id: "budget",
            kind: t.limit,
            text: t.budget,
            place: "03:40",
            plays: true,
          },
          {
            id: "parking",
            kind: t.question,
            text: t.parking,
            place: "05:05",
            plays: true,
            open: true,
          },
        ]}
      />
    </div>
  );
}

function Plain() {
  const t = useTexts(texts);
  return (
    <div style={{ width: 400 }}>
      <FindingList
        label={t.found}
        findings={[
          { id: "rent", text: t.rent },
          { id: "notice", text: t.notice },
        ]}
      />
    </div>
  );
}

export default function FindingListDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.document} note={t.documentNote} of={FromDocument} />
      <Example title={t.kinds} note={t.kindsNote} of={Kinds} />
      <Example title={t.plain} of={Plain} />
    </Examples>
  );
}
