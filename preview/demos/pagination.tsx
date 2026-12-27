import { useState } from "react";
import { Pagination } from "../../registry/ui/pagination";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
  Variants,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "ページネーション", zh: "分页", en: "Pagination" },
  group: "layout",
  order: 19,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    few: "ページ数が少ない場合",
    sizes: "サイズ",
    short: "短縮表示",
    shortNote: 'form="short" では現在のページと総ページ数のみを表示します。',
    narrow: "幅が狭い場合",
    narrowNote:
      '既定の form="auto" では、番号が収まらなくなると自動で短縮表示に切り替わります。',
    links: "ページ番号のリンク化",
    linksNote:
      "link を指定すると各ページ番号がリンクになり、固有の URL を持って新しいタブでも開けます。",
    siblings: "前後のページ表示数",
  },
  zh: {
    basic: "基本用法",
    few: "页数较少",
    sizes: "尺寸",
    short: "简洁模式",
    shortNote: '设置 form="short" 时仅显示当前页码和总页数。',
    narrow: "窄容器自适应",
    narrowNote:
      '默认的 form="auto" 会在空间不足以放下页码时自动切换为简洁模式。',
    links: "链接分页",
    linksNote:
      "传入 link 可将页码渲染为链接，让页面拥有独立地址并支持在新标签页中打开。",
    siblings: "增加相邻页码数量",
  },
  en: {
    basic: "Basic",
    few: "Few pages",
    sizes: "Sizes",
    short: "Short form",
    shortNote: 'form="short" shows only the current page and total pages.',
    narrow: "Narrow containers",
    narrowNote:
      'With the default form="auto", page numbers switch to the short form as soon as they do not fit.',
    links: "Pages as links",
    linksNote:
      "link renders each page number as an anchor so each page has its own URL and opens in a new tab.",
    siblings: "More sibling pages",
  },
});

function Basic() {
  const [page, setPage] = useState(1);
  return <Pagination page={page} pageCount={24} onPageChange={setPage} />;
}

function FewPages() {
  const [page, setPage] = useState(2);
  return <Pagination page={page} pageCount={5} onPageChange={setPage} />;
}

function MoreNumbers() {
  const [page, setPage] = useState(12);
  return (
    <Pagination
      page={page}
      pageCount={40}
      siblings={2}
      onPageChange={setPage}
    />
  );
}

function Sizes() {
  const [page, setPage] = useState(3);
  return (
    <Variants by="size">
      <Pagination
        size="regular"
        page={page}
        pageCount={5}
        onPageChange={setPage}
      />
      <Pagination
        size="compact"
        page={page}
        pageCount={5}
        onPageChange={setPage}
      />
    </Variants>
  );
}

function ShortForm() {
  const [page, setPage] = useState(3);
  return (
    <Pagination
      form="short"
      page={page}
      pageCount={20}
      onPageChange={setPage}
    />
  );
}

function NarrowPlace() {
  const [page, setPage] = useState(8);
  return (
    <Pagination
      page={page}
      pageCount={120}
      onPageChange={setPage}
      style={{ width: 280 }}
    />
  );
}

function AsLinks() {
  const [page, setPage] = useState(4);
  return (
    <Pagination
      page={page}
      pageCount={9}
      onPageChange={setPage}
      link={(to) => <a href="#/pagination/as-links" data-page={to} />}
    />
  );
}

export default function PaginationDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.few} of={FewPages} />
      <Example title={t.siblings} of={MoreNumbers} />
      <Example title={t.sizes} of={Sizes} />
      <Example title={t.short} note={t.shortNote} of={ShortForm} />
      <Example title={t.narrow} note={t.narrowNote} of={NarrowPlace} />
      <Example title={t.links} note={t.linksNote} of={AsLinks} />
    </Examples>
  );
}
