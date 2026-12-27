import { FileText, House } from "lucide-react";
import {
  Breadcrumb,
  BreadcrumbItem,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbPage,
} from "../../registry/ui/breadcrumb";
import { Icon } from "../../registry/ui/icon";
import {
  type DemoMeta,
  defineTexts,
  Example,
  Examples,
  useTexts,
} from "../src/demo";

export const meta: DemoMeta = {
  title: { ja: "パンくずリスト", zh: "面包屑", en: "Breadcrumb" },
  group: "layout",
  order: 18,
};

export const texts = defineTexts({
  ja: {
    basic: "基本",
    long: "階層が多い場合",
    longNote:
      "収まらない中間階層はメニューに折りたたまれ、開くと一覧できます。",
    narrow: "長いページ名",
    narrowNote: "現在のページ名は最後に省略され、ホバーで全文を表示します。",
    withIcon: "アイコン付き",
    asLink: "ルーターとの連携",
    asLinkNote: "ルーターのリンクコンポーネントを render に渡します。",
    home: "ホーム",
    documents: "書類",
    sales: "営業部",
    year: "2026年度",
    customers: "取引先",
    fair: "秋の展示会",
    quote: "ブース設営見積書",
    longQuote: "ブース設営見積書 第2版 照明および床工事一式を含む",
    settings: "設定",
    members: "メンバー",
  },
  zh: {
    basic: "基本用法",
    long: "长路径",
    longNote: "超出宽度的中间层级会折叠进菜单，点击可查看完整层级。",
    narrow: "超长页面标题",
    narrowNote: "末尾的当前页名称最后才会截断，悬停时显示完整内容。",
    withIcon: "带图标",
    asLink: "配合路由使用",
    asLinkNote: "通过 render 传入路由的链接组件。",
    home: "首页",
    documents: "文档",
    sales: "销售部",
    year: "2026 年",
    customers: "客户",
    fair: "秋季展会",
    quote: "展台搭建报价单",
    longQuote: "展台搭建报价单（第二版，含灯光与地台施工）",
    settings: "设置",
    members: "成员",
  },
  en: {
    basic: "Basic",
    long: "Long path",
    longNote:
      "Levels that do not fit collapse in the middle into a menu listing the hidden items.",
    narrow: "Long page title",
    narrowNote:
      "The current page truncates last and reveals its full name on hover.",
    withIcon: "With icons",
    asLink: "With a router",
    asLinkNote: "Pass your router’s link component to render.",
    home: "Home",
    documents: "Documents",
    sales: "Sales",
    year: "2026",
    customers: "Customers",
    fair: "Autumn trade fair",
    quote: "Stand quote",
    longQuote: "Stand quote, revision 2 with lighting rig and raised flooring",
    settings: "Settings",
    members: "Members",
  },
});

function Basic() {
  const t = useTexts(texts);
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">{t.home}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">{t.settings}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>{t.members}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function LongPath() {
  const t = useTexts(texts);
  return (
    <Breadcrumb style={{ width: 400 }}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">{t.home}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">{t.documents}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">{t.sales}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">{t.year}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">{t.customers}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">{t.fair}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>{t.quote}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function LongName() {
  const t = useTexts(texts);
  return (
    <Breadcrumb style={{ width: 300 }}>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">{t.home}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">{t.sales}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">{t.fair}</BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>{t.longQuote}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function WithIcons() {
  const t = useTexts(texts);
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb" aria-label={t.home}>
            <Icon icon={House} />
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbLink href="#/breadcrumb">
            <Icon icon={FileText} />
            {t.documents}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>{t.quote}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

function WithRouter() {
  const t = useTexts(texts);
  return (
    <Breadcrumb>
      <BreadcrumbList>
        <BreadcrumbItem>
          <BreadcrumbLink render={<a href="#/breadcrumb/with-router" />}>
            {t.settings}
          </BreadcrumbLink>
        </BreadcrumbItem>
        <BreadcrumbItem>
          <BreadcrumbPage>{t.members}</BreadcrumbPage>
        </BreadcrumbItem>
      </BreadcrumbList>
    </Breadcrumb>
  );
}

export default function BreadcrumbDemo() {
  const t = useTexts(texts);
  return (
    <Examples>
      <Example title={t.basic} of={Basic} />
      <Example title={t.long} note={t.longNote} of={LongPath} />
      <Example title={t.narrow} note={t.narrowNote} of={LongName} />
      <Example title={t.withIcon} of={WithIcons} />
      <Example title={t.asLink} note={t.asLinkNote} of={WithRouter} />
    </Examples>
  );
}
